// ======================================================
// MONIXI TECHNOLOGY — MAIN JAVASCRIPT
// ======================================================

document.addEventListener("DOMContentLoaded", () => {
    initTypingAnimation();
    initParticleBackground();
    initScrollReveal();
    initMobileNavigation();
    initBackToTop();
    initLikeButton();
    initLoader();
});


// ======================================================
// 1. TYPING ANIMATION
// ======================================================

function initTypingAnimation() {
    const typingElement = document.querySelector(".animated-text");

    if (!typingElement) return;

    const roles = [
        "Full Stack Developer",
        "Graphic Designer",
        "Video Editor",
        "UI/UX Enthusiast",
        "Digital Marketer",
        "Content Creator"
    ];

    let roleIndex = 0;
    let characterIndex = 0;
    let deleting = false;

    function type() {
        const currentRole = roles[roleIndex];

        if (deleting) {
            characterIndex--;
        } else {
            characterIndex++;
        }

        typingElement.textContent = currentRole.substring(0, characterIndex);

        let speed = deleting ? 45 : 90;

        if (!deleting && characterIndex === currentRole.length) {
            deleting = true;
            speed = 1400;
        } else if (deleting && characterIndex === 0) {
            deleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            speed = 400;
        }

        setTimeout(type, speed);
    }

    type();
}


// ======================================================
// 2. PARTICLE BACKGROUND
// ======================================================

function initParticleBackground() {
    const canvas = document.getElementById("particle-canvas");

    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    if (!ctx) return;

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    let particles = [];
    let animationFrame;
    let width = 0;
    let height = 0;

    const particleCount = 30;

    function resizeCanvas() {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);

        width = window.innerWidth;
        height = window.innerHeight;

        canvas.width = width * dpr;
        canvas.height = height * dpr;

        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        createParticles();
    }

    function createParticles() {
        particles = [];

        for (let i = 0; i < particleCount; i++) {
            particles.push({
                x: Math.random() * width,
                y: Math.random() * height,
                radius: Math.random() * 3 + 1.5,
                speedX: (Math.random() - 0.5) * 0.5,
                speedY: (Math.random() - 0.5) * 0.5,
                opacity: Math.random() * 0.5 + 0.7
            });
        }
    }

    function drawParticles() {
        ctx.clearRect(0, 0, width, height);

        particles.forEach(particle => {
            particle.x += particle.speedX;
            particle.y += particle.speedY;

            if (particle.x < 0 || particle.x > width) {
                particle.speedX *= -1;
            }

            if (particle.y < 0 || particle.y > height) {
                particle.speedY *= -1;
            }

            ctx.beginPath();

            ctx.arc(
                particle.x,
                particle.y,
                particle.radius,
                0,
                Math.PI * 2
            );

            ctx.fillStyle = `rgba(180, 180, 180, ${particle.opacity})`;
            ctx.fill();
        });

        animationFrame = requestAnimationFrame(drawParticles);
    }

    function startAnimation() {
        if (reducedMotion || document.hidden) return;

        cancelAnimationFrame(animationFrame);
        drawParticles();
    }

    function stopAnimation() {
        cancelAnimationFrame(animationFrame);
    }

    resizeCanvas();

    if (!reducedMotion) {
        startAnimation();
    }

    window.addEventListener("resize", resizeCanvas);

    document.addEventListener("visibilitychange", () => {
        if (document.hidden) {
            stopAnimation();
        } else {
            startAnimation();
        }
    });
}


// ======================================================
// 3. SCROLL REVEAL ANIMATION
// ======================================================

function initScrollReveal() {
    const sections = document.querySelectorAll(".scroll-section");

    if (!sections.length) return;

    if (!("IntersectionObserver" in window)) {
        sections.forEach(section => {
            section.classList.add("visible");
        });

        return;
    }

    const observer = new IntersectionObserver(
        (entries, currentObserver) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    currentObserver.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.12,
            rootMargin: "0px 0px -40px 0px"
        }
    );

    sections.forEach(section => {
        observer.observe(section);
    });
}


// ======================================================
// 4. MOBILE NAVIGATION
// ======================================================

function initMobileNavigation() {
    const menuToggle = document.getElementById("menuToggle");
    const mobileNav = document.getElementById("mobileNav");

    if (!menuToggle || !mobileNav) return;

    function openMenu() {
        mobileNav.classList.remove("hidden");
        menuToggle.setAttribute("aria-expanded", "true");
    }

    function closeMenu() {
        mobileNav.classList.add("hidden");
        menuToggle.setAttribute("aria-expanded", "false");
    }

    function toggleMenu() {
        const isOpen = !mobileNav.classList.contains("hidden");

        if (isOpen) {
            closeMenu();
        } else {
            openMenu();
        }
    }

    menuToggle.addEventListener("click", toggleMenu);

    mobileNav.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", closeMenu);
    });

    document.addEventListener("click", event => {
        const clickedInsideMenu = mobileNav.contains(event.target);
        const clickedToggle = menuToggle.contains(event.target);

        if (!clickedInsideMenu && !clickedToggle) {
            closeMenu();
        }
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            closeMenu();
        }
    });
}


// ======================================================
// 5. BACK TO TOP BUTTON
// ======================================================

function initBackToTop() {
    const backToTopBtn = document.getElementById("backToTopBtn");

    if (!backToTopBtn) return;

    function updateButton() {
        if (window.scrollY > 250) {
            backToTopBtn.style.opacity = "1";
            backToTopBtn.style.pointerEvents = "auto";
        } else {
            backToTopBtn.style.opacity = "0";
            backToTopBtn.style.pointerEvents = "none";
        }
    }

    window.addEventListener("scroll", updateButton, {
        passive: true
    });

    updateButton();
}


// ======================================================
// 6. LIKE BUTTON
// ======================================================

function initLikeButton() {
    const likeBtn = document.getElementById("likeBtn");
    const likeCount = document.getElementById("likeCount");

    if (!likeBtn || !likeCount) return;

    likeBtn.addEventListener("click", () => {
        let count = parseLikeCount(likeCount.textContent);

        count++;

        likeCount.textContent = formatLikeCount(count);
    });

    function parseLikeCount(value) {
        const text = value.trim().toLowerCase();

        if (text.endsWith("k")) {
            return Math.round(parseFloat(text) * 1000);
        }

        if (text.endsWith("m")) {
            return Math.round(parseFloat(text) * 1000000);
        }

        return parseInt(text, 10) || 0;
    }

    function formatLikeCount(value) {
        if (value >= 1000000) {
            return (value / 1000000).toFixed(1) + "m";
        }

        if (value >= 1000) {
            return (value / 1000).toFixed(1) + "k";
        }

        return value.toString();
    }
}


// ======================================================
// 7. LOADING SCREEN
// ======================================================

function initLoader() {
    const loadingScreen = document.getElementById("loadingScreen");

    if (!loadingScreen) return;

    function hideLoader() {
        loadingScreen.classList.add("hidden");
    }

    if (document.readyState === "complete") {
        hideLoader();
    } else {
        window.addEventListener("load", hideLoader, {
            once: true
        });
    }
}