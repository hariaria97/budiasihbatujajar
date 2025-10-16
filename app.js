/* ===================================================
   SD Negeri Budi Asih
   app.js (Versi Final 2025)
   =================================================== */

// ------------------------------
// 🔹 Navigasi Halaman (SPA)
// ------------------------------
const pages = document.querySelectorAll(".page");
const navBtns = document.querySelectorAll("nav button, .btn[data-page]");
const mainNav = document.getElementById("mainNav");
const mobileToggle = document.getElementById("mobileToggle");

function goTo(pageId) {
  pages.forEach(p => {
    p.classList.remove("active");
    p.style.display = "none";
  });

  const target = document.getElementById(pageId);
  if (target) {
    target.style.display = "block";
    void target.offsetWidth; // reset animasi
    target.classList.add("active");
  }

  navBtns.forEach(b => b.classList.toggle("active", b.dataset.page === pageId));
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// Navigasi klik
navBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    const page = btn.dataset.page;
    goTo(page);
    // 🔸 Tutup menu mobile setelah klik
    if (window.innerWidth < 900) {
      mainNav.style.display = "none";
    }
  });
});

// Default ke Beranda
goTo("home");

// ------------------------------
// 🔹 Tombol Menu Mobile
// ------------------------------
mobileToggle.addEventListener("click", () => {
  if (mainNav.style.display === "flex") {
    mainNav.style.display = "none";
  } else {
    mainNav.style.display = "flex";
    mainNav.style.flexDirection = "column";
    mainNav.style.position = "absolute";
    mainNav.style.top = "70px";
    mainNav.style.right = "16px";
    mainNav.style.background = "linear-gradient(90deg, var(--primary), var(--secondary))";
    mainNav.style.padding = "10px";
    mainNav.style.borderRadius = "10px";
    mainNav.style.zIndex = "9999";
  }
});

// ------------------------------
// 🔹 Tahun Otomatis di Footer
// ------------------------------
document.getElementById("year").textContent = new Date().getFullYear();

// ------------------------------
// 🔹 Slider Otomatis di Beranda
// ------------------------------
let currentSlide = 0;
function changeSlide() {
  const slides = document.querySelectorAll(".hero-slider .slide");
  if (!slides.length) return;
  slides.forEach(s => s.classList.remove("active"));
  currentSlide = (currentSlide + 1) % slides.length;
  slides[currentSlide].classList.add("active");
}
setInterval(changeSlide, 5000); // 5 detik

// ------------------------------
// 🔹 Data Berita Sekolah
// ------------------------------
const sampleNews = [
  { id: 1, title: "Pembukaan Tahun Ajaran Baru", date: "2025-07-14", tag: "Info", excerpt: "Upacara pembukaan tahun ajaran baru di lapangan sekolah." },
  { id: 2, title: "Pentas Seni Siswa", date: "2025-08-22", tag: "Kegiatan", excerpt: "Penampilan seni siswa kelas 4-6 menampilkan kreasi budaya daerah." },
  { id: 3, title: "Libur Semester", date: "2025-12-20", tag: "Pengumuman", excerpt: "Libur semester dimulai 20 Desember hingga 5 Januari." }
];

function renderNews() {
  const el = document.getElementById("newsList");
  if (!el) return;
  el.innerHTML = sampleNews
    .map(
      n => `
      <div class="list-item">
        <img src="https://picsum.photos/seed/news${n.id}/400/280" alt="${n.title}">
        <div style="flex:1">
          <div style="display:flex;justify-content:space-between;">
            <div><span class="tag">${n.tag}</span><strong style="display:block;margin-top:6px">${n.title}</strong></div>
            <div class="muted">${n.date}</div>
          </div>
          <div class="muted" style="margin-top:8px">${n.excerpt}</div>
        </div>
      </div>`
    )
    .join("");
}
renderNews();

