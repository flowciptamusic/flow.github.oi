const products = [
  { id: 1, name: "Paket Film Pilihan", category: "Film", price: 35000, description: "Akses kumpulan film pilihan selama 30 hari.", icon: "▶" },
  { id: 2, name: "Film Koleksi Premium", category: "Film", price: 50000, description: "Koleksi film premium dengan kualitas terbaik.", icon: "F" },
  { id: 3, name: "Paket Musik Harian", category: "Musik", price: 25000, description: "Nikmati playlist dan musik pilihan setiap hari.", icon: "♫" },
  { id: 4, name: "Playlist Musik Premium", category: "Musik", price: 45000, description: "Akses playlist eksklusif untuk 30 hari.", icon: "♪" },
  { id: 5, name: "Paket Hiburan Lengkap", category: "Film", price: 75000, description: "Paket film dan musik dalam satu pembelian.", icon: "★" },
  { id: 6, name: "Album Musik Favorit", category: "Musik", price: 30000, description: "Album musik pilihan yang bisa dinikmati kapan saja.", icon: "M" }
];

const state = { cart: [], category: "all", search: "" };
const formatter = new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 });
const grid = document.querySelector("#productGrid");

function renderProducts() {
  const filtered = products.filter(product => {
    const matchesCategory = state.category === "all" || product.category === state.category;
    const matchesSearch = product.name.toLowerCase().includes(state.search.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  grid.innerHTML = filtered.length ? filtered.map(product => `
    <article class="card">
      <div class="card-cover ${product.category === "Film" ? "film" : "musik"}">${product.icon}</div>
      <div class="card-body">
        <span class="category">${product.category}</span>
        <h3>${product.name}</h3>
        <p>${product.description}</p>
        <div class="card-foot">
          <span class="price">${formatter.format(product.price)}</span>
          <button class="add-button" type="button" data-id="${product.id}">Tambah</button>
        </div>
      </div>
    </article>
  `).join("") : '<p class="empty">Produk tidak ditemukan.</p>';
}

function renderCart() {
  const items = document.querySelector("#cartItems");
  const count = document.querySelector("#cartCount");
  const total = document.querySelector("#cartTotal");
  count.textContent = state.cart.length;

  if (!state.cart.length) {
    items.innerHTML = '<p class="empty">Keranjang masih kosong.</p>';
  } else {
    items.innerHTML = state.cart.map(item => `
      <div class="cart-item">
        <div><h4>${item.name}</h4><strong>${formatter.format(item.price)}</strong></div>
        <button type="button" data-remove="${item.id}" aria-label="Hapus ${item.name}">Hapus</button>
      </div>
    `).join("");
  }

  const sum = state.cart.reduce((current, item) => current + item.price, 0);
  total.textContent = formatter.format(sum);
}

function openCart() {
  document.querySelector("#cartDrawer").classList.add("open");
  document.querySelector("#cartDrawer").setAttribute("aria-hidden", "false");
  document.querySelector("#overlay").classList.add("show");
}

function closeCart() {
  document.querySelector("#cartDrawer").classList.remove("open");
  document.querySelector("#cartDrawer").setAttribute("aria-hidden", "true");
  document.querySelector("#overlay").classList.remove("show");
}

document.querySelector("#searchInput").addEventListener("input", event => {
  state.search = event.target.value;
  renderProducts();
});

document.querySelector("#categoryFilter").addEventListener("change", event => {
  state.category = event.target.value;
  renderProducts();
});

grid.addEventListener("click", event => {
  const button = event.target.closest("[data-id]");
  if (!button) return;
  const product = products.find(item => item.id === Number(button.dataset.id));
  state.cart.push(product);
  renderCart();
  openCart();
});

document.querySelector("#cartItems").addEventListener("click", event => {
  const button = event.target.closest("[data-remove]");
  if (!button) return;
  const index = state.cart.findIndex(item => item.id === Number(button.dataset.remove));
  if (index >= 0) state.cart.splice(index, 1);
  renderCart();
});

document.querySelector("#cartButton").addEventListener("click", openCart);
document.querySelector("#closeCart").addEventListener("click", closeCart);
document.querySelector("#overlay").addEventListener("click", closeCart);

document.querySelector("#checkoutButton").addEventListener("click", () => {
  if (!state.cart.length) {
    alert("Keranjang masih kosong.");
    return;
  }
  const total = state.cart.reduce((sum, item) => sum + item.price, 0);
  const lines = state.cart.map((item, index) => `${index + 1}. ${item.name} — ${formatter.format(item.price)}`);
  const message = `Halo FlowShop, saya ingin memesan:\n\n${lines.join("\n")}\n\nTotal: ${formatter.format(total)}\n\nMohon informasi pembayaran selanjutnya.`;
  window.open(`https://wa.me/6289531097126?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
});

renderProducts();
renderCart();
