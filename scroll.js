document.addEventListener("DOMContentLoaded", () => {
    const navLinks = Array.from(document.querySelectorAll(".section-nav a"));
    const sections = Array.from(document.querySelectorAll("main > section[id]"));

    if (!navLinks.length || !sections.length) return;

    function updateActiveLink() {
        const marker = window.scrollY + window.innerHeight * 0.42;
        let currentId = sections[0].id;

        for (const section of sections) {
            if (section.offsetTop <= marker) {
                currentId = section.id;
            }
        }

        if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
            currentId = sections[sections.length - 1].id;
        }

        navLinks.forEach((link) => {
            const matches = link.getAttribute("href") === `#${currentId}`;
            link.classList.toggle("active", matches);
        });
    }

    let ticking = false;
    window.addEventListener("scroll", () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                updateActiveLink();
                ticking = false;
            });
            ticking = true;
        }
    }, { passive: true });

    updateActiveLink();
});
