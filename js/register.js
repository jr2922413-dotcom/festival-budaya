// register.js — Validasi form pendaftaran, penyimpanan, dan render tabel pendaftar.

const register = (() => {
  const form = document.getElementById('form-daftar');
  const tabelWrap = document.getElementById('tabel-pendaftar');

  // ---------- Helper validasi ----------
  const RX_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  // No. HP: 08xxxxxxxxx (10-13 digit) atau +62xxxxxxxxxx.
  const RX_HP = /^(\+62|08)[0-9]{8,11}$/;

  const setError = (input, pesan) => {
    const slot = document.getElementById(`err-${input.id}`);
    input.setAttribute('aria-invalid', pesan ? 'true' : 'false');
    if (slot) slot.textContent = pesan;
    return !pesan;
  };

  const setEmail = (email) => {
    let pesan = '';
    if (!email.value.trim()) pesan = 'Email wajib diisi.';
    else if (!RX_EMAIL.test(email.value.trim())) pesan = 'Format email tidak valid.';
    return setError(email, pesan);
  };

  const setHp = (hp) => {
    let pesan = '';
    if (!hp.value.trim()) pesan = 'No. HP wajib diisi.';
    else if (!RX_HP.test(hp.value.replace(/[\s-]/g, '')))
      pesan = 'Gunakan format 08xx atau +62xx (10–13 digit).';
    return setError(hp, pesan);
  };

  const validasi = () => {
    const f = form.elements;
    const dipilih = [...form.querySelectorAll('input[name="pertunjukan"]:checked')];
    let oke = true;

    oke = setError(f['nama'], f['nama'].value.trim() ? '' : 'Nama wajib diisi.') && oke;
    oke = setEmail(f['email']) && oke;
    oke = setHp(f['hp']) && oke;
    oke = setError(f['jenis'], f['jenis'].value ? '' : 'Pilih jenis peserta.') && oke;

    const n = Number(f['tiket'].value);
    oke =
      setError(
        f['tiket'],
        f['tiket'].value !== '' && Number.isInteger(n) && n >= 1 && n <= 5
          ? ''
          : 'Jumlah tiket harus bilangan bulat 1–5.'
      ) && oke;

    const errShow = document.getElementById('err-pertunjukan');
    if (errShow)
      errShow.textContent = dipilih.length >= 1 ? '' : 'Pilih minimal 1 pertunjukan.';
    oke = dipilih.length >= 1 && oke;

    oke = setError(f['setuju'], f['setuju'].checked ? '' : 'Anda harus menyetujui ketentuan.') && oke;

    return { oke, dipilih };
  };

  // ---------- Submit ----------
  const handleSubmit = (e) => {
    e.preventDefault();
    const { oke, dipilih } = validasi();
    const slotSukses = document.getElementById('pesan-sukses');
    if (!oke) {
      if (slotSukses) slotSukses.textContent = '';
      form.querySelector('[aria-invalid="true"]')?.focus();
      return;
    }

    const f = form.elements;
    const pendaftar = {
      nama: f['nama'].value.trim(),
      email: f['email'].value.trim().toLowerCase(),
      hp: f['hp'].value.replace(/[\s-]/g, ''),
      jenis: f['jenis'].value,
      tiket: Number(f['tiket'].value),
      tanggalKedatangan: f['tanggal'].value || null,
      tahuDari: f['tahu'].value,
      pertunjukan: dipilih.map((c) => c.value), // array id pertunjukan
      waktuDaftar: new Date().toISOString(),
    };

    const sukses = storage.tambahPendaftar(pendaftar);
    if (slotSukses) {
      slotSukses.textContent = sukses
        ? 'Pendaftaran berhasil! Data tersimpan dan muncul di tabel di bawah.'
        : 'Gagal menyimpan data (storage penuh atau diblokir).';
    }
    if (sukses) {
      form.reset();
      renderTabel();
    }
  };

  // ---------- Tabel ----------
  const judulDari = (ids) => {
    const map = new Map(PERTUNJUKAN.map((p) => [p.id, p.judul]));
    return ids.map((id) => map.get(id) ?? id).join(', ');
  };

  const renderTabel = () => {
    if (!tabelWrap) return;
    const data = storage.bacaPendaftar();

    if (data.length === 0) {
      tabelWrap.innerHTML = '<p class="pesan-kosong">Belum ada pendaftar.</p>';
      return;
    }

    const totalTiket = data.reduce((acc, d) => acc + d.tiket, 0); // reduce
    const baris = data
      .map(
        (d, i) => `
        <tr>
          <td>${i + 1}</td>
          <td>${d.nama}</td>
          <td>${d.email}</td>
          <td class="wrap-cell">${judulDari(d.pertunjukan)}</td>
          <td>${d.tiket}</td>
          <td>${new Date(d.waktuDaftar).toLocaleString('id-ID')}</td>
          <td><button type="button" class="tombol-kecil tombol-sekunder" data-hapus="${i}">Hapus</button></td>
        </tr>`
      )
      .join('');

    tabelWrap.innerHTML = `
      <div class="tabel-wrap">
        <table>
          <caption>Daftar pendaftar (${data.length} pendaftar, ${totalTiket} tiket)</caption>
          <thead>
            <tr>
              <th scope="col">No</th><th scope="col">Nama</th><th scope="col">Email</th>
              <th scope="col">Pertunjukan</th><th scope="col">Tiket</th>
              <th scope="col">Waktu Daftar</th><th scope="col">Aksi</th>
            </tr>
          </thead>
          <tbody>${baris}</tbody>
        </table>
      </div>
      <button type="button" id="btn-reset" class="tombol tombol-sekunder">Reset semua data</button>`;

    // Hapus satu baris / reset (event delegation).
    tabelWrap.onclick = (e) => {
      const btn = e.target.closest('button[data-hapus]');
      if (btn) {
        const data = storage.bacaPendaftar();
        data.splice(Number(btn.dataset.hapus), 1);
        try {
          localStorage.setItem('pendaftar_festival', JSON.stringify(data));
        } catch (err) {
          console.error('Gagal menyimpan:', err);
        }
        renderTabel();
      }
    };

    const btnReset = document.getElementById('btn-reset');
    if (btnReset) {
      btnReset.addEventListener('click', () => {
        if (confirm('Hapus SEMUA data pendaftar?')) {
          storage.hapusSemua();
          renderTabel();
        }
      });
    }
  };

  // ---------- Checkbox pertunjukan per hari ----------
  const renderPilihanShow = () => {
    const wrap = document.getElementById('pilihan-pertunjukan');
    if (!wrap) return;
    wrap.innerHTML = HARI_LIST.map(
      ({ id, label }) => `
      <fieldset>
        <legend>${label}</legend>
        <div class="opsi-grup">
          ${PERTUNJUKAN.filter((p) => p.hari === id)
            .map(
              (p) => `
            <label class="opsi-item">
              <input type="checkbox" name="pertunjukan" value="${p.id}" />
              <span><strong>${p.judul}</strong><br /><small>${p.jam} — ${p.lokasi}</small></span>
            </label>`
            )
            .join('')}
        </div>
      </fieldset>`
    ).join('');
  };

  const init = () => {
    if (!form) return;
    renderPilihanShow();
    form.addEventListener('submit', handleSubmit);
    renderTabel();
  };

  return { init, renderTabel };
})();
