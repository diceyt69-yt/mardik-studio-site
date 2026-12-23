const defaultAssets = [
  {
    title: "Cyber Gaming YouTube Banner",
    category: "banner",
    url: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&q=80",
    desc: "2560x1440 YouTube channel art template, neon dark theme."
  },
  {
    title: "Abandoned City Game Location",
    category: "location",
    url: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800&q=80",
    desc: "HD map location reference for gaming thumbnails & edits."
  },
  {
    title: "Glowing Controller PNG Pack",
    category: "png-photo",
    url: "https://images.unsplash.com/photo-1592840496694-26d035b52b48?w=800&q=80",
    desc: "Clean cutout style asset ready for Shorts & video covers."
  },
  {
    title: "Fire Spark Overlay Video",
    category: "png-video",
    url: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800&q=80",
    desc: "Overlay reference clip for transitions and highlights."
  }
];

let assets = JSON.parse(localStorage.getItem("mardik_assets")) || defaultAssets;
let currentFilter = "all";

const catLabels = {
  banner: "Banner",
  location: "Game Location",
  "png-photo": "PNG Photo",
  "png-video": "PNG Video"
};

function setFilter(cat, btn) {
  currentFilter = cat;
  document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  renderAssets();
}

function renderAssets() {
  const grid = document.getElementById("assetGrid");
  if (!grid) return;
  const query = (document.getElementById("searchInput")?.value || "").toLowerCase();

  const filtered = assets.filter((item) => {
    const matchCat = currentFilter === "all" || item.category === currentFilter;
    const matchText =
      item.title.toLowerCase().includes(query) || item.desc.toLowerCase().includes(query);
    return matchCat && matchText;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `<p style="color:#94a3b8; grid-column:1/-1; text-align:center;">Koi asset nahi mila.</p>`;
    return;
  }

  grid.innerHTML = filtered
    .map(
      (item) => `
      <div class="card">
        <div class="thumb">
          <img src="${item.url}" alt="${item.title}" loading="lazy" />
          <span class="cat-tag">${catLabels[item.category] || "Asset"}</span>
          <span class="nocopy-tag">FREE</span>
        </div>
        <div class="card-body">
          <h3>${item.title}</h3>
          <p>${item.desc}</p>
          <a class="dl-btn" href="${item.url}" target="_blank" rel="noopener" download>Download Free</a>
        </div>
      </div>
    `
    )
    .join("");
}

function openModal() {
  document.getElementById("uploadModal").style.display = "flex";
}

function closeModal() {
  document.getElementById("uploadModal").style.display = "none";
}

function addAsset(e) {
  e.preventDefault();
  const newAsset = {
    title: document.getElementById("title").value.trim(),
    category: document.getElementById("category").value,
    url: document.getElementById("url").value.trim(),
    desc: document.getElementById("desc").value.trim() || "Creator asset for YouTube edits."
  };
  assets.unshift(newAsset);
  localStorage.setItem("mardik_assets", JSON.stringify(assets));
  e.target.reset();
  closeModal();
  renderAssets();
}

renderAssets();