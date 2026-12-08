
/* =========================================
   JOHN RONIAN DELFIN - JOURNEY BLOG
   JAVASCRIPT INTERACTIONS
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // 1. PRELOADER
    // =====================================

    const preloader = document.getElementById("preloader");

    window.addEventListener("load", function () {
        preloader.classList.add("hide");
    });

    // Fallback in case the load event has already fired
    // or a resource takes too long to load.
    setTimeout(function () {
        preloader.classList.add("hide");
    }, 2500);


    // =====================================
    // 2. MOBILE NAVIGATION
    // =====================================

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");
    const navItems = document.querySelectorAll(".nav-link");

    menuToggle.addEventListener("click", function () {
        navLinks.classList.toggle("open");
    });

    navItems.forEach(function (link) {
        link.addEventListener("click", function () {
            navLinks.classList.remove("open");
        });
    });

    // Close menu when clicking outside it
    document.addEventListener("click", function (event) {
        if (
            !navLinks.contains(event.target) &&
            !menuToggle.contains(event.target)
        ) {
            navLinks.classList.remove("open");
        }
    });


    // =====================================
    // 3. ACTIVE NAVIGATION ON SCROLL
    // =====================================

    const sections = document.querySelectorAll("main section[id]");

    function updateActiveNavigation() {

        let currentSection = "home";

        sections.forEach(function (section) {

            const sectionTop = section.offsetTop - 150;
            const sectionBottom = sectionTop + section.offsetHeight;

            if (
                window.scrollY >= sectionTop &&
                window.scrollY < sectionBottom
            ) {
                currentSection = section.getAttribute("id");
            }

        });

        navItems.forEach(function (link) {

            link.classList.remove("active");

            if (
                link.getAttribute("href") === "#" + currentSection
            ) {
                link.classList.add("active");
            }

        });
    }

    window.addEventListener("scroll", updateActiveNavigation);


    // =====================================
    // 4. SCROLL REVEAL ANIMATION
    // =====================================

    const revealElements = document.querySelectorAll(".reveal");

    const observerOptions = {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px"
    };

    const revealObserver = new IntersectionObserver(
        function (entries, observer) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);

                }

            });

        },
        observerOptions
    );

    revealElements.forEach(function (element) {
        revealObserver.observe(element);
    });


    // =====================================
    // 5. JOURNEY POST FILTER
    // =====================================

    const filterButtons = document.querySelectorAll(".filter-btn");
    const journeyCards = document.querySelectorAll(".journey-card");

    filterButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            // Remove active class from all buttons
            filterButtons.forEach(function (btn) {
                btn.classList.remove("active");
            });

            // Activate selected button
            button.classList.add("active");

            const selectedFilter = button.getAttribute("data-filter");

            journeyCards.forEach(function (card) {

                const cardYear = card.getAttribute("data-year");

                if (
                    selectedFilter === "all" ||
                    selectedFilter === cardYear
                ) {

                    card.classList.remove("hidden");

                } else {

                    card.classList.add("hidden");

                }

            });

        });

    });


    // =====================================
    // 6. DARK / LIGHT MODE
    // =====================================

    const themeToggle = document.getElementById("themeToggle");

    // Load previously selected theme
    const savedTheme = localStorage.getItem("journeyTheme");

    if (savedTheme === "light") {
        document.body.classList.add("light-mode");
        themeToggle.textContent = "☀";
    } else {
        themeToggle.textContent = "☾";
    }

    themeToggle.addEventListener("click", function () {

        document.body.classList.toggle("light-mode");

        const isLightMode =
            document.body.classList.contains("light-mode");

        if (isLightMode) {

            themeToggle.textContent = "☀";

            localStorage.setItem("journeyTheme", "light");

        } else {

            themeToggle.textContent = "☾";

            localStorage.setItem("journeyTheme", "dark");

        }

    });


    // =====================================
    // 7. BACK TO TOP BUTTON
    // =====================================

    const backToTop = document.getElementById("backToTop");

    window.addEventListener("scroll", function () {

        if (window.scrollY > 400) {

            backToTop.classList.add("show");

        } else {

            backToTop.classList.remove("show");

        }

    });

    backToTop.addEventListener("click", function () {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });


    // =====================================
    // 8. CONTACT FORM
    // =====================================

    const contactForm = document.getElementById("contactForm");
    const formNotice = document.getElementById("formNotice");

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const visitorName =
            document.getElementById("visitorName").value.trim();

        const visitorEmail =
            document.getElementById("visitorEmail").value.trim();

        const visitorMessage =
            document.getElementById("visitorMessage").value.trim();

        if (
            visitorName === "" ||
            visitorEmail === "" ||
            visitorMessage === ""
        ) {

            formNotice.textContent =
                "Please complete all fields before submitting.";

            return;

        }

        formNotice.textContent =
            "Your message passed the front-end validation. However, this demo does not send or store messages. Please contact the website owner through their email.";

        formNotice.style.color = "#50cfa0";

        contactForm.reset();

    });


    // =====================================
    // 9. AUTOMATIC CURRENT YEAR
    // =====================================

    const currentYear = document.getElementById("currentYear");

    currentYear.textContent = new Date().getFullYear();


    // =====================================
    // 10. HEADER SCROLL EFFECT
    // =====================================

    const header = document.getElementById("header");

    window.addEventListener("scroll", function () {

        if (window.scrollY > 50) {

            header.style.boxShadow =
                "0 5px 30px rgba(0,0,0,0.12)";

        } else {

            header.style.boxShadow = "none";

        }

    });


    console.log("John Ronian Delfin - Journey Blog Loaded Successfully!");

});
