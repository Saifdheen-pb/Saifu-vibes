// Mobile menu toggle
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

// Close mobile menu when a link is clicked
navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
    });
});

// Scroll-reveal for sections and cards
const revealTargets = document.querySelectorAll(
    ".about-grid, .skills h2, .skill-box, .projects h2, .project-card, .contact-box, .section-label"
);

revealTargets.forEach((el) => el.classList.add("reveal"));

const revealObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("in-view");
            }
        });
    },
    { threshold: 0.15 }
);

revealTargets.forEach((el) => revealObserver.observe(el));

// Animate skill progress bars when they scroll into view
const progressBars = document.querySelectorAll(".progress-bar");

const progressObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("in-view");
                progressObserver.unobserve(entry.target);
            }
        });
    },
    { threshold: 0.4 }
);

progressBars.forEach((bar) => progressObserver.observe(bar));

// Simple contact form feedback (no backend wired up yet)
const contactForm = document.querySelector(".contact-box");

if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const button = contactForm.querySelector("button[type='submit']");
        const originalText = button.textContent;
        button.textContent = "Message Sent ✓";
        button.disabled = true;

        setTimeout(() => {
            button.textContent = originalText;
            button.disabled = false;
            contactForm.reset();
        }, 2200);
    });
}
