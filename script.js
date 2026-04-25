document.addEventListener("DOMContentLoaded", function() {
    const track = document.getElementById('productTrack');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const dots = document.querySelectorAll('.dot');
    
    // Simpan jumlah kartu asli (6 kartu) sebelum digandakan
    const originalCardsCount = track.children.length;

    let isPaused = false;
    let autoplayInterval;

    // ==========================================
    // 1. TRIK INFINITE SCROLL (CLONING)
    // ==========================================
    // Gandakan seluruh isi HTML produk menjadi 2x lipat secara otomatis
    track.innerHTML += track.innerHTML;

    // Fungsi untuk mengukur lebar 1 langkah geser (lebar kartu + jarak)
    const getScrollAmount = () => track.firstElementChild.offsetWidth + 24;

    // Pindahkan posisi awal ke kelompok kedua, agar jika user langsung 
    // menekan tombol kiri (Prev), carousel tidak mentok.
    setTimeout(() => {
        track.style.scrollBehavior = 'auto'; // Matikan transisi sementara
        track.scrollLeft = getScrollAmount() * originalCardsCount;
        track.style.scrollBehavior = 'smooth'; // Nyalakan kembali
    }, 100);


    // ==========================================
    // 2. LOGIKA "SEAMLESS JUMP" (Lompatan Rahasia)
    // ==========================================
    track.addEventListener('scroll', () => {
        // Tepat separuh dari total panjang track (karena elemen digandakan 2x)
        const halfScrollWidth = track.scrollWidth / 2;

        // Jika user scroll terlalu jauh ke kanan, lompat ke posisi kiri diam-diam
        if (track.scrollLeft >= track.scrollWidth - track.clientWidth - 10) {
            track.style.scrollBehavior = 'auto';
            track.scrollLeft -= halfScrollWidth;
            setTimeout(() => track.style.scrollBehavior = 'smooth', 10); // 10ms delay agar stabil
        }
        // Jika user scroll mentok ke kiri, lompat ke kanan diam-diam
        else if (track.scrollLeft <= 5) {
            track.style.scrollBehavior = 'auto';
            track.scrollLeft += halfScrollWidth;
            setTimeout(() => track.style.scrollBehavior = 'smooth', 10);
        }

        // --- UPDATE TITIK INDIKATOR ---
        // Hitung indeks kartu yang sedang dilihat
        let currentIndex = Math.round(track.scrollLeft / getScrollAmount());
        
        // Gunakan fungsi modulo (%) agar angka indeks selalu kembali ke rentang 0-5
        // meskipun pengguna sudah bergeser hingga kartu ke-11
        let dotIndex = currentIndex % originalCardsCount; 

        // Hindari error perhitungan saat awal muat
        if (!isNaN(dotIndex) && dots.length > 0) {
            dots.forEach(dot => dot.classList.remove('active'));
            if (dots[dotIndex]) dots[dotIndex].classList.add('active');
        }
    });

    // ==========================================
    // 3. LOGIKA AUTOPLAY & SMART PAUSE
    // ==========================================
    function startAutoplay() {
        autoplayInterval = setInterval(() => {
            if (!isPaused) {
                track.scrollBy({ left: getScrollAmount(), behavior: 'smooth' });
            }
        }, 3000); // 3 detik
    }

    // Jeda otomatis jika mouse di atas area, atau layar sentuh ditekan
    track.addEventListener('mouseenter', () => isPaused = true);
    track.addEventListener('mouseleave', () => isPaused = false);
    track.addEventListener('touchstart', () => isPaused = true);
    window.addEventListener('scroll', () => isPaused = false);


    // ==========================================
    // 4. KONTROL MANUAL (TOMBOL & TITIK)
    // ==========================================
    if (nextBtn && prevBtn) {
        nextBtn.addEventListener('click', () => {
            isPaused = true;
            track.scrollBy({ left: getScrollAmount(), behavior: 'smooth' });
            setTimeout(() => isPaused = false, 4000); // Lanjut otomatis setelah 4 detik
        });
        
        prevBtn.addEventListener('click', () => {
            isPaused = true;
            track.scrollBy({ left: -getScrollAmount(), behavior: 'smooth' });
            setTimeout(() => isPaused = false, 4000);
        });
    }

    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            isPaused = true;
            // Deteksi di "set" mana user sekarang berada, lalu lompat ke indeks produk di set tersebut
            const currentCycle = Math.floor(track.scrollLeft / (track.scrollWidth / 2));
            const targetScroll = (index + (currentCycle * originalCardsCount)) * getScrollAmount();
            
            track.scrollTo({ left: targetScroll, behavior: 'smooth' });
            setTimeout(() => isPaused = false, 4000);
        });
    });


    // ==========================================
    // 5. ANIMASI 3D BALIK KARTU (FLIP CARD)
    // ==========================================
    // Harus menggunakan window. agar bisa dipanggil oleh tag HTML onclick="toggleCard(this)"
    window.toggleCard = function(cardElement) {
        isPaused = true; // Berhenti geser saat membaca
        cardElement.classList.toggle('flipped');
        
        // Menutup semua kartu lain yang masih terbuka (baik set asli maupun set clone)
        document.querySelectorAll('.product-card').forEach(c => {
            if (c !== cardElement) c.classList.remove('flipped');
        });
    };

    // Jalankan mesin
    startAutoplay();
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