document.addEventListener('DOMContentLoaded', () => {
    const mainText = document.getElementById('main-text');
    
    // Simple delay to ensure smooth entrance
    setTimeout(() => {
        mainText.style.opacity = '1';
        mainText.style.transform = 'translateY(0)';
    }, 100);
});
