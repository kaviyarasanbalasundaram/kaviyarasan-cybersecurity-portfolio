// ==========================
// Scroll Reveal Animation
// ==========================

const reveals = document.querySelectorAll(".reveal");

function revealSections() {

    const windowHeight = window.innerHeight;
    const revealPoint = 150;

    reveals.forEach((section) => {

        const revealTop = section.getBoundingClientRect().top;

        if (revealTop < windowHeight - revealPoint) {
            section.classList.add("active");
        } else {
            section.classList.remove("active");
        }

    });

}

window.addEventListener("scroll", revealSections);
window.addEventListener("load", revealSections);