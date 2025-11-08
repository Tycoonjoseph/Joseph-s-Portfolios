// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// View Work button functionality
document.getElementById('view-work').addEventListener('click', () => {
    document.getElementById('projects').scrollIntoView({
        behavior: 'smooth'
    });
});

// Navbar background change on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
    } else {
        navbar.style.background = '#fff';
    }
});

// Simple project data (you can expand this)
const projects = [
    {
        title: "Project 1",
        description: "A web application built with HTML, CSS, and JavaScript",
        demoLink: "#",
        codeLink: "#"
    },
    // Add more projects here
];

// You can use this array to dynamically generate project cards
function renderProjects() {
    // This function can populate the projects grid dynamically
}