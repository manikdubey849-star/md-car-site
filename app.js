// ===== HAMBURGER + DRAWER =====
const hamburger = document.getElementById("hamburger");
const drawer = document.getElementById("drawer");
const closeDrawer = document.getElementById("closeDrawer");

hamburger.addEventListener("click", () => {
  drawer.style.display = "flex";
});

closeDrawer.addEventListener("click", () => {
  drawer.style.display = "none";
});

// ===== SCROLL SHELVES =====
const controls = document.querySelectorAll(".circle");

controls.forEach(button => {
  button.addEventListener("click", () => {
    const action = button.dataset.action;
    const shelf = button.closest(".shelf").querySelector(".shelf-track");
    const scrollAmount = 300;

    if (action === "next") shelf.scrollLeft += scrollAmount;
    if (action === "prev") shelf.scrollLeft -= scrollAmount;
  });
});

// ===== LIGHTBOX IMAGE POPUP =====
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxClose = document.getElementById("lightboxClose");

document.querySelectorAll(".card img").forEach(img => {
  img.addEventListener("click", () => {
    lightboxImage.src = img.src; // can change to img.dataset.full if large img added
    lightbox.style.display = "flex";
  });
});

lightboxClose.addEventListener("click", () => {
  lightbox.style.display = "none";
});

// Close lightbox by clicking outside img
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) lightbox.style.display = "none";
});

// ===== COPYRIGHT YEAR =====
document.getElementById("year").innerText = new Date().getFullYear();
document.getElementById("yearDrawer").innerText = new Date().getFullYear();
// Contact Form submission + confetti + Redirect
const contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    // Confetti
    createConfetti();

    setTimeout(() => {
      window.location.href = "thankyou.html";
    }, 2500);
  });
}

// Confetti animation function
function createConfetti() {
  for (let i = 0; i < 80; i++) {
    const confetti = document.createElement("div");
    confetti.classList.add("confetti");
    confetti.style.left = Math.random() * 100 + "vw";
    confetti.style.animationDelay = Math.random() * 2 + "s";
    document.body.appendChild(confetti);

    setTimeout(() => {
      confetti.remove();
    }, 3000);
  }
}

