import { renderHome } from "./pages/home.js";
import { renderAdd } from "./pages/add.js";
import { renderLogin } from "./pages/login.js";
import { renderRegister } from "./pages/register.js";
import { renderFavorite } from "./pages/favorite.js";

const routes = {
  "/": renderHome,
  "/home": renderHome,
  "/add": renderAdd,
  "/favorite": renderFavorite,
  "/login": renderLogin,
  "/register": renderRegister,
};

function router() {
  const app = document.getElementById("app");
  const hash = window.location.hash.replace("#", "") || "/";

  const render = () => {
    const page = routes[hash] || renderHome;
    page(app);
  };

  if (document.startViewTransition) {
    document.startViewTransition(render);
  } else {
    render();
  }
}

window.addEventListener("hashchange", router);
window.addEventListener("load", router);

export default router;
