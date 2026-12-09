/* ==============================
   NAVBAR
   ============================== */

const navbarToggle = document.querySelector(".navbar__toggle");
const navbarMenu = document.querySelector(".navbar__menu");
const navbarLinks = document.querySelectorAll(".navbar__link");

function setMenuState(isOpen) {
    navbarToggle.setAttribute("aria-expanded", String(isOpen));
    navbarToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
    navbarMenu.classList.toggle("is-open", isOpen);
}

navbarToggle.addEventListener("click", () => {
    const isOpen = navbarToggle.getAttribute("aria-expanded") === "true";
    setMenuState(!isOpen);
});

navbarLinks.forEach(link => {
    link.addEventListener("click", () => setMenuState(false));
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") setMenuState(false);
});

document.addEventListener("click", event => {
    if (!navbarMenu.contains(event.target) && !navbarToggle.contains(event.target)) {
        setMenuState(false);
    }
});


/* ==============================
   INTRO IMAGE CAROUSEL
   ============================== */

const introCarousel = document.querySelector("#intro-carousel");

if (introCarousel) {
    const carouselTrack = introCarousel.querySelector(".intro__carousel-track");
    const carouselSlides = introCarousel.querySelectorAll(".intro__slide");
    const carouselIndicators = introCarousel.querySelectorAll(".intro__indicator");
    const previousButton = introCarousel.querySelector(".intro__carousel-control--prev");
    const nextButton = introCarousel.querySelector(".intro__carousel-control--next");

    const slideCount = carouselSlides.length;
    const slideInterval = 3000;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    let currentSlide = 0;
    let autoplayTimer = null;

    function updateCarousel() {
        carouselTrack.style.transform = `translateX(-${currentSlide * 100}%)`;

        carouselIndicators.forEach((indicator, index) => {
            const isActive = index === currentSlide;
            indicator.classList.toggle("is-active", isActive);

            if (isActive) {
                indicator.setAttribute("aria-current", "true");
            } else {
                indicator.removeAttribute("aria-current");
            }
        });
    }

    function goToSlide(index) {
        currentSlide = (index + slideCount) % slideCount;
        updateCarousel();
        restartAutoplay();
    }

    function nextSlide() {
        goToSlide(currentSlide + 1);
    }

    function previousSlide() {
        goToSlide(currentSlide - 1);
    }

    function startAutoplay() {
        if (reducedMotion.matches || slideCount <= 1 || autoplayTimer) return;
        autoplayTimer = window.setInterval(nextSlide, slideInterval);
    }

    function stopAutoplay() {
        if (autoplayTimer) {
            window.clearInterval(autoplayTimer);
            autoplayTimer = null;
        }
    }

    function restartAutoplay() {
        stopAutoplay();
        startAutoplay();
    }

    nextButton.addEventListener("click", nextSlide);
    previousButton.addEventListener("click", previousSlide);

    carouselIndicators.forEach((indicator, index) => {
        indicator.addEventListener("click", () => goToSlide(index));
    });

    introCarousel.addEventListener("mouseenter", stopAutoplay);
    introCarousel.addEventListener("mouseleave", startAutoplay);

    introCarousel.addEventListener("focusin", stopAutoplay);
    introCarousel.addEventListener("focusout", event => {
        if (!introCarousel.contains(event.relatedTarget)) {
            startAutoplay();
        }
    });

    reducedMotion.addEventListener("change", () => {
        if (reducedMotion.matches) {
            stopAutoplay();
        } else {
            startAutoplay();
        }
    });

    updateCarousel();
    startAutoplay();
}

/* ==============================
   FOOTER COPYRIGHT YEAR
   ============================== */

const footerYear = document.querySelector("#footer-year");

if (footerYear) {
    footerYear.textContent = new Date().getFullYear();
}
