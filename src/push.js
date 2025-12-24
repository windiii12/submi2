import { VAPID_PUBLIC_KEY, API_BASE_URL } from "./api.js";

function urlBase64ToUint8Array(base64) {
  const padding = "=".repeat((4 - (base64.length % 4)) % 4);
  const base64Clean = (base64 + padding)
    .replace(/-/g, "+")
    .replace(/_/g, "/");

  const rawData = atob(base64Clean);
  return Uint8Array.from([...rawData].map(c => c.charCodeAt(0)));
}

export async function initPushButton() {
  if (!("serviceWorker" in navigator)) return;

  const btn = document.getElementById("pushBtn");
  const reg = await navigator.serviceWorker.ready;
  let sub = await reg.pushManager.getSubscription();

  btn.textContent = sub ? "Matikan Notifikasi" : "Aktifkan Notifikasi";

  btn.onclick = async () => {
    const token = localStorage.getItem("token");

    if (sub) {
      await fetch(`${API_BASE_URL}/notifications/subscribe`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(sub),
      });

      await sub.unsubscribe();
      sub = null;
      btn.textContent = "Aktifkan Notifikasi";
      return;
    }

    sub = await reg.pushManager.subscribe({
      userVisibleOnly: true,
      applicationServerKey: urlBase64ToUint8Array(VAPID_PUBLIC_KEY),
    });

    await fetch(`${API_BASE_URL}/notifications/subscribe`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(sub),
    });

    btn.textContent = "Matikan Notifikasi";
  };
}
