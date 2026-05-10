function getCurrentUser() {
  const userJson = localStorage.getItem("userLoginUT");
  return userJson ? JSON.parse(userJson) : null;
}

function requireLogin() {
  const user = getCurrentUser();
  if (!user) {
    window.location.href = "login.html";
    return null;
  }
  return user;
}

function logout() {
  localStorage.removeItem("userLoginUT");
  window.location.href = "login.html";
}

function showUserInfo() {
  const user = getCurrentUser();
  const userInfo = document.getElementById("userInfo");
  if (user && userInfo) {
    userInfo.textContent = `${user.nama} • ${user.role}`;
  }
}

function showGreeting() {
  const greetingEl = document.getElementById("greeting");
  const greetingSubEl = document.getElementById("greetingSub");
  const user = getCurrentUser();
  if (!greetingEl || !user) return;

  const hour = new Date().getHours();
  let greeting = "Selamat malam";
  if (hour >= 5 && hour < 11) greeting = "Selamat pagi";
  else if (hour >= 11 && hour < 15) greeting = "Selamat siang";
  else if (hour >= 15 && hour < 18) greeting = "Selamat sore";

  greetingEl.textContent = `${greeting}, ${user.nama}!`;
  if (greetingSubEl) {
    greetingSubEl.textContent = `Anda login sebagai ${user.role} di ${user.lokasi}. Silakan pilih menu layanan bahan ajar.`;
  }
}

function initLoginPage() {
  const form = document.getElementById("loginForm");
  if (!form) return;

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    const user = dataPengguna.find(function (item) {
      return item.email === email && item.password === password;
    });

    if (!user) {
      alert("email/password yang anda masukkan salah");
      return;
    }

    localStorage.setItem("userLoginUT", JSON.stringify(user));
    window.location.href = "dashboard.html";
  });
}

function openModal(id) {
  const modal = document.getElementById(id);
  if (modal) modal.classList.add("show");
}

function closeModal(id) {
  const modal = document.getElementById(id);
  if (modal) modal.classList.remove("show");
}

function initModals() {
  document.querySelectorAll("[data-open-modal]").forEach(function (button) {
    button.addEventListener("click", function () {
      openModal(button.dataset.openModal);
    });
  });

  document.querySelectorAll("[data-close-modal]").forEach(function (button) {
    button.addEventListener("click", function () {
      closeModal(button.dataset.closeModal);
    });
  });

  document.querySelectorAll(".modal").forEach(function (modal) {
    modal.addEventListener("click", function (event) {
      if (event.target === modal) modal.classList.remove("show");
    });
  });
}

function statusBadgeClass(status) {
  const lowered = status.toLowerCase();
  if (lowered.includes("selesai")) return "badge-green";
  if (lowered.includes("kirim")) return "badge-blue";
  if (lowered.includes("perjalanan")) return "badge-orange";
  return "badge-red";
}

function getProgressPercent(status, stepCount) {
  const lowered = status.toLowerCase();
  if (lowered.includes("selesai")) return 100;
  if (lowered.includes("dikirim") && stepCount >= 5) return 100;
  if (lowered.includes("dikirim")) return 75;
  if (lowered.includes("perjalanan")) return 60;
  return 30;
}

function initDashboardPage() {
  const user = requireLogin();
  if (!user) return;

  showUserInfo();
  showGreeting();

  const totalStok = dataBahanAjar.reduce(function (sum, item) {
    return sum + Number(item.stok);
  }, 0);

  const reportTotalStok = document.getElementById("reportTotalStok");
  const reportTotalBarang = document.getElementById("reportTotalBarang");
  const reportTotalDO = document.getElementById("reportTotalDO");

  if (reportTotalStok) reportTotalStok.textContent = totalStok.toLocaleString("id-ID") + " eksemplar";
  if (reportTotalBarang) reportTotalBarang.textContent = dataBahanAjar.length + " jenis bahan ajar";
  if (reportTotalDO) reportTotalDO.textContent = Object.keys(dataTracking).length + " delivery order";

  renderHistoryTable();
}

