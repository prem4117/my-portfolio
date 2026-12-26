// Welcome message
console.log("Welcome to Prem Kumar's Portfolio!");

// Navigation message
const navLinks = document.querySelectorAll("nav a");

navLinks.forEach(function(link) {
    link.addEventListener("click", function() {
        console.log("You clicked: " + link.textContent);
    });
});