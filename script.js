// SCRIPT.JS - MD CARS SITE INTERACTIONS (Netflix Style)

// ===== Mobile Menu Toggle =====
const menuBtn = document.querySelector('.menu-btn');
const navLinks = document.querySelector('.nav-links');

if (menuBtn) {
  menuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });
}

// ===== Auto Slider (Horizontal Scroll Like Netflix) =====
const sliders = document.querySelectorAll('.slider');

sliders.forEach((slider) => {
  let scrollAmount = 0;
  setInterval(() => {
    if (scrollAmount >= slider.scrollWidth - slider.clientWidth) {
      scrollAmount = 0;
    } else {
      scrollAmount += 2; // speed
    }
    slider.scrollTo({ left: scrollAmount, behavior: "smooth" });
  }, 50); // delay
});

// ===== Fullscreen Image Preview (Future Feature - Lightbox) =====
// Function can be activated later in gallery
// document.querySelectorAll('.slider img').forEach(img => {
//   img.addEventListener('click', () => {
//     // Open modal preview
//   });
//});

// ===== Auto Year Update In Footer =====
const yearSpan = document.querySelector('.year');
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}
