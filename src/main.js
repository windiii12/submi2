import "leaflet/dist/leaflet.css";
import router from "./router.js";
import { VAPID_PUBLIC_KEY } from "./api";

/* REGISTER SERVICE WORKER */
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("/service-worker.js");
}

document.getElementById("logoutBtn")?.addEventListener("click", () => {
  localStorage.removeItem("token");
  location.hash = "/login";
});


/* ROUTER */
router();
