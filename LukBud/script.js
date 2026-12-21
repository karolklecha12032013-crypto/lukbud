
const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");

// MENU NA TELEFONIE

if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
        const isOpen = nav.classList.toggle("open");

        menuButton.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        menuButton.textContent = isOpen ? "×" : "☰";
    });

    // Zamykanie menu po kliknięciu w link

    nav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            nav.classList.remove("open");

            menuButton.setAttribute(
                "aria-expanded",
                "false"
            );

            menuButton.textContent = "☰";
        });
    });
}

// AKTUALNY ROK W STOPCE

const year = document.getElementById("year");

if (year) {
    year.textContent = new Date().getFullYear();
}

/* Animacje podczas przewijania */
const revealElements = document.querySelectorAll(
    '.services-section, .about-section, .recognition-section, .wiecha-section, .gallery-section, .contact'
);

revealElements.forEach(element => {
    element.classList.add('reveal');
});

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.12
});

revealElements.forEach(element => {
    revealObserver.observe(element);
});


