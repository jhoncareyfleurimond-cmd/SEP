/* ===== Background Slideshow Hero ===== */
const hero = document.querySelector(".hero");
const backgrounds = [
  { src: "images/vie-1.jpg", position: "center center" },
  { src: "images/back.jpg", position: "center center" },
  { src: "images/12.jpg", position: "center 30%" },
  { src: "images/back2.jpg", position: "center center" },
  { src: "images/first-grad.jpg", position: "center 30%" },
  { src: "images/cos.jpg", position: "center center" },
  { src: "images/grad1.jpg", position: "center 20%" }
];
let currentImage = 2;

function changeBackground() {
  const currentBackground = backgrounds[currentImage];
  hero.style.background = `linear-gradient(rgba(2, 8, 23, 0.35), rgba(2, 8, 23, 0.55)), url(${currentBackground.src}) ${currentBackground.position} / cover no-repeat`;
  hero.style.backgroundAttachment = "slide";
  currentImage = (currentImage + 1) % backgrounds.length;
}
setInterval(changeBackground, 5000);
changeBackground();

/* ===== Compteur Statistiques ===== */
const counters = document.querySelectorAll(".counter");

const animateCounters = () => {
  counters.forEach(counter => {
    counter.innerText = "0";
    const updateCounter = () => {
      const target = +counter.getAttribute("data-target");
      const count = +counter.innerText;
      const increment = target / 200;

      if (count < target) {
        counter.innerText = `${Math.ceil(count + increment)}`;
        setTimeout(updateCounter, 20);
      } else {
        counter.innerText = target;
      }
    };
    updateCounter();
  });
};

const statsSection = document.getElementById("stats");
let statsPlayed = false;

window.addEventListener("scroll", () => {
  const sectionTop = statsSection.offsetTop;
  const sectionHeight = statsSection.clientHeight;
  if (window.pageYOffset > sectionTop - sectionHeight && !statsPlayed) {
    animateCounters();
    statsPlayed = true;
  }
});

/* ===== Galerie Voir plus ===== */
const galleryToggle = document.getElementById("gallery-toggle");
const hiddenGalleryItems = document.querySelectorAll(".gallery-hidden");

if (galleryToggle && hiddenGalleryItems.length > 0) {
  let isExpanded = false;

  galleryToggle.addEventListener("click", () => {
    isExpanded = !isExpanded;

    hiddenGalleryItems.forEach((item) => {
      item.style.display = isExpanded ? "block" : "none";
    });

    galleryToggle.textContent = isExpanded ? "Voir moins" : "Voir plus";
  });
}

/* ===== Reveal on scroll ===== */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
    }
  });
}, { threshold: 0.12 });

const sectionTargets = document.querySelectorAll('#stats, #formations, #temoignages, #galerie, #apropos, .footer');
sectionTargets.forEach((target) => {
  target.classList.add('section-reveal');
  revealObserver.observe(target);
});

document.querySelectorAll('.stat-item, .card, .about-card, .slide, .galerie-grid img').forEach((target) => {
  target.classList.add('reveal-item');
  revealObserver.observe(target);
});

/* ===== Modal Connexion ===== */
const loginModal = document.getElementById("login-modal");
const openLoginModalButton = document.getElementById("open-login-modal");
const closeTriggers = document.querySelectorAll("[data-close-login]");
const loginForm = document.querySelector(".login-form");
const whatsappNumber = "+50931175927";

if (loginModal && openLoginModalButton) {
  const openModal = () => {
    loginModal.classList.remove("hidden");
    loginModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
  };

  const closeModal = () => {
    loginModal.classList.add("hidden");
    loginModal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
  };

  openLoginModalButton.addEventListener("click", openModal);
  closeTriggers.forEach(trigger => trigger.addEventListener("click", closeModal));

  loginModal.addEventListener("click", (event) => {
    if (event.target === loginModal) {
      closeModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !loginModal.classList.contains("hidden")) {
      closeModal();
    }
  });

  if (loginForm) {
    loginForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const submitButton = loginForm.querySelector(".login-form__submit");
      const nom = loginForm.querySelector('#nom').value.trim();
      const prenom = loginForm.querySelector('#prenom').value.trim();
      const adresse = loginForm.querySelector('#adresse').value.trim();
      const email = loginForm.querySelector('#email').value.trim();
      const option = loginForm.querySelector('#options').value;
      const message = loginForm.querySelector('textarea[name="Message"]').value.trim();

      submitButton.textContent = "Envoi WhatsApp...";
      submitButton.disabled = true;

      const whatsappText = [
        `*Inscription SEP*`,
        `Nom: ${nom}`,
        `Prénom: ${prenom}`,
        `Adresse: ${adresse}`,
        `Email: ${email || 'Non renseigné'}`,
        `Option: ${option || 'Non renseignée'}`,
        `Message: ${message || 'Aucun message'}`
      ].join("\n");

      const whatsappUrl = `https://wa.me/${encodeURIComponent(whatsappNumber)}?text=${encodeURIComponent(whatsappText)}`;

      window.open(whatsappUrl, "_blank");

      loginForm.reset();
      submitButton.textContent = "S'inscrire";
      submitButton.disabled = false;
      closeModal();
    });
  }
}
