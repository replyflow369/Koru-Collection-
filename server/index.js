require("dotenv").config();
const express = require("express");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const Stripe = require("stripe");
const { Pool } = require("pg");
const fs = require("node:fs");
const path = require("node:path");

const app = express();
const PORT = Number(process.env.PORT || 4242);
const stripeKey = process.env.STRIPE_SECRET_KEY;
const stripe = stripeKey && !stripeKey.includes("replace_me") ? new Stripe(stripeKey) : null;
const pool = process.env.DATABASE_URL ? new Pool({ connectionString: process.env.DATABASE_URL, ssl: process.env.DATABASE_URL.includes("localhost") ? false : { rejectUnauthorized: true } }) : null;
const products = JSON.parse(fs.readFileSync(path.join(__dirname, "..", "products.json"), "utf8"));

/*
 * Before enabling checkout, fill priceNZDCents for every product in products.json
 * with the approved retail price (NZD cents), and configure country shipping
 * rates and tax treatment after professional review. Supplier INR costs must
 * never be exposed or automatically converted into retail prices.
 */
let SHIPPING_RATES_NZD = {}; // Example: { NZ: 8.50, AU: 18.00 }
if (process.env.SHIPPING_RATES_JSON) {
  try { SHIPPING_RATES_NZD = JSON.parse(process.env.SHIPPING_RATES_JSON); } catch (e) { console.error("Invalid SHIPPING_RATES_JSON"); }
}
const CHECKOUT_ALLOWED_COUNTRIES = process.env.ALLOWED_COUNTRIES
  ? process.env.ALLOWED_COUNTRIES.split(",").map(s => s.trim().toUpperCase()).filter(Boolean)
  : ["NZ","AU","US","GB","CA","SG","JP","DE","FR","IE","NL","CH","AE"];

app.use(helmet({ contentSecurityPolicy: false }));
app.use(express.static(path.join(__dirname, ".."), { extensions: ["html"] }));
app.get("/api/store-status", (_req, res) => {
  const pricesReady = products.every(p => Number.isInteger(p.priceNZDCents) && p.priceNZDCents > 0);
  const shippingReady = CHECKOUT_ALLOWED_COUNTRIES.every(c => Number.isFinite(SHIPPING_RATES_NZD[c]) && SHIPPING_RATES_NZD[c] >= 0);
  const taxReady = ["registered", "not_registered"].includes(process.env.GST_STATUS);
  res.json({ currency:"NZD", fulfilmentOrigin:"New Zealand", worldwideShippingRequested:true, allowedCountries:CHECKOUT_ALLOWED_COUNTRIES, shippingRatesNZD:SHIPPING_RATES_NZD,
    checkoutEnabled:Boolean(stripe && pool && pricesReady && shippingReady && taxReady),
    blockers:[...(!stripe?["Stripe secret key is not configured"]:[]),(!pool?["Order database is not configured"]:[]),
      ...(!pricesReady?["Final NZD retail prices are not configured"]:[]),...(!shippingReady?["Shipping rates for all enabled destinations are not configured"]:[]),
      ...(!taxReady?["GST registration and tax treatment are not confirmed"]:[])] });
});
app.use("/api", rateLimit({ windowMs: 15*60*1000, limit: 80, standardHeaders: true, legacyHeaders: false }));

// Stripe requires the raw request body for signature verification.
app.post("/api/stripe-webhook", express.raw({ type:"application/json" }), async (req,res) => {
  if (!stripe || !process.env.STRIPE_WEBHOOK_SECRET || !pool) return res.status(503).send("Webhook not configured");
  let event;
  try { event = stripe.webhooks.constructEvent(req.body, req.headers["stripe-signature"], process.env.STRIPE_WEBHOOK_SECRET); }
  catch (err) { return res.status(400).send(`Webhook signature verification failed: ${err.message}`); }
  try {
    if (event.type === "checkout.session.completed" || event.type === "checkout.session.async_payment_succeeded" || event.type === "checkout.session.async_payment_failed") {
      const session = event.data.object;
      const status = session.payment_status === "paid" ? "paid" : (event.type.endsWith("failed") ? "failed" : "pending");
      await pool.query(`UPDATE orders SET payment_status=$1, amount_total=$2, customer_email=$3,
        shipping_details=$4, updated_at=NOW() WHERE stripe_session_id=$5`,
        [status, session.amount_total, session.customer_details?.email || null,
         JSON.stringify(session.shipping_details || {}), session.id]);
    }
    res.json({ received:true });
  } catch (err) { console.error("Webhook persistence error", err); res.status(500).send("Webhook processing failed"); }
});

