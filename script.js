/* ===== LIGHT / DARK THEME TOGGLE ===== */

const themeToggle = document.getElementById("theme-toggle");
const themeIcon = document.querySelector(".theme-icon");
const page = document.documentElement;

// Use the theme initialized before the page renders.
page.dataset.theme = page.dataset.theme === "dark" ? "dark" : "light";

// Update the button's icon and accessibility information.
function updateThemeButton() {
  if (!themeToggle || !themeIcon) {
    return;
  }

  const isDark = page.dataset.theme === "dark";

  themeIcon.src = isDark
    ? "images/decorations/theme-sun.png"
    : "images/decorations/theme-moon.png";

  themeToggle.setAttribute(
    "aria-label",
    isDark ? "Switch to light mode" : "Switch to dark mode",
  );

  themeToggle.setAttribute("aria-pressed", String(isDark));
}

// Enable the theme toggle.
if (themeToggle && themeIcon) {
  updateThemeButton();

  themeToggle.addEventListener("click", function () {
    const isDark = page.dataset.theme === "dark";

    const newTheme = isDark ? "light" : "dark";

    // Change the page's theme.
    page.dataset.theme = newTheme;

    // Remember the visitor's selection.
    try {
      localStorage.setItem("portfolio-theme", newTheme);
    } catch (error) {
      // The toggle still works if storage is unavailable.
    }

    // Update the icon and accessibility label.
    updateThemeButton();
  });
}

/* ===== SCROLLREVEAL ANIMATIONS ===== */

let sr = null;

if (typeof ScrollReveal !== "undefined" && page.dataset.motion !== "paused") {
  sr = ScrollReveal({
    distance: "30px",
    duration: 800,
    easing: "ease-out",
    opacity: 0,
    reset: false,
    viewFactor: 0.1,
  });

  sr.reveal(".hero-content", { origin: "left" });
  sr.reveal(".hero-character", {
    origin: "right",
    delay: 150,
  });
  sr.reveal("#about", { origin: "bottom", delay: 100 });
  sr.reveal(".garden-preview", { origin: "bottom" });
  sr.reveal("#projects article", {
    origin: "bottom",
    interval: 120,
  });
  sr.reveal(".resume-panel", { origin: "bottom" });
  sr.reveal(".footer-content", {
    origin: "bottom",
    distance: "15px",
    duration: 600,
  });
}

/* ===== INTERACTIVE PROJECT GARDEN ===== */

const projectGarden = document.querySelector("#project-garden");

if (projectGarden) {
  const gardenPlants = projectGarden.querySelectorAll(".garden-plant");
  const gardenCounter = projectGarden.querySelector("#garden-counter");
  const gardenProgress = projectGarden.querySelector("#garden-progress");
  const gardenReset = projectGarden.querySelector("#garden-reset");

  const discoveryTitle = projectGarden.querySelector("#discovery-title");
  const discoveryDescription = projectGarden.querySelector(
    "#discovery-description",
  );
  const discoveryLink = projectGarden.querySelector("#discovery-link");

  const gardenProjects = {
    "tinted-isle": {
      name: "Tinted Isle",
      description:
        "Uncover the world of a secret island by managing a spectrum of colorful crops!",
      sprout: "images/garden/ti-sprout.png",
      flower: "images/garden/ti-flower.png",
    },

    "hive-blinds": {
      name: "HiveBlinds",
      description:
        "Shift the balance of power between four competing hiveminds in a battle for control of the galaxy!",
      sprout: "images/garden/hb-sprout.png",
      flower: "images/garden/hb-flower.png",
    },

    "shroom-to-breathe": {
      name: "Shroom to Breathe",
      description: "Where Shrümlings help you take back your free time!",
      sprout: "images/garden/stb-sprout.png",
      flower: "images/garden/stb-flower.png",
    },

    conswaption: {
      name: "ConSwaption",
      description:
        "Put your memory to the test, brew powerful potions, and outsmart your fellow wizards!",
      sprout: "images/garden/cs-sprout.png",
      flower: "images/garden/cs-flower.png",
    },

    "fish-flop": {
      name: "Fish Flop",
      description:
        "Dive into a playground of miniature aquariums where a change in perspective can make all the difference!",
      sprout: "images/garden/ff-sprout.png",
      flower: "images/garden/ff-flower.png",
    },

    "feathered-peril": {
      name: "Feathered Peril",
      description:
        "Take flight through an immersive planetarium world and discover what it takes to survive migration!",
      sprout: "images/garden/fp-sprout.png",
      flower: "images/garden/fp-flower.png",
    },

    "dillo-bowling": {
      name: "'Dillo Bowling",
      description:
        "Bowl armadillos into hordes of irradiated cacti and set up ridiculously satisfying chain reactions!",
      sprout: "images/garden/db-sprout.png",
      flower: "images/garden/db-flower.png",
    },
  };

  const discoveredProjects = new Set();
  const totalProjects = gardenPlants.length;

  gardenProgress.max = totalProjects;

  function updateGardenProgress() {
    const discovered = discoveredProjects.size;

    gardenCounter.textContent = `${discovered} of ${totalProjects} projects discovered`;

    gardenProgress.value = discovered;
  }

  gardenPlants.forEach(function (plant) {
    plant.addEventListener("click", function () {
      const projectId = plant.dataset.project;
      const project = gardenProjects[projectId];

      if (!project) {
        return;
      }

      // Record the discovered project.
      discoveredProjects.add(projectId);

      // Grow the plant.
      plant.classList.add("is-watered");

      plant.querySelector(".plant-sprite").src = project.flower;

      plant.querySelector(".plant-label").textContent = project.name;

      plant.setAttribute("aria-label", `Show ${project.name}`);

      // Display the project information.
      discoveryTitle.textContent = project.name;
      discoveryDescription.textContent = project.description;

      discoveryLink.href = `#${projectId}`;
      discoveryLink.hidden = false;

      updateGardenProgress();
    });
  });

  // Restore every plant to its original state.
  gardenReset.addEventListener("click", function () {
    discoveredProjects.clear();

    gardenPlants.forEach(function (plant, index) {
      plant.classList.remove("is-watered");

      const projectId = plant.dataset.project;
      const project = gardenProjects[projectId];

      if (!project) {
        return;
      }

      plant.querySelector(".plant-sprite").src = project.sprout;

      plant.querySelector(".plant-label").textContent = `Plant ${index + 1}`;

      plant.setAttribute("aria-label", `Water plant ${index + 1}`);
    });

    discoveryTitle.textContent = "Choose a plant!";

    discoveryDescription.textContent =
      "Each flower represents one of my projects.";

    discoveryLink.hidden = true;

    updateGardenProgress();
  });

  updateGardenProgress();

  projectGarden.inert = false;
}

/* ===== PROJECT IMAGE CAROUSELS ===== */

// Share each gallery's image order and selection function with the lightbox.
const artworkGalleries = new Map();

const projectCarousels = document.querySelectorAll(".project-carousel");

projectCarousels.forEach((carousel) => {
  const slides = carousel.querySelectorAll(".carousel-slide");
  const controls = carousel.querySelector(".carousel-controls");
  const previousButton = carousel.querySelector(".carousel-prev");
  const nextButton = carousel.querySelector(".carousel-next");
  const counter = carousel.querySelector(".carousel-counter");
  const indicators = carousel.querySelector(".carousel-indicators");
  const viewport = carousel.querySelector(".carousel-viewport");

  if (
    slides.length < 2 ||
    !controls ||
    !previousButton ||
    !nextButton ||
    !counter ||
    !indicators ||
    !viewport
  ) {
    return;
  }

  let currentIndex = 0;

  // Create a navigation indicator for each slide.
  const indicatorButtons = Array.from(slides, (slide, index) => {
    const button = document.createElement("button");

    button.type = "button";
    button.className = "carousel-indicator";

    button.setAttribute(
      "aria-label",
      `Show image ${index + 1} of ${slides.length}`,
    );

    button.addEventListener("click", () => {
      showSlide(index);
    });

    indicators.appendChild(button);

    return button;
  });

  // Display the selected slide and update navigation.
  function showSlide(index) {
    currentIndex = (index + slides.length) % slides.length;

    slides.forEach((slide, i) => {
      slide.hidden = i !== currentIndex;
    });

    indicatorButtons.forEach((button, i) => {
      if (i === currentIndex) {
        button.setAttribute("aria-current", "true");
      } else {
        button.removeAttribute("aria-current");
      }
    });

    const imageName = slides[currentIndex]
      .querySelector("figcaption")
      ?.textContent.trim();

    counter.textContent = `${currentIndex + 1} / ${slides.length}`;

    counter.setAttribute(
      "aria-label",
      `${imageName || "Image"}, ${currentIndex + 1} of ${slides.length}`,
    );
  }

  // Previous and next image controls.
  previousButton.addEventListener("click", () => {
    showSlide(currentIndex - 1);
  });

  nextButton.addEventListener("click", () => {
    showSlide(currentIndex + 1);
  });

  // Keyboard navigation within the carousel.
  carousel.addEventListener("keydown", (event) => {
    let targetIndex;

    switch (event.key) {
      case "ArrowLeft":
        targetIndex = currentIndex - 1;
        break;

      case "ArrowRight":
        targetIndex = currentIndex + 1;
        break;

      case "Home":
        targetIndex = 0;
        break;

      case "End":
        targetIndex = slides.length - 1;
        break;

      default:
        return;
    }

    event.preventDefault();

    const imageHadFocus = slides[currentIndex].contains(document.activeElement);

    showSlide(targetIndex);

    if (imageHadFocus) {
      slides[currentIndex]
        .querySelector(".expandable-image")
        ?.focus({ preventScroll: true });
    }
  });

  // Touchscreen swipe navigation.

  let touchStartX = 0;
  let touchStartY = 0;

  viewport.addEventListener(
    "touchstart",
    (event) => {
      touchStartX = event.changedTouches[0].clientX;
      touchStartY = event.changedTouches[0].clientY;
    },
    { passive: true },
  );

  viewport.addEventListener(
    "touchend",
    (event) => {
      const touchEndX = event.changedTouches[0].clientX;
      const touchEndY = event.changedTouches[0].clientY;

      const differenceX = touchEndX - touchStartX;
      const differenceY = touchEndY - touchStartY;

      // Ignore short gestures and vertical page scrolling.
      if (
        Math.abs(differenceX) < 50 ||
        Math.abs(differenceX) <= Math.abs(differenceY)
      ) {
        return;
      }

      if (differenceX < 0) {
        showSlide(currentIndex + 1);
      } else {
        showSlide(currentIndex - 1);
      }
    },
    { passive: true },
  );

  artworkGalleries.set(carousel, {
    images: Array.from(slides, (slide) => slide.querySelector("img")),
    select: showSlide,
  });

  // Initialize the carousel.
  showSlide(0);

  controls.hidden = false;
  indicators.hidden = false;
});

/* ===== INTERACTIVE ARTWORK CARD DECK ===== */

const spriteDecks = document.querySelectorAll(".sprite-deck");

spriteDecks.forEach((deck) => {
  const stage = deck.querySelector(".deck-stage");
  const cards = Array.from(deck.querySelectorAll(".deck-card"));
  const controls = deck.querySelector(".deck-controls");
  const previousButton = deck.querySelector(".deck-prev");
  const nextButton = deck.querySelector(".deck-next");
  const counter = deck.querySelector(".deck-counter");
  const instructions = deck.querySelector(".deck-instructions");

  if (
    cards.length < 2 ||
    !stage ||
    !controls ||
    !previousButton ||
    !nextButton ||
    !counter ||
    !instructions
  ) {
    return;
  }

  let currentIndex = 0;

  const cardButtons = cards.map((card) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "deck-card-button";
    card.appendChild(button);
    return button;
  });

  deck.classList.add("is-enhanced");

  function updateDeck() {
    const stageWidth = stage.clientWidth;
    const cardWidth = cards[currentIndex].offsetWidth;

    const visibleRange = stageWidth < 400 ? 1 : stageWidth < 650 ? 2 : 3;

    const spread = Math.min(
      cardWidth * 0.55,
      Math.max(0, (stageWidth - cardWidth - 32) / (visibleRange * 2)),
    );

    cards.forEach((card, index) => {
      let offset = index - currentIndex;

      // Calculate the shortest distance around the deck.
      if (offset > cards.length / 2) {
        offset -= cards.length;
      }

      if (offset < -cards.length / 2) {
        offset += cards.length;
      }

      const distance = Math.abs(offset);
      const isActive = index === currentIndex;

      card.hidden = distance > visibleRange;

      card.style.setProperty("--card-x", `${offset * spread}px`);

      card.style.setProperty("--card-y", `${Math.pow(distance, 1.5) * 10}px`);

      card.style.setProperty("--card-rotation", `${offset * 12}deg`);

      card.style.setProperty(
        "--card-scale",
        Math.max(0.65, 1 - distance * 0.1),
      );

      card.style.setProperty("--card-layer", cards.length - distance);

      card.classList.toggle("is-active", isActive);
      const button = cardButtons[index];
      button.tabIndex = isActive ? 0 : -1;

      const artworkLabel =
        card.querySelector("figcaption")?.textContent.trim() ||
        `Artwork ${index + 1}`;

      button.setAttribute(
        "aria-label",
        `${isActive ? "Enlarge" : "Select"} artwork: ${artworkLabel}`,
      );

      if (isActive) {
        button.setAttribute("aria-haspopup", "dialog");
      } else {
        button.removeAttribute("aria-haspopup");
      }
    });

    const artworkName = cards[currentIndex]
      .querySelector("figcaption")
      ?.textContent.trim();

    counter.textContent = `${currentIndex + 1} / ${cards.length}`;

    counter.setAttribute(
      "aria-label",
      `${artworkName || "Artwork"}, ${currentIndex + 1} of ${cards.length}`,
    );
  }

  function selectCard(index) {
    currentIndex = (index + cards.length) % cards.length;
    cards[currentIndex].hidden = false;
    updateDeck();
  }

  // Previous and next navigation.
  previousButton.addEventListener("click", () => {
    selectCard(currentIndex - 1);
  });

  nextButton.addEventListener("click", () => {
    selectCard(currentIndex + 1);
  });

  // Select side cards or enlarge the active card.
  cardButtons.forEach((button, index) => {
    button.addEventListener("click", () => {
      if (index === currentIndex) {
        openImageLightbox(cards[index].querySelector("img"));
      } else {
        selectCard(index);
        cardButtons[currentIndex].focus({
          preventScroll: true,
        });
      }
    });
  });

  // Keyboard navigation.
  deck.addEventListener("keydown", (event) => {
    let targetIndex;

    switch (event.key) {
      case "ArrowLeft":
        targetIndex = currentIndex - 1;
        break;

      case "ArrowRight":
        targetIndex = currentIndex + 1;
        break;

      case "Home":
        targetIndex = 0;
        break;

      case "End":
        targetIndex = cards.length - 1;
        break;

      default:
        return;
    }

    event.preventDefault();

    const cardHadFocus = cardButtons.includes(document.activeElement);

    selectCard(targetIndex);

    if (cardHadFocus) {
      cardButtons[currentIndex].focus({ preventScroll: true });
    }
  });

  // Touchscreen swipe navigation.
  let deckTouchStartX = 0;
  let deckTouchStartY = 0;

  stage.addEventListener(
    "touchstart",
    (event) => {
      deckTouchStartX = event.changedTouches[0].clientX;
      deckTouchStartY = event.changedTouches[0].clientY;
    },
    { passive: true },
  );

  stage.addEventListener(
    "touchend",
    (event) => {
      const touchEndX = event.changedTouches[0].clientX;
      const touchEndY = event.changedTouches[0].clientY;

      const differenceX = touchEndX - deckTouchStartX;
      const differenceY = touchEndY - deckTouchStartY;

      // Ignore small movements and vertical scrolling.
      if (
        Math.abs(differenceX) < 50 ||
        Math.abs(differenceX) <= Math.abs(differenceY)
      ) {
        return;
      }

      if (differenceX < 0) {
        selectCard(currentIndex + 1);
      } else {
        selectCard(currentIndex - 1);
      }
    },
    { passive: true },
  );

  // Recalculate positions when the gallery resizes.
  if (typeof ResizeObserver !== "undefined") {
    const deckObserver = new ResizeObserver(updateDeck);
    deckObserver.observe(stage);
  } else {
    window.addEventListener("resize", updateDeck);
  }

  artworkGalleries.set(deck, {
    images: cards.map((card) => card.querySelector("img")),
    select: selectCard,
  });

  // Initialize the deck.
  updateDeck();

  controls.hidden = false;

  instructions.textContent =
    "Browse using the arrows, side cards, or swipe. Select the center card to enlarge.";

  instructions.hidden = false;
});

/* ===== UNIVERSAL WEBSITE CONTROLS ===== */

const siteControls = document.querySelector(".site-controls");
const backToTop = document.querySelector("#back-to-top");
const motionToggle = document.querySelector("#motion-toggle");
const systemMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

if (siteControls && backToTop && motionToggle) {
  let explicitMotion = null;

  try {
    explicitMotion = localStorage.getItem("portfolio-motion");
  } catch (error) {
    // Storage is optional.
  }

  const animatedImages = Array.from(
    document.querySelectorAll("img[data-animated-src]"),
    (image) => ({
      image,
      still: image.getAttribute("src"),
      animated: image.dataset.animatedSrc,
    }),
  );

  // Track animated artwork near the visible area.
  const nearbyAnimatedImages = new Set();

  function updateAnimatedArtwork() {
    const paused = page.dataset.motion === "paused";

    animatedImages.forEach(({ image, still, animated }) => {
      if (image.closest(".site-logo")) return;

      const isNearby =
        image.id === "hero-sprite" || nearbyAnimatedImages.has(image);

      const next = !paused && isNearby ? animated : still;

      if (image.getAttribute("src") !== next) {
        image.src = next;
      }
    });
  }

  if ("IntersectionObserver" in window) {
    const animationObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            nearbyAnimatedImages.add(entry.target);
          } else {
            nearbyAnimatedImages.delete(entry.target);
          }
        });

        updateAnimatedArtwork();
      },
      {
        rootMargin: "200px 0px",
        threshold: 0,
      },
    );

    animatedImages.forEach(({ image }) => {
      if (!image.closest(".site-logo")) {
        animationObserver.observe(image);
      }
    });
  } else {
    animatedImages.forEach(({ image }) => {
      nearbyAnimatedImages.add(image);
    });
  }

  // Play the navigation logo once, then rest for 30 seconds.
  const navLogo = animatedImages.find(({ image }) =>
    image.closest(".site-logo"),
  );
  const LOGO_PLAY_DURATION = 2800;
  const LOGO_REST_DURATION = 30000;

  let logoTimer;
  let logoCycle = 0;

  function stopLogo() {
    clearTimeout(logoTimer);
    if (navLogo) navLogo.image.src = navLogo.still;
  }

  function playLogo() {
    stopLogo();

    if (!navLogo || page.dataset.motion === "paused" || document.hidden) return;

    // A distinct URL restarts the GIF rather than reusing its playback state.
    navLogo.image.src = `${navLogo.animated}?cycle=${Date.now()}-${++logoCycle}`;

    logoTimer = setTimeout(() => {
      navLogo.image.src = navLogo.still;
      logoTimer = setTimeout(playLogo, LOGO_REST_DURATION);
    }, LOGO_PLAY_DURATION);
  }

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      stopLogo();
    } else if (page.dataset.motion !== "paused") {
      playLogo();
    }
  });

  // Update the icons to match the current theme and animation state.
  function updateControlIcons() {
    const suffix = page.dataset.theme === "dark" ? "-dark" : "";
    const paused = page.dataset.motion === "paused";

    backToTop.querySelector("img").src = `images/decorations/back${suffix}.png`;

    motionToggle.querySelector("img").src =
      `images/decorations/${paused ? "play" : "pause"}${suffix}.png`;

    const label = paused ? "Resume animations" : "Pause animations";

    motionToggle.setAttribute("aria-label", label);
    motionToggle.title = label;
  }

  // Apply the animation preference across the page.
  function applyMotion(paused) {
    page.dataset.motion = paused ? "paused" : "playing";

    if (paused && sr) {
      sr.destroy();
      sr = null;
    }

    if (paused) {
      page.classList.remove("sr");
    }

    updateAnimatedArtwork();

    if (paused) stopLogo();
    else playLogo();

    updateControlIcons();
  }

  // Pause or resume animations.
  motionToggle.addEventListener("click", () => {
    const paused = page.dataset.motion !== "paused";

    explicitMotion = paused ? "paused" : "playing";

    try {
      localStorage.setItem("portfolio-motion", explicitMotion);
    } catch (error) {
      // Storage is optional.
    }

    applyMotion(paused);
  });

  // Respect changes to the system motion preference.
  systemMotion.addEventListener("change", (event) => {
    if (explicitMotion !== "paused" && explicitMotion !== "playing") {
      applyMotion(event.matches);
    }
  });

  // Update button sprites whenever the theme changes.
  new MutationObserver(updateControlIcons).observe(page, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });

  // Display Back to Top after scrolling down 300 pixels.
  function updateBackToTop() {
    backToTop.hidden =
      window.scrollY <= 300 && document.activeElement !== backToTop;
  }

  window.addEventListener("scroll", updateBackToTop, {
    passive: true,
  });

  backToTop.addEventListener("blur", updateBackToTop);

  // Return to the top and restore keyboard focus.
  backToTop.addEventListener("click", () => {
    document.querySelector(".site-logo")?.focus({
      preventScroll: true,
    });

    window.scrollTo({
      top: 0,
      behavior: page.dataset.motion === "paused" ? "instant" : "smooth",
    });
  });

  // Initialize the universal controls.
  applyMotion(page.dataset.motion === "paused");
  updateBackToTop();
  siteControls.hidden = false;
}

/* ===== COMPACT LOGO ON SCROLL ===== */

const siteHeader = document.querySelector("header");

function updateHeaderLogo() {
  siteHeader?.classList.toggle("is-scrolled", window.scrollY > 40);
}

window.addEventListener("scroll", updateHeaderLogo, {
  passive: true,
});

updateHeaderLogo();

/* ===== FULLSCREEN ARTWORK LIGHTBOX ===== */

const imageLightbox = document.createElement("dialog");

imageLightbox.className = "image-lightbox";
imageLightbox.setAttribute("aria-label", "Enlarged artwork");

imageLightbox.innerHTML = `
  <button
    class="lightbox-close"
    type="button"
    aria-label="Close enlarged image"
    autofocus
  >
    &times;
  </button>

  <figure class="lightbox-content">
    <img class="lightbox-image" alt="" />
    <figcaption class="lightbox-caption"></figcaption>
  </figure>

  <div
    class="lightbox-navigation"
    role="group"
    aria-label="Artwork navigation"
    hidden
  >
    <button class="lightbox-prev" type="button" aria-label="Previous artwork">
      &#10094;
    </button>
    <span class="lightbox-counter" aria-hidden="true"></span>
    <button class="lightbox-next" type="button" aria-label="Next artwork">
      &#10095;
    </button>
    <span class="lightbox-announcement" role="status" aria-atomic="true"></span>
  </div>
`;

document.body.appendChild(imageLightbox);

const lightboxImage = imageLightbox.querySelector(".lightbox-image");

const lightboxCaption = imageLightbox.querySelector(".lightbox-caption");

const lightboxClose = imageLightbox.querySelector(".lightbox-close");

const lightboxContent = imageLightbox.querySelector(".lightbox-content");
const lightboxNavigation = imageLightbox.querySelector(".lightbox-navigation");
const lightboxCounter = imageLightbox.querySelector(".lightbox-counter");
const lightboxAnnouncement = imageLightbox.querySelector(
  ".lightbox-announcement",
);

let lightboxPreviousFocus = null;
let lightboxGallery = null;
let lightboxIndex = 0;
let lightboxCurrentImage = null;

function artworkFocusTarget(image) {
  return (
    image.closest(".deck-card")?.querySelector(".deck-card-button") || image
  );
}

// Choose the requested full-size artwork or animation without preloading
// the rest of the gallery. Using src avoids a stale currentSrc after a change.
function updateLightboxSource(image) {
  const source =
    image.dataset.fullSrc ||
    (page.dataset.motion !== "paused" && image.dataset.animatedSrc) ||
    image.getAttribute("src");

  if (lightboxImage.getAttribute("src") !== source) {
    lightboxImage.src = source;
  }
}

// Render an image without closing the dialog.
function renderLightboxImage(image) {
  lightboxCurrentImage = image;
  updateLightboxSource(image);
  lightboxImage.alt = image.alt;

  // Individual lightbox artwork sizing.
  const largerArtwork = image.matches(
    [
      "#tinted-isle .carousel-slide img",
      'img[src$="ti-cover.png"]',
      "#conswaption .carousel-slide:first-child img",
      "#fish-flop .carousel-slide:nth-child(3) img",
      "#fish-flop .carousel-slide:nth-child(5) img",
    ].join(","),
  );

  const largerDilloArtwork =
    image.matches(".carousel-slide img[src*='/dillo-bowling/']") &&
    image.closest(".carousel-slide").matches(":nth-child(1), :nth-child(2)");

  const artworkSource = image.dataset.animatedSrc || image.src;

  const largerProcessArtwork = [
    "ti-evolution.png",
    "hb-languages.webp",
    "stb-wireframes.png",
  ].some((filename) => artworkSource.endsWith(filename));

  const slightlyLargerArtwork = /stb-designs\.(gif|png)$/.test(artworkSource);

  lightboxImage.classList.toggle(
    "lightbox-large",
    largerArtwork || largerDilloArtwork || largerProcessArtwork,
  );

  lightboxImage.classList.toggle("lightbox-medium", slightlyLargerArtwork);

  const caption = image.closest("figure")?.querySelector("figcaption");
  const captionCopy = caption?.cloneNode(true);

  captionCopy
    ?.querySelectorAll(".image-enlarge-hint")
    .forEach((hint) => hint.remove());

  lightboxCaption.textContent = captionCopy?.textContent.trim() || image.alt;

  lightboxImage.classList.toggle(
    "pixel-art",
    Boolean(image.closest(".deck-card")),
  );

  if (lightboxGallery) {
    const total = lightboxGallery.images.length;
    lightboxCounter.textContent = `${lightboxIndex + 1} / ${total}`;
    lightboxAnnouncement.textContent =
      `Image ${lightboxIndex + 1} of ${total}: ${image.alt || lightboxCaption.textContent}`;
  }
}

function openImageLightbox(image) {
  if (!image || imageLightbox.open) return;

  lightboxPreviousFocus = artworkFocusTarget(image);

  const gallery = artworkGalleries.get(
    image.closest(".project-carousel, .sprite-deck"),
  );
  const index = gallery?.images.indexOf(image) ?? -1;

  lightboxGallery =
    gallery && gallery.images.length > 1 && index !== -1 ? gallery : null;
  lightboxIndex = lightboxGallery ? index : 0;

  lightboxNavigation.hidden = !lightboxGallery;
  imageLightbox.classList.toggle("has-gallery", Boolean(lightboxGallery));

  renderLightboxImage(image);
  imageLightbox.showModal();
  document.body.classList.add("lightbox-open");
  lightboxClose.focus();
}

function showLightboxImage(index) {
  if (!imageLightbox.open || !lightboxGallery) return;

  const total = lightboxGallery.images.length;
  lightboxIndex = (index + total) % total;
  renderLightboxImage(lightboxGallery.images[lightboxIndex]);
}

// Keep the dialog open while navigating the current gallery.
imageLightbox.querySelector(".lightbox-prev").addEventListener("click", () => {
  showLightboxImage(lightboxIndex - 1);
});

imageLightbox.querySelector(".lightbox-next").addEventListener("click", () => {
  showLightboxImage(lightboxIndex + 1);
});

imageLightbox.addEventListener("keydown", (event) => {
  if (!lightboxGallery) return;

  let index;

  switch (event.key) {
    case "ArrowLeft":
      index = lightboxIndex - 1;
      break;
    case "ArrowRight":
      index = lightboxIndex + 1;
      break;
    case "Home":
      index = 0;
      break;
    case "End":
      index = lightboxGallery.images.length - 1;
      break;
    default:
      return;
  }

  event.preventDefault();
  showLightboxImage(index);
});

// Swipe across artwork. Ignore vertical gestures and multi-touch zooming.
let lightboxTouchStart = null;

lightboxContent.addEventListener(
  "touchstart",
  (event) => {
    if (!lightboxGallery || event.touches.length !== 1) {
      lightboxTouchStart = null;
      return;
    }

    const touch = event.touches[0];
    lightboxTouchStart = {
      id: touch.identifier,
      x: touch.clientX,
      y: touch.clientY,
    };
  },
  { passive: true },
);

lightboxContent.addEventListener(
  "touchend",
  (event) => {
    const start = lightboxTouchStart;
    lightboxTouchStart = null;

    if (!start || event.touches.length !== 0) return;

    const touch = Array.from(event.changedTouches).find(
      (item) => item.identifier === start.id,
    );
    if (!touch) return;

    const differenceX = touch.clientX - start.x;
    const differenceY = touch.clientY - start.y;

    if (
      Math.abs(differenceX) < 50 ||
      Math.abs(differenceX) <= Math.abs(differenceY)
    ) {
      return;
    }

    showLightboxImage(lightboxIndex + (differenceX < 0 ? 1 : -1));
  },
  { passive: true },
);

lightboxContent.addEventListener("touchcancel", () => {
  lightboxTouchStart = null;
});

// If the system motion preference changes with the dialog open, respect it.
new MutationObserver(() => {
  if (imageLightbox.open && lightboxCurrentImage?.dataset.animatedSrc) {
    updateLightboxSource(lightboxCurrentImage);
  }
}).observe(page, { attributes: true, attributeFilter: ["data-motion"] });

// Close using the visible close button.
lightboxClose.addEventListener("click", () => {
  imageLightbox.close();
});

// Close by clicking outside the artwork.
imageLightbox.addEventListener("click", (event) => {
  if (event.target === imageLightbox) {
    imageLightbox.close();
  }
});

// Restore scrolling and keyboard focus after closing.
// Native dialog also supports the Escape key.
imageLightbox.addEventListener("close", () => {
  document.body.classList.remove("lightbox-open");

  lightboxImage.removeAttribute("src");

  // Return to the last artwork viewed, not the originally opened slide.
  if (lightboxGallery) {
    lightboxGallery.select(lightboxIndex);
    lightboxPreviousFocus = artworkFocusTarget(lightboxCurrentImage);
  }

  lightboxPreviousFocus?.focus({ preventScroll: true });

  lightboxGallery = null;
  lightboxCurrentImage = null;
  lightboxPreviousFocus = null;
  lightboxTouchStart = null;
  lightboxNavigation.hidden = true;
  lightboxCounter.textContent = "";
  lightboxAnnouncement.textContent = "";
  imageLightbox.classList.remove("has-gallery");
});

// Enable enlargement for project and process images.
const standaloneArtworkSelector = [
  ".case-study-hero img",
  ".case-study-figure img",
  ".studio-game img",
  ".featured-project-art img",
].join(", ");

const expandableImages = document.querySelectorAll(
  `.carousel-slide img, ${standaloneArtworkSelector}`,
);

expandableImages.forEach((image) => {
  image.classList.add("expandable-image");

  image.tabIndex = 0;
  image.setAttribute("role", "button");
  image.setAttribute("aria-haspopup", "dialog");

  image.setAttribute(
    "aria-label",
    `Enlarge image: ${image.alt || "Project artwork"}`,
  );

  image.title = "Click or tap to enlarge";

  image.addEventListener("click", () => {
    image.focus({ preventScroll: true });
    openImageLightbox(image);
  });

  image.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openImageLightbox(image);
    }
  });
});

// Add visible enlargement instructions to standard carousels.
document.querySelectorAll(".project-carousel").forEach((carousel) => {
  const hint = document.createElement("p");

  hint.className = "image-enlarge-hint";
  hint.textContent = "Click or tap an image to enlarge.";

  carousel.appendChild(hint);
});

// Add enlargement instructions beneath process and studio images.
document.querySelectorAll(standaloneArtworkSelector).forEach((image) => {
  const hint = document.createElement("span");

  hint.className = "image-enlarge-hint";
  hint.textContent = "Click or tap to enlarge.";

  const caption = image.closest("figure")?.querySelector("figcaption");

  if (caption) {
    caption.appendChild(hint);
  } else {
    image.after(hint);
  }
});
