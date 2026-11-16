
// ==============================
// MOTORUSH - MAIN JAVASCRIPT
// ==============================

// Navbar scroll effect
const header = document.querySelector(".header");

window.addEventListener("scroll", function () {
    if (window.scrollY > 50) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }
});

// Scroll reveal animation
const revealElements = document.querySelectorAll(
    ".intro-section, .feature-card, .quote-section"
);

const observer = new IntersectionObserver(
    function (entries, observer) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
                observer.unobserve(entry.target);
            }
        });
    },
    {
        threshold: 0.15
    }
);

revealElements.forEach(function (element) {
    element.classList.add("reveal");
    observer.observe(element);
});

// Current year in footer
const copyright = document.querySelector(".copyright");

if (copyright) {
    copyright.textContent =
        `© ${new Date().getFullYear()} MotoRush. Student project. All rights reserved.`;
}

console.log("MotoRush website loaded successfully!");
