import { openDB } from "idb";

const dbPromise = openDB("story-db", 1, {
  upgrade(db) {
    if (!db.objectStoreNames.contains("favorites")) {
      db.createObjectStore("favorites", { keyPath: "id" });
    }
  },
});

export async function saveFavorite(story) {
  const db = await dbPromise;
  await db.put("favorites", story);
}

export async function getFavorites() {
  const db = await dbPromise;
  return db.getAll("favorites");
}

export async function deleteFavorite(id) {
  const db = await dbPromise;
  await db.delete("favorites", id);
}
