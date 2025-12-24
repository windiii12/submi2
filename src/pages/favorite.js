import { getFavorites, deleteFavorite } from "../indexeddb.js";

export async function renderFavorite(app) {
  const token = localStorage.getItem("token");
  if (!token) return (location.hash = "/login");

  app.innerHTML = `
    <section>
      <h1>Favorite Story</h1>

      <div id="favoriteList"></div>

      <p>
        <a href="#/home">← Kembali ke Home</a>
      </p>
    </section>
  `;

  const list = document.getElementById("favoriteList");
  const favorites = await getFavorites();

  if (favorites.length === 0) {
    list.innerHTML = `<p>Belum ada story favorit.</p>`;
    return;
  }

  list.innerHTML = favorites
    .map(
      (s) => `
      <article>
        <h3>${s.name}</h3>
        <img src="${s.photoUrl}" alt="Foto ${s.name}">
        <p>${s.description}</p>
        <button data-id="${s.id}" class="delete">🗑 Hapus</button>
      </article>
    `
    )
    .join("");

  document.querySelectorAll(".delete").forEach((btn) => {
    btn.addEventListener("click", async () => {
      await deleteFavorite(btn.dataset.id);
      renderFavorite(app); // refresh
    });
  });
}
