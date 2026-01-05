// Database Menu Duonud
const donutMenu = [
  {
    name: "Classic Glazed",
    category: "classic",
    description: "Donat kentang lembut dengan lapisan gula bening yang manis.",
    price: 8000,
    image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=500&q=80",
  },
  {
    name: "Cokelat Kacang",
    category: "premium",
    description: "Balutan cokelat tebal dengan taburan kacang tanah sangrai.",
    price: 10000,
    image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=500&q=80",
  },
  {
    name: "Matcha Almond",
    category: "premium",
    description: "Glaze matcha premium dengan irisan almond renyah.",
    price: 12000,
    image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=500&q=80",
  },
  {
    name: "Strawberry Frost",
    category: "premium",
    description: "Rasa strawberry yang segar dengan tekstur krim halus.",
    price: 10000,
    image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=500&q=80",
  },
  {
    name: "Tiramisu Bomboloni",
    category: "bomboloni",
    description: "Donat isi krim tiramisu yang melimpah dan taburan kakao.",
    price: 15000,
    image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=500&q=80",
  },
];

const menuContainer = document.getElementById("menuContainer");
const filterBtns = document.querySelectorAll(".filter-btn");

function renderMenu(data) {
  menuContainer.innerHTML = "";
  data.forEach((item) => {
    const card = document.createElement("div");
    card.className = "menu-item";
    card.innerHTML = `
            <img src="${item.image}" alt="${item.name}">
            <div style="padding: 1.5rem">
                <h3>${item.name}</h3>
                <p style="font-size: 0.85rem; color: #777; margin: 10px 0; min-height: 40px;">${
                  item.description
                }</p>
                <p class="price">Rp ${item.price.toLocaleString("id-ID")}</p>
                <button class="btn-order-small" onclick="document.getElementById('order').scrollIntoView()">Pesan</button>
            </div>
        `;
    menuContainer.appendChild(card);
  });
}

// Logika Filter
filterBtns.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    e.target.classList.add("active");

    const category = e.target.dataset.category;
    const filteredData =
      category === "all" ? donutMenu : donutMenu.filter((item) => item.category === category);

    renderMenu(filteredData);
  });
});

// Hamburger Menu
const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("nav-menu");

hamburger.addEventListener("click", () => {
  navMenu.classList.toggle("active");
  // Animasi sederhana hamburger bisa ditambahkan di CSS jika perlu
});

// Tutup menu saat link diklik
document.querySelectorAll(".nav a").forEach((link) => {
  link.addEventListener("click", () => navMenu.classList.remove("active"));
});

// Inisialisasi awal
renderMenu(donutMenu);
