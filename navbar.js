document.addEventListener("DOMContentLoaded", () => {
    const navBox = document.getElementById("navBox");
    const menuContainer = document.querySelector(".menu-container");
    const hamburgerMenu = document.getElementById("hamburgerMenu");

    if (!navBox || !menuContainer || !hamburgerMenu) return;

    function setMenuOpen(isOpen) {
        navBox.classList.toggle("active", isOpen);
        hamburgerMenu.classList.toggle("active", isOpen);
        menuContainer.classList.toggle("active", isOpen);
        menuContainer.setAttribute("aria-expanded", String(isOpen));
    }

    function toggleMenu(event) {
        if (event) event.stopPropagation();
        setMenuOpen(!navBox.classList.contains("active"));
    }

    window.toggleMenu = toggleMenu;

    menuContainer.addEventListener("click", toggleMenu);

    navBox.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            setMenuOpen(false);
        });
    });

    document.addEventListener("click", (event) => {
        if (
            navBox.classList.contains("active") &&
            !navBox.contains(event.target) &&
            !menuContainer.contains(event.target)
        ) {
            setMenuOpen(false);
        }
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && navBox.classList.contains("active")) {
            setMenuOpen(false);
            menuContainer.focus();
        }
    });
});
