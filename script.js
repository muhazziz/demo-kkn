// Database Produk Duonud
const products = [
  {
    name: "Potato Original",
    price: 8000,
    cat: "classic",
    img: "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=400",
  },
  {
    name: "Matcha Almond",
    price: 12000,
    cat: "premium",
    img: "https://images.unsplash.com/photo-1528975604071-b4dc52a2d18c?w=400",
  },
  {
    name: "Chocolate Lava",
    price: 10000,
    cat: "premium",
    img: "https://images.unsplash.com/photo-1626015567318-7b44585c54c3?w=400",
  },
  {
    name: "Snow Powder",
    price: 8000,
    cat: "classic",
    img: "https://images.unsplash.com/photo-1527515842128-89c177389846?w=400",
  },
  {
    name: "Strawberry Frosted",
    price: 10000,
    cat: "premium",
    img: "https://images.unsplash.com/photo-1631206752344-7ca07d62719a?w=400",
  },
  {
    name: "Cheese Delight",
    price: 12000,
    cat: "premium",
    img: "https://images.unsplash.com/photo-1596151163125-9a419d854198?w=400",
  },
];

const productGrid = document.getElementById("productGrid");
const filterBtns = document.querySelectorAll(".filter-btn");

// Render Produk ke Grid
function renderKatalog(filterValue = "all") {
  productGrid.innerHTML = "";
  const filtered = filterValue === "all" ? products : products.filter((p) => p.cat === filterValue);

  filtered.forEach((p) => {
    const item = `
            <article class="product-card">
                <img src="${p.img}" alt="${p.name}">
                <h3>${p.name}</h3>
                <span class="price-tag">Rp ${p.price.toLocaleString("id-ID")}</span>
                <button class="btn-buy" onclick="pesanWa('${p.name}')">Pesan via WhatsApp</button>
            </article>
        `;
    productGrid.innerHTML += item;
  });
}

// Integrasi Pesanan WhatsApp
function pesanWa(namaProduk) {
  const waNumber = "6283895742866";
  const pesan = encodeURIComponent(
    `Halo Duonud, saya tertarik memesan ${namaProduk}. Mohon info selanjutnya.`
  );
  window.open(`https://wa.me/${waNumber}?text=${pesan}`, "_blank");
}

// Logika Filter Katalog
filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelector(".filter-btn.active").classList.remove("active");
    btn.classList.add("active");
    renderKatalog(btn.dataset.filter);
  });
});

// Scroll Header Effect
window.addEventListener("scroll", () => {
  const header = document.getElementById("header");
  header.classList.toggle("scrolled", window.scrollY > 60);
});

// Mobile Menu Toggle
const hamburger = document.getElementById("hamburger");
const nav = document.getElementById("nav-menu");

hamburger.addEventListener("click", () => {
  nav.classList.toggle("active");
});

// Accordion Logic (Single Open)
const faqs = document.querySelectorAll(".faq-item");
faqs.forEach((faq) => {
  faq.addEventListener("click", () => {
    faqs.forEach((item) => {
      if (item !== faq) item.removeAttribute("open");
    });
  });
});

// Tutup Navigasi Mobile saat Klik Link
document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => nav.classList.remove("active"));
});

// Inisialisasi Awal
renderKatalog();
