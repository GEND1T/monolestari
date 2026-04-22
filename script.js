document.addEventListener("DOMContentLoaded", function() {
    const track = document.getElementById('productTrack');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const dots = document.querySelectorAll('.dot');
    const cards = document.querySelectorAll('.product-card');

    // --- FUNGSI TOMBOL PANAH ---
    nextBtn.addEventListener('click', () => {
        // Geser ke kanan selebar 1 kartu + jarak(gap)
        const scrollAmount = cards[0].offsetWidth + 24; 
        track.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    });

    prevBtn.addEventListener('click', () => {
        // Geser ke kiri
        const scrollAmount = cards[0].offsetWidth + 24; 
        track.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    });

    // --- FUNGSI INDIKATOR TITIK (DOTS) ---
    track.addEventListener('scroll', () => {
        // Deteksi produk mana yang sedang berada di layar
        let index = Math.round(track.scrollLeft / track.offsetWidth);
        
        // Hapus class 'active' dari semua titik
        dots.forEach(dot => dot.classList.remove('active'));
        
        // Tambahkan class 'active' ke titik yang sesuai (jika ada)
        if (dots[index]) {
            dots[index].classList.add('active');
        }
    });

    // (Opsional) Jika titik diklik, geser ke produk yang sesuai
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            const scrollAmount = index * (cards[0].offsetWidth + 24);
            track.scrollTo({ left: scrollAmount, behavior: 'smooth' });
        });
    });
});

document.addEventListener('DOMContentLoaded', () => {
    const header = document.querySelector('.header-container');
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const mobileNav = document.querySelector('.mobile-nav');

    // 1. Efek Header saat Scroll
    window.addEventListener('scroll', () => {
        // Jika posisi scroll lebih dari 50px, tambahkan class 'header-scrolled'
        if (window.scrollY > 50) {
            header.classList.add('header-scrolled');
        } else {
            header.classList.remove('header-scrolled');
        }
    });

    // 2. Logika Hamburger Menu (Buka/Tutup)
    mobileMenuBtn.addEventListener('click', () => {
        // Toggle class 'active' untuk menampilkan menu
        mobileNav.classList.toggle('active');
        
        // Opsional: Animasi sederhana pada tombol hamburger
        mobileMenuBtn.style.transform = mobileNav.classList.contains('active') 
            ? 'rotate(90deg)' 
            : 'rotate(0deg)';
    });

    // 3. Menutup menu saat link diklik (UX yang baik untuk mobile)
    const navLinks = document.querySelectorAll('.mobile-nav a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileNav.classList.remove('active');
        });
    });
});


// --- FITUR GANTI BAHASA (LANGUAGE SWITCHER) ---
const langBtn = document.getElementById('langBtn');
const langDropdown = document.getElementById('langDropdown');
const langOptions = document.querySelectorAll('.lang-option');
const currentFlag = document.getElementById('currentFlag');
const currentLang = document.getElementById('currentLang');

// 1. Membuka/Menutup dropdown bahasa saat tombol diklik
langBtn.addEventListener('click', (e) => {
    e.stopPropagation(); // Mencegah event klik menyebar
    langDropdown.classList.toggle('show');
});

// Menutup dropdown jika user mengklik area lain di luar kotak
document.addEventListener('click', (e) => {
    if (!langBtn.contains(e.target) && !langDropdown.contains(e.target)) {
        langDropdown.classList.remove('show');
    }
});

// 2. Logika Mengganti Bahasa
langOptions.forEach(option => {
    option.addEventListener('click', (e) => {
        e.preventDefault(); 
        
        const selectedLang = option.getAttribute('data-lang');
        const selectedFlagCode = option.getAttribute('data-flag'); // Ambil kode negara
        const selectedText = selectedLang.toUpperCase();

        // Update gambar bendera dan teks
        currentFlag.src = `https://flagcdn.com/w20/${selectedFlagCode}.png`;
        currentLang.innerText = selectedText;
        
        langDropdown.classList.remove('show');

        const translatableElements = document.querySelectorAll('[data-id][data-en]');
        translatableElements.forEach(el => {
            el.innerHTML = el.getAttribute(`data-${selectedLang}`);
        });
    });
});

// --- ANIMASI SAAT SCROLL (INTERSECTION OBSERVER) ---
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15 // Animasi mulai saat elemen 15% terlihat di layar
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
            observer.unobserve(entry.target); // Animasi hanya berjalan 1x
        }
    });
}, observerOptions);

// Menerapkan observer ke semua elemen dengan class 'animate-on-scroll'
document.addEventListener('DOMContentLoaded', () => {
    const hiddenElements = document.querySelectorAll('.animate-on-scroll');
    hiddenElements.forEach((el) => observer.observe(el));
});