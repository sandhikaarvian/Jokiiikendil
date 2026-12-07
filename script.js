
const app = document.getElementById("app");
const nav = document.getElementById("navigation");
const menuToggle = document.getElementById("menuToggle");

// ==============================
// DATA GAME
// ==============================
const games = [
  { name: "Mobile Legends", image: "ml.jpeg" },
  { name: "Free Fire", image: "ff.jpg" },
  { name: "PUBG Mobile", image: "pubg.jpg" },
  { name: "Honor of Kings", image: "hok.jpg" },
  { name: "Genshin Impact", image: "gi.jpeg" },
  { name: "Valorant", image: "valo.jpg" },
  { name: "Call of Duty Mobile", image: "codm.webp" },
  { name: "Roblox", image: "roblox.jpg" }
];

const products = [
  { name: "Weekly Diamond Pass (WDP)", price: 28367 },
  { name: "Starlight Biasa (305 DM)", price: 92899 },
  { name: "Twilight Pass", price: 146009 },
  { name: "Starlight Premium (750 DM)", price: 222899 },
  { name: "86 Diamonds (78+8)", price: 22307 },
  { name: "172 Diamonds (156+16)", price: 44260 },
  { name: "257 Diamonds (234+23)", price: 66542 },
  { name: "706 Diamonds (625+81)", price: 177355 },
  { name: "1.412 Diamonds (1250+162)", price: 353089 },
  { name: "2.195 Diamonds (1860+335)", price: 526881 }
];

const gameProducts = {
  "Free Fire": [
    { name: "50 Diamonds", price: 7500 },
    { name: "70 Diamonds", price: 10000 },
    { name: "100 Diamonds", price: 14500 },
    { name: "140 Diamonds", price: 19500 },
    { name: "355 Diamonds", price: 50000 },
    { name: "720 Diamonds", price: 96500 },
    { name: "1.450 Diamonds", price: 192500 },
    { name: "2.180 Diamonds", price: 289000 },
    { name: "Membership Mingguan", price: 28500 },
    { name: "Membership Bulanan", price: 87500 }
  ],
  "PUBG Mobile": [
    { name: "60 UC", price: 14500 },
    { name: "325 UC", price: 71500 },
    { name: "660 UC", price: 142500 },
    { name: "1.800 UC", price: 355000 },
    { name: "3.850 UC", price: 709000 },
    { name: "8.100 UC", price: 1399000 }
  ],
  "Honor of Kings": [
    { name: "Paket kecil (mulai)", price: 15200 },
    { name: "Paket menengah", price: 30000 },
    { name: "Paket 2x menengah", price: 60000 },
    { name: "Paket besar", price: 100000 }
  ],
  "Genshin Impact": [
    { name: "60 Genesis Crystals", price: 14500 },
    { name: "330 Genesis Crystals", price: 71500 },
    { name: "1.090 Genesis Crystals", price: 229000 },
    { name: "2.240 Genesis Crystals", price: 459000 },
    { name: "3.880 Genesis Crystals", price: 775000 },
    { name: "8.080 Genesis Crystals", price: 1549000 },
    { name: "Blessing of the Welkin Moon", price: 75000 }
  ],
  "Valorant": [
    { name: "Paket VP terkecil (referensi)", price: 55000 },
    { name: "Paket VP menengah", price: 110000 },
    { name: "Paket VP besar", price: 220000 },
    { name: "Paket VP ekstra", price: 550000 }
  ],
  "Call of Duty Mobile": [
    { name: "CP paket kecil (referensi)", price: 9000 },
    { name: "CP paket menengah", price: 25000 },
    { name: "CP paket besar", price: 75000 },
    { name: "CP paket ekstra", price: 150000 }
  ],
  "Roblox": [
    { name: "Roblox Voucher (mulai)", price: 46000 },
    { name: "Roblox Voucher menengah", price: 92000 },
    { name: "Roblox Voucher besar", price: 184000 }
  ]
};

function getProductsForGame(game) {
  return game === "Mobile Legends"
    ? products
    : (gameProducts[game] || []);
}

// ==============================
// DATA JOKI
// ==============================
const starPrices = [
  { name: "Master", price: 3999 },
  { name: "Grandmaster", price: 4999 },
  { name: "Epic", price: 7089 },
  { name: "Legend", price: 8089 },
  { name: "Mythic", price: 17089 },
  { name: "Mythic Honor", price: 19089 },
  { name: "Mythic Glory", price: 25089 },
  { name: "Mythic Immortal", price: 27589 }
];

const bulkServices = [
  { name: "Grandmaster V → Epic V", price: 125000 },
  { name: "Epic V → Legend V", price: 175089 },
  { name: "Legend V → Mythic", price: 200089 },
  { name: "Open Grading Mythic (Auto Star 15)", price: 170089 },
  { name: "Mythic Grading → Honor (25 Star)", price: 340089 },
  { name: "Mythic Grading → Glory (50 Star)", price: 815089 }
];

let selectedGame = "Mobile Legends";
let selectedProduct = 0;
let selectedBulk = 0;

// ==============================
// FUNGSI BANTUAN
// ==============================
function rupiah(number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0
  }).format(Number(number) || 0);
}

function safe(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[char]);
}

function heading(title, description, note = "") {
  return `
    <div class="page-heading">
      <div class="eyebrow">JOKIKENDIL STORE</div>
      <h1>${title}</h1>
      <p>${description}</p>
      ${note ? `<p class="heading-note">${note}</p>` : ""}
    </div>
  `;
}

// ==============================
// METODE PEMBAYARAN
// ==============================
function paymentOptions(groupName) {
  const methods = [
    { name: "QRIS", image: "images/payment/qris.png" },
    { name: "DANA", image: "images/payment/dana.png" },
    { name: "GoPay", image: "images/payment/gopay.png" },
    { name: "OVO", image: "images/payment/ovo.png" },
    { name: "Transfer Bank", image: "images/payment/bank.png" }
  ];

  return `
    <div class="payment-list">
      ${methods.map((method, index) => `
        <label class="payment-option">
          <input
            type="radio"
            name="${groupName}"
            value="${method.name}"
            ${index === 0 ? "checked" : ""}
            required
          >
          <img
            src="${method.image}"
            alt="Logo ${method.name}"
            onerror="this.style.display='none'"
          >
          <span>${method.name}</span>
        </label>
      `).join("")}
    </div>
  `;
}

