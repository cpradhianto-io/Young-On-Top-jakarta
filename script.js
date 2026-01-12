// Fungsi untuk memicu animasi saat scroll
function reveal() {
    const reveals = document.querySelectorAll(".reveal");
    
    reveals.forEach(element => {
        const windowHeight = window.innerHeight;
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < windowHeight - elementVisible) {
            element.classList.add("active");
        }
    });
}

// Jalankan fungsi saat scroll
window.addEventListener("scroll", reveal);

// Jalankan sekali saat halaman dimuat (untuk elemen yang sudah terlihat)
window.onload = reveal;

// Smooth Scroll untuk navigasi internal
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});