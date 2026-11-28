// saitik. — small JavaScript enhancements (works together with the HTML/CSS features)
(() => {
    "use strict";

    // 1. Registration: "Confirm password" must match "Password"
    const password = document.getElementById("reg-password");
    const confirm = document.getElementById("confirm-password");

    if (password && confirm) {
        const hint = confirm.parentElement.querySelector(".field-hint");
        const defaultHint = hint ? hint.textContent : "";

        const checkMatch = () => {
            const mismatch = confirm.value !== "" && confirm.value !== password.value;
            confirm.setCustomValidity(mismatch ? "Passwords do not match." : "");
            if (hint) hint.textContent = mismatch ? "Passwords do not match." : defaultHint;
        };

        password.addEventListener("input", checkMatch);
        confirm.addEventListener("input", checkMatch);
    }

    // 2. Sign in modal: focus the first field on open, close with the Esc key
    const modalEmail = document.getElementById("modal-email");

    const focusModal = () => {
        if (location.hash === "#signin" && modalEmail) {
            window.setTimeout(() => modalEmail.focus(), 50);
        }
    };

    window.addEventListener("hashchange", focusModal);
    focusModal();

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && location.hash === "#signin") {
            location.hash = "!"; // no element has this id, so :target is cleared
        }
    });

    // 3. Mobile menu: close it after a click on any link inside
    const menuToggle = document.getElementById("menu-toggle");

    if (menuToggle) {
        document.querySelectorAll(".header-menu a").forEach((link) => {
            link.addEventListener("click", () => {
                menuToggle.checked = false;
            });
        });
    }

    // 4. Reviews carousel: automatic slide change (pauses on hover and focus)
    const carousel = document.querySelector(".carousel");
    const slides = [...document.querySelectorAll('input[name="review-slide"]')];
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (carousel && slides.length > 1 && !reduceMotion) {
        let paused = false;

        carousel.addEventListener("mouseenter", () => { paused = true; });
        carousel.addEventListener("mouseleave", () => { paused = false; });
        carousel.addEventListener("focusin", () => { paused = true; });
        carousel.addEventListener("focusout", () => { paused = false; });

        window.setInterval(() => {
            if (paused || document.hidden) return;
            const current = slides.findIndex((slide) => slide.checked);
            slides[(current + 1) % slides.length].checked = true;
        }, 6000);
    }
})();
