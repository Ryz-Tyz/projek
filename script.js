
const DB_KEY = 'sd_nusantara_elearning_db_v1';
const USER_KEY = 'sd_nusantara_current_user';
const THEME_KEY = 'sd_nusantara_theme';

//data awal
const defaultDB = {
    siswa: [
        { nis: '123456', nama: 'Ahmad Fauzi', status: 'Aktif' },
        { nis: '102402', nama: 'Siti Aminah', status: 'Aktif' },
        { nis: '102403', nama: 'Budi Santoso', status: 'Aktif' }
    ],
    materi: [
        {
            id: 'mat-1',
            mapel: 'IPA',
            judul: 'IPA: Mengenal Tata Surya',
            deskripsi: 'Pelajari nama-nama planet dan urutannya dalam sistem tata surya kita.',
            ringkasan: 'Tata surya terdiri atas Matahari sebagai pusat dan delapan planet yang mengelilinginya: Merkurius, Venus, Bumi, Mars, Jupiter, Saturnus, Uranus, dan Neptunus. Planet dibagi menjadi planet dalam (berbatu) dan planet luar (raksasa gas).',
            youtube: 'https://www.youtube.com/embed/libKVRa01L8',
            file: 'modul_tata_surya.pdf'
        },
        {
            id: 'mat-2',
            mapel: 'Matematika',
            judul: 'Matematika: Operasi Hitung Campuran',
            deskripsi: 'Cara menyelesaikan operasi hitung yang menggabungkan penjumlahan, pengurangan, perkalian, dan pembagian.',
            ringkasan: 'Aturan pengerjaan operasi hitung campuran: (1) Kerjakan operasi di dalam tanda kurung terlebih dahulu, (2) Perkalian dan pembagian dikerjakan lebih dulu dari kiri ke kanan, (3) Penjumlahan dan pengurangan dikerjakan terakhir dari kiri ke kanan.',
            youtube: 'https://www.youtube.com/embed/4cBNmbDeRjA?si=v185OzhwqRkboHUc',
            file: 'modul_hitung_campuran.pdf'
        }
    ],
    tugas: [
        {
            id: 'tgs-1',
            mapel: 'IPS',
            judul: 'IPS: Peta Pulau Jawa',
            deadline: '2026-11-30T23:59',
            instruksi: 'Gambarkan peta Pulau Jawa di buku gambar kalian. Warnai dan beri keterangan provinsi-provinsinya. Jika sudah selesai, fotolah hasil gambar kalian dan upload di bawah ini.'
        },
        {
            id: 'tgs-2',
            mapel: 'Matematika',
            judul: 'Matematika: Latihan Pecahan',
            deadline: '2026-11-25T23:59',
            instruksi: 'Kerjakan 10 soal latihan penyederhanaan pecahan pada halaman 42 buku paket, lalu upload foto lembar jawabanmu.'
        }
    ],
    pengumpulan: [
        {
            id: 'sub-1',
            tugasId: 'tgs-2',
            nis: '123456',
            namaSiswa: 'Ahmad Fauzi',
            namaFile: 'ahmad_pecahan.pdf',
            waktu: '24 Nov 2026, 14:20',
            skor: 90,
            catatan: 'Langkah penyelesaian sudah tepat. Pertahankan!'
        },
        {
            id: 'sub-2',
            tugasId: 'tgs-1',
            nis: '102402',
            namaSiswa: 'Siti Aminah',
            namaFile: 'siti_peta_jawa.jpg',
            waktu: '28 Nov 2026, 09:10',
            skor: null,
            catatan: ''
        }
    ],
    forum: [
        {
            id: 'frm-1',
            pengirim: 'Pak Tamatama (Guru)',
            role: 'guru',
            waktu: ' Hari ini, 08:00',
            pesan: 'Selamat pagi anak-anak. Apakah ada kesulitan saat mengerjakan tugas menggambar peta Pulau Jawa?'
        },
        {
            id: 'frm-2',
            pengirim: 'Siti Aminah',
            role: 'siswa',
            waktu: ' Hari ini, 09:15',
            pesan: 'Bu, apakah ibu kotanya juga harus ditulis di peta?'
        }
    ]
};

//sedikit database lokal
function getDB() {
    const raw = localStorage.getItem(DB_KEY);
    if (!raw) {
        localStorage.setItem(DB_KEY, JSON.stringify(defaultDB));
        return JSON.parse(JSON.stringify(defaultDB));
    }
    return JSON.parse(raw);
}

function saveDB(db) {
    localStorage.setItem(DB_KEY, JSON.stringify(db));
}

function resetDatabaseDemo() {
    localStorage.removeItem(DB_KEY);
    showNotification('Data demo berhasil dikembalikan ke pengaturan awal.', 'info');
    setTimeout(() => location.reload(), 600);
}

function getCurrentSiswa() {
    const saved = localStorage.getItem(USER_KEY);
    if (saved) return JSON.parse(saved);
    return { nis: '123456', nama: 'Ahmad Fauzi' };
}

//tema
function initTheme() {
    const savedTheme = localStorage.getItem(THEME_KEY) || 'light';
    document.documentElement.setAttribute('data-bs-theme', savedTheme);
    updateThemeIcon(savedTheme);
}

function toggleTheme() {
    const current = document.documentElement.getAttribute('data-bs-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-bs-theme', next);
    localStorage.setItem(THEME_KEY, next);
    updateThemeIcon(next);
}

function updateThemeIcon(theme) {
    const icon = document.getElementById('theme-icon');
    if (!icon) return;
    icon.className = theme === 'dark' ? 'bi bi-sun-fill text-warning' : 'bi bi-moon-stars-fill';
}

function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    const backdrop = document.getElementById('sidebar-backdrop');
    if (sidebar) sidebar.classList.toggle('show');
    if (backdrop) backdrop.classList.toggle('show');
}

//notifikasi
function showNotification(pesan, theme = 'success') {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toastId = 'toast-' + Date.now();
    let iconColor = '#198754';
    if (theme === 'danger') iconColor = '#dc3545';
    if (theme === 'warning') iconColor = '#ffc107';
    if (theme === 'info') iconColor = '#0dcaf0';

    const toastHTML = `
        <div id="${toastId}" class="toast show" role="alert" aria-live="assertive" aria-atomic="true">
            <div class="toast-header">
                <svg aria-hidden="true" class="rounded me-2" height="18" width="18" xmlns="http://www.w3.org/2000/svg">
                    <rect width="100%" height="100%" fill="${iconColor}" />
                </svg>
                <strong class="me-auto">SD Nusantara</strong>
                <small class="text-muted">Baru saja</small>
                <button type="button" class="btn-close ms-2" onclick="document.getElementById('${toastId}').remove()" aria-label="Close"></button>
            </div>
            <div class="toast-body">${pesan}</div>
        </div>
    `;

    container.insertAdjacentHTML('beforeend', toastHTML);

    setTimeout(() => {
        const el = document.getElementById(toastId);
        if (el) {
            el.style.opacity = '0';
            el.style.transition = 'opacity 0.3s ease';
            setTimeout(() => el.remove(), 300);
        }
    }, 3500);
}

function switchView(viewId) {
    document.querySelectorAll('.view-section').forEach(el => el.classList.add('d-none'));
    document.querySelectorAll('.nav-menu a').forEach(el => el.classList.remove('active'));

    const targetView = document.getElementById(`view-${viewId}`);
    if (targetView) targetView.classList.remove('d-none');

    const activeNav = document.getElementById(`nav-${viewId}`);
    if (activeNav) {
        activeNav.classList.add('active');
        const labelEl = activeNav.querySelector('.menu-label');
        document.getElementById('page-title').innerText = labelEl ? labelEl.innerText.trim() : activeNav.innerText.trim();
    }

    // Tutup sidebar otomatis di mode mobile
    const sidebar = document.getElementById('sidebar');
    if (sidebar && sidebar.classList.contains('show')) {
        toggleSidebar();
    }
}

// login
function isiAkunDemo(role) {
    const userEl = document.getElementById('username');
    const passEl = document.getElementById('password');
    if (!userEl || !passEl) return;

    if (role === 'user') {
        userEl.value = '123456';
        passEl.value = 'siswa123';
    } else {
        userEl.value = '654321';
        passEl.value = 'guru123';
    }
}

function handleLogin(role) {
    const userEl = document.getElementById('username');
    const passEl = document.getElementById('password');
    const username = userEl ? userEl.value.trim() : '';
    const password = passEl ? passEl.value.trim() : '';

    if (!username || !password) {
        showNotification('Mohon isi Nama Pengguna dan Kata Sandi terlebih dahulu!', 'danger');
        return;
    }

    const validDemo =
        (role === 'user' && username === '123456' && password === 'siswa123') ||
        (role === 'admin' && username === '654321' && password === 'guru123');

    if (!validDemo) {
        showNotification('Nama Pengguna atau Kata Sandi tidak valid!', 'danger');
        return;
    }

    if (role === 'user') {
        const db = getDB();
        const found = db.siswa.find(s => s.nis === username);
        const siswaLogin = found ? { nis: found.nis, nama: found.nama } : { nis: username, nama: 'Ahmad Fauzi' };
        localStorage.setItem(USER_KEY, JSON.stringify(siswaLogin));
        window.location.href = 'user.html';
    } else if (role === 'admin') {
        window.location.href = 'admin.html';
    }
}

// user
let filterMapelAktif = 'Semua';

function renderSiswaAll() {
    const db = getDB();
    const siswa = getCurrentSiswa();

    // Update Identitas Siswa di Sidebar, Topbar & Profil
    const inisial = siswa.nama.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
    const elAvatar = document.getElementById('sidebar-avatar');
    const elSideNama = document.getElementById('sidebar-nama-siswa');
    const elSideNis = document.getElementById('sidebar-nis-siswa');
    const elGreeting = document.getElementById('user-greeting');
    const elProfNama = document.getElementById('profil-nama-siswa');
    const elProfNis = document.getElementById('profil-nis-siswa');

    if (elAvatar) elAvatar.innerText = inisial;
    if (elSideNama) elSideNama.innerText = siswa.nama;
    if (elSideNis) elSideNis.innerText = `NIS: ${siswa.nis} | 6A`;
    if (elGreeting) elGreeting.innerText = `Halo, ${siswa.nama}`;
    if (elProfNama) elProfNama.innerText = siswa.nama;
    if (elProfNis) elProfNis.innerText = `NIS: ${siswa.nis}`;

    // Hitung Progres Tugas Siswa
    const pengumpulanSiswa = db.pengumpulan.filter(p => p.nis === siswa.nis);
    const totalTugas = db.tugas.length;
    const selesaiCount = pengumpulanSiswa.length;
    const belumCount = Math.max(0, totalTugas - selesaiCount);
    const persen = totalTugas > 0 ? Math.round((selesaiCount / totalTugas) * 100) : 100;

    const badgeTugas = document.getElementById('badge-tugas-siswa');
    if (badgeTugas) {
        badgeTugas.innerText = belumCount;
        badgeTugas.classList.toggle('d-none', belumCount === 0);
    }

    const progBar = document.getElementById('siswa-progress-bar');
    if (progBar) {
        progBar.style.width = `${persen}%`;
        progBar.innerText = `${persen}% (${selesaiCount}/${totalTugas} Tugas)`;
    }

    renderBerandaSiswa(db, siswa);
    renderMateriSiswa(db);
    renderTugasSiswa(db, siswa);
    renderForum(db, 'siswa');
    renderProfilNilaiSiswa(db, siswa);
}

function renderBerandaSiswa(db, siswa) {
    const container = document.getElementById('siswa-aktivitas-list');
    if (!container) return;

    let html = '';
    db.tugas.forEach(tgs => {
        const sub = db.pengumpulan.find(p => p.tugasId === tgs.id && p.nis === siswa.nis);
        if (!sub) {
            html += `
                <div class="card mb-3 border shadow-sm">
                    <div class="card-body d-flex justify-content-between align-items-center flex-wrap gap-2">
                        <div>
                            <h6 class="card-title fw-bold mb-1">Tugas Belum Dikerjakan: ${tgs.judul}</h6>
                            <p class="card-text text-muted mb-0 small">Tenggat: ${formatTanggal(tgs.deadline)}</p>
                        </div>
                        <button class="btn-solid theme-primary btn-sm" onclick="switchView('siswa-tugas')">Kerjakan Sekarang</button>
                    </div>
                </div>
            `;
        } else if (sub.skor !== null) {
            html += `
                <div class="card mb-3 border shadow-sm">
                    <div class="card-body d-flex justify-content-between align-items-center flex-wrap gap-2">
                        <div>
                            <h6 class="card-title fw-bold mb-1">Nilai Tersedia: ${tgs.judul}</h6>
                            <p class="card-text text-muted mb-0 small">Skor kamu: <strong class="text-success">${sub.skor}</strong> | ${sub.catatan || 'Sudah dikoreksi guru'}</p>
                        </div>
                        <button class="btn-subtle theme-success btn-sm" onclick="switchView('siswa-profil')">Lihat Nilai</button>
                    </div>
                </div>
            `;
        }
    });

    if (!html) {
        html = `<div class="alert theme-secondary">Semua tugas sudah terkumpul! Silakan cek materi terbaru untuk belajar mandiri.</div>`;
    }
    container.innerHTML = html;
}

function cekNotifikasiSiswa() {
    const db = getDB();
    const siswa = getCurrentSiswa();
    const belum = db.tugas.filter(t => !db.pengumpulan.some(p => p.tugasId === t.id && p.nis === siswa.nis));
    if (belum.length > 0) {
        showNotification(`Kamu memiliki ${belum.length} tugas yang belum dikumpulkan: ${belum[0].judul}`, 'warning');
    } else {
        showNotification('Tidak ada tanggungan tugas baru. Kerja bagus!', 'success');
    }
}

