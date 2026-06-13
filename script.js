const API_URL = "https://raw.githubusercontent.com/lomsadze123/movie-api/refs/heads/main/data.json";
const grid = document.getElementById("seriesGrid");
const searchInput = document.querySelector(".search__input");

let allSeries = [];

async function loadSeries() {
  try {
    const res = await fetch(API_URL);
    const data = await res.json();

    allSeries = data.filter(item => item.category === "TV Series");

    displaySeries(allSeries);

  } catch (err) {
    grid.innerHTML = `<p style="color:#5a698f; font-size:13px;">Couldn't load TV series. Please try again later.</p>`;
    console.error("Failed to load series:", err);
  }
}


function displaySeries(series) {
  grid.innerHTML = series.map(createCard).join("");

  document.querySelectorAll(".card__bookmark").forEach(btn => {
    btn.addEventListener("click", () => {
      btn.classList.toggle("active");
    });
  });
}


function createCard(item) {
  const bookmarkIcon = item.isBookmarked ? "assets/bookmark_1.png" : "assets/bookmark_2.png";
  const activeClass = item.isBookmarked ? "active" : "";

  return `
    <article class="card">
      <div class="card__thumb">
        <img src="${item.thumbnail.regular.medium}" alt="${item.title}" loading="lazy" />
        <div class="card__bookmark ${activeClass}">
          <img src="${bookmarkIcon}" alt="Bookmark" />
        </div>
      </div>

      <div class="card__meta">
        <span>${item.year}</span>
        <span class="dot"></span>

        <span class="category">
          <img src="assets/Shape.png" alt="" />
          ${item.category}
        </span>

        <span class="dot"></span>
        <span>${item.rating}</span>
      </div>

      <h2 class="card__title">${item.title}</h2>
    </article>
  `;
}

searchInput.addEventListener("input", () => {
  const text = searchInput.value.toLowerCase().trim();

  const filtered = allSeries.filter(item =>
    item.title.toLowerCase().includes(text)
  );

  displaySeries(filtered);
});


loadSeries();