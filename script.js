// Countdown Timer Configuration
const COUNTDOWN_HOURS = 12; // Set how many hours from now

// Initialize countdown
function initCountdown() {
    const endTime = new Date().getTime() + (COUNTDOWN_HOURS * 60 * 60 * 1000);
    
    function updateTimer() {
        const now = new Date().getTime();
        const distance = endTime - now;
        
        if (distance < 0) {
            document.getElementById('hours').textContent = '00';
            document.getElementById('minutes').textContent = '00';
            document.getElementById('seconds').textContent = '00';
            return;
        }
        
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);
        
        document.getElementById('hours').textContent = String(hours).padStart(2, '0');
        document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
        document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
    }
    
    updateTimer();
    setInterval(updateTimer, 1000);
}

// Smooth fade in animation on load
function initAnimations() {
    const elements = document.querySelectorAll('.maintenance-card > *');
    elements.forEach((element, index) => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            element.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }, index * 100);
    });
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    initCountdown();
    initAnimations();
});

// Optional: Log message for developers
console.log('%c🔧 Under Maintenance', 'color: #6366f1; font-size: 18px; font-weight: bold;');
console.log('%cWe will be back soon!', 'color: #94a3b8; font-size: 14px;');
