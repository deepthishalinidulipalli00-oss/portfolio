document.addEventListener("DOMContentLoaded", () => {

    const contactForm = document.getElementById("contactForm");

    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();
        alert("Thank you for contacting me! 😊");
        contactForm.reset();
    });

    const sections = document.querySelectorAll("section");

    const revealSections = () => {
        sections.forEach(section => {
            const sectionTop = section.getBoundingClientRect().top;

            if(sectionTop < window.innerHeight - 100){
                section.classList.add("show");
            }
        });
    };

    window.addEventListener("scroll", revealSections);
    revealSections();

});