// ------------------------------
// 🔹 Galeri Foto & Video
// ------------------------------
const sampleGallery = [
  { type: "img", src: "https://picsum.photos/id/1011/1600/1200", alt: "Kegiatan Belajar" },
  { type: "img", src: "https://picsum.photos/id/1035/1600/1200", alt: "Pentas Seni" },
  { type: "img", src: "https://picsum.photos/id/1040/1600/1200", alt: "Upacara Bendera" },
  { type: "video", src: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4", alt: "Video Kegiatan" }
];

function renderGallery() {
  const g = document.getElementById("galleryGrid");
  if (!g) return;
  g.innerHTML = sampleGallery
    .map(it =>
      it.type === "img"
        ? `<img src="${it.src}" alt="${it.alt}" data-full="${it.src}">`
        : `<video controls preload="metadata" src="${it.src}" title="${it.alt}"></video>`
    )
    .join("");
  g.querySelectorAll("img[data-full]").forEach(img =>
    img.addEventListener("click", () =>
      openLightbox(`<img src="${img.dataset.full}" style="max-width:100%;height:auto;">`)
    )
  );
}
renderGallery();

// ------------------------------
// 🔹 Guru & Tenaga Pendidik
// ------------------------------
const sampleTeachers = [
  { name: "Ibu Hj. Nani Rohaeni, S.Ag, M.Pd.", role: "Kepala Sekolah" },
  { name: "Bapak Azka Maulana Ry.H", role: "Operator" },
  { name: "Ibu Yeti Nuraeni, S.Pd, Gr.", role: "Guru Kelas 6" },
  { name: "Ibu Dewi Kuraeni, S.Pd, SD.", role: "Guru Kelas 1" },
  { name: "Ibu Ance Ratna, S.Pd, M.Pd.", role: "Guru PJOK" },
  { name: "Bapak Hasan", role: "Guru PABP" },
  { name: "Ibu Endang Laelasari", role: "Guru Kelas 4" },
  { name: "Ibu Sulastri", role: "Guru Kelas 2" },
  { name: "Ibu Sadiah", role: "Guru Kelas 3" },
  { name: "Bapak Hari Aria.S", role: "Guru Kelas 5" },
  { name: "Bapak Wahyudin", role: "Penjaga Sekolah" }
];

function renderTeachers() {
  const t = document.getElementById("teachersList");
  if (!t) return;
  t.innerHTML = sampleTeachers
    .map(tc => `
      <div class="teacher card">
        <div class="avatar">${tc.name.split(" ").map(s => s[0]).slice(0, 2).join("")}</div>
        <div><strong>${tc.name}</strong><div class="muted">${tc.role}</div></div>
      </div>`)
    .join("");
}
renderTeachers();

// ------------------------------
// 🔹 Kalender Akademik
// ------------------------------
const sampleEvents = [
  { date: "2025-07-14", title: "Pembukaan Tahun Ajaran Baru", desc: "Upacara pembukaan." },
  { date: "2025-08-22", title: "Pentas Seni", desc: "Pentas seni tahunan siswa." },
  { date: "2025-12-20", title: "Libur Semester", desc: "Awal liburan sekolah." }
];

function renderCalendar(date = new Date()) {
  const cg = document.getElementById("calendarGrid");
  if (!cg) return;
  cg.innerHTML = "";
  const year = date.getFullYear(),
    month = date.getMonth();
  const days = ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"];
  days.forEach(d => {
    const el = document.createElement("div");
    el.className = "muted";
    el.style.fontWeight = "700";
    el.style.textAlign = "center";
    el.textContent = d;
    cg.appendChild(el);
  });

  const first = new Date(year, month, 1),
    start = first.getDay();
  for (let i = 0; i < start; i++) {
    const blank = document.createElement("div");
    blank.className = "cal-day";
    blank.style.background = "transparent";
    cg.appendChild(blank);
  }

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  for (let d = 1; d <= daysInMonth; d++) {
    const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
    const el = document.createElement("div");
    el.className = "cal-day";
    el.innerHTML = `<div class="date">${d}</div>`;
    sampleEvents
      .filter(ev => ev.date === dateStr)
      .forEach(ev => {
        const pill = document.createElement("div");
        pill.className = "event-pill";
        pill.textContent = ev.title;
        pill.title = ev.desc;
        el.appendChild(pill);
      });
    el.addEventListener("click", () => {
      const evs = sampleEvents.filter(ev => ev.date === dateStr);
      if (evs.length) {
        Swal.fire({
          title: `Acara ${d} ${date.toLocaleString("id-ID", { month: "long" })}`,
          html: evs.map(e => `<b>${e.title}</b><br>${e.desc}`).join("<hr>"),
          icon: "info",
          confirmButtonColor: "#4caf50"
        });
      }
    });
    cg.appendChild(el);
  }
}
renderCalendar(new Date());

// ------------------------------
// 🔹 PPDB Online + Ekspor CSV
// ------------------------------
const ppdbForm = document.getElementById("ppdbForm");
if (ppdbForm) {
  ppdbForm.addEventListener("submit", e => {
    e.preventDefault();
    const data = {
      id: Date.now(),
      name: document.getElementById("reg_name").value,
      parent: document.getElementById("reg_parent").value,
      phone: document.getElementById("reg_phone").value,
      dob: document.getElementById("reg_dob").value,
      grade: document.getElementById("reg_grade").value,
      notes: document.getElementById("reg_notes").value
    };
    const list = JSON.parse(localStorage.getItem("ppdb_list") || "[]");
    list.push(data);
    localStorage.setItem("ppdb_list", JSON.stringify(list));

    Swal.fire("Pendaftaran Berhasil!", "Data tersimpan di browser Anda.", "success");
    e.target.reset();
  });
}

// Tombol Ekspor CSV
document.getElementById("exportBtn")?.addEventListener("click", () => {
  const list = JSON.parse(localStorage.getItem("ppdb_list") || "[]");
  if (!list.length) {
    Swal.fire("Tidak Ada Data", "Belum ada data pendaftaran tersimpan.", "info");
    return;
  }
  const header = ["Nama", "Wali", "Telepon", "Tanggal Lahir", "Kelas", "Alamat"];
  const rows = list.map(d => [d.name, d.parent, d.phone, d.dob, d.grade, d.notes]);
  const csv = [header, ...rows].map(r => r.join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "data_ppdb_sd_budi_asih.csv";
  a.click();
  URL.revokeObjectURL(url);
});

// ------------------------------
// 🔹 Form Kontak Sekolah
// ------------------------------
document.getElementById("contactForm")?.addEventListener("submit", e => {
  e.preventDefault();
  const msg = {
    id: Date.now(),
    name: document.getElementById("ct_name").value,
    email: document.getElementById("ct_email").value,
    subject: document.getElementById("ct_subject").value,
    message: document.getElementById("ct_message").value
  };
  const msgs = JSON.parse(localStorage.getItem("site_messages") || "[]");
  msgs.push(msg);
  localStorage.setItem("site_messages", JSON.stringify(msgs));

  Swal.fire("Pesan Terkirim!", "Terima kasih atas tanggapan Anda.", "success");
  e.target.reset();
});

// ------------------------------
// 🔹 Lightbox Galeri
// ------------------------------
function openLightbox(html) {
  const lb = document.getElementById("lightbox");
  const inner = document.getElementById("lightboxInner");
  inner.innerHTML = html + `<div style="text-align:center;padding:10px;"><button onclick="closeLightbox()" class="btn">Tutup</button></div>`;
  lb.style.display = "grid";
}
function closeLightbox() {
  document.getElementById("lightbox").style.display = "none";
  document.getElementById("lightboxInner").innerHTML = "";
}

// ------------------------------
// 🔹 Mode Gelap (Dark Mode)
// ------------------------------
const darkToggle = document.getElementById("darkModeToggle");
if (darkToggle) {
  darkToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    const isDark = document.body.classList.contains("dark-mode");
    darkToggle.textContent = isDark ? "☀️ Mode Terang" : "🌙 Mode Gelap";
    localStorage.setItem("darkMode", isDark);
  });

  // Restore preferensi user
  if (localStorage.getItem("darkMode") === "true") {
    document.body.classList.add("dark-mode");
    darkToggle.textContent = "☀️ Mode Terang";
  }
}
