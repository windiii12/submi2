import { getStories } from "../api.js";
import { saveFavorite } from "../indexeddb.js";
import { showStoriesOnMap } from "../map.js";

export async function renderHome(app) {
  const token = localStorage.getItem("token");
  if (!token) return (location.hash = "/login");

  app.innerHTML = `
    <section>
      <h1>Beranda</h1>

      <h2>Peta Cerita</h2>
      <div id="map" class="map-box"></div>

      <h2>Daftar Cerita</h2>
      <div id="storyList"></div>

      <button id="pushBtn">Aktifkan Notifikasi</button>
    </section>
  `;

  const stories = await getStories(token);
  const list = document.getElementById("storyList");

  list.innerHTML = stories.map(s => `
    <article>
      <h3>${s.name}</h3>
      <img src="${s.photoUrl}" alt="Foto ${s.name}">
      <p>${s.description}</p>
      <button data-id="${s.id}" class="fav">❤️ Simpan</button>
    </article>
  `).join("");

  document.querySelectorAll(".fav").forEach(btn => {
    btn.addEventListener("click", () => {
      const story = stories.find(s => s.id === btn.dataset.id);
      saveFavorite(story);
      alert("Disimpan ke Favorite");
    });
  });

  showStoriesOnMap(token, "map");

  import("../push.js").then(m => m.initPushButton());
}
