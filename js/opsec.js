const tiles = document.querySelectorAll('.opsec-tile');
const overlay = document.getElementById('infoOverlay');
const title = document.getElementById('infoTitle');
const content = document.getElementById('infoContent');
const closeButton = document.getElementById('infoClose');

if (tiles.length) {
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
}

function openInfo(event) {
    event.preventDefault();
    const button = event.currentTarget;
    title.textContent = button.dataset.title || 'Info';
    content.textContent = button.dataset.content || '';
    overlay.hidden = false;
    overlay.style.display = 'flex';
}

function closeInfo() {
    overlay.hidden = true;
    overlay.style.display = 'none';
}

tiles.forEach((tile) => {
    tile.addEventListener('click', openInfo);
});

closeButton.addEventListener('click', (event) => {
    event.stopPropagation();
    closeInfo();
});

overlay.addEventListener('click', (event) => {
    if (event.target === overlay) {
        closeInfo();
    }
});

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !overlay.hidden) {
        closeInfo();
    }
});
