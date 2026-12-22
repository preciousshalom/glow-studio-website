/* =========================================
   GLOW STUDIO - WEBSITE INTERACTIVITY
   Main JavaScript File
========================================= */

/* 0. SETTINGS
   The one place to change business details.
   Use the country code with no + or spaces,
   for example 254712345678 for a Kenyan number. */

const WHATSAPP_NUMBER = "254XXXXXXXXX";

function hasRealWhatsAppNumber() {
  return /^\d{11,15}$/.test(WHATSAPP_NUMBER);
}

function buildWhatsAppLink(message) {
  return (
    "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(message)
  );
}

/* 1. MOBILE NAVIGATION */

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

function closeMenu() {
  if (!menuToggle || !navLinks) return;

  navLinks.classList.remove("active");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation menu");
}

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", function () {
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";

    menuToggle.setAttribute("aria-expanded", String(!isExpanded));
    menuToggle.setAttribute(
      "aria-label",
      isExpanded ? "Open navigation menu" : "Close navigation menu",
    );

    navLinks.classList.toggle("active");
  });

  navLinks.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", closeMenu);
  });
}

/* 2. HEADER SHADOW WHEN SCROLLING */

const siteHeader = document.querySelector(".site-header");

function updateHeader() {
  if (!siteHeader) return;
  siteHeader.classList.toggle("scrolled", window.scrollY > 10);
}

window.addEventListener("scroll", updateHeader, { passive: true });
updateHeader();

/* 3. HIGHLIGHT THE CURRENT SECTION IN THE MENU */

const menuAnchors = document.querySelectorAll('.nav-links a[href^="#"]');

if ("IntersectionObserver" in window && menuAnchors.length > 0) {
  const sectionObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;

        menuAnchors.forEach(function (anchor) {
          const isCurrent =
            anchor.getAttribute("href") === "#" + entry.target.id;

          anchor.classList.toggle("active", isCurrent);

          if (isCurrent) {
            anchor.setAttribute("aria-current", "true");
          } else {
            anchor.removeAttribute("aria-current");
          }
        });
      });
    },
    { rootMargin: "-45% 0px -50% 0px" },
  );

  menuAnchors.forEach(function (anchor) {
    const section = document.querySelector(anchor.getAttribute("href"));

    if (section) {
      sectionObserver.observe(section);
    }
  });
}

/* 4. GENTLE SCROLL REVEAL
   This adds the .reveal class from here, so if JavaScript ever
   fails, nothing on the page is left hidden. */

const revealTargets = document.querySelectorAll(
  ".section-heading, .service-card, .discover-card, .edit-card, " +
    ".gallery-item, .testimonial-card, .contact-card, .reward-benefit",
);

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 },
  );

  revealTargets.forEach(function (element, index) {
    element.classList.add("reveal");
    element.style.transitionDelay = (index % 3) * 80 + "ms";
    revealObserver.observe(element);
  });
}

/* 5. GALLERY LIGHTBOX */

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightbox-image");
const lightboxClose = document.getElementById("lightbox-close");
const galleryItems = document.querySelectorAll(".gallery-item");

let lastFocusedItem = null;

function openLightbox(item) {
  const image = item.querySelector("img");

  if (!image || !lightbox || !lightboxImage) return;

  lastFocusedItem = item;
  lightboxImage.src = image.src;
  lightboxImage.alt = image.alt;

  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";

  if (lightboxClose) lightboxClose.focus();
}

function closeLightbox() {
  if (!lightbox) return;

  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";

  if (lastFocusedItem) lastFocusedItem.focus();
}

galleryItems.forEach(function (item) {
  item.addEventListener("click", function () {
    openLightbox(item);
  });
});

if (lightbox) {
  lightbox.addEventListener("click", function (event) {
    if (event.target === lightbox) closeLightbox();
  });
}

if (lightboxClose) {
  lightboxClose.addEventListener("click", closeLightbox);
}

document.addEventListener("keydown", function (event) {
  if (event.key !== "Escape") return;

  if (lightbox && lightbox.classList.contains("open")) closeLightbox();
  closeMenu();
});

/* 6. WHATSAPP BOOKING BUTTON
   Uses the number from the settings at the top of this file. */

const whatsappLink = document.getElementById("whatsapp-link");

if (whatsappLink && hasRealWhatsAppNumber()) {
  whatsappLink.href = buildWhatsAppLink(
    "Hello Glow Studio, I would like to book an appointment.",
  );
}

/* 7. ENQUIRY FORM -> PRE-FILLED WHATSAPP MESSAGE
   The site has no backend, so the form builds a message
   and opens WhatsApp with it ready to send. */

const contactForm = document.getElementById("contact-form");

if (contactForm) {
  let formMessage = document.createElement("p");
  formMessage.className = "form-message";
  formMessage.setAttribute("role", "status");
  contactForm.appendChild(formMessage);

  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const formData = new FormData(contactForm);
    const name = String(formData.get("name") || "").trim();
    const phone = String(formData.get("phone") || "").trim();
    const service = String(formData.get("service") || "Not sure yet");
    const note = String(formData.get("message") || "").trim();

    if (!name) {
      formMessage.textContent =
        "Please enter your name so we know who to greet.";
      return;
    }

    let message = "Hello Glow Studio, my name is " + name + ".\n";
    message += "I am interested in: " + service + ".\n";

    if (phone) message += "My number: " + phone + "\n";
    if (note) message += "\n" + note;

    if (!hasRealWhatsAppNumber()) {
      formMessage.textContent =
        "Demo mode: this is where WhatsApp would open with your message. " +
        "Add the salon's real number in script.js to switch it on.";
      return;
    }

    formMessage.textContent = "Opening WhatsApp with your message...";
    window.open(buildWhatsAppLink(message), "_blank", "noopener");
    contactForm.reset();
  });
}

/* 8. GLOW MATCH QUIZ
   A simple rules-based quiz. Each answer adds points to a service,
   and the service with the most points is the suggestion. */

const matchForm = document.getElementById("match-form");
const matchResult = document.getElementById("match-result");
const matchBook = document.getElementById("match-book");
const matchReset = document.getElementById("match-reset");

const matchServices = {
  nails: {
    category: "NAIL CARE",
    name: "The Nail Ritual",
    text: "Polished, personal and finished to the last detail. Choose a design that suits your style, from classic French tips to something new.",
  },
  skin: {
    category: "SKINCARE",
    name: "The Skin Ritual",
    text: "A calm, restorative facial experience with skincare suggestions that suit you.",
  },
  glam: {
    category: "MAKEUP",
    name: "The Glam Ritual",
    text: "A makeup look made for the moment, whether it is a celebration or simply a day for feeling your best.",
  },
};

const moodScores = {
  calm: { skin: 2 },
  polished: { nails: 2 },
  bold: { glam: 2 },
  fresh: { skin: 1, nails: 1 },
};

const occasionScores = {
  everyday: { nails: 1 },
  event: { glam: 2 },
  treat: { skin: 2 },
};

/* If two services tie, the service linked to the mood answer wins. */
const moodFavourite = {
  calm: "skin",
  polished: "nails",
  bold: "glam",
  fresh: "nails",
};

function pickMatch(mood, occasion) {
  const scores = { nails: 0, skin: 0, glam: 0 };

  [moodScores[mood], occasionScores[occasion]].forEach(function (answer) {
    Object.keys(answer).forEach(function (service) {
      scores[service] += answer[service];
    });
  });

  const topScore = Math.max(scores.nails, scores.skin, scores.glam);

  const winners = Object.keys(scores).filter(function (service) {
    return scores[service] === topScore;
  });

  if (winners.includes(moodFavourite[mood])) {
    return moodFavourite[mood];
  }

  return winners[0];
}

if (matchForm && matchResult && matchBook && matchReset) {
  matchForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const answers = new FormData(matchForm);
    const mood = answers.get("mood");
    const occasion = answers.get("occasion");

    if (!moodScores[mood] || !occasionScores[occasion]) return;

    const service = matchServices[pickMatch(mood, occasion)];

    document.getElementById("match-category").textContent = service.category;
    document.getElementById("match-title").textContent = service.name;
    document.getElementById("match-text").textContent = service.text;

    if (hasRealWhatsAppNumber()) {
      matchBook.href = buildWhatsAppLink(
        "Hello Glow Studio, the Glow Match quiz suggested " +
          service.name +
          " for me. I would like to book it.",
      );
      matchBook.target = "_blank";
      matchBook.rel = "noopener noreferrer";
      matchBook.textContent = "Book on WhatsApp";
    } else {
      matchBook.href = "#contact";
      matchBook.removeAttribute("target");
      matchBook.removeAttribute("rel");
      matchBook.textContent = "Go to booking";
    }

    matchForm.hidden = true;
    matchResult.hidden = false;
    matchResult.focus();
  });

  matchReset.addEventListener("click", function () {
    matchForm.reset();
    matchResult.hidden = true;
    matchForm.hidden = false;
    matchForm.querySelector("input").focus();
  });
}
