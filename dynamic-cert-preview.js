document.addEventListener("DOMContentLoaded", () => {
    const triggers = document.querySelectorAll("[data-modal-trigger]");
    const modal = document.getElementById("modal");

    if (!triggers.length || !modal) return;

    const modalImg = document.getElementById("modal-img");
    const modalCaption = document.getElementById("modal-caption");
    const closeBtn = modal.querySelector(".modal-close");
    let lastFocusedElement = null;

    function openModal(src, alt, caption) {
        lastFocusedElement = document.activeElement;
        modalImg.src = src;
        modalImg.alt = alt || caption || "Preview image";
        if (modalCaption) {
            modalCaption.textContent = caption || "";
        }

        modal.classList.add("open");
        modal.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";

        requestAnimationFrame(() => {
            modal.classList.add("active");
            if (closeBtn) closeBtn.focus();
        });
    }

    function closeModal() {
        if (!modal.classList.contains("open")) return;

        modal.classList.remove("active");
        modal.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";

        setTimeout(() => {
            if (!modal.classList.contains("active")) {
                modal.classList.remove("open");
                modalImg.removeAttribute("src");
                if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
                    lastFocusedElement.focus();
                }
            }
        }, 240);
    }

    triggers.forEach((trigger) => {
        trigger.addEventListener("click", (event) => {
            event.preventDefault();
            const img = trigger.querySelector("img");
            if (!img || !img.getAttribute("src")) return;

            const caption =
                trigger.getAttribute("data-caption") ||
                trigger.querySelector(".cert-meta h3")?.textContent ||
                img.alt;

            openModal(img.src, img.alt, caption);
        });
    });

    if (closeBtn) {
        closeBtn.addEventListener("click", closeModal);
    }

    modal.addEventListener("click", (event) => {
        if (event.target === modal) {
            closeModal();
        }
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            closeModal();
        }
    });
});
