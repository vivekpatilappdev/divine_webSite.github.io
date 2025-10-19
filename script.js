// Mobile Navigation Toggle
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
        
        // Close mobile menu when clicking on a link
        document.querySelectorAll('.nav-menu a').forEach(link => {
            link.addEventListener('click', function() {
                hamburger.classList.remove('active');
                navMenu.remove('active');
            });
        });
    }
    
    // Tab switching functionality
    const timeTabs = document.querySelectorAll('.time-tab');
    const categoryTabs = document.querySelectorAll('.category-tab');
    
    timeTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            // Remove active class from all tabs
            timeTabs.forEach(t => t.classList.remove('active'));
            // Add active class to clicked tab
            this.classList.add('active');
        });
    });
    
    categoryTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            // Remove active class from all tabs
            categoryTabs.forEach(t => t.classList.remove('active'));
            // Add active class to clicked tab
            this.classList.add('active');
        });
    });
    
    // Play button functionality
    const playButtons = document.querySelectorAll('.play-btn');
    
    playButtons.forEach(button => {
        button.addEventListener('click', function() {
            const icon = this.querySelector('i');
            
            if (icon.classList.contains('fa-play')) {
                // Change to pause icon
                icon.classList.remove('fa-play');
                icon.classList.add('fa-pause');
                
                // Add a class to indicate playing
                this.closest('.prayer-card, .bhajan-card, .aarti-card').classList.add('playing');
            } else {
                // Change to play icon
                icon.classList.remove('fa-pause');
                icon.classList.add('fa-play');
                
                // Remove playing class
                this.closest('.prayer-card, .bhajan-card, .aarti-card').classList.remove('playing');
            }
        });
    });
    
    // Floating action button functionality
    const fab = document.querySelector('.fab');
    
    if (fab) {
        fab.addEventListener('click', function() {
            const icon = this.querySelector('i');
            
            // Add a pulse animation
            this.style.animation = 'pulse 0.5s';
            
            // Remove animation after it completes
            setTimeout(() => {
                this.style.animation = '';
            }, 500);
        });
    }
    
    // Add pulse animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes pulse {
            0% { transform: scale(1); }
            50% { transform: scale(1.2); }
            100% { transform: scale(1); }
        }
    `;
    document.head.appendChild(style);
});

// Auto redirect for splash screen
document.addEventListener('DOMContentLoaded', function() {
    const splashContainer = document.querySelector('.splash-container');
    
    if (splashContainer) {
        // Check if we're on the splash screen
        if (window.location.pathname.includes('splash.html')) {
            // Auto redirect after 3 seconds
            setTimeout(function() {
                window.location.href = "index.html";
            }, 3000);
        }
    }
});