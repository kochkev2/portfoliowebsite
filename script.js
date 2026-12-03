

/* ===== LIGHT / DARK THEME TOGGLE ===== */
/* AI PROMPT: How can I use JavaScript localStorage to remember
 * a user's light or dark theme preference across multiple HTML
 * pages, while keeping the theme toggle functional if browser
 * storage is unavailable? */

const themeToggle = document.getElementById("theme-toggle");
const themeIcon = document.querySelector(".theme-icon");
const page = document.documentElement;

// Retrieve the visitor's previously selected theme.
let savedTheme = null;

try {
    savedTheme = localStorage.getItem("portfolio-theme");
} catch (error) {
    // Continue without saved preferences if storage is unavailable.
}

// Apply the saved theme, or default to light mode.
page.dataset.theme = savedTheme === "dark" ? "dark" : "light";

// Update the button's icon and accessibility information.
function updateThemeButton() {
    if (!themeToggle || !themeIcon) {
        return;
    }

    const isDark = page.dataset.theme === "dark";

    themeIcon.textContent = isDark ? "☀" : "☾";

    themeToggle.setAttribute(
        "aria-label",
        isDark ? "Switch to light mode" : "Switch to dark mode"
    );

    themeToggle.setAttribute(
        "aria-pressed",
        String(isDark)
    );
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

    /* ===== SCROLLREVEAL ANIMATIONS ===== */
    /* AI PROMPT: How can I integrate the ScrollReveal JavaScript
     * library into my portfolio as users
    * scroll, while having reduced-motion preferences
    */

    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (
        typeof ScrollReveal !== "undefined" &&
        !prefersReducedMotion
    ) {
        const sr = ScrollReveal({
            distance: "30px",
            duration: 800,
            easing: "ease-out",
            opacity: 0,
            reset: false,
            viewFactor: 0.1
        });

        sr.reveal(".hero-content", { origin: "left" });
        sr.reveal(".hero-character", {
            origin: "right",
            delay: 150
        });
        sr.reveal("#about", { origin: "bottom", delay: 100 });
        sr.reveal(".garden-preview", { origin: "bottom" });
        sr.reveal("#projects article", {
            origin: "bottom",
            interval: 120
        });
        sr.reveal(".resume-panel", { origin: "bottom" });
        sr.reveal(".footer-content", {
            origin: "bottom",
            distance: "15px",
            duration: 600
        });
    }
}

/* ===== INTERACTIVE PROJECT GARDEN ===== */

/*
 * AI PROMPT:
 * How can I create an accessible interactive project garden
 * where visitors water plants, discover projects,
 * track their progress, and reset the garden?
 */

const projectGarden = document.querySelector("#project-garden");

if (projectGarden) {

    const gardenPlants = projectGarden.querySelectorAll(".garden-plant");
    const gardenCounter = document.querySelector("#garden-counter");
    const gardenProgress = document.querySelector("#garden-progress");
    const gardenReset = document.querySelector("#garden-reset");

    const discoveryTitle = document.querySelector("#discovery-title");
    const discoveryDescription = document.querySelector("#discovery-description");
    const discoveryLink = document.querySelector("#discovery-link");

    
    const gardenProjects = {
        "tinted-isle": {
            name: "Tinted Isle",
            description: "A strategic gardening simulator.",
            sprout: "images/garden/ti-sprout.png",
            flower: "images/garden/ti-flower.png"
        },

        "hive-blinds": {
            name: "HiveBlinds",
            description: "A strategic trick-taking card game.",
            sprout: "images/garden/hb-sprout.png",
            flower: "images/garden/hb-flower.png"
        },

        "shroom-to-breathe": {
            name: "Shroom to Breathe",
            description: "A productivity and wellness game.",
            sprout: "images/garden/stb-sprout.png",
            flower: "images/garden/stb-flower.png"
        },

        "conswaption": {
            name: "ConSwaption",
            description: "A magical memory-based card game.",
            sprout: "images/garden/cs-sprout.png",
            flower: "images/garden/cs-flower.png"
        },

        "fish-flop": {
            name: "Fish Flop",
            description: "A 2.5D puzzle platformer.",
            sprout: "images/garden/ff-sprout.png",
            flower: "images/garden/ff-flower.png"
        },

        "feathered-peril": {
            name: "Feathered Peril",
            description: "More project information coming soon.",
            sprout: "images/garden/fp-sprout.png",
            flower: "images/garden/fp-flower.png"
        },

        "dillo-bowling": {
            name: "'Dillo Bowling",
            description: "More project information coming soon.",
            sprout: "images/garden/db-sprout.png",
            flower: "images/garden/db-flower.png"
        }
    };

    const discoveredProjects = new Set();

    function updateGardenProgress() {
        const discovered = discoveredProjects.size;
        const total = gardenPlants.length;

        gardenCounter.textContent =
            `${discovered} of ${total} projects discovered`;

        gardenProgress.max = total;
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

            plant.querySelector(".plant-sprite").src =
                project.flower;

            plant.querySelector(".plant-label").textContent =
                project.name;

            plant.setAttribute(
                "aria-label",
                `Show ${project.name}`
            );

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

            plant.querySelector(".plant-sprite").src =
                project.sprout;

            plant.querySelector(".plant-label").textContent =
                `Plant ${index + 1}`;

            plant.setAttribute(
                "aria-label",
                `Water plant ${index + 1}`
            );
        });

        discoveryTitle.textContent = "Choose a plant!";

        discoveryDescription.textContent =
            "Each flower represents one of my projects.";

        discoveryLink.hidden = true;

        updateGardenProgress();
    });

    updateGardenProgress();

    projectGarden.hidden = false;
}

/* ===== HERO CHARACTER ANIMATION ===== */

const heroSprite = document.querySelector("#hero-sprite");
const animationToggle = document.querySelector("#hero-animation-toggle");

if (heroSprite && animationToggle) {

    const animatedSprite =
        "images/decorations/hero-character.gif";

    const staticSprite =
        "images/decorations/hero-character-static.png";

    const motionPreference = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    let isPlaying = !motionPreference.matches;

    function updateHeroAnimation() {
        heroSprite.src = isPlaying
            ? animatedSprite
            : staticSprite;

        animationToggle.textContent = isPlaying
            ? "Pause Animation"
            : "Play Animation";
    }

    animationToggle.addEventListener("click", function () {
        isPlaying = !isPlaying;
        updateHeroAnimation();
    });

    motionPreference.addEventListener("change", function (event) {
        isPlaying = !event.matches;
        updateHeroAnimation();
    });

    updateHeroAnimation();
    animationToggle.hidden = false;
}
