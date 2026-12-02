// storage.js — Penyimpanan data pendaftaran (localStorage).

const storage = (() => {
  const KUNCI_DAFTAR = 'pendaftar_festival';

  const bacaPendaftar = () => {
    // localStorage dipilih untuk data pendaftaran karena data harus
    // bertahan setelah browser ditutup (berbeda dengan sesi login
    // yang memakai sessionStorage agar hilang saat tab ditutup).
    // try/catch: JSON.parse melempar jika data korup; akses storage
    // bisa gagal jika storage penuh atau diblokir browser.
    try {
      const mentah = localStorage.getItem(KUNCI_DAFTAR);
      if (!mentah) return [];
      const data = JSON.parse(mentah);
      return Array.isArray(data) ? data : [];
    } catch (e) {
      console.error('Gagal membaca pendaftar:', e);
      return [];
    }
  };

  const simpanPendaftar = (data) => {
    try {
      localStorage.setItem(KUNCI_DAFTAR, JSON.stringify(data));
      return true;
    } catch (e) {
      console.error('Gagal menyimpan pendaftar:', e);
      return false;
    }
  };

  const tambahPendaftar = (pendaftarBaru) => {
    const data = bacaPendaftar();
    const dataBaru = [...data, pendaftarBaru]; // spread
    return simpanPendaftar(dataBaru);
  };

  const hapusSemua = () => {
    try {
      localStorage.removeItem(KUNCI_DAFTAR);
      return true;
    } catch (e) {
      console.error('Gagal menghapus data:', e);
      return false;
    }
  };

  return { bacaPendaftar, tambahPendaftar, hapusSemua };
})();
