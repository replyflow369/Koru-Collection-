// Complete Product Catalog extracted from Supplier Order Screenshots
const PRODUCTS = [
  // Screenshot 1
  { model: "A99", name: "Crimson Mini Drop Studs", category: "Earrings", quality: "Anti-Tarnish • 18K Gold Plated", price: 30, stock: 3, icon: "✨" },
  { model: "A260", name: "Sculpted Wave Hoop Earrings", category: "Earrings", quality: "Anti-Tarnish • Waterproof", price: 80, stock: 3, icon: "✨" },
  { model: "A209", name: "Multi-Hoop Gold Statement Pack", category: "Combos", quality: "Anti-Tarnish • PVD Finish", price: 80, stock: 3, icon: "🎁" },
  { model: "A128", name: "Teardrop Satin Gold Drops", category: "Earrings", quality: "Anti-Tarnish • Lightweight", price: 50, stock: 3, icon: "✨" },
  { model: "A280", name: "Ruby Petite Heart Studs", category: "Earrings", quality: "Anti-Tarnish • Skin-Safe", price: 50, stock: 3, icon: "✨" },
  { model: "A101", name: "Pearl Dangle Minimalist Earrings", category: "Earrings", quality: "Anti-Tarnish • 18K Gold Tone", price: 70, stock: 3, icon: "✨" },
  { model: "B271", name: "Textured Sunburst Disc Studs", category: "Earrings", quality: "Premium Anti-Tarnish", price: 75, stock: 3, icon: "✨" },
  { model: "B80", name: "Signature Bold Sleek Cuff Bangle", category: "Bracelets", quality: "Premium PVD • Tarnish-Free", price: 125, stock: 2, icon: "⚜️" },
  { model: "B67", name: "Ribbed Dome Statement Ring", category: "Rings", quality: "Anti-Tarnish • Adjustable", price: 60, stock: 2, icon: "💍" },
  { model: "B64", name: "Midnight Sapphire Signet Ring", category: "Rings", quality: "Anti-Tarnish • 18K Gold Plated", price: 65, stock: 2, icon: "💍" },
  { model: "B65", name: "Crisscross Criss-Band Gold Ring", category: "Rings", quality: "Anti-Tarnish • Everyday Wear", price: 45, stock: 2, icon: "💍" },
  { model: "A117", name: "Dainty Crystal Ear Cuff Duo", category: "Earrings", quality: "Anti-Tarnish • Hypoallergenic", price: 40, stock: 2, icon: "✨" },

  // Screenshot 2
  { model: "B224", name: "Swirl Medallion Pendant Chain", category: "Necklaces", quality: "Premium Anti-Tarnish", price: 90, stock: 2, icon: "📿" },
  { model: "A187", name: "Enamel Crimson Clover Drops", category: "Earrings", quality: "Anti-Tarnish • Gold Plated", price: 60, stock: 3, icon: "✨" },
  { model: "A229", name: "6-Pair Everyday Hoop Set", category: "Combos", quality: "Premium Anti-Tarnish", price: 100, stock: 2, icon: "🎁" },
  { model: "A90", name: "Crystal Dewdrop Dangle Studs", category: "Earrings", quality: "Anti-Tarnish • Lightweight", price: 50, stock: 3, icon: "✨" },
  { model: "A73", name: "Classic Pearl Halo Studs", category: "Earrings", quality: "Anti-Tarnish • 18K Tone", price: 50, stock: 2, icon: "✨" },
  { model: "A255", name: "Emerald Cut Bezel Chain Necklace", category: "Necklaces", quality: "Premium PVD • Waterproof", price: 120, stock: 3, icon: "📿" },
  { model: "A181", name: "Velvet Noir Drop Earrings", category: "Earrings", quality: "Anti-Tarnish • Skin-Safe", price: 50, stock: 3, icon: "✨" },
  { model: "A195", name: "Blush Pearl Solitaire Studs", category: "Earrings", quality: "Anti-Tarnish • Minimalist", price: 40, stock: 3, icon: "✨" },
  { model: "B192", name: "Delicate Clover Charm Necklace", category: "Necklaces", quality: "Anti-Tarnish • 18K Gold Plated", price: 75, stock: 3, icon: "📿" },
  { model: "A104", name: "Obsidian Disc Minimal Studs", category: "Earrings", quality: "Anti-Tarnish • Everyday Wear", price: 50, stock: 3, icon: "✨" },
  { model: "A127", name: "Brushed Gold Oval Drop Earrings", category: "Earrings", quality: "Anti-Tarnish • Tarnish-Free", price: 70, stock: 3, icon: "✨" },
  { model: "B113", name: "Layered Dainty Bar Necklace", category: "Necklaces", quality: "Premium Anti-Tarnish", price: 85, stock: 3, icon: "📿" },

  // Screenshot 3
  { model: "A282", name: "9-Pair Luxe Stud & Pearl Box", category: "Combos", quality: "Premium Anti-Tarnish", price: 120, stock: 3, icon: "🎁" },
  { model: "A103", name: "Mother-of-Pearl Heart Studs", category: "Earrings", quality: "Anti-Tarnish • 18K Gold Plated", price: 70, stock: 3, icon: "✨" },
  { model: "A61", name: "Dainty Gold Bead Charm Anklet", category: "Anklets", quality: "Anti-Tarnish • Waterproof", price: 70, stock: 2, icon: "🌿" },
  { model: "A246", name: "Open Geometric Teardrop Hoops", category: "Earrings", quality: "Premium Anti-Tarnish", price: 90, stock: 3, icon: "✨" },
  { model: "A177", name: "Two-Tone Monochrome Enamel Studs", category: "Earrings", quality: "Anti-Tarnish • Hypoallergenic", price: 70, stock: 3, icon: "✨" },
  { model: "A196", name: "Butterfly Pearl Threader Drops", category: "Earrings", quality: "Anti-Tarnish • Lightweight", price: 60, stock: 3, icon: "✨" },
  { model: "A189", name: "Petite Solitaire Heart Necklace", category: "Necklaces", quality: "Anti-Tarnish • Daily Wear", price: 70, stock: 2, icon: "📿" },
  { model: "A3", name: "Emerald Drop Statement Studs", category: "Earrings", quality: "Anti-Tarnish • Gold Plated", price: 60, stock: 3, icon: "✨" },
  { model: "A141", name: "Sky Blue Enamel Heart Studs", category: "Earrings", quality: "Anti-Tarnish • Skin-Safe", price: 50, stock: 3, icon: "✨" },
  { model: "A51", name: "Mini Daisy CZ Ear Studs", category: "Earrings", quality: "Anti-Tarnish • Minimalist", price: 40, stock: 3, icon: "✨" },
  { model: "A165", name: "Chunky Ribbed Huggie Hoops", category: "Earrings", quality: "Anti-Tarnish • Waterproof", price: 50, stock: 3, icon: "✨" },

  // Screenshot 4
  { model: "A222", name: "Woven Gold Band Statement Ring", category: "Rings", quality: "Premium Anti-Tarnish", price: 85, stock: 3, icon: "💍" },
  { model: "A178", name: "Monarch Butterfly Mini Studs", category: "Earrings", quality: "Anti-Tarnish • Lightweight", price: 50, stock: 3, icon: "✨" },
  { model: "A199", name: "Twist Rope Huggie Earrings", category: "Earrings", quality: "Anti-Tarnish • 18K Tone", price: 55, stock: 3, icon: "✨" },
  { model: "A322", name: "Minimalist Stackable Band Set", category: "Rings", quality: "Anti-Tarnish • Everyday Wear", price: 70, stock: 2, icon: "💍" },
  { model: "A310", name: "Molten Gold Dome Stud Earrings", category: "Earrings", quality: "Premium Anti-Tarnish", price: 80, stock: 3, icon: "✨" },
  { model: "A171", name: "Noir & Gold Floral Drop Studs", category: "Earrings", quality: "Anti-Tarnish • Hypoallergenic", price: 50, stock: 3, icon: "✨" },
  { model: "A166", name: "Crystal Pavé Square Huggies", category: "Earrings", quality: "Anti-Tarnish • 18K Plated", price: 75, stock: 3, icon: "✨" },
  { model: "A84", name: "Teal Stone Vintage Oval Studs", category: "Earrings", quality: "Anti-Tarnish • Gold Tone", price: 60, stock: 3, icon: "✨" },
  { model: "A136", name: "Floral Pearl Cluster Studs", category: "Earrings", quality: "Anti-Tarnish • Lightweight", price: 50, stock: 3, icon: "✨" },
  { model: "A156", name: "Sapphire Square Frame Studs", category: "Earrings", quality: "Anti-Tarnish • Skin-Safe", price: 70, stock: 3, icon: "✨" },
  { model: "A60", name: "Classic Petite Knot Studs", category: "Earrings", quality: "Anti-Tarnish • Daily Wear", price: 50, stock: 3, icon: "✨" }
];