app.use(express.json({ limit:"20kb" }));
app.post("/api/create-checkout-session", async (req,res) => {
  if (!stripe || !pool) return res.status(503).json({ error:"Checkout is not configured yet." });
  const blockers = [];
  const gstStatus = process.env.GST_STATUS;
  if (!["registered","not_registered"].includes(gstStatus)) blockers.push("GST status is unconfirmed.");
  for (const p of products) if (!Number.isInteger(p.priceNZDCents) || p.priceNZDCents < 1) blockers.push(`NZD retail price missing for ${p.model}.`);
  if (blockers.length) return res.status(503).json({ error:"Store setup is incomplete.", blockers:[...new Set(blockers)].slice(0,8) });
  const items = req.body?.items;
  const country = String(req.body?.country || "").toUpperCase();
  if (!Array.isArray(items) || items.length < 1 || items.length > 30) return res.status(400).json({error:"Choose between 1 and 30 products."});
  if (!CHECKOUT_ALLOWED_COUNTRIES.includes(country) || !Number.isFinite(SHIPPING_RATES_NZD[country])) return res.status(400).json({error:"Delivery is not configured for this destination yet."});
  const quantities = new Map();
  for (const item of items) {
    if (!item || typeof item.model !== "string" || !Number.isInteger(item.quantity) || item.quantity < 1 || item.quantity > 10)
      return res.status(400).json({error:"Invalid product or quantity."});
    quantities.set(item.model, (quantities.get(item.model) || 0) + item.quantity);
  }
  const line_items = [];
  const orderLines = [];
  for (const [model, quantity] of quantities) {
    const product = products.find(p => p.model === model);
    if (!product) return res.status(400).json({error:`Unknown product ${model}.`});
    if (quantity > 10) return res.status(400).json({error:"Maximum quantity per design is 10."});
    line_items.push({ quantity, price_data:{ currency:"nzd", unit_amount:product.priceNZDCents,
      product_data:{ name:product.name, description:`Koru Collection model ${product.model}` } } });
    orderLines.push({model, name:product.name, quantity, unitAmountNZDCents:product.priceNZDCents});
  }
  const shippingCents = Math.round(SHIPPING_RATES_NZD[country] * 100);
  if (shippingCents > 0) line_items.push({quantity:1,price_data:{currency:"nzd",unit_amount:shippingCents,
    product_data:{name:`Shipping to ${country}`}}});
  try {
    const base = process.env.PUBLIC_BASE_URL;
    if (!base || !/^https?:\/\//.test(base)) return res.status(503).json({error:"Public store URL is not configured."});
    const session = await stripe.checkout.sessions.create({
      mode:"payment", currency:"nzd", line_items,
      shipping_address_collection:{allowed_countries:[country]},
      billing_address_collection:"required",
      phone_number_collection:{enabled:true},
      customer_creation:"always",
      success_url:`${base}/order-success.html?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url:`${base}/?checkout=cancelled`,
      metadata:{destination_country:country}
    });
    await pool.query(`INSERT INTO orders (stripe_session_id,payment_status,amount_total,currency,line_items)
      VALUES ($1,'pending',$2,'nzd',$3) ON CONFLICT (stripe_session_id) DO NOTHING`,
      [session.id,session.amount_total,JSON.stringify(orderLines)]);
    res.json({url:session.url});
  } catch (err) { console.error("Checkout creation failed",err); res.status(500).json({error:"Unable to start checkout. Please try again."}); }
});

app.get("/api/order-session", async (req,res) => {
  if (!stripe || !pool) return res.status(503).json({error:"Order lookup is not configured."});
  const id = String(req.query.session_id || "");
  if (!id.startsWith("cs_")) return res.status(400).json({error:"Invalid session."});
  try {
    const session = await stripe.checkout.sessions.retrieve(id);
    const result = await pool.query("SELECT payment_status,amount_total,currency,line_items FROM orders WHERE stripe_session_id=$1",[id]);
    if (!result.rowCount) return res.status(404).json({error:"Order not found."});
    res.json({paymentStatus:session.payment_status,order:result.rows[0]});
  } catch { res.status(404).json({error:"Unable to retrieve this order."}); }
});

app.listen(PORT, () => console.log(`Koru Collection server listening on ${PORT}`));
