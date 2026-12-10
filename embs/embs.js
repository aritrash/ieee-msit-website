/* ==============================
   IEEE EMBS PAGE INTERACTIONS
   ============================== */

const filterButtons = document.querySelectorAll(".embs-filter-btn");
const publicationCards = document.querySelectorAll(".embs-pub-card");
const publicationCount = document.querySelector("#embs-pub-count");

if (filterButtons.length && publicationCards.length) {
    function applyFilter(category) {
        let visibleCount = 0;

        publicationCards.forEach(card => {
            const matches = category === "all" || card.dataset.category === category;
            card.classList.toggle("is-hidden", !matches);
            if (matches) visibleCount += 1;
        });

        filterButtons.forEach(button => {
            const isSelected = button.dataset.filter === category;
            button.classList.toggle("is-active", isSelected);
            button.setAttribute("aria-pressed", String(isSelected));
        });

        if (publicationCount) {
            publicationCount.textContent = `Showing ${visibleCount} of ${publicationCards.length} publications`;
        }
    }

    filterButtons.forEach(button => {
        button.addEventListener("click", () => {
            applyFilter(button.dataset.filter);
        });
    });

    applyFilter("all");
}

/* Highlight active section link in sticky EMBS subnav */
const subnavLinks = document.querySelectorAll(".embs-subnav__link");
const observedSections = Array.from(subnavLinks)
    .map(link => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

if (subnavLinks.length && observedSections.length) {
    let ticking = false;

    function updateActiveSubnav() {
        ticking = false;
        const offset = 140;
        let currentSection = observedSections[0];

        observedSections.forEach(section => {
            if (section.getBoundingClientRect().top <= offset) {
                currentSection = section;
            }
        });

        const activeId = `#${currentSection.id}`;
        subnavLinks.forEach(link => {
            link.classList.toggle("is-active", link.getAttribute("href") === activeId);
        });
    }

    window.addEventListener(
        "scroll",
        () => {
            if (!ticking) {
                ticking = true;
                window.requestAnimationFrame(updateActiveSubnav);
            }
        },
        { passive: true }
    );

    updateActiveSubnav();
}
