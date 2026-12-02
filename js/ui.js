// ui.js — Helper render UI global: navigasi dinamis berdasar status login.

const ui = (() => {
  // Navigasi berubah sesuai status login (Login <-> Logout + link Peserta).
  const renderNav = () => {
    const loginSlot = document.getElementById('nav-auth');
    if (!loginSlot) return;
    const sesi = auth.hamilSesi();
    loginSlot.innerHTML = sesi
      ? `
        <a href="peserta.html">Peserta</a>
        <a href="#" id="nav-logout">Logout</a>
      `
      : '<a href="login.html">Login</a>';

    const btnLogout = document.getElementById('nav-logout');
    if (btnLogout) {
      btnLogout.addEventListener('click', (e) => {
        e.preventDefault();
        auth.logout();
      });
    }
  };

  return { renderNav };
})();
