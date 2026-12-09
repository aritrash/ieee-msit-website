/* ==============================
   IEEE COMPUTER SOCIETY — MSIT
   Page Interactions
   ============================== */

(function () {
    "use strict";

    /* ==============================
       NAVBAR SCROLL STATE + MOBILE MENU
       ============================== */

    const csHeader = document.querySelector(".cs-header");
    const navbarToggle = document.querySelector(".navbar__toggle");
    const navbarMenu = document.querySelector(".navbar__menu");
    const navbarLinks = document.querySelectorAll(".navbar__link");

    function setMenuState(isOpen) {
        if (!navbarToggle || !navbarMenu) return;
        navbarToggle.setAttribute("aria-expanded", String(isOpen));
        navbarToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );
        navbarMenu.classList.toggle("is-open", isOpen);
    }

    if (navbarToggle) {
        navbarToggle.addEventListener("click", () => {
            const isOpen = navbarToggle.getAttribute("aria-expanded") === "true";
            setMenuState(!isOpen);
        });
    }

    navbarLinks.forEach((link) => {
        link.addEventListener("click", () => setMenuState(false));
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") setMenuState(false);
    });

    document.addEventListener("click", (event) => {
        if (!navbarMenu || !navbarToggle) return;
        if (!navbarMenu.contains(event.target) && !navbarToggle.contains(event.target)) {
            setMenuState(false);
        }
    });

    let lastScrollY = window.scrollY;
    let ticking = false;

    function updateNavbar() {
        if (!csHeader) return;
        if (window.scrollY > 40) {
            csHeader.classList.add("scrolled");
        } else {
            csHeader.classList.remove("scrolled");
        }
        ticking = false;
    }

    window.addEventListener("scroll", () => {
        lastScrollY = window.scrollY;
        if (!ticking) {
            window.requestAnimationFrame(() => {
                updateNavbar();
                ticking = false;
            });
            ticking = true;
        }
    });

    updateNavbar();

    /* ==============================
       SCROLL REVEAL ANIMATIONS
       ============================== */

    const revealElements = document.querySelectorAll(".reveal");

    if (revealElements.length) {
        const observerOptions = {
            threshold: 0.12,
            rootMargin: "0px 0px -80px 0px",
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        revealElements.forEach((el) => observer.observe(el));
    }

    /* ==============================
       FOOTER COPYRIGHT YEAR
       ============================== */

    const footerYear = document.querySelector("#footer-year");
    if (footerYear) {
        footerYear.textContent = new Date().getFullYear();
    }
})();
