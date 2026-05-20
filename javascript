document.addEventListener("DOMContentLoaded", () => {
    const contactForm = document.getElementById("contactForm");

    contactForm.addEventListener("submit", (e) => {
        // Stop standard page reload 
        e.preventDefault();

        // Show a simple confirmation notification
        alert("Thank you for viewing my portfolio task assignment!");

        // Clear input values
        contactForm.reset();
    });
});