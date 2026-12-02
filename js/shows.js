// shows.js — Render daftar pertunjukan + filter hari di beranda.

const shows = (() => {
  const render = (container, filter = 'semua') => {
    // filter() untuk menyaring berdasarkan hari, map() untuk membuat kartu.
    const hasil =
      filter === 'semua'
        ? PERTUNJUKAN
        : PERTUNJUKAN.filter((p) => p.hari === filter);

    // Peta filter -> teks pesan kosong yang lebih spesifik.
    const namaHari = HARI_LIST.find((h) => h.id === filter)?.label ?? 'hari ini';
    container.innerHTML =
      hasil.length === 0
        ? `<p class="pesan-kosong">Tidak ada pertunjukan untuk ${namaHari}. Coba pilih hari lain.</p>`
        : hasil
            .map(
              ({ id, judul, hari, jam, lokasi, deskripsi, gambar }) => `
        <article class="kartu-pertunjukan" data-id="${id}">
          <figure>
            <img src="${gambar}" alt="Ilustrasi pertunjukan ${judul}" loading="lazy" />
            <figcaption>${judul} — ${jam}</figcaption>
          </figure>
          <div class="kartu-isi">
            <span class="label-hari">${HARI_LIST.find((h) => h.id === hari)?.label ?? hari}</span>
            <h3>${judul}</h3>
            <p>${deskripsi}</p>
            <p class="meta-panggung"><strong>Panggung:</strong> ${lokasi}</p>
          </div>
        </article>`
            )
            .join('');
  };

  const pasangFilter = (containerKartu, tombolWrap) => {
    // Event delegation: satu listener untuk semua tombol filter.
    tombolWrap.addEventListener('click', (e) => {
      const tombol = e.target.closest('button[data-filter]');
      if (!tombol) return;
      tombolWrap
        .querySelectorAll('button')
        .forEach((b) => b.setAttribute('aria-pressed', 'false'));
      tombol.setAttribute('aria-pressed', 'true');
      render(containerKartu, tombol.dataset.filter);
    });
  };

  return { render, pasangFilter };
})();