// ==============================
// PENYIMPANAN TRANSAKSI
// ==============================
function getOrders() {
  try {
    const data = JSON.parse(localStorage.getItem("jkOrders") || "[]");
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

function saveOrder(order) {
  try {
    const orders = getOrders();
    orders.unshift(order);
    localStorage.setItem("jkOrders", JSON.stringify(orders));
  } catch (error) {
    alert("Pesanan tidak dapat disimpan di browser.");
  }
}

function createInvoice() {
  return "JK" + Date.now().toString().slice(-8);
}

// ==============================
// NAVIGASI
// ==============================
function navigate(page) {
  const allowed = ["home", "topup", "joki", "transaksi", "artikel"];

  if (!allowed.includes(page)) page = "home";

  if (location.hash !== "#" + page) {
    history.pushState({ page }, "", "#" + page);
  }

  renderPage(page);
}

function renderPage(page) {
  nav.querySelectorAll("[data-page]").forEach(link => {
    const active = link.dataset.page === page;
    link.classList.toggle("active", active);

    if (active) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });

  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");

  if (page === "topup") renderTopup();
  else if (page === "joki") renderJoki();
  else if (page === "transaksi") renderTransaksi();
  else if (page === "artikel") renderArtikel();
  else renderHome();

  window.scrollTo({ top: 0, behavior: "auto" });
}

// ==============================
// KARTU GAME
// ==============================
function gameCards(list = games) {
  return list.map(game => `
    <article class="game-card">
      <div class="game-cover">
        <img src="${game.image}" alt="${safe(game.name)}">
      </div>
      <h3>${safe(game.name)}</h3>
      <p>Top up game dengan mudah.</p>
      <button class="btn btn-primary" data-game="${safe(game.name)}">
        Top Up
      </button>
    </article>
  `).join("");
}

// ==============================
// HALAMAN BERANDA
// ==============================
function renderHome() {
  app.innerHTML = `
    <section class="hero">
      <div>
        <span class="hero-label">TOP UP GAME & JOKI RANK</span>
        <h1>Mainkan Game Favoritmu, <span>Naikkan Rank-mu.</span></h1>
        <p>
          Top up game dan pilih layanan joki rank sesuai kebutuhanmu.
          Praktis, simpel, dan nyaman dalam satu tempat.
        </p>
        <button class="btn btn-primary" data-go="topup">Cari Game →</button>
        <button class="btn btn-light" data-go="joki">Layanan Joki</button>
      </div>

      <div class="hero-art">
        <div>
          <div class="big-bolt">⚡</div>
          <p>JOKIKENDIL GAMING STORE</p>
        </div>
      </div>
    </section>

    <div class="search-box">
      <input id="gameSearch" placeholder="Cari game favoritmu...">
      <button id="searchButton">Cari</button>
    </div>

    <div class="section-heading">
      <div>
        <h2>Game Populer</h2>
        <p>Pilih game untuk melihat pilihan top up.</p>
      </div>
      <a href="#topup" class="text-link" data-go="topup">Lihat Semua →</a>
    </div>

    <section class="game-grid" id="homeGames">
      ${gameCards()}
    </section>

    <div class="section-heading">
      <div>
        <h2>Layanan Joki Rank</h2>
        <p>Pilih layanan joki Mobile Legends sesuai kebutuhanmu.</p>
      </div>
      <a href="#joki" class="text-link" data-go="joki">Lihat Layanan →</a>
    </div>

    <section class="service-grid">
      <article class="service-card">
        <div class="service-icon">⭐</div>
        <h3>Joki Per Bintang</h3>
        <p>Harga mulai Rp 3.999 per bintang sesuai rank.</p>
        <button class="btn btn-primary" data-go="joki">Pilih Layanan</button>
      </article>

      <article class="service-card">
        <div class="service-icon">🏆</div>
        <h3>Joki Borongan</h3>
        <p>Pilih target rank dengan harga paket yang tersedia.</p>
        <button class="btn btn-primary" data-go="joki">Lihat Paket</button>
      </article>

      <article class="service-card">
        <div class="service-icon">🧾</div>
        <h3>Cek Transaksi</h3>
        <p>Periksa pesanan menggunakan nomor invoice.</p>
        <button class="btn btn-primary" data-go="transaksi">Cek Invoice</button>
      </article>
    </section>
  `;

  const searchInput = document.getElementById("gameSearch");
  const searchButton = document.getElementById("searchButton");

  function filterGames() {
    const keyword = searchInput.value.toLowerCase().trim();

    const filtered = games.filter(game =>
      game.name.toLowerCase().includes(keyword)
    );

    document.getElementById("homeGames").innerHTML = filtered.length
      ? gameCards(filtered)
      : `<div class="empty-state">Game tidak ditemukan.</div>`;
  }

  searchButton.addEventListener("click", filterGames);
  searchInput.addEventListener("input", filterGames);
}

// ==============================
// HALAMAN TOP UP
// ==============================
function renderTopup() {
  selectedProduct = 0;
  let currentProducts = getProductsForGame(selectedGame);

  app.innerHTML = `
    ${heading(
      "Top Up " + safe(selectedGame),
      "Pilih nominal atau item sesuai kebutuhanmu."
    )}

    <div class="content-layout">
      <section class="panel">
        <h2>Detail Pesanan</h2>
        <p class="panel-description">Masukkan ID akun game dengan benar.</p>

        <form class="form-grid" id="topupForm">
          <div>
            <label for="game">Pilih Game</label>
            <select id="game">
              ${games.map(game => `
                <option value="${safe(game.name)}"
                  ${game.name === selectedGame ? "selected" : ""}>
                  ${safe(game.name)}
                </option>
              `).join("")}
            </select>
          </div>

          <div>
            <label for="playerId">User ID</label>
            <input id="playerId" required placeholder="Masukkan User ID">
          </div>

          <div>
            <label for="serverId">Server / Zone ID</label>
            <input id="serverId" required placeholder="Contoh: 1234">
          </div>

          <div>
            <label for="phone">Nomor WhatsApp</label>
            <input id="phone" type="tel" required placeholder="08xxxxxxxxxx">
          </div>

          <div>
            <label>Metode Pembayaran</label>
            ${paymentOptions("paymentTopup")}
          </div>

          <button class="btn btn-primary" type="submit">Buat Pesanan</button>
        </form>

        <div id="topupResult"></div>
      </section>

      <section class="panel">
        <h2>Pilih Diamond & Item</h2>
        <p class="panel-description" id="productDescription">
          Pilih produk ${safe(selectedGame)} yang ingin kamu beli.
        </p>

        <div class="package-grid" id="packageGrid">
          ${currentProducts.map((item, index) => `
            <button type="button"
              class="package-option ${index === 0 ? "selected" : ""}"
              data-product="${index}">
              <strong>${safe(item.name)}</strong>
              <span>${rupiah(item.price)}</span>
            </button>
          `).join("")}
        </div>

        <div class="notice">
          <strong>Total Pembayaran</strong>
          <h2 id="totalPrice">${rupiah(currentProducts[0].price)}</h2>
          <p class="muted">
            Harga game selain Mobile Legends merupakan referensi awal
            untuk simulasi website, bukan harga real-time.
          </p>
        </div>
      </section>
    </div>
  `;

  document.getElementById("game").addEventListener("change", event => {
    selectedGame = event.target.value;
    selectedProduct = 0;
    currentProducts = getProductsForGame(selectedGame);

    document.querySelector(".page-heading h1").textContent =
      "Top Up " + selectedGame;

    document.getElementById("productDescription").textContent =
      "Pilih produk " + selectedGame + " yang ingin kamu beli.";

    renderProductButtons();
  });

  function renderProductButtons() {
    document.getElementById("packageGrid").innerHTML =
      currentProducts.map((item, index) => `
        <button type="button"
          class="package-option ${index === selectedProduct ? "selected" : ""}"
          data-product="${index}">
          <strong>${safe(item.name)}</strong>
          <span>${rupiah(item.price)}</span>
        </button>
      `).join("");

    document.getElementById("totalPrice").textContent =
      rupiah(currentProducts[selectedProduct].price);

    document.querySelectorAll("[data-product]").forEach(button => {
      button.addEventListener("click", () => {
        selectedProduct = Number(button.dataset.product);
        renderProductButtons();
      });
    });
  }

  renderProductButtons();

  document.getElementById("topupForm").addEventListener("submit", event => {
    event.preventDefault();

    const chosenProduct = currentProducts[selectedProduct];
    const payment = document.querySelector(
      'input[name="paymentTopup"]:checked'
    );

    const order = {
      invoice: createInvoice(),
      type: "Top Up",
      game: document.getElementById("game").value,
      playerId: document.getElementById("playerId").value.trim(),
      serverId: document.getElementById("serverId").value.trim(),
      phone: document.getElementById("phone").value.trim(),
      paymentMethod: payment ? payment.value : "QRIS",
      packageName: chosenProduct.name,
      price: chosenProduct.price,
      status: "Menunggu konfirmasi"
    };

    saveOrder(order);

    document.getElementById("topupResult").innerHTML = `
      <div class="result">
        <h3>Pesanan Berhasil Dibuat</h3>
        <p>Invoice: <strong>${safe(order.invoice)}</strong></p>
        <p>Game: ${safe(order.game)}</p>
        <p>User ID: ${safe(order.playerId)} (${safe(order.serverId)})</p>
        <p>Produk: ${safe(order.packageName)}</p>
        <p>Total: <strong>${rupiah(order.price)}</strong></p>
        <p>Metode Pembayaran: ${safe(order.paymentMethod)}</p>
        <p>Status: <strong>${safe(order.status)}</strong></p>
        <p class="muted">Pesanan ini masih berupa simulasi website.</p>
        <button class="btn btn-primary" data-go="transaksi">Cek Transaksi</button>
      </div>
    `;
  });
}

// ==============================
// HALAMAN JOKI RANK
// ==============================
function renderJoki() {
  app.innerHTML = `
    ${heading(
      "Joki Rank Mobile Legends",
      "Pilih layanan joki per bintang atau paket borongan.",
      "NOTED: Kita hanya melayani joki rank Mobile Legends saja."
    )}

    <section class="panel">
      <h2>Daftar Harga Joki Per Bintang</h2>
      <p class="panel-description">
        Harga dihitung berdasarkan rank yang dipilih dan jumlah bintang.
      </p>

      <div class="price-list">
        ${starPrices.map(item => `
          <div class="price-row">
            <span>${safe(item.name)}</span>
            <strong>${rupiah(item.price)} / bintang</strong>
          </div>
        `).join("")}
      </div>
    </section>

    <div class="content-layout" style="margin-top:22px">
      <section class="panel">
        <h2>Hitung Harga Joki</h2>
        <p class="panel-description">
          Pilih rank, lalu masukkan jumlah bintang yang ingin dinaikkan.
        </p>

        <form class="form-grid" id="starForm">
          <div>
            <label for="starRank">Rank Saat Ini</label>
            <select id="starRank">
              ${starPrices.map(item => `
                <option value="${safe(item.name)}">${safe(item.name)}</option>
              `).join("")}
            </select>
          </div>

          <div>
            <label for="starCount">Jumlah Bintang</label>
            <input id="starCount" type="number" min="1" max="100" value="1" required>
          </div>

          <div class="notice">
            <strong>Estimasi Total</strong>
            <h2 id="starTotal">${rupiah(starPrices[0].price)}</h2>
            <p class="muted">Harga per bintang × jumlah bintang.</p>
          </div>

          <div>
            <label>Metode Pembayaran</label>
            ${paymentOptions("paymentStar")}
          </div>

          <button class="btn btn-primary" type="submit">
            Pesan Joki Per Bintang
          </button>
        </form>

        <div id="starResult"></div>
      </section>

      <section class="panel">
        <h2>Paket Joki Borongan</h2>
        <p class="panel-description">
          Pilih paket berdasarkan target rank yang tersedia.
        </p>

        <form class="form-grid" id="bulkForm">
          <div>
            <label for="bulkService">Pilih Paket</label>
            <select id="bulkService">
              ${bulkServices.map((item, index) => `
                <option value="${index}">
                  ${safe(item.name)} — ${rupiah(item.price)}
                </option>
              `).join("")}
            </select>
          </div>

          <div class="notice">
            <strong>Harga Paket</strong>
            <h2 id="bulkTotal">${rupiah(bulkServices[0].price)}</h2>
          </div>

          <div>
            <label for="bulkPhone">Nomor WhatsApp</label>
            <input id="bulkPhone" type="tel" required placeholder="08xxxxxxxxxx">
          </div>

          <div>
            <label>Metode Pembayaran</label>
            ${paymentOptions("paymentBulk")}
          </div>

          <button class="btn btn-primary" type="submit">
            Pesan Joki Borongan
          </button>
        </form>

        <div id="bulkResult"></div>
      </section>
    </div>
  `;

  const rankSelect = document.getElementById("starRank");
  const starCount = document.getElementById("starCount");

  function calculateStar() {
    const rank = starPrices.find(item => item.name === rankSelect.value);
    const count = Math.max(1, Number(starCount.value) || 1);
    document.getElementById("starTotal").textContent =
      rupiah(rank.price * count);
  }

  rankSelect.addEventListener("change", calculateStar);
  starCount.addEventListener("input", calculateStar);
  calculateStar();

  document.getElementById("starForm").addEventListener("submit", event => {
    event.preventDefault();

    const rank = starPrices.find(item => item.name === rankSelect.value);
    const count = Number(starCount.value);

    if (!Number.isInteger(count) || count < 1 || count > 100) {
      alert("Jumlah bintang harus antara 1 sampai 100.");
      return;
    }

    const payment = document.querySelector(
      'input[name="paymentStar"]:checked'
    );

    const order = {
      invoice: createInvoice(),
      type: "Joki Per Bintang",
      game: "Mobile Legends",
      service: rank.name + " - " + count + " bintang",
      price: rank.price * count,
      paymentMethod: payment ? payment.value : "QRIS",
      status: "Menunggu konfirmasi"
    };

    saveOrder(order);

    document.getElementById("starResult").innerHTML = `
      <div class="result">
        <h3>Pesanan Joki Dibuat</h3>
        <p>Invoice: <strong>${safe(order.invoice)}</strong></p>
        <p>Layanan: ${safe(order.service)}</p>
        <p>Total: <strong>${rupiah(order.price)}</strong></p>
        <p>Metode Pembayaran: ${safe(order.paymentMethod)}</p>
        <p>Status: ${safe(order.status)}</p>
        <p class="muted">Pesanan masih berupa simulasi.</p>
        <button class="btn btn-primary" data-go="transaksi">Cek Transaksi</button>
      </div>
    `;
  });

  const bulkSelect = document.getElementById("bulkService");

  bulkSelect.addEventListener("change", () => {
    selectedBulk = Number(bulkSelect.value);
    document.getElementById("bulkTotal").textContent =
      rupiah(bulkServices[selectedBulk].price);
  });

  document.getElementById("bulkForm").addEventListener("submit", event => {
    event.preventDefault();

    selectedBulk = Number(bulkSelect.value);
    const service = bulkServices[selectedBulk];
    const payment = document.querySelector(
      'input[name="paymentBulk"]:checked'
    );

    const order = {
      invoice: createInvoice(),
      type: "Joki Borongan",
      game: "Mobile Legends",
      service: service.name,
      price: service.price,
      phone: document.getElementById("bulkPhone").value.trim(),
      paymentMethod: payment ? payment.value : "QRIS",
      status: "Menunggu konfirmasi"
    };

    saveOrder(order);

    document.getElementById("bulkResult").innerHTML = `
      <div class="result">
        <h3>Pesanan Joki Dibuat</h3>
        <p>Invoice: <strong>${safe(order.invoice)}</strong></p>
        <p>Paket: ${safe(order.service)}</p>
        <p>Total: <strong>${rupiah(order.price)}</strong></p>
        <p>Metode Pembayaran: ${safe(order.paymentMethod)}</p>
        <p>Status: ${safe(order.status)}</p>
        <p class="muted">Pesanan masih berupa simulasi.</p>
        <button class="btn btn-primary" data-go="transaksi">Cek Transaksi</button>
      </div>
    `;
  });
}

// ==============================
// HALAMAN CEK TRANSAKSI
// DASHBOARD + DAFTAR PESANAN
// ==============================
function renderTransaksi() {
  const orders = getOrders();

  const totalOrders = orders.length;
  const pendingOrders = orders.filter(order =>
    order.status === "Menunggu konfirmasi"
  ).length;
  const completedOrders = orders.filter(order =>
    order.status === "Selesai"
  ).length;

  app.innerHTML = `
    ${heading(
      "Cek Transaksi",
      "Pantau status dan periksa seluruh pesanan Top Up maupun Joki Rank."
    )}

    <section class="dashboard-orders">
      <article class="dashboard-card">
        <div class="dashboard-icon">📦</div>
        <div>
          <p>Total Pesanan</p>
          <h2>${totalOrders}</h2>
        </div>
      </article>

      <article class="dashboard-card">
        <div class="dashboard-icon">⏳</div>
        <div>
          <p>Menunggu Konfirmasi</p>
          <h2>${pendingOrders}</h2>
        </div>
      </article>

      <article class="dashboard-card">
        <div class="dashboard-icon">✅</div>
        <div>
          <p>Pesanan Selesai</p>
          <h2>${completedOrders}</h2>
        </div>
      </article>
    </section>

    <section class="panel transaction-search">
      <h2>Periksa Pesanan</h2>
      <p class="panel-description">
        Masukkan nomor invoice untuk melihat detail transaksi.
      </p>

      <form class="form-grid" id="checkForm">
        <div>
          <label for="invoice">Nomor Invoice</label>
          <input id="invoice" required placeholder="Contoh: JK12345678">
        </div>
        <button class="btn btn-primary" type="submit">Cari Transaksi</button>
      </form>

      <div id="checkResult"></div>
    </section>

    <section class="panel order-list-panel">
      <div class="order-list-heading">
        <div>
          <h2>Daftar Pesanan</h2>
          <p class="panel-description">
            Riwayat semua transaksi yang dibuat dari browser ini.
          </p>
        </div>
        <span class="order-count">${totalOrders} Pesanan</span>
      </div>

      <div class="order-list">
        ${orders.length ? orders.map(order => `
          <article class="order-item">
            <div class="order-item-info">
              <strong>${safe(order.invoice)}</strong>
              <span>${safe(order.type)}</span>
              <small>${safe(order.game || "Mobile Legends")}</small>
            </div>

            <div class="order-item-price">
              <strong>${rupiah(order.price)}</strong>
              <span class="order-status ${
                order.status === "Selesai" ? "status-success" : "status-pending"
              }">
                ${safe(order.status || "Belum ada status")}
              </span>
            </div>

            <button
              type="button"
              class="btn btn-light order-detail-btn"
              data-invoice="${safe(order.invoice)}">
              Detail
            </button>
          </article>
        `).join("") : `
          <div class="empty-state">
            <div class="empty-state-icon">🧾</div>
            <h3>Belum Ada Pesanan</h3>
            <p>Pesanan yang kamu buat akan muncul di sini.</p>
          </div>
        `}
      </div>
    </section>

    <p class="muted transaction-note">
      Data transaksi tersimpan di localStorage browser ini.
      Website masih menggunakan sistem simulasi.
    </p>
  `;

  function showOrderDetail(order) {
    const result = document.getElementById("checkResult");

    if (!order) {
      result.innerHTML = `
        <div class="result result-error">
          Invoice tidak ditemukan. Periksa kembali nomor yang dimasukkan.
        </div>
      `;
      return;
    }

    result.innerHTML = `
      <div class="result">
        <h3>Detail Pesanan</h3>
        <p>Invoice: <strong>${safe(order.invoice)}</strong></p>
        <p>Jenis: ${safe(order.type)}</p>
        <p>Game: ${safe(order.game || "Mobile Legends")}</p>
        ${order.playerId ? `<p>User ID: ${safe(order.playerId)}</p>` : ""}
        ${order.serverId ? `<p>Server ID: ${safe(order.serverId)}</p>` : ""}
        ${order.packageName ? `<p>Produk: ${safe(order.packageName)}</p>` : ""}
        ${order.service ? `<p>Layanan: ${safe(order.service)}</p>` : ""}
        ${order.phone ? `<p>Nomor WhatsApp: ${safe(order.phone)}</p>` : ""}
        <p>Harga: <strong>${rupiah(order.price)}</strong></p>
        ${order.paymentMethod ? `<p>Metode Pembayaran: ${safe(order.paymentMethod)}</p>` : ""}
        <p>Status: <strong>${safe(order.status || "Belum ada status")}</strong></p>
      </div>
    `;
  }

  document.getElementById("checkForm").addEventListener("submit", event => {
    event.preventDefault();

    const invoice = document.getElementById("invoice")
      .value.trim().toUpperCase();

    const order = getOrders().find(item =>
      String(item.invoice || "").toUpperCase() === invoice
    );

    showOrderDetail(order);
  });

  document.querySelectorAll("[data-invoice]").forEach(button => {
    button.addEventListener("click", () => {
      const invoice = button.dataset.invoice;
      const order = getOrders().find(item => item.invoice === invoice);

      document.getElementById("invoice").value = invoice;
      showOrderDetail(order);

      document.getElementById("checkResult").scrollIntoView({
        behavior: "smooth",
        block: "center"
      });
    });
  });
}

// ==============================
// HALAMAN ARTIKEL
// ==============================
function renderArtikel() {
  const articles = [
    {
      icon: "💎",
      title: "Tips Top Up Game",
      description: "Periksa ID pemain dan nominal sebelum membuat pesanan.",
      content: "Pastikan game dan ID pemain sudah benar. Periksa juga nominal dan informasi penyedia sebelum melakukan pembayaran."
    },
    {
      icon: "🏆",
      title: "Tips Push Rank",
      description: "Tingkatkan permainan dengan strategi yang konsisten.",
      content: "Pahami karakter atau role yang digunakan, berkomunikasi dengan tim, dan evaluasi permainan untuk memperbaiki strategi."
    },
    {
      icon: "🔐",
      title: "Keamanan Akun",
      description: "Jaga data akun saat menggunakan layanan game.",
      content: "Jangan membagikan kata sandi atau kode OTP. Gunakan layanan yang tepercaya dan baca ketentuan sebelum memesan."
    }
  ];

  app.innerHTML = `
    ${heading(
      "Artikel Game",
      "Informasi dan tips seputar top up, game, dan joki rank."
    )}

    <section class="article-grid">
      ${articles.map(article => `
        <article class="article-card">
          <div class="article-icon">${article.icon}</div>
          <h3>${article.title}</h3>
          <p>${article.description}</p>
          <details>
            <summary class="text-link">Baca Selengkapnya</summary>
            <p style="margin-top:12px">${article.content}</p>
          </details>
        </article>
      `).join("")}
    </section>
  `;
}

// ==============================
// EVENT NAVIGASI
// ==============================
document.addEventListener("click", event => {
  const goButton = event.target.closest("[data-go]");
  const gameButton = event.target.closest("[data-game]");

  if (goButton) {
    event.preventDefault();
    navigate(goButton.dataset.go);
  }

  if (gameButton) {
    selectedGame = gameButton.dataset.game;
    navigate("topup");
  }
});

nav.addEventListener("click", event => {
  const link = event.target.closest("[data-page]");
  if (!link) return;

  event.preventDefault();
  navigate(link.dataset.page);
});

menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

window.addEventListener("popstate", () => {
  renderPage(location.hash.slice(1) || "home");
});

// TAMPILKAN HALAMAN PERTAMA
renderPage(location.hash.slice(1) || "home");