let cart = [];

function createProductCard(item) {
  return `
    <div class="product-card">
      <div>
        <div class="product-visual">
          <span class="badge-quality">${item.quality.split("•")[0].trim()}</span>
          <span style="font-size:2.8rem;">${item.icon}</span>
          <span class="badge-stock">In Stock: ${item.stock}</span>
        </div>
        <div class="model-tag">Model: ${item.model} • ${item.category}</div>
        <h3 class="product-title">${item.name}</h3>
        <div class="product-price">₹${item.price.toFixed(2)}</div>
      </div>
      <button class="add-btn" onclick="addToCart('${item.model}')">Add to Bag</button>
    </div>
  `;
}

function renderCatalog(filterCategory = "All", searchQuery = "") {
  const under50 = PRODUCTS.filter(p => p.price <= 50).slice(0, 8);
  const under100 = PRODUCTS.filter(p => p.price > 50 && p.price <= 100).slice(0, 8);
  const premium = PRODUCTS.filter(p => p.price >= 80);

  document.getElementById("gridUnder50").innerHTML = under50.map(createProductCard).join("");
  document.getElementById("gridUnder100").innerHTML = under100.map(createProductCard).join("");
  document.getElementById("gridPremium").innerHTML = premium.map(createProductCard).join("");

  const filteredAll = PRODUCTS.filter(p => {
    const matchesCat = filterCategory === "All" || p.category === filterCategory;
    const q = searchQuery.toLowerCase();
    const matchesSearch = p.model.toLowerCase().includes(q) || p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q);
    return matchesCat && matchesSearch;
  });

  document.getElementById("gridAll").innerHTML = filteredAll.length
    ? filteredAll.map(createProductCard).join("")
    : `<p style="grid-column:1/-1;text-align:center;">No models matched "${searchQuery}".</p>`;
}

