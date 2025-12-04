// Contoh: menampilkan pesan ketika halaman dimuat
document.addEventListener("DOMContentLoaded", function() {
    console.log("Portfolio loaded successfully!");
});

// Contoh: smooth scroll ke section (opsional karena bootstrap sudah smooth)
const links = document.querySelectorAll('a.nav-link');
links.forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        target.scrollIntoView({ behavior: 'smooth' });
    });
});

// Contoh: efek hover untuk profile image (opsional karena sudah ada di CSS)
const profileImg = document.querySelector('.profile-img');
profileImg.addEventListener('mouseenter', () => {
    profileImg.style.transform = 'scale(1.05)';
});
profileImg.addEventListener('mouseleave', () => {
    profileImg.style.transform = 'scale(1)';
});