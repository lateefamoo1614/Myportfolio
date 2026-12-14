
/* =====================================================
   LATEEF AMOO OLAWALE
   HYBRID PORTFOLIO MOTION SYSTEM
===================================================== */

document.addEventListener("DOMContentLoaded", () => {

    const body = document.body;
    const loader = document.querySelector(".page-loader");
    const header = document.querySelector(".header");
    const menuToggle = document.querySelector("#menuToggle");
    const navLinks = document.querySelector("#navLinks");
    const navItems = document.querySelectorAll(".nav-link");
    const revealElements = document.querySelectorAll(".reveal");
    const projectCards = document.querySelectorAll(".project-card");

    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    /* ---------------------------------------------
       1. PAGE LOADER
    --------------------------------------------- */

    body.classList.add("loading");

    const hideLoader = () => {
        if (loader) {
            loader.classList.add("hide");
        }

        body.classList.remove("loading");
    };

    window.addEventListener("load", () => {
        setTimeout(hideLoader, reduceMotion ? 0 : 700);
    });

    // Safety fallback if the load event is delayed.
    setTimeout(hideLoader, 3000);


    /* ---------------------------------------------
       2. SCROLL PROGRESS BAR
    --------------------------------------------- */

    const progressBar = document.createElement("div");

    progressBar.className = "scroll-progress";
    document.body.appendChild(progressBar);

    const updateScrollProgress = () => {
        const scrollableHeight =
            document.documentElement.scrollHeight - window.innerHeight;

        const progress = scrollableHeight > 0
            ? (window.scrollY / scrollableHeight) * 100
            : 0;

        progressBar.style.width = `${progress}%`;
    };


    /* ---------------------------------------------
       3. HEADER SCROLL EFFECT
    --------------------------------------------- */

    const updateHeader = () => {
        if (!header) return;

        header.classList.toggle(
            "scrolled",
            window.scrollY > 40
        );
    };


    /* ---------------------------------------------
       4. MOBILE NAVIGATION
    --------------------------------------------- */

    const closeMenu = () => {
        if (!navLinks || !menuToggle) return;

        navLinks.classList.remove("open");
        menuToggle.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");
    };

    if (menuToggle && navLinks) {

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.addEventListener("click", () => {

            const isOpen = navLinks.classList.toggle("open");

            menuToggle.classList.toggle("active", isOpen);

            menuToggle.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

        });

        navItems.forEach(link => {
            link.addEventListener("click", closeMenu);
        });

        document.addEventListener("click", event => {
            const clickedInsideMenu =
                navLinks.contains(event.target) ||
                menuToggle.contains(event.target);

            if (!clickedInsideMenu) {
                closeMenu();
            }
        });

    }


    /* ---------------------------------------------
       5. SCROLL REVEAL ANIMATIONS
    --------------------------------------------- */

    if ("IntersectionObserver" in window && !reduceMotion) {

        const revealObserver = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach(entry => {

                    if (!entry.isIntersecting) return;

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);

                });

            },
            {
                threshold: 0.12,
                rootMargin: "0px 0px -40px 0px"
            }
        );

        revealElements.forEach(element => {
            revealObserver.observe(element);
        });

    } else {

        revealElements.forEach(element => {
            element.classList.add("visible");
        });

    }


    /* ---------------------------------------------
       6. ACTIVE NAVIGATION SECTION
    --------------------------------------------- */

    const pageSections = document.querySelectorAll(
        "main section[id]"
    );

    if ("IntersectionObserver" in window) {

        const sectionObserver = new IntersectionObserver(
            entries => {

                entries.forEach(entry => {

                    if (!entry.isIntersecting) return;

                    const currentId = entry.target.id;

                    navItems.forEach(link => {

                        const isCurrent =
                            link.getAttribute("href") === `#${currentId}`;

                        link.classList.toggle("active", isCurrent);

                    });

                });

            },
            {
                rootMargin: "-35% 0px -55% 0px",
                threshold: 0
            }
        );

        pageSections.forEach(section => {
            sectionObserver.observe(section);
        });

    }


    /* ---------------------------------------------
       7. SUBTLE PROJECT CARD MOVEMENT
    --------------------------------------------- */

    if (!reduceMotion && window.matchMedia("(hover: hover)").matches) {

        projectCards.forEach(card => {

            card.addEventListener("mousemove", event => {

                const rect = card.getBoundingClientRect();

                const x = event.clientX - rect.left;
                const y = event.clientY - rect.top;

                const centerX = rect.width / 2;
                const centerY = rect.height / 2;

                const rotateY = ((x - centerX) / centerX) * 2;
                const rotateX = ((centerY - y) / centerY) * 2;

                card.style.transform =
                    `translateY(-4px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;

                card.style.transformStyle = "preserve-3d";

            });

            card.addEventListener("mouseleave", () => {
                card.style.transform = "";
            });

        });

    }


    /* ---------------------------------------------
       8. CUSTOM CURSOR
    --------------------------------------------- */

    const cursorDot = document.querySelector(".cursor-dot");
    const cursorOutline = document.querySelector(".cursor-outline");

    if (
        cursorDot &&
        cursorOutline &&
        window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
        !reduceMotion
    ) {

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

        const animateCursor = () => {

            outlineX += (mouseX - outlineX) * 0.15;
            outlineY += (mouseY - outlineY) * 0.15;

            cursorOutline.style.left = `${outlineX}px`;
            cursorOutline.style.top = `${outlineY}px`;

            requestAnimationFrame(animateCursor);

        };

        animateCursor();

        document.querySelectorAll("a, button").forEach(element => {

            element.addEventListener("mouseenter", () => {
                cursorOutline.classList.add("hover");
            });

            element.addEventListener("mouseleave", () => {
                cursorOutline.classList.remove("hover");
            });

        });

    } else {

        if (cursorDot) cursorDot.style.display = "none";
        if (cursorOutline) cursorOutline.style.display = "none";

    }


    /* ---------------------------------------------
       9. SCROLL EVENTS
    --------------------------------------------- */

    let ticking = false;

    window.addEventListener("scroll", () => {

        if (ticking) return;

        ticking = true;

        requestAnimationFrame(() => {

            updateScrollProgress();
            updateHeader();

            ticking = false;

        });

    }, { passive: true });


    /* ---------------------------------------------
       10. INITIAL PAGE STATE
    --------------------------------------------- */

    updateScrollProgress();
    updateHeader();

});
