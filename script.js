// Появление элементов при прокрутке

const sections = document.querySelectorAll(
    '.hero, .about, .contact'
);

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }

    });

}, {
    threshold: 0.2
});

sections.forEach(section => {
    observer.observe(section);
});


// Анимация круга

const circle = document.querySelector('.circle');

document.addEventListener('mousemove', (event) => {

    const x = (event.clientX / window.innerWidth - 0.5) * 20;
    const y = (event.clientY / window.innerHeight - 0.5) * 20;

    circle.style.transform = `translate(${x}px, ${y}px)`;

});