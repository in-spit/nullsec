document.addEventListener('DOMContentLoaded', () => {
    const sidebarToggle = document.getElementById('sidebarToggle');
    const terminalWindow = document.getElementById('terminalWindow');
    const terminalClose = document.getElementById('terminalClose');

    if (sidebarToggle) {
        sidebarToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            terminalWindow.classList.toggle('open');
        });
    }

    if (terminalClose) {
        terminalClose.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            terminalWindow.classList.remove('open');
        });
    }
});
