// Function to show a welcome message
function showMessage() {
    alert("Hello! Thanks for visiting my website. I'm Janet, a web developer!");
}

// Function to handle form submission
function submitForm() {
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;
    const formMessage = document.getElementById('form-message');

    // Simple validation
    if (name === '' || email === '' || message === '') {
        formMessage.textContent = "Please fill in all fields";
        formMessage.style.color = "red";
    } else {
        // In a real website, you would send this data to a server
        formMessage.textContent = "Thank you, " + name + "! Your message has been sent.";
        formMessage.style.color = "green";
        
        // Clear the form
        document.getElementById('name').value = '';
        document.getElementById('email').value = '';
        document.getElementById('message').value = '';
        
        // Clear the message after 5 seconds
        setTimeout(() => {
            formMessage.textContent = '';
        }, 5000);
    }
}

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 70, // Adjust for fixed header
                behavior: 'smooth'
            });
        }
    });
});

// Change header background on scroll
window.addEventListener('scroll', function() {
    const header = document.querySelector('header');
    if (window.scrollY > 100) {
        header.style.backgroundColor = 'rgba(74, 111, 165, 0.95)';
    } else {
        header.style.backgroundColor = '#4a6fa5';
    }
});

// Simple animation for skills on scroll
const observerOptions = {
    threshold: 0.5
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe skills for animation
document.querySelectorAll('.skill').forEach(skill => {
    skill.style.opacity = '0';
    skill.style.transform = 'translateY(20px)';
    skill.style.transition = 'opacity 0.5s, transform 0.5s';
    observer.observe(skill);
});

// Simple console greeting
console.log("Welcome to Janet Mutheu's website!");
console.log("I'm a web developer passionate about creating beautiful websites.");