function filterMateriSiswa(mapel, btnEl) {
    filterMapelAktif = mapel;
    if (btnEl) {
        document.querySelectorAll('#filter-mapel-group button').forEach(b => {
            b.className = 'btn-subtle theme-secondary btn-sm';
        });
        btnEl.className = 'btn-solid theme-primary btn-sm';
    }
    renderMateriSiswa(getDB());
}

function renderMateriSiswa(db) {
    const grid = document.getElementById('siswa-materi-grid');
    if (!grid) return;

    const list = filterMapelAktif === 'Semua'
        ? db.materi
        : db.materi.filter(m => m.mapel === filterMapelAktif);

    if (list.length === 0) {
        grid.innerHTML = `<div class="col-12"><div class="alert theme-secondary">Belum ada materi untuk mata pelajaran <strong>${filterMapelAktif}</strong>.</div></div>`;
        return;
    }

    grid.innerHTML = list.map(m => `
        <div class="col">
            <div class="card h-100 border shadow-sm">
                <div class="ratio-16x9">
                    <iframe src="${m.youtube}" title="${m.judul}" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
                </div>
                <div class="card-body">
                    <span class="badge theme-primary mb-2">${m.mapel}</span>
                    <h5 class="card-title fw-bold">${m.judul}</h5>
                    <p class="card-text text-muted small">${m.deskripsi}</p>
                </div>
                <div class="card-footer bg-transparent border-top-0 pb-3 px-3 d-flex gap-2">
                    <button class="btn-subtle theme-primary w-50 btn-sm" onclick="bukaRingkasanMateri('${m.id}')">
                        <i class="bi bi-journal-richtext"></i> Ringkasan
                    </button>
                    <button class="btn-solid theme-primary w-50 btn-sm" onclick="showNotification('Mengunduh ${m.file}...', 'info')">
                        <i class="bi bi-download"></i> Modul PDF
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

function bukaRingkasanMateri(materiId) {
    const db = getDB();
    const m = db.materi.find(item => item.id === materiId);
    if (!m) return;

    document.getElementById('modal-materi-judul').innerText = m.judul;
    document.getElementById('modal-materi-mapel').innerText = m.mapel;
    document.getElementById('modal-materi-isi').innerText = m.ringkasan || m.deskripsi;

    const dialog = document.getElementById('dialogBacaMateri');
    if (dialog) dialog.showModal();
}

function tutupDialogMateri() {
    const dialog = document.getElementById('dialogBacaMateri');
    if (dialog) dialog.close();
}

function renderTugasSiswa(db, siswa) {
    const container = document.getElementById('siswa-tugas-list');
    if (!container) return;

    if (db.tugas.length === 0) {
        container.innerHTML = `<div class="alert theme-secondary">Belum ada tugas yang diberikan oleh guru.</div>`;
        return;
    }

    container.innerHTML = db.tugas.map(tgs => {
        const sub = db.pengumpulan.find(p => p.tugasId === tgs.id && p.nis === siswa.nis);
        let statusBadge = `<span class="badge theme-danger">Belum Dikumpulkan</span>`;
        let aksiArea = `
            <form onsubmit="kumpulkanTugas(event, '${tgs.id}')">
                <div class="mb-3">
                    <label class="form-label fw-bold">Upload Jawaban (PDF / Gambar)</label>
                    <input type="file" class="form-control" accept=".pdf,image/png,image/jpeg" required>
                    <div class="form-text text-muted"><i class="bi bi-info-circle"></i> Maksimal ukuran file: 20MB.</div>
                </div>
                <button type="submit" class="btn-solid theme-success btn-sm"><i class="bi bi-cloud-upload"></i> Kumpulkan Tugas</button>
            </form>
        `;

        if (sub) {
            if (sub.skor !== null) {
                statusBadge = `<span class="badge theme-success">Sudah Dinilai: ${sub.skor}/100</span>`;
            } else {
                statusBadge = `<span class="badge theme-warning">Menunggu Koreksi Guru</span>`;
            }
            aksiArea = `
                <div class="alert theme-secondary mb-0">
                    <div class="d-flex justify-content-between align-items-center flex-wrap gap-2">
                        <div>
                            <i class="bi bi-file-earmark-check-fill text-success me-1"></i>
                            <strong>File terkirim:</strong> ${sub.namaFile}
                            <div class="small text-muted">Dikumpulkan pada: ${sub.waktu}</div>
                        </div>
                        ${sub.catatan ? `<hr class="my-2"><div class="small"><strong>Catatan Guru:</strong> ${sub.catatan}</div>` : ''}
                        </div>
                        ${sub.skor !== null ? `<span class="fw-bold text-success fs-5 ms-auto text-end " style="padding: 10px;">Nilai: ${sub.skor}</span>` : ''}
                </div>
            `;
        }

        return `
            <div class="card border shadow-sm mb-4">
                <div class="card-body">
                    <div class="d-flex justify-content-between align-items-start flex-wrap gap-2 mb-3">
                        <div>
                            <span class="badge theme-primary mb-1">${tgs.mapel}</span>
                            <h5 class="fw-bold text-primary mb-1">${tgs.judul}</h5>
                            <span class="small text-muted"><i class="bi bi-clock"></i> Tenggat: ${formatTanggal(tgs.deadline)}</span>
                        </div>
                        <div class="d-flex align-items-center gap-2">
                            ${statusBadge}
                            <button class="btn-outline theme-secondary btn-sm" onclick="showNotification('Mengunduh panduan_${tgs.id}.pdf', 'info')">
                                <i class="bi bi-file-earmark-pdf"></i> Panduan
                            </button>
                        </div>
                    </div>
                    <p class="card-text"><strong>Instruksi:</strong><br>${tgs.instruksi}</p>
                    <hr class="my-3">
                    ${aksiArea}
                </div>
            </div>
        `;
    }).join('');
}

function kumpulkanTugas(e, tugasId) {
    e.preventDefault();
    const fileInput = e.target.querySelector('input[type="file"]');
    if (!fileInput || fileInput.files.length === 0) return;

    const file = fileInput.files[0];
    const maxSize = 20 * 1024 * 1024; // 20 MB

    if (file.size > maxSize) {
        showNotification('Gagal: Ukuran file melebihi batas 20MB!', 'danger');
        fileInput.value = '';
        return;
    }

    const db = getDB();
    const siswa = getCurrentSiswa();
    const nowStr = new Date().toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' }) +
                   ', ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    db.pengumpulan.push({
        id: 'sub-' + Date.now(),
        tugasId: tugasId,
        nis: siswa.nis,
        namaSiswa: siswa.nama,
        namaFile: file.name,
        waktu: nowStr,
        skor: null,
        catatan: ''
    });

    saveDB(db);
    renderSiswaAll();
    showNotification(`Berhasil: File "${file.name}" telah terkirim ke Guru.`, 'success');
}

function renderProfilNilaiSiswa(db, siswa) {
    const tbody = document.getElementById('siswa-tabel-nilai');
    const rataEl = document.getElementById('profil-rata-nilai');
    if (!tbody) return;

    let totalSkor = 0;
    let jumlahDinilai = 0;

    const rows = db.tugas.map(tgs => {
        const sub = db.pengumpulan.find(p => p.tugasId === tgs.id && p.nis === siswa.nis);
        let nilaiHtml = `<span class="badge theme-danger">Belum Kumpul</span>`;
        let catatanText = '-';

        if (sub) {
            if (sub.skor !== null) {
                nilaiHtml = `<strong class="text-success">${sub.skor}</strong>`;
                catatanText = sub.catatan || '-';
                totalSkor += Number(sub.skor);
                jumlahDinilai++;
            } else {
                nilaiHtml = `<span class="badge theme-warning">Proses Koreksi</span>`;
            }
        }

        return `
            <tr>
                <td class="ps-3 fw-bold">${tgs.mapel}</td>
                <td>${tgs.judul}</td>
                <td>${nilaiHtml}</td>
                <td class="small text-muted">${catatanText}</td>
            </tr>
        `;
    });

    tbody.innerHTML = rows.join('');
    if (rataEl) {
        rataEl.innerText = jumlahDinilai > 0 ? (totalSkor / jumlahDinilai).toFixed(1) : '-';
    }
}
//admin
function renderGuruAll() {
    const db = getDB();

    // Update Statistik Dasbor
    const totalSiswaEl = document.getElementById('stat-total-siswa');
    const pendingEl = document.getElementById('stat-tugas-pending');
    const rataKelasEl = document.getElementById('stat-rata-kelas');
    const badgeNilaiEl = document.getElementById('badge-nilai-guru');

    const pendingCount = db.pengumpulan.filter(p => p.skor === null).length;
    const dinilaiList = db.pengumpulan.filter(p => p.skor !== null);
    const rataKelas = dinilaiList.length > 0
        ? (dinilaiList.reduce((acc, cur) => acc + Number(cur.skor), 0) / dinilaiList.length).toFixed(1)
        : '0';

    if (totalSiswaEl) totalSiswaEl.innerText = db.siswa.length;
    if (pendingEl) pendingEl.innerText = pendingCount;
    if (rataKelasEl) rataKelasEl.innerText = rataKelas;
    if (badgeNilaiEl) {
        badgeNilaiEl.innerText = pendingCount;
        badgeNilaiEl.classList.toggle('d-none', pendingCount === 0);
    }

    renderDasborRingkasan(db);
    renderTabelSiswa();
    renderTabelMateriGuru(db);
    renderTabelTugasGuru(db);
    populateFilterTugasNilai(db);
    renderPanelPenilaian();
    renderForum(db, 'guru');
}

function renderDasborRingkasan(db) {
    const tbody = document.getElementById('dasbor-ringkasan-tugas');
    if (!tbody) return;

    if (db.pengumpulan.length === 0) {
        tbody.innerHTML = `<tr><td colspan="4" class="text-center py-3 text-muted">Belum ada pengumpulan tugas.</td></tr>`;
        return;
    }

    tbody.innerHTML = db.pengumpulan.slice().reverse().map(sub => {
        const tgs = db.tugas.find(t => t.id === sub.tugasId);
        const judulTugas = tgs ? tgs.judul : 'Tugas';
        const statusBadge = sub.skor !== null
            ? `<span class="badge theme-success">Dinilai (${sub.skor})</span>`
            : `<span class="badge theme-warning">Menunggu Dinilai</span>`;

        return `
            <tr>
                <td class="ps-3 fw-bold">${sub.namaSiswa}</td>
                <td>${judulTugas}</td>
                <td class="small text-muted">${sub.waktu}</td>
                <td>${statusBadge}</td>
            </tr>
        `;
    }).join('');
}

// --- Kelola Siswa ---
function renderTabelSiswa() {
    const tbody = document.getElementById('tabel-siswa-body');
    if (!tbody) return;

    const db = getDB();
    const keyword = (document.getElementById('search-siswa')?.value || '').toLowerCase();
    const filtered = db.siswa.filter(s =>
        s.nis.toLowerCase().includes(keyword) || s.nama.toLowerCase().includes(keyword)
    );

    if (filtered.length === 0) {
        tbody.innerHTML = `<tr><td colspan="4" class="text-center py-3 text-muted">Data siswa tidak ditemukan.</td></tr>`;
        return;
    }

    tbody.innerHTML = filtered.map(s => `
        <tr>
            <td class="px-3 fw-bold">${s.nis}</td>
            <td>${s.nama}</td>
            <td><span class="badge theme-success">${s.status}</span></td>
            <td class="text-end pe-3">
                <button class="btn-solid theme-danger btn-sm" onclick="hapusSiswa('${s.nis}')" title="Hapus Siswa">
                    <i class="bi bi-trash"></i>
                </button>
            </td>
        </tr>
    `).join('');
}

function bukaDialogSiswa() {
    const dialog = document.getElementById('dialogTambahSiswa');
    if (dialog) dialog.showModal();
}

function tutupDialogSiswa() {
    const dialog = document.getElementById('dialogTambahSiswa');
    if (dialog) dialog.close();
}

function submitSiswaBaru(e) {
    e.preventDefault();
    const nis = document.getElementById('input-nis-baru').value.trim();
    const nama = document.getElementById('input-nama-baru').value.trim();

    const db = getDB();
    if (db.siswa.some(s => s.nis === nis)) {
        showNotification('Gagal: NIS tersebut sudah terdaftar!', 'danger');
        return;
    }

    db.siswa.push({ nis, nama, status: 'Aktif' });
    saveDB(db);
    tutupDialogSiswa();
    renderGuruAll();
    showNotification(`Siswa ${nama} berhasil ditambahkan ke kelas.`, 'success');
    e.target.reset();
}

function hapusSiswa(nis) {
    const db = getDB();
    db.siswa = db.siswa.filter(s => s.nis !== nis);
    saveDB(db);
    renderGuruAll();
    showNotification('Data siswa berhasil dihapus.', 'warning');
}

// --- Kelola Materi (Guru) ---
function renderTabelMateriGuru(db) {
    const tbody = document.getElementById('guru-tabel-materi');
    if (!tbody) return;

    tbody.innerHTML = db.materi.map(m => `
        <tr>
            <td class="ps-3"><span class="badge theme-primary">${m.mapel}</span></td>
            <td>
                <div class="fw-bold">${m.judul}</div>
                <small class="text-muted">${m.deskripsi.substring(0, 60)}...</small>
            </td>
            <td class="text-end pe-3">
                <button class="btn-solid theme-danger btn-sm" onclick="hapusMateri('${m.id}')">
                    <i class="bi bi-trash"></i>
                </button>
            </td>
        </tr>
    `).join('');
}

function submitMateriBaru(e) {
    e.preventDefault();
    const mapel = document.getElementById('materi-mapel').value;
    const judul = document.getElementById('materi-judul').value.trim();
    const ringkasan = document.getElementById('materi-ringkasan').value.trim();
    const youtube = document.getElementById('materi-youtube').value.trim();

    const db = getDB();
    db.materi.unshift({
        id: 'mat-' + Date.now(),
        mapel: mapel,
        judul: `${mapel}: ${judul}`,
        deskripsi: ringkasan.substring(0, 95) + (ringkasan.length > 95 ? '...' : ''),
        ringkasan: ringkasan,
        youtube: youtube,
        file: `modul_${mapel.toLowerCase()}.pdf`
    });

    saveDB(db);
    renderGuruAll();
    e.target.reset();
    showNotification('Materi baru berhasil dipublikasikan ke halaman Siswa!', 'success');
}

function hapusMateri(id) {
    const db = getDB();
    db.materi = db.materi.filter(m => m.id !== id);
    saveDB(db);
    renderGuruAll();
    showNotification('Materi telah dihapus.', 'warning');
}

// --- Kelola Tugas (Guru) ---
function renderTabelTugasGuru(db) {
    const tbody = document.getElementById('guru-tabel-tugas');
    if (!tbody) return;

    tbody.innerHTML = db.tugas.map(t => `
        <tr>
            <td class="ps-3"><span class="badge theme-primary">${t.mapel}</span></td>
            <td>
                <div class="fw-bold">${t.judul}</div>
                <small class="text-muted">Tenggat: ${formatTanggal(t.deadline)}</small>
            </td>
            <td class="text-end pe-3">
                <button class="btn-solid theme-danger btn-sm" onclick="hapusTugas('${t.id}')">
                    <i class="bi bi-trash"></i>
                </button>
            </td>
        </tr>
    `).join('');
}

function submitTugasBaru(e) {
    e.preventDefault();
    const mapel = document.getElementById('tugas-mapel').value;
    const judul = document.getElementById('tugas-judul').value.trim();
    const instruksi = document.getElementById('tugas-instruksi').value.trim();
    const deadline = document.getElementById('tugas-deadline').value;

    const db = getDB();
    db.tugas.unshift({
        id: 'tgs-' + Date.now(),
        mapel: mapel,
        judul: `${mapel}: ${judul}`,
        deadline: deadline,
        instruksi: instruksi
    });

    saveDB(db);
    renderGuruAll();
    e.target.reset();
    showNotification('Penugasan baru berhasil dikirim ke Siswa Kelas 6A!', 'success');
}

function hapusTugas(id) {
    const db = getDB();
    db.tugas = db.tugas.filter(t => t.id !== id);
    db.pengumpulan = db.pengumpulan.filter(p => p.tugasId !== id);
    saveDB(db);
    renderGuruAll();
    showNotification('Tugas berhasil dihapus.', 'warning');
}

// --- Panel Penilaian (Guru) ---
function populateFilterTugasNilai(db) {
    const select = document.getElementById('filter-tugas-nilai');
    if (!select) return;

    const currentVal = select.value || 'all';
    let options = `<option value="all">Semua Tugas (${db.pengumpulan.length} Pengumpulan)</option>`;
    db.tugas.forEach(t => {
        const count = db.pengumpulan.filter(p => p.tugasId === t.id).length;
        options += `<option value="${t.id}">${t.judul} (${count} File)</option>`;
    });
    select.innerHTML = options;
    select.value = currentVal;
}

function renderPanelPenilaian() {
    const tbody = document.getElementById('tabel-penilaian-body');
    if (!tbody) return;

    const db = getDB();
    const filterId = document.getElementById('filter-tugas-nilai')?.value || 'all';
    const list = filterId === 'all'
        ? db.pengumpulan
        : db.pengumpulan.filter(p => p.tugasId === filterId);

    if (list.length === 0) {
        tbody.innerHTML = `<tr><td colspan="6" class="text-center py-4 text-muted">Belum ada siswa yang mengumpulkan tugas pada kategori ini.</td></tr>`;
        return;
    }

    tbody.innerHTML = list.map(sub => {
        const tgs = db.tugas.find(t => t.id === sub.tugasId);
        const judulTugas = tgs ? tgs.judul : '-';
        const sudahDinilai = sub.skor !== null;

        return `
            <tr>
                <td class="px-3 fw-bold">${sub.namaSiswa}<div class="small text-muted fw-normal">NIS: ${sub.nis}</div></td>
                <td class="small">${judulTugas}</td>
                <td>
                    <button class="btn-subtle theme-info btn-sm" onclick="showNotification('Membuka pratinjau file: ${sub.namaFile}', 'info')">
                        <i class="bi bi-file-earmark-text"></i> ${sub.namaFile}
                    </button>
                </td>
                <td>
                    <input type="number" id="skor-${sub.id}" class="form-control form-control-sm" min="0" max="100" value="${sudahDinilai ? sub.skor : ''}" placeholder="0-100">
                </td>
                <td>
                    <input type="text" id="catatan-${sub.id}" class="form-control form-control-sm" value="${sub.catatan || ''}" placeholder="Catatan untuk siswa...">
                </td>
                <td class="text-center">
                    <button class="${sudahDinilai ? 'btn-subtle theme-success' : 'btn-solid theme-primary'} btn-sm" onclick="simpanNilai('${sub.id}')">
                        ${sudahDinilai ? '<i class="bi bi-check-lg"></i> Perbarui' : 'Simpan'}
                    </button>
                </td>
            </tr>
        `;
    }).join('');
}

function simpanNilai(subId) {
    const skorInput = document.getElementById(`skor-${subId}`);
    const catatanInput = document.getElementById(`catatan-${subId}`);
    if (!skorInput) return;

    const val = skorInput.value;
    if (val === '' || isNaN(val)) {
        showNotification('Mohon masukkan skor angka 0-100!', 'danger');
        return;
    }

    const skorNum = Number(val);
    if (skorNum < 0 || skorNum > 100) {
        showNotification('Skor harus berada di antara 0 hingga 100.', 'warning');
        return;
    }

    const db = getDB();
    const target = db.pengumpulan.find(p => p.id === subId);
    if (target) {
        target.skor = skorNum;
        target.catatan = catatanInput ? catatanInput.value.trim() : '';
        saveDB(db);
        renderGuruAll();
        showNotification(`Nilai ${skorNum} untuk ${target.namaSiswa} berhasil disimpan!`, 'success');
    }
}

// ==========================================
// 8. FORUM DISKUSI & MODERASI (SINKRON)
// ==========================================
function renderForum(db, viewRole) {
    const containerId = viewRole === 'siswa' ? 'forum-list-siswa' : 'forum-list-guru';
    const container = document.getElementById(containerId);
    if (!container) return;

    if (db.forum.length === 0) {
        container.innerHTML = `<div class="text-center text-muted py-3">Belum ada diskusi di forum kelas.</div>`;
        return;
    }

    container.innerHTML = db.forum.map(item => {
        const isGuruMsg = item.role === 'guru';
        const boxClass = isGuruMsg ? 'alert theme-secondary' : 'alert forum-bubble';
        const authorLabel = isGuruMsg
            ? `<strong class="text-primary"><i class="bi bi-person-badge-fill"></i> ${item.pengirim}</strong>`
            : `<strong>${item.pengirim}</strong>`;

        const deleteBtn = viewRole === 'guru'
            ? `<button class="btn-solid theme-danger btn-sm ms-2" onclick="hapusKomentar('${item.id}')" title="Hapus Komentar"><i class="bi bi-trash"></i></button>`
            : '';

        return `
            <div class="${boxClass} mb-3 d-flex flex-column gap-2" role="alert">
                <div class="d-flex justify-content-between align-items-center">
                    <div>${authorLabel}</div>
                    <div class="d-flex align-items-center">
                        <small class="text-muted">${item.waktu}</small>
                        ${deleteBtn}
                    </div>
                </div>
                <div>${item.pesan}</div>
            </div>
        `;
    }).join('');
}

function tambahKomentar(e, roleOrigin) {
    e.preventDefault();
    const inputId = roleOrigin === 'siswa' ? 'input-forum-siswa' : 'input-forum-guru';
    const inputEl = document.getElementById(inputId);
    const pesan = inputEl.value.trim();
    if (!pesan) return;

    const db = getDB();
    const siswa = getCurrentSiswa();
    const timeNow = '  Hari ini, ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    db.forum.push({
        id: 'frm-' + Date.now(),
        pengirim: roleOrigin === 'siswa' ? siswa.nama : 'Pak Tamatama (Guru)',
        role: roleOrigin,
        waktu: timeNow,
        pesan: pesan
    });

    saveDB(db);
    renderForum(db, roleOrigin);
    inputEl.value = '';
    showNotification('Pesan forum terkirim.', 'success');
}

function hapusKomentar(forumId) {
    const db = getDB();
    db.forum = db.forum.filter(f => f.id !== forumId);
    saveDB(db);
    renderForum(db, 'guru');
    showNotification('Komentar telah dihapus (Moderasi).', 'warning');
}

//sedikit ekstensi
function formatTanggal(isoStr) {
    if (!isoStr) return '-';
    const d = new Date(isoStr);
    if (isNaN(d.getTime())) return isoStr;
    return d.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }) +
           ', ' + d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) + ' WIB';
}

document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    const pageRole = document.body.getAttribute('data-role');
    if (pageRole === 'siswa') {
        renderSiswaAll();
    } else if (pageRole === 'guru') {
        renderGuruAll();
    }
});