function renderHistoryTable() {
  const tbody = document.getElementById("historyTableBody");
  if (!tbody) return;

  tbody.innerHTML = "";
  Object.keys(dataTracking).forEach(function (nomorDO) {
    const item = dataTracking[nomorDO];
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${item.nomorDO}</td>
      <td>${item.nama}</td>
      <td>${item.ekspedisi}</td>
      <td>${item.tanggalKirim}</td>
      <td><span class="badge ${statusBadgeClass(item.status)}">${item.status}</span></td>
      <td>${item.total}</td>
    `;
    tbody.appendChild(row);
  });
}

function initTrackingPage() {
  const user = requireLogin();
  if (!user) return;

  showUserInfo();
  const form = document.getElementById("trackingForm");
  const input = document.getElementById("nomorDO");

  if (!form || !input) return;

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    const nomorDO = input.value.trim();
    const result = dataTracking[nomorDO];

    if (!result) {
      alert("Nomor Delivery Order tidak ditemukan");
      document.getElementById("trackingResult").classList.remove("show");
      return;
    }

    renderTrackingResult(result);
  });
}

function renderTrackingResult(data) {
  const resultBox = document.getElementById("trackingResult");
  const progress = getProgressPercent(data.status, data.perjalanan.length);

  document.getElementById("resultName").textContent = data.nama;
  document.getElementById("resultDO").textContent = data.nomorDO;
  document.getElementById("resultStatus").textContent = data.status;
  document.getElementById("resultStatus").className = `badge ${statusBadgeClass(data.status)}`;
  document.getElementById("resultExpedition").textContent = data.ekspedisi;
  document.getElementById("resultDate").textContent = data.tanggalKirim;
  document.getElementById("resultPackage").textContent = data.paket;
  document.getElementById("resultTotal").textContent = data.total;
  document.getElementById("progressFill").style.width = progress + "%";
  document.getElementById("progressText").textContent = progress + "% progress pengiriman";

  const timeline = document.getElementById("trackingTimeline");
  timeline.innerHTML = "";
  data.perjalanan.forEach(function (step) {
    const li = document.createElement("li");
    li.innerHTML = `<strong>${step.waktu}</strong><span>${step.keterangan}</span>`;
    timeline.appendChild(li);
  });

  resultBox.classList.add("show");
}

function renderStockTable() {
  const tbody = document.getElementById("stockTableBody");
  if (!tbody) return;

  tbody.innerHTML = "";
  dataBahanAjar.forEach(function (item, index) {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${index + 1}</td>
      <td><img class="cover-img" src="${item.cover}" alt="Cover ${item.namaBarang}" onerror="this.style.display='none'; this.parentElement.textContent='-';"></td>
      <td>${item.kodeLokasi}</td>
      <td>${item.kodeBarang}</td>
      <td>${item.namaBarang}</td>
      <td>${item.jenisBarang}</td>
      <td>${item.edisi}</td>
      <td><span class="badge ${item.stok < 200 ? 'badge-orange' : 'badge-green'}">${item.stok}</span></td>
    `;
    tbody.appendChild(row);
  });
}

function initStockPage() {
  const user = requireLogin();
  if (!user) return;

  showUserInfo();
  renderStockTable();

  const form = document.getElementById("stockForm");
  if (!form) return;

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const newItem = {
      kodeLokasi: document.getElementById("kodeLokasi").value.trim(),
      kodeBarang: document.getElementById("kodeBarang").value.trim(),
      namaBarang: document.getElementById("namaBarang").value.trim(),
      jenisBarang: document.getElementById("jenisBarang").value.trim(),
      edisi: document.getElementById("edisi").value.trim(),
      stok: Number(document.getElementById("stok").value),
      cover: document.getElementById("cover").value.trim() || "assets/img/default_cover.jpg"
    };

    if (!newItem.kodeLokasi || !newItem.kodeBarang || !newItem.namaBarang || !newItem.jenisBarang || !newItem.edisi || Number.isNaN(newItem.stok)) {
      alert("Mohon lengkapi semua data stok terlebih dahulu");
      return;
    }

    dataBahanAjar.push(newItem);
    renderStockTable();
    form.reset();
    alert("Data stok bahan ajar berhasil ditambahkan");
  });
}

document.addEventListener("DOMContentLoaded", function () {
  initModals();

  if (document.body.dataset.page === "login") initLoginPage();
  if (document.body.dataset.page === "dashboard") initDashboardPage();
  if (document.body.dataset.page === "tracking") initTrackingPage();
  if (document.body.dataset.page === "stok") initStockPage();
});
