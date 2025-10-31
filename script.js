// SCROLL ANIMATION
const sections = document.querySelectorAll('.section');

window.addEventListener('scroll', () => {
    sections.forEach(section => {
        const sectionTop = section.getBoundingClientRect().top;
        if (sectionTop < window.innerHeight - 100) {
            section.classList.add('show');
        }
    });
});

// FORM VALIDATION
const form = document.getElementById('orderForm');
const message = document.getElementById('message');

form.addEventListener('submit', function (e) {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const coffee = document.getElementById('coffee').value.trim();

    if (name === "" || coffee === "") {
        message.style.color = "red";
        message.textContent = "Please fill out all fields!";
    } else {
        message.style.color = "#f5d393";
        message.textContent = `Thank you, ${name}! Your ${coffee} will be ready soon ☕`;
        form.reset();
    }
});
