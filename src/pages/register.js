import { registerUser } from "../api.js";

export function renderRegister(app) {
  app.innerHTML = `
    <section>
      <h1>Register</h1>

      <form id="registerForm">
        <label for="name">Nama</label>
        <input id="name" required />

        <label for="email">Email</label>
        <input id="email" type="email" required />

        <label for="password">Password</label>
        <input id="password" type="password" required />

        <button type="submit">Daftar</button>
      </form>

      <p>
        Sudah punya akun?
        <a href="#/login">Login</a>
      </p>

      <p id="registerMsg"></p>
    </section>
  `;

  document.getElementById("registerForm").addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const msg = document.getElementById("registerMsg");

    const res = await registerUser(name, email, password);

    if (res.error) {
      msg.textContent = res.message;
      msg.style.color = "red";
      return;
    }

    alert("Register berhasil, silakan login");
    location.hash = "/login";
  });
}



