/* =========================================================
   DATA DUMMY APLIKASI SITTA BAHAN AJAR UT
   Data ini digunakan karena tugas hanya berfokus pada Front-End.
========================================================= */
var dataPengguna = [
  {
    id: 1,
    nama: "Rina Wulandari",
    email: "rina@ut.ac.id",
    password: "rina123",
    role: "UPBJJ-UT",
    lokasi: "UPBJJ Jakarta",
  },
  {
    id: 2,
    nama: "Agus Pranoto",
    email: "agus@ut.ac.id",
    password: "agus123",
    role: "UPBJJ-UT",
    lokasi: "UPBJJ Makassar",
  },
  {
    id: 3,
    nama: "Siti Marlina",
    email: "siti@ut.ac.id",
    password: "siti123",
    role: "Puslaba",
    lokasi: "Pusat",
  },
  {
    id: 4,
    nama: "Doni Setiawan",
    email: "doni@ut.ac.id",
    password: "doni123",
    role: "Fakultas",
    lokasi: "FISIP",
  },
  {
    id: 5,
    nama: "Admin SITTA",
    email: "admin@ut.ac.id",
    password: "admin123",
    role: "Administrator",
    lokasi: "Pusat",
  },
];

var dataBahanAjar = [
  {
    kodeLokasi: "0TMP01",
    kodeBarang: "ASIP4301",
    namaBarang: "Pengantar Ilmu Komunikasi",
    jenisBarang: "BMP",
    edisi: "2",
    stok: 548,
    cover: "img/pengantar_komunikasi.jpg",
  },
  {
    kodeLokasi: "0JKT01",
    kodeBarang: "EKMA4216",
    namaBarang: "Manajemen Keuangan",
    jenisBarang: "BMP",
    edisi: "3",
    stok: 392,
    cover: "img/manajemen_keuangan.jpg",
  },
  {
    kodeLokasi: "0SBY02",
    kodeBarang: "EKMA4310",
    namaBarang: "Kepemimpinan",
    jenisBarang: "BMP",
    edisi: "1",
    stok: 278,
    cover: "img/kepemimpinan.jpg",
  },
  {
    kodeLokasi: "0MLG01",
    kodeBarang: "BIOL4211",
    namaBarang: "Mikrobiologi Dasar",
    jenisBarang: "BMP",
    edisi: "2",
    stok: 165,
    cover: "img/mikrobiologi.jpg",
  },
  {
    kodeLokasi: "0UPBJJBDG",
    kodeBarang: "PAUD4401",
    namaBarang: "Perkembangan Anak Usia Dini",
    jenisBarang: "BMP",
    edisi: "4",
    stok: 204,
    cover: "img/paud_perkembangan.jpg",
  },
];

var dataTracking = {
  2023001234: {
    nomorDO: "2023001234",
    nama: "Rina Wulandari",
    status: "Dalam Perjalanan",
    ekspedisi: "JNE",
    tanggalKirim: "2025-08-25",
    paket: "0JKT01",
    total: "Rp 180.000",
    perjalanan: [
      {
        waktu: "2025-08-25 10:12:20",
        keterangan:
          "Penerimaan di Loket: TANGERANG SELATAN. Pengirim: Universitas Terbuka",
      },
      {
        waktu: "2025-08-25 14:07:56",
        keterangan: "Tiba di Hub: TANGERANG SELATAN",
      },
      {
        waktu: "2025-08-25 10:12:20",
        keterangan: "Diteruskan ke Kantor Jakarta Selatan",
      },
    ],
  },
  2023005678: {
    nomorDO: "2023005678",
    nama: "Agus Pranoto",
    status: "Dikirim",
    ekspedisi: "Pos Indonesia",
    tanggalKirim: "2025-08-25",
    paket: "0UPBJJBDG",
    total: "Rp 220.000",
    perjalanan: [
      {
        waktu: "2025-08-25 10:12:20",
        keterangan:
          "Penerimaan di Loket: TANGERANG SELATAN. Pengirim: Universitas Terbuka",
      },
      {
        waktu: "2025-08-25 14:07:56",
        keterangan: "Tiba di Hub: TANGERANG SELATAN",
      },
      {
        waktu: "2025-08-25 16:30:10",
        keterangan: "Diteruskan ke Kantor Kota Bandung",
      },
      {
        waktu: "2025-08-26 12:15:33",
        keterangan: "Tiba di Hub: Kota BANDUNG",
      },
      {
        waktu: "2025-08-26 15:06:12",
        keterangan: "Proses antar ke Cimahi",
      },
      {
        waktu: "2025-08-26 20:00:00",
        keterangan: "Selesai Antar. Penerima: Agus Pranoto",
      },
    ],
  },
};

/* =========================================================
   FUNGSI UMUM
========================================================= */
document.addEventListener("DOMContentLoaded", function () {
  initModal();
  initLogin();
  initLogout();
  initDashboard();
  initTracking();
  initStok();
});

function getCurrentUser() {
  var userJson = localStorage.getItem("currentUser");
  if (!userJson) return null;
  return JSON.parse(userJson);
}

function initLogout() {
  var logoutBtn = document.getElementById("logoutBtn");
  if (!logoutBtn) return;

  logoutBtn.addEventListener("click", function () {
    localStorage.removeItem("currentUser");
    window.location.href = "index.html";
  });
}

/* =========================================================
   LOGIN DAN MODAL
========================================================= */
function initLogin() {
  var loginForm = document.getElementById("loginForm");
  if (!loginForm) return;

  loginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    var email = document.getElementById("email").value.trim();
    var password = document.getElementById("password").value.trim();

    var user = dataPengguna.find(function (item) {
      return item.email === email && item.password === password;
    });

    if (!user) {
      alert("email/password yang anda masukkan salah");
      return;
    }

    localStorage.setItem("currentUser", JSON.stringify(user));
    window.location.href = "dashboard.html";
  });
}

function initModal() {
  var modalButtons = document.querySelectorAll("[data-modal]");
  var closeButtons = document.querySelectorAll("[data-close]");

  modalButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      var modalId = button.getAttribute("data-modal");
      document.getElementById(modalId).classList.add("show");
    });
  });

  closeButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      button.closest(".modal").classList.remove("show");
    });
  });

  window.addEventListener("click", function (event) {
    if (event.target.classList.contains("modal")) {
      event.target.classList.remove("show");
    }
  });
}

/* =========================================================
   DASHBOARD
========================================================= */
function initDashboard() {
  var greetingText = document.getElementById("greetingText");
  if (!greetingText) return;

  var now = new Date();
  var hour = now.getHours();
  var greeting = "Selamat pagi";

  if (hour >= 11 && hour < 15) {
    greeting = "Selamat siang";
  } else if (hour >= 15 && hour < 18) {
    greeting = "Selamat sore";
  } else if (hour >= 18 || hour < 4) {
    greeting = "Selamat malam";
  }

  var user = getCurrentUser();
  var nama = user ? user.nama : "Pengguna";
  var role = user ? user.role : "UT-Daerah";
  var lokasi = user ? user.lokasi : "Universitas Terbuka";

  greetingText.textContent = greeting + ", " + nama + "!";
  document.getElementById("userInfo").textContent =
    role + " - " + lokasi + ". Silakan pilih menu layanan bahan ajar.";
  document.getElementById("tanggalHariIni").textContent =
    now.toLocaleDateString("id-ID", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });

  renderMonitoringDO();
  renderRekapBahanAjar();
  renderHistoriTransaksi();
}

function renderMonitoringDO() {
  var container = document.getElementById("monitoringDO");
  if (!container) return;

  container.innerHTML = "";

  Object.keys(dataTracking).forEach(function (nomorDO) {
    var item = dataTracking[nomorDO];
    var progress = getProgressValue(item.status);

    container.innerHTML += `
      <div class="progress-item">
        <div class="progress-header">
          <strong>${nomorDO}</strong>
          <span>${item.status}</span>
        </div>
        <div class="progress-bar">
          <div class="progress-fill" style="width:${progress}%"></div>
        </div>
      </div>
    `;
  });
}

function renderRekapBahanAjar() {
  var tbody = document.getElementById("rekapBahanAjar");
  var totalJudul = document.getElementById("totalJudul");
  var totalStok = document.getElementById("totalStok");
  if (!tbody) return;

  tbody.innerHTML = "";

  var jumlahStok = dataBahanAjar.reduce(function (total, item) {
    return total + Number(item.stok);
  }, 0);

  totalJudul.textContent = dataBahanAjar.length;
  totalStok.textContent = jumlahStok.toLocaleString("id-ID");

  dataBahanAjar.forEach(function (item) {
    tbody.innerHTML += `
      <tr>
        <td>${item.kodeBarang}</td>
        <td>${item.namaBarang}</td>
        <td>${item.stok}</td>
      </tr>
    `;
  });
}

function renderHistoriTransaksi() {
  var tbody = document.getElementById("historiTransaksi");
  if (!tbody) return;

  tbody.innerHTML = "";

  Object.keys(dataTracking).forEach(function (nomorDO) {
    var item = dataTracking[nomorDO];
    tbody.innerHTML += `
      <tr>
        <td>${nomorDO}</td>
        <td>${item.nama}</td>
        <td><span class="status-pill">${item.status}</span></td>
        <td>${item.ekspedisi}</td>
        <td>${item.total}</td>
      </tr>
    `;
  });
}

/* =========================================================
   TRACKING PENGIRIMAN
========================================================= */
function initTracking() {
  var cariButton = document.getElementById("cariDO");
  if (!cariButton) return;

  cariButton.addEventListener("click", cariTracking);

  var nomorInput = document.getElementById("nomorDO");
  nomorInput.addEventListener("keyup", function (event) {
    if (event.key === "Enter") {
      cariTracking();
    }
  });
}

function cariTracking() {
  var nomorDO = document.getElementById("nomorDO").value.trim();
  var resultPanel = document.getElementById("trackingResult");

  if (!nomorDO) {
    alert("Silakan masukkan Nomor Delivery Order terlebih dahulu.");
    return;
  }

  var data = dataTracking[nomorDO];

  if (!data) {
    resultPanel.classList.remove("hidden");
    resultPanel.innerHTML = `
      <div class="empty-state">
        <h2>Data tidak ditemukan</h2>
        <p>Nomor Delivery Order <strong>${nomorDO}</strong> tidak tersedia pada data dummy.</p>
      </div>
    `;
    return;
  }

  var progress = getProgressValue(data.status);
  var perjalananHtml = data.perjalanan
    .map(function (item) {
      return `
      <li>
        <strong>${item.waktu}</strong>
        <span>${item.keterangan}</span>
      </li>
    `;
    })
    .join("");

  resultPanel.classList.remove("hidden");
  resultPanel.innerHTML = `
    <div class="tracking-header">
      <div>
        <p class="eyebrow">Nomor Delivery Order</p>
        <h2>${nomorDO}</h2>
      </div>
      <span class="status-pill big">${data.status}</span>
    </div>

    <div class="progress-bar large">
      <div class="progress-fill" style="width:${progress}%"></div>
    </div>

    <div class="detail-grid">
      <div><span>Nama Mahasiswa</span><strong>${data.nama}</strong></div>
      <div><span>Ekspedisi</span><strong>${data.ekspedisi}</strong></div>
      <div><span>Tanggal Kirim</span><strong>${data.tanggalKirim}</strong></div>
      <div><span>Jenis Paket</span><strong>${data.paket}</strong></div>
      <div><span>Total Pembayaran</span><strong>${data.total}</strong></div>
    </div>

    <h3>Riwayat Perjalanan</h3>
    <ul class="timeline">${perjalananHtml}</ul>
  `;
}

function getProgressValue(status) {
  var statusLower = status.toLowerCase();

  if (statusLower.includes("dikirim")) return 100;
  if (statusLower.includes("perjalanan")) return 60;
  if (statusLower.includes("proses")) return 35;
  return 20;
}

/* =========================================================
   INFORMASI STOK BAHAN AJAR
========================================================= */
function initStok() {
  var tabelStok = document.getElementById("tabelStok");

  if (!tabelStok) {
    return;
  }

  renderTabelStok();

  var formTambahStok = document.getElementById("formTambahStok");

  if (!formTambahStok) {
    return;
  }

  formTambahStok.addEventListener("submit", function (event) {
    event.preventDefault();

    var stokBaru = {
      kodeLokasi: document.getElementById("kodeLokasi").value.trim(),
      kodeBarang: document.getElementById("kodeBarang").value.trim(),
      namaBarang: document.getElementById("namaBarang").value.trim(),
      jenisBarang: document.getElementById("jenisBarang").value.trim(),
      edisi: document.getElementById("edisi").value.trim(),
      stok: Number(document.getElementById("stok").value),

      // Tidak ada input cover di form.
      // Data baru akan ditampilkan tanpa gambar cover.
      cover: "",
    };

    dataBahanAjar.push(stokBaru);

    renderTabelStok();

    formTambahStok.reset();

    alert("Data stok baru berhasil ditambahkan.");
  });
}

function renderTabelStok() {
  var tbody = document.getElementById("tabelStok");

  if (!tbody) {
    return;
  }

  tbody.innerHTML = "";

  dataBahanAjar.forEach(function (item, index) {
    var coverHtml = "";

    if (item.cover) {
      coverHtml = `
        <img
          src="${item.cover}"
          alt="Cover ${item.namaBarang}"
          class="cover-buku cover-img"
          onerror="this.style.display='none'"
        >
      `;
    } else {
      coverHtml = `<span class="no-cover">-</span>`;
    }

    tbody.innerHTML += `
      <tr>
        <td>${index + 1}</td>
        <td>${coverHtml}</td>
        <td>${item.kodeLokasi}</td>
        <td>${item.kodeBarang}</td>
        <td class="stock-title-cell">${item.namaBarang}</td>
        <td>${item.jenisBarang}</td>
        <td>${item.edisi}</td>
        <td><strong>${item.stok}</strong></td>
      </tr>
    `;
  });
}
