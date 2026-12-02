// auth.js — Login simulasi (demo) dan pengelolaan sesi.

const auth = (() => {
  // Kredensial demo — hanya simulasi, bukan autentikasi sungguhan.
  const KREDENSIAL_DEMO = { email: 'demo@festival.id', password: 'festival123' };
  const KUNCI_SESI = 'sesi_festival';

  // Delay buatan untuk mensimulasikan request ke server.
  const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  const buatTokenDummy = () =>
    'dummy-token-' + Math.random().toString(36).slice(2) + '-' + Date.now();

  const login = async (email, password) => {
    await delay(800 + Math.random() * 400); // ~800–1200 ms
    if (
      email.trim().toLowerCase() === KREDENSIAL_DEMO.email &&
      password === KREDENSIAL_DEMO.password
    ) {
      const sesi = {
        email: KREDENSIAL_DEMO.email,
        token: buatTokenDummy(),
        // Token berlaku 1 jam simulasi (3600000 ms).
        kedaluwarsa: Date.now() + 3600000,
      };
      // Menggunakan sessionStorage: data sesi harus hilang saat tab ditutup
      // agar "sesi login" tidak bertahan di luar tab aktif — meniru perilaku
      // session cookie pada aplikasi sungguhan.
      sessionStorage.setItem(KUNCI_SESI, JSON.stringify(sesi));
      return sesi;
    }
    throw new Error('Email atau password salah.');
  };

  const hamilSesi = () => {
    // Menggunakan try/catch: JSON.parse bisa melempar jika data korup
    // atau storage diblokir browser (private mode).
    try {
      const mentah = sessionStorage.getItem(KUNCI_SESI);
      if (!mentah) return null;
      const sesi = JSON.parse(mentah);
      // Cek kedaluwarsa: token demo "tidak berlaku" setelah 1 jam.
      if (Date.now() > sesi.kedaluwarsa) {
        sessionStorage.removeItem(KUNCI_SESI);
        return null;
      }
      return sesi;
    } catch (e) {
      console.error('Gagal membaca sesi:', e);
      return null;
    }
  };

  const logout = () => {
    sessionStorage.removeItem(KUNCI_SESI);
    window.location.href = 'login.html';
  };

  return { login, hamilSesi, logout };
})();
