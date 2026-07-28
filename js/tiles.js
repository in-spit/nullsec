const tiles = document.querySelectorAll('.tile');

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.classList.add('visible');
            }, index * 250);
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.2
});

tiles.forEach((tile) => observer.observe(tile));

// Show sidebar after delay
setTimeout(() => {
    const sidebarToggle = document.getElementById('sidebarToggle');
    if (sidebarToggle) {
        sidebarToggle.classList.add('visible');
    }
}, 3000);
