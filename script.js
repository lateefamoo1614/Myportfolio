
/* =====================================================
   LATEEF AMOO OLAWALE
   PREMIUM PORTFOLIO JAVASCRIPT
===================================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* =================================================
       1. PAGE LOADER
    ================================================= */

    const loader = document.querySelector(".page-loader");

    function hideLoader() {
        if (loader) {
            loader.classList.add("loaded");
        }
    }

    window.addEventListener("load", hideLoader);

    // Prevent the loading screen from remaining indefinitely.
    setTimeout(hideLoader, 4000);


    /* =================================================
       2. CURRENT YEAR
    ================================================= */

    const yearElement = document.getElementById("currentYear");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }


    /* =================================================
       3. MOBILE NAVIGATION
    ================================================= */

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");
    const navItems = document.querySelectorAll(".nav-link");

    function closeMenu() {
        if (!menuToggle || !navLinks) return;

        menuToggle.classList.remove("active");
        navLinks.classList.remove("open");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation");

        document.body.classList.remove("menu-open");
    }

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", () => {

            const isOpen = navLinks.classList.toggle("open");

            menuToggle.classList.toggle("active", isOpen);

            menuToggle.setAttribute("aria-expanded", String(isOpen));

            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Close navigation" : "Open navigation"
            );

            document.body.classList.toggle("menu-open", isOpen);

        });

        navItems.forEach(link => {
            link.addEventListener("click", closeMenu);
        });

        document.addEventListener("keydown", event => {
            if (event.key === "Escape") {
                closeMenu();
            }
        });

        window.addEventListener("resize", () => {
            if (window.innerWidth > 700) {
                closeMenu();
            }
        });

    }


    /* =================================================
       4. HEADER SCROLL EFFECT
    ================================================= */

    const header = document.getElementById("header");

    function updateHeader() {

        if (!header) return;

        if (window.scrollY > 60) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }

    }


    /* =================================================
       5. SCROLL PROGRESS
    ================================================= */

    const progressBar = document.createElement("div");

    progressBar.className = "scroll-progress";

    document.body.appendChild(progressBar);

    function updateProgress() {

        const scrollableHeight =
            document.documentElement.scrollHeight - window.innerHeight;

        const progress = scrollableHeight > 0
            ? (window.scrollY / scrollableHeight) * 100
            : 0;

        progressBar.style.width = `${progress}%`;

    }


    /* =================================================
       6. REVEAL ANIMATIONS
    ================================================= */

    const revealElements = document.querySelectorAll(
        ".section-label, " +
        ".intro-heading, " +
        ".intro-bottom, " +
        ".section-heading-row, " +
        ".expertise-card, " +
        ".projects-heading, " +
        ".project-card, " +
        ".cta-section h2, " +
        ".cta-section .primary-button, " +
        ".contact-left, " +
        ".contact-item"
    );

    revealElements.forEach((element, index) => {

        element.classList.add("reveal");

        element.style.transitionDelay =
            `${(index % 4) * 100}ms`;

    });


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
            rootMargin: "0px 0px -35px 0px"
        }
    );


    revealElements.forEach(element => {
        revealObserver.observe(element);
    });


    /* =================================================
       7. ACTIVE NAVIGATION
    ================================================= */

    const sections = document.querySelectorAll(
        "#home, #about, #expertise, #projects, #contact"
    );

    const sectionObserver = new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (!entry.isIntersecting) return;

                const currentId = entry.target.id;

                navItems.forEach(link => {

                    const linkTarget = link.getAttribute("href");

                    link.classList.toggle(
                        "active",
                        linkTarget === `#${currentId}`
                    );

                });

            });

        },
        {
            rootMargin: "-35% 0px -55% 0px"
        }
    );


    sections.forEach(section => {
        sectionObserver.observe(section);
    });


    /* =================================================
       8. CUSTOM CURSOR
    ================================================= */

    const cursorDot = document.querySelector(".cursor-dot");
    const cursorOutline = document.querySelector(".cursor-outline");

    const desktopPointer = window.matchMedia(
        "(hover: hover) and (pointer: fine)"
    ).matches;

    if (desktopPointer && cursorDot && cursorOutline) {

        let mouseX = window.innerWidth / 2;
        let mouseY = window.innerHeight / 2;

        let outlineX = mouseX;
        let outlineY = mouseY;

        document.addEventListener("mousemove", event => {

            mouseX = event.clientX;
            mouseY = event.clientY;

            cursorDot.style.left = `${mouseX}px`;
            cursorDot.style.top = `${mouseY}px`;

        });

        function animateCursor() {

            outlineX += (mouseX - outlineX) * 0.16;
            outlineY += (mouseY - outlineY) * 0.16;

            cursorOutline.style.left = `${outlineX}px`;
            cursorOutline.style.top = `${outlineY}px`;

            requestAnimationFrame(animateCursor);

        }

        animateCursor();


        const interactiveElements = document.querySelectorAll(
            "a, button"
        );

        interactiveElements.forEach(element => {

            element.addEventListener("mouseenter", () => {

                cursorOutline.style.width = "55px";
                cursorOutline.style.height = "55px";

            });

            element.addEventListener("mouseleave", () => {

                cursorOutline.style.width = "35px";
                cursorOutline.style.height = "35px";

            });

        });

    }


    /* =================================================
       9. HERO VIDEO
    ================================================= */

    const heroVideo = document.querySelector(".hero-video");

    if (heroVideo) {

        heroVideo.muted = true;

        const playVideo = () => {

            const playPromise = heroVideo.play();

            if (playPromise !== undefined) {
                playPromise.catch(() => {
                    // Video playback may be blocked by browser settings.
                });
            }

        };

        playVideo();

        document.addEventListener("visibilitychange", () => {

            if (document.hidden) {
                heroVideo.pause();
            } else {
                playVideo();
            }

        });

    }


    /* =================================================
       10. PROJECT CARD MOTION
    ================================================= */

    const projectCards = document.querySelectorAll(".project-card");

    if (desktopPointer) {

        projectCards.forEach(card => {

            card.addEventListener("mousemove", event => {

                const rect = card.getBoundingClientRect();

                const x = event.clientX - rect.left;
                const y = event.clientY - rect.top;

                const centerX = rect.width / 2;
                const centerY = rect.height / 2;

                const rotateY = ((x - centerX) / centerX) * 2;
                const rotateX = ((centerY - y) / centerY) * 2;

                const preview = card.querySelector(".project-preview");

                if (preview) {
                    preview.style.transform =
                        `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
                }

            });

            card.addEventListener("mouseleave", () => {

                const preview = card.querySelector(".project-preview");

                if (preview) {
                    preview.style.transform = "";
                }

            });

        });

    }


    /* =================================================
       11. HERO TEXT INTRODUCTION
    ================================================= */

    const heroContent = document.querySelector(".hero-main-content");

    if (heroContent) {

        heroContent.animate(
            [
                {
                    opacity: 0,
                    transform: "translateY(35px)"
                },
                {
                    opacity: 1,
                    transform: "translateY(0)"
                }
            ],
            {
                duration: 1200,
                easing: "cubic-bezier(.2,.8,.2,1)",
                fill: "both"
            }
        );

    }


    /* =================================================
       12. SCROLL EVENTS
    ================================================= */

    function handleScroll() {

        updateHeader();
        updateProgress();

    }

    window.addEventListener("scroll", handleScroll, {
        passive: true
    });

    handleScroll();


    /* =================================================
       13. PAGE READY
    ================================================= */

    document.documentElement.classList.add("js-ready");

});
