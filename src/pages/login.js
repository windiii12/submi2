import { loginUser } from "../api.js";

export function renderLogin(app) {
  app.innerHTML = `
    <section>
      <h1>Login</h1>

      <form id="loginForm">
        <label for="email">Email</label>
        <input id="email" type="email" required />

        <label for="password">Password</label>
        <input id="password" type="password" required />

        <button type="submit">Login</button>
      </form>

      <p>
        Belum punya akun?
        <a href="#/register">Daftar di sini</a>
      </p>

      <p id="loginMsg"></p>
    </section>
  `;

  document.getElementById("loginForm").addEventListener("submit", async (e) => {
    e.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const msg = document.getElementById("loginMsg");

    const data = await loginUser(email, password);

    if (data.error) {
      msg.textContent = data.message;
      msg.style.color = "red";
      return;
    }

    localStorage.setItem("token", data.loginResult.token);
    location.hash = "/home";
  });
}
