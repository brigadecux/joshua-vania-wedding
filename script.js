const weddingDate = new Date('2027-11-27T09:00:00+07:00');

const MUSIC_ICON = `
<svg viewBox="0 0 24 24"
     fill="none"
     stroke="currentColor"
     stroke-width="2"
     stroke-linecap="round"
     stroke-linejoin="round">
  <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
  <path d="M15.54 8.46a5 5 0 0 1 0 7.07"/>
  <path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>
</svg>`;

const PLAY_ICON = `
<svg viewBox="0 0 24 24"
     fill="none"
     stroke="currentColor"
     stroke-width="2"
     stroke-linecap="round"
     stroke-linejoin="round">
  <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
  <line x1="23" y1="9" x2="17" y2="15"/>
  <line x1="17" y1="9" x2="23" y2="15"/>
</svg>`;
  
async function openInvitation(){
  const cover = document.getElementById('cover');
  const invitation = document.getElementById('invitation');

  // Siapkan halaman utama di belakang cover
  invitation.classList.remove('hidden');
  invitation.classList.add('fade-start');
  // Paksa browser merender beranda
  void invitation.offsetHeight;
  // Tunggu satu frame agar opacity 0 diterapkan
  await new Promise(resolve =>
    requestAnimationFrame(() =>
      requestAnimationFrame(resolve)
    )
  );
  // Mulai kedua animasi secara bersamaan
  cover.classList.add('fade-out');
  invitation.classList.add('fade-in');
  // Tunggu animasi selesai
  await new Promise(resolve => setTimeout(resolve, 1300));
  // Hilangkan cover setelah crossfade
  cover.style.display = 'none';
  // Kembali ke posisi paling atas pada kontainer scroll utama
  const contentScroller = document.getElementById('contentScrollContainer');
  if (contentScroller) {
    contentScroller.scrollTo({ top: 0, behavior: 'instant' });
  } else {
    window.scrollTo(0, 0);
  }

  // Jalankan Background Video
  // Video tetap muted agar autoplay didukung browser.
  const backgroundVideo = document.getElementById('backgroundVideo');
  if (backgroundVideo) {
    backgroundVideo.play().catch(() => {
      // Jika autoplay dibatasi browser, video dapat dimulai setelah interaksi berikutnya.
    });
  }

  // Jalankan Backsound
  const music = document.getElementById('weddingMusic');
  const control = document.getElementById('musicControl');

  control.classList.remove('hidden');

  try {
    await music.play();
    control.classList.add('playing');
    control.textContent = '♫';
    control.setAttribute('aria-label', 'Hentikan musik');
  } catch (error) {
    control.classList.remove('playing');
    control.textContent = '▶︎';
    control.setAttribute('aria-label', 'Putar musik');
  }
}

function toggleMusic(){
  const music = document.getElementById('weddingMusic');
  const control = document.getElementById('musicControl');

  if (music.paused) {
    music.play().then(() => {
      control.classList.add('playing');
      control.textContent = '♫';
      control.setAttribute('aria-label', 'Hentikan musik');
    }).catch(() => {
      control.textContent = '▶︎';
    });
  } else {
    music.pause();
    control.classList.remove('playing');
    control.textContent = '▶︎';
    control.setAttribute('aria-label', 'Putar musik');
  }
}

function updateCountdown(){
 const diff=weddingDate-new Date();
 if(diff<=0){['days','hours','minutes','seconds'].forEach(id=>document.getElementById(id).textContent='0');return}
 const d=Math.floor(diff/86400000),h=Math.floor(diff%86400000/3600000),m=Math.floor(diff%3600000/60000),s=Math.floor(diff%60000/1000);
 document.getElementById('days').textContent=d.toLocaleString('id-ID');
 document.getElementById('hours').textContent=String(h).padStart(2,'0');
 document.getElementById('minutes').textContent=String(m).padStart(2,'0');
 document.getElementById('seconds').textContent=String(s).padStart(2,'0');
}
updateCountdown();setInterval(updateCountdown,1000);
function showToast(msg){const t=document.getElementById('toast');t.textContent=msg;t.classList.remove('hidden');setTimeout(()=>t.classList.add('hidden'),2600)}
function safeText(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
const RSVP_ENDPOINT = 'https://script.google.com/macros/s/AKfycbxVRk2wcfQMZsH7dvxtktMOWwu1QhEHLHau9vSss64ytFGZ9usTt9Ygkb6zE86H5G-7/exec';

const rsvpForm = document.getElementById('rsvpForm');
const rsvpStatus = document.getElementById('rsvpStatus');
const guestNameInput = document.getElementById('guestName');
const guestCount = document.getElementById('guestCount');
const guestCountWrap = document.getElementById('guestCountWrap');
const submitButton = document.getElementById('submitRsvp');
const wishesList = document.getElementById('wishesList');
const rsvpSummary = document.getElementById('rsvpSummary');

let publicRsvps = [];
let isSubmitting = false;

function normalizeGuestName(value) {
  return String(value || '').trim().replace(/\s+/g, ' ').toLocaleLowerCase('id-ID');
}

function jsonpReadRsvps() {
  return new Promise((resolve, reject) => {
    const callbackName = 'rsvpPublicCallback_' + Date.now() + '_' + Math.floor(Math.random() * 100000);
    const script = document.createElement('script');
    let finished = false;
    const cleanup = () => {
      if (script.parentNode) script.parentNode.removeChild(script);
      try { delete window[callbackName]; } catch (_) { window[callbackName] = undefined; }
    };
    const timeout = setTimeout(() => {
      if (finished) return;
      finished = true; cleanup();
      reject(new Error('Waktu tunggu data RSVP habis.'));
    }, 15000);
    window[callbackName] = data => {
      if (finished) return;
      finished = true; clearTimeout(timeout); cleanup(); resolve(data);
    };
    script.onerror = () => {
      if (finished) return;
      finished = true; clearTimeout(timeout); cleanup();
      reject(new Error('Data RSVP belum dapat dimuat.'));
    };
    script.src = RSVP_ENDPOINT + '?callback=' + encodeURIComponent(callbackName) + '&t=' + Date.now();
    document.body.appendChild(script);
  });
}

function renderPublicRsvps() {
  wishesList.innerHTML = '';
  if (!publicRsvps.length) {
    rsvpSummary.textContent = 'Belum ada konfirmasi kehadiran.';
    return;
  }
  const hadir = publicRsvps.filter(item => item.kehadiran === 'Hadir').length;
  const tidakHadir = publicRsvps.filter(item => item.kehadiran === 'Tidak Hadir').length;
  rsvpSummary.textContent = publicRsvps.length + ' konfirmasi · ' + hadir + ' hadir · ' + tidakHadir + ' tidak dapat hadir';

  publicRsvps.slice().reverse().forEach(item => {
    const card = document.createElement('article');
    card.className = 'wish';

    // Nama undangan
    const name = document.createElement('strong');
    name.textContent = item.nama || 'Tamu Undangan';
    card.appendChild(name);

    // Detail kehadiran hanya ditampilkan jika Hadir
    if (item.kehadiran === 'Hadir') {
      const detail = document.createElement('p');
      detail.textContent = 'Konfirmasi: Hadir · Jumlah tamu: ' + Number(item.jumlah || 0) + ' orang';
      card.appendChild(detail);
    }

    // Ucapan dan doa
    if (item.ucapan) {
      const message = document.createElement('p');
      message.textContent = item.ucapan;
      card.appendChild(message);
    }
    wishesList.appendChild(card);
  });
  checkDuplicateName();
}

async function refreshPublicRsvps() {
  try {
    const result = await jsonpReadRsvps();
    if (!result || result.success !== true || !Array.isArray(result.entries)) {
      throw new Error('Format data RSVP tidak sesuai.');
    }
    publicRsvps = result.entries;
    renderPublicRsvps();
    return true;
  } catch (error) {
    rsvpSummary.textContent = 'Data konfirmasi belum dapat dimuat. Silakan muat ulang halaman beberapa saat lagi.';
    return false;
  }
}

function checkDuplicateName() {
  const normalized = normalizeGuestName(guestNameInput.value);
  const duplicateMessage = document.getElementById('duplicateNameStatus');
  if (!normalized) {
    duplicateMessage.style.display = 'none';
    duplicateMessage.textContent = '';
    submitButton.disabled = isSubmitting;
    return false;
  }
  const alreadySubmitted = publicRsvps.some(item => normalizeGuestName(item.nama) === normalized);
  if (alreadySubmitted) {
    submitButton.disabled = true;
    duplicateMessage.textContent = 'ⓘ Nama sudah digunakan atau sudah pernah mengirim konfirmasi RSVP.';
    duplicateMessage.style.display = 'block';
    return true;
  }
  duplicateMessage.style.display = 'none';
  duplicateMessage.textContent = '';
  submitButton.disabled = isSubmitting;
  if (!isSubmitting) rsvpStatus.textContent = 'Setiap nama hanya dapat mengirimkan satu konfirmasi.';
  return false;
}

document.querySelectorAll('input[name="attendance"]').forEach(radio => {
  radio.addEventListener('change', () => {
    const isPresent = document.querySelector('input[name="attendance"]:checked')?.value === 'Hadir';
    guestCountWrap.classList.toggle('hidden', !isPresent);
    guestCount.disabled = !isPresent;
  });
});

guestNameInput.addEventListener('input', checkDuplicateName);

rsvpForm.addEventListener('submit', async event => {
  event.preventDefault();
  if (isSubmitting) return;

  const nama = guestNameInput.value.trim().replace(/\s+/g, ' ');
  const attendance = document.querySelector('input[name="attendance"]:checked')?.value;
  const jumlah = attendance === 'Hadir' ? Number(guestCount.value) : 0;
  const ucapan = document.getElementById('message').value.trim();

  if (!nama || !attendance) {
    rsvpStatus.textContent = 'Mohon isi nama dan pilih konfirmasi kehadiran.';
    return;
  }
  if (checkDuplicateName()) return;

  isSubmitting = true;
  submitButton.disabled = true;
  submitButton.textContent = 'Mengirim...';
  rsvpStatus.textContent = 'Sedang menyimpan konfirmasi Anda...';

  try {
    await fetch(RSVP_ENDPOINT, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ nama, kehadiran: attendance, jumlah, ucapan })
    });

    let found = false;
    for (let attempt = 0; attempt < 5; attempt++) {
      await new Promise(resolve => setTimeout(resolve, 1200));
      await refreshPublicRsvps();
      found = publicRsvps.some(item => normalizeGuestName(item.nama) === normalizeGuestName(nama));
      if (found) break;
    }

    if (found) {
      rsvpStatus.textContent = 'Konfirmasi Anda sudah tersimpan. Terima kasih atas konfirmasi dan doa Anda.';
      showToast('Konfirmasi berhasil tersimpan.');
      rsvpForm.reset();
      guestCountWrap.classList.add('hidden');
      guestCount.disabled = false;
    } else {
      rsvpStatus.textContent = 'Konfirmasi belum dapat diverifikasi. Periksa koneksi lalu muat ulang halaman sebelum mencoba kembali.';
    }
  } catch (error) {
    rsvpStatus.textContent = 'Pengiriman belum dapat dipastikan. Silakan muat ulang halaman dan periksa daftar konfirmasi sebelum mencoba kembali.';
  } finally {
    isSubmitting = false;
    submitButton.textContent = 'Kirim Konfirmasi ♡';
    checkDuplicateName();
  }
});

/* =================================
   BRIDE & GROOM SCROLL ANIMATION
================================= */
function initBrideGroomAnimation() {
  const weddingParty = document.getElementById("bride-groom");
  if (!weddingParty) {
    console.warn("Section #bride-groom tidak ditemukan.");
    return;
  }
  const personSections = weddingParty.querySelectorAll(
    ".person-content"
  );
  if (!("IntersectionObserver" in window)) {
    weddingParty.querySelectorAll(".reveal-left").forEach(element => {
      element.classList.add("show");
    });
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const elements = entry.target.querySelectorAll(".reveal-left");
          elements.forEach(element => {
            element.classList.add("show");
          });
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.1
    }
  );

  personSections.forEach(section => {
    observer.observe(section);
  });
}

// Jalankan inisialisasi
initBrideGroomAnimation();

refreshPublicRsvps();

/* =================================
   GALLERY LIGHTBOX SWIPER SLIDER
================================= */
(function initGallerySwiper() {
  const galleryImages = Array.from(
    document.querySelectorAll("#gallery img")
  );

  const lightbox = document.getElementById("galleryLightbox");
  const viewport = document.getElementById("lightboxViewport");
  const track = document.getElementById("lightboxTrack");
  const counter = document.getElementById("lightboxCounter");
  const closeButton = document.getElementById("lightboxClose");
  const prevButton = document.getElementById("lightboxPrev");
  const nextButton = document.getElementById("lightboxNext");

  if (
    !galleryImages.length ||
    !lightbox ||
    !viewport ||
    !track
  ) return;

  const total = galleryImages.length;

  // Clone foto pertama dan terakhir untuk looping
  const slides = [
    galleryImages[total - 1],
    ...galleryImages,
    galleryImages[0]
  ];

  slides.forEach((source, index) => {
    const slide = document.createElement("div");
    slide.className = "lightbox-slide";

    const img = document.createElement("img");
    img.src = source.src;
    img.alt = source.alt || "Foto galeri";
    img.draggable = false;

    slide.appendChild(img);
    track.appendChild(slide);
  });

  let currentIndex = 0;
  let position = 1;
  let startX = 0;
  let currentX = 0;
  let isDragging = false;
  let isAnimating = false;
  let transitionTimer = null;

  function getWidth() {
    return viewport.clientWidth;
  }

  function updateCounter() {
    counter.textContent =
      (currentIndex + 1) + " / " + total;
  }

  function setPosition(animate = true) {
    track.style.transition = animate
      ? "transform 0.45s cubic-bezier(.22,.61,.36,1)"
      : "none";

    track.style.transform =
      `translate3d(${-position * getWidth()}px, 0, 0)`;
  }

  function openLightbox(index) {
    currentIndex = index;
    position = index + 1;

    updateCounter();
    lightbox.classList.add("active");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.classList.add("lightbox-open");

    requestAnimationFrame(() => {
      setPosition(false);
    });
  }

  function closeLightbox() {
    if (transitionTimer !== null) {
      clearTimeout(transitionTimer);
      transitionTimer = null;
    }
    isAnimating = false;
    isDragging = false;
    lightbox.classList.remove("active");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.classList.remove("lightbox-open");
  }

  function moveSlide(direction) {
    if (isAnimating || isDragging) return;
    isAnimating = true;
    position += direction;
    currentIndex = (currentIndex + direction + total) % total;
    updateCounter();
    setPosition(true);

    //Fallback hanya untuk anmiasi yang tidak memicu transitionend
    if (transitionTimer !== null) {
      clearTimeout(transitionTimer);
    }
    transitionTimer = setTimeout(() => {
      finishTransition();
    }, 700);
  }

  function nextSlide() {
    moveSlide(1);
  }

  function prevSlide() {
    moveSlide(-1);
  }

  // Setelah animasi selesai, atur ulang posisi jika melewati clone
  function finishTransition() {
    if (!isAnimating) return;
    // Hapus timer fallback yang masih aktif
    if (transitionTimer !== null) {
      clearTimeout(transitionTimer);
      transitionTimer = null;
    }

    // Reset posisi jika mencapai slide clone
    if (position === total + 1) {
      position = 1;
      setPosition(false);
    }else if (position === 0) {
      position = total;
      setPosition(false);
    }
    isAnimating = false;
  }

  //Deteksi animasi dibatalkan
  track.addEventListener("transitioncancel", event => {
    // Hanya proses transisi transform milik track
    if (event.target !== track) return;
    if (event.propertyName !== "transform") return;
    finishTransition();
  });

  // Klik foto pada gallery
  galleryImages.forEach((img, index) => {
    img.addEventListener("click", () => {
      openLightbox(index);
    });
  });

  // Tombol navigasi
  closeButton.addEventListener("click", closeLightbox);
  nextButton.addEventListener("click", nextSlide);
  prevButton.addEventListener("click", prevSlide);

  // Klik area gelap untuk menutup
  lightbox.addEventListener("click", event => {
    if (event.target === lightbox) {
      closeLightbox();
    }
  });

  // Drag dan swipe
  viewport.addEventListener("pointerdown", event => {

    if (!lightbox.classList.contains("active")) return;
    if (isAnimating) return;
    if (event.pointerType === "mouse" && event.button !== 0) return;

    isDragging = true;
    startX = event.clientX;
    currentX = startX;

    viewport.classList.add("dragging");
    track.style.transition = "none";

    viewport.setPointerCapture(event.pointerId);
  });

  viewport.addEventListener("pointermove", event => {

    if (!isDragging) return;

    currentX = event.clientX;

    const distance = currentX - startX;

    track.style.transform =
      `translate3d(${-position * getWidth() + distance}px, 0, 0)`;
  });

  function endDrag() {

    if (!isDragging) return;

    isDragging = false;
    viewport.classList.remove("dragging");

    const distance = currentX - startX;
    const threshold = Math.min(80, getWidth() * 0.15);

    if (distance < -threshold) {
      nextSlide();
    } else if (distance > threshold) {
      prevSlide();
    } else {
      setPosition(true);
    }
  }

  viewport.addEventListener("pointerup", endDrag);
  viewport.addEventListener("pointercancel", endDrag);

  // Keyboard desktop
  document.addEventListener("keydown", event => {

    if (!lightbox.classList.contains("active")) return;

    if (event.key === "Escape") closeLightbox();
    if (event.key === "ArrowRight") nextSlide();
    if (event.key === "ArrowLeft") prevSlide();
  });

  // Sesuaikan posisi ketika ukuran layar berubah
  window.addEventListener("resize", () => {
    if (lightbox.classList.contains("active")) {
      setPosition(false);
    }
  });
})();