function addToCart(modelCode) {
  const product = PRODUCTS.find(p => p.model === modelCode);
  const existing = cart.find(c => c.model === modelCode);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  updateCartUI();
  document.getElementById("cartDrawer").classList.add("open");
}

function removeFromCart(modelCode) {
  cart = cart.filter(c => c.model !== modelCode);
  updateCartUI();
}

function updateCartUI() {
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  document.getElementById("cartCount").textContent = count;
  document.getElementById("cartTotal").textContent = `₹${total.toFixed(2)}`;

  const cartItemsEl = document.getElementById("cartItems");
  if (!cart.length) {
    cartItemsEl.innerHTML = `<p style="color:#6b6259;text-align:center;margin-top:40px;">Your bag is empty.</p>`;
    return;
  }

  cartItemsEl.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div>
        <strong>${item.model}</strong> — ${item.name}<br>
        <small>₹${item.price} × ${item.qty}</small>
      </div>
      <button onclick="removeFromCart('${item.model}')" style="background:none;border:none;color:#a33;cursor:pointer;">Remove</button>
    </div>
  `).join("");
}

// Event Listeners
document.getElementById("menuToggle").onclick = () => document.getElementById("mobileNav").classList.add("open");
document.getElementById("closeNav").onclick = () => document.getElementById("mobileNav").classList.remove("open");
document.querySelectorAll(".nav-link").forEach(link => {
  link.onclick = () => document.getElementById("mobileNav").classList.remove("open");
});

document.getElementById("searchToggle").onclick = () => {
  const drawer = document.getElementById("searchDrawer");
  drawer.classList.toggle("open");
  if (drawer.classList.contains("open")) document.getElementById("searchInput").focus();
};

document.getElementById("searchInput").addEventListener("input", (e) => {
  renderCatalog("All", e.target.value);
  document.getElementById("all-catalog").scrollIntoView({ behavior: "smooth" });
});

document.getElementById("cartToggle").onclick = () => document.getElementById("cartDrawer").classList.add("open");
document.getElementById("closeCart").onclick = () => document.getElementById("cartDrawer").classList.remove("open");

document.querySelectorAll(".filter-pill").forEach(btn => {
  btn.onclick = () => {
    document.querySelectorAll(".filter-pill").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderCatalog(btn.dataset.cat);
  };
});

document.querySelectorAll(".cat-card").forEach(card => {
  card.onclick = () => {
    const cat = card.dataset.filter;
    document.querySelectorAll(".filter-pill").forEach(b => {
      b.classList.toggle("active", b.dataset.cat === cat);
    });
    renderCatalog(cat);
    document.getElementById("all-catalog").scrollIntoView({ behavior: "smooth" });
  };
});

document.getElementById("whatsappOrderBtn").onclick = () => {
  if (!cart.length) return alert("Add items to your bag first.");
  const summary = cart.map(i => `Model ${i.model} (${i.name}) x ${i.qty} = ₹${i.price * i.qty}`).join("%0A");
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  window.open(`https://wa.me/64210000000?text=Hi!%20I%20would%20like%20to%20order:%0A${summary}%0A%0ATotal:%20₹${total}`, "_blank");
};

// Initialize
renderCatalog();
updateCartUI();