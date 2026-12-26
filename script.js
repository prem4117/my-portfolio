// Smooth navigation
document.querySelectorAll('nav a').forEach(link => {
  link.addEventListener('click', function () {
    console.log('Navigating to:', this.textContent);
  });
});

// Welcome message
console.log('Welcome to Prem Kumar Portfolio!');