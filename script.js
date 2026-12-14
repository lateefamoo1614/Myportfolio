
/* =====================================================
   LATEEF AMOO OLAWALE
   PORTFOLIO MOTION ENGINE
===================================================== */

document.addEventListener("DOMContentLoaded", () => {

    const body = document.body;

    /* ================================================
       1. PAGE LOADER
    ================================================ */

    const pageLoader = document.querySelector(".page-loader");

    function hideLoader() {
        if (!pageLoader) return;

        pageLoader.classList.add("hide");
        body.classList.remove("loading");
    }

    body.classList.add("loading");

    window.addEventListener("load", hideLoader);

    // Prevent the loader from remaining visible indefinitely.
    setTimeout(hideLoader, 1800);


    /* ================================================
       2. SCROLL REVEAL ANIMATIONS
    ================================================ */

    const revealElements = document.querySelectorAll(".reveal");

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }

            });

        },
        {
            threshold: 0.12,
            rootMargin: "0px 0px -45px 0px"
        }
    );

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });


    /* ================================================
       3. MOBILE NAVIGATION
    ================================================ */

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");
    const navigationLinks = document.querySelectorAll(".nav-link");

    function closeMenu() {
        if (!menuToggle || !navLinks) return;

        navLinks.classList.remove("open");
        menuToggle.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
    }

    if (menuToggle && navLinks) {

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.addEventListener("click", () => {

            const isOpen = navLinks.classList.toggle("open");

            menuToggle.classList.toggle("active", isOpen);
            menuToggle.setAttribute("aria-expanded", String(isOpen));

        });

        navigationLinks.forEach(link => {

            link.addEventListener("click", closeMenu);

        });

        document.addEventListener("click", event => {

            const clickedInsideMenu = navLinks.contains(event.target);
            const clickedToggle = menuToggle.contains(event.target);

            if (!clickedInsideMenu && !clickedToggle) {
                closeMenu();
            }

        });

    }


    /* ================================================
       4. ACTIVE NAVIGATION ON SCROLL
    ================================================ */

    const sections = document.querySelectorAll("main section[id]");

    const sectionObserver = new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (!entry.isIntersecting) return;

                const currentId = entry.target.id;

                navigationLinks.forEach(link => {

                    link.classList.toggle(
                        "active",
                        link.getAttribute("href") === `#${currentId}`
                    );

                });

            });

        },
        {
            rootMargin: "-35% 0px -55% 0px",
            threshold: 0
        }
    );

    sections.forEach(section => {
        sectionObserver.observe(section);
    });


    /* ================================================
       5. CUSTOM CURSOR
    ================================================ */

    const cursorDot = document.querySelector(".cursor-dot");
    const cursorOutline = document.querySelector(".cursor-outline");

    const finePointer = window.matchMedia("(pointer: fine)").matches;

    if (finePointer && cursorDot && cursorOutline) {

        let mouseX = 0;
        let mouseY = 0;

        let outlineX = 0;
        let outlineY = 0;

        document.addEventListener("mousemove", event => {

            mouseX = event.clientX;
            mouseY = event.clientY;

            cursorDot.style.left = `${mouseX}px`;
            cursorDot.style.top = `${mouseY}px`;

        });

        function animateCursor() {

            outlineX += (mouseX - outlineX) * 0.14;
            outlineY += (mouseY - outlineY) * 0.14;

            cursorOutline.style.left = `${outlineX}px`;
            cursorOutline.style.top = `${outlineY}px`;

            requestAnimationFrame(animateCursor);

        }

        animateCursor();

        const interactiveElements = document.querySelectorAll(
            "a, button, .expertise-card, .project-card"
        );

        interactiveElements.forEach(element => {

            element.addEventListener("mouseenter", () => {
                cursorOutline.classList.add("hover");
            });

            element.addEventListener("mouseleave", () => {
                cursorOutline.classList.remove("hover");
            });

        });

    }


    /* ================================================
       6. CINEMATIC HERO MOUSE MOVEMENT
    ================================================ */

    const hero = document.querySelector(".hero");
    const heroBackground = document.querySelector(".hero-background");

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (hero && heroBackground && finePointer && !reducedMotion) {

        let targetX = 0;
        let targetY = 0;

        let currentX = 0;
        let currentY = 0;

        hero.addEventListener("mousemove", event => {

            const rect = hero.getBoundingClientRect();

            const mousePositionX =
                (event.clientX - rect.left) / rect.width;

            const mousePositionY =
                (event.clientY - rect.top) / rect.height;

            targetX = (mousePositionX - 0.5) * -18;
            targetY = (mousePositionY - 0.5) * -14;

        });

        hero.addEventListener("mouseleave", () => {
            targetX = 0;
            targetY = 0;
        });

        function animateHero() {

            currentX += (targetX - currentX) * 0.035;
            currentY += (targetY - currentY) * 0.035;

            heroBackground.style.setProperty(
                "--move-x",
                `${currentX}px`
            );

            heroBackground.style.setProperty(
                "--move-y",
                `${currentY}px`
            );

            requestAnimationFrame(animateHero);

        }

        animateHero();

    }


    /* ================================================
       7. SUBTLE SCROLL DEPTH
    ================================================ */

    let scrollFrameRequested = false;

    function updateScrollMotion() {

        const scrollPosition = window.scrollY;

        if (heroBackground && !reducedMotion) {

            const heroHeight = hero
                ? hero.offsetHeight
                : window.innerHeight;

            if (scrollPosition < heroHeight) {

                heroBackground.style.backgroundPosition =
                    `center ${scrollPosition * 0.12}px`;

            }

        }

        scrollFrameRequested = false;

    }

    window.addEventListener("scroll", () => {

        if (!scrollFrameRequested) {

            requestAnimationFrame(updateScrollMotion);
            scrollFrameRequested = true;

        }

    }, { passive: true });


    /* ================================================
       8. FOOTER YEAR
    ================================================ */

    const footerText = document.querySelector(".footer p");

    if (footerText) {

        footerText.textContent =
            `© ${new Date().getFullYear()} LATEEF AMOO OLAWALE. ALL RIGHTS RESERVED.`;

    }


    /* ================================================
       9. IMAGE-FREE MOTION INITIALIZATION
    ================================================ */

    if (reducedMotion) {
        body.classList.add("reduced-motion");
    }

});
