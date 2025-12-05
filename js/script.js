/**
 * =======================================================
 * Mobile Navigation & Video Modal Functionality
 * =======================================================
 */

document.addEventListener('DOMContentLoaded', function() {
    console.log('Script loaded - hamburger menu should work now');
    
    // 1. Hamburger Menu Functionality
    const menuToggle = document.getElementById('menu-toggle');
    const mainNav = document.getElementById('main-nav');
    
    if (menuToggle && mainNav) {
        console.log('Hamburger menu elements found');
        
        const toggleMobileMenu = () => {
            const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
            menuToggle.setAttribute('aria-expanded', !isExpanded);
            mainNav.classList.toggle('active');
            
            console.log(isExpanded ? 'Closing menu' : 'Opening menu');
        };

        // Add click event to hamburger
        menuToggle.addEventListener('click', function(e) {
            e.stopPropagation();
            toggleMobileMenu();
        });

        // Close menu when clicking on nav links
        const navLinks = mainNav.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.setAttribute('aria-expanded', 'false');
                mainNav.classList.remove('active');
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (mainNav.classList.contains('active') && 
                !mainNav.contains(e.target) && 
                !menuToggle.contains(e.target)) {
                menuToggle.setAttribute('aria-expanded', 'false');
                mainNav.classList.remove('active');
            }
        });

        // Close menu on escape key
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && mainNav.classList.contains('active')) {
                menuToggle.setAttribute('aria-expanded', 'false');
                mainNav.classList.remove('active');
            }
        });
    } else {
        console.log('Hamburger menu elements NOT found:', {
            menuToggle: menuToggle,
            mainNav: mainNav
        });
    }

    // 2. Video Modal Functionality (existing code)
    const modal = document.getElementById('videoModal');
    const videoPlayer = document.getElementById('floatingVideoPlayer');
    const playButtons = document.querySelectorAll('.custom-play-button, .video-action-btn'); 
    
    if (modal && videoPlayer) {
        const miniBtn = modal.querySelector('.modal-mini-btn');
        const fullscreenBtn = modal.querySelector('.modal-fullscreen-btn');
        const exitBtn = modal.querySelector('.modal-exit-btn');
        const MODAL_OPEN_STATE = 'videoModalOpen';

        const closeModal = () => {
            if (!modal.classList.contains('active')) return;
            modal.classList.remove('active', 'mini-player');
            videoPlayer.pause();
            videoPlayer.currentTime = 0;
        };
        
        const openModal = () => {
            if (modal.classList.contains('active')) return;
            modal.classList.add('active');
            videoPlayer.play();
            modal.classList.remove('mini-player'); 
            history.pushState({ state: MODAL_OPEN_STATE }, ''); 
        };
        
        const handlePopState = (e) => {
            if (modal.classList.contains('active')) {
                closeModal();
                if (e.state && e.state.state === MODAL_OPEN_STATE) {
                    history.pushState({ state: MODAL_OPEN_STATE }, '');
                }
            }
        };

        // Event Listeners for Video
        playButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                e.preventDefault(); 
                openModal();
            });
        });

        // Exit button functionality
        if (exitBtn) {
            exitBtn.addEventListener('click', closeModal);
        }

        modal.addEventListener('click', (e) => {
            if (e.target === modal && !modal.classList.contains('mini-player')) {
                closeModal();
            }
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === "Escape" && modal.classList.contains('active')) {
                closeModal();
            }
        });
        
        if (fullscreenBtn) {
            fullscreenBtn.addEventListener('click', () => {
                if (videoPlayer.requestFullscreen) {
                    videoPlayer.requestFullscreen();
                } else if (videoPlayer.webkitRequestFullscreen) {
                    videoPlayer.webkitRequestFullscreen();
                } else if (videoPlayer.msRequestFullscreen) {
                    videoPlayer.msRequestFullscreen();
                }
            });
        }
        
        if (miniBtn) {
            miniBtn.addEventListener('click', () => {
                if (window.matchMedia("(min-width: 901px)").matches) {
                    modal.classList.toggle('mini-player');
                } else {
                    closeModal();
                }
            });
        }

        window.addEventListener('popstate', handlePopState);
    }

    // 3. Click Animation Logic
    const clickableElements = document.querySelectorAll('.btn-clickable, .box-clickable');
    clickableElements.forEach(element => {
        if (element.classList.contains('custom-play-button')) return; 
        
        element.addEventListener('mousedown', () => {
            element.classList.add('clicked');
        });

        element.addEventListener('mouseup', () => {
            setTimeout(() => {
                element.classList.remove('clicked');
            }, 100);
        });

        element.addEventListener('mouseleave', () => {
            if (element.classList.contains('clicked')) {
                element.classList.remove('clicked');
            }
        });
        
        element.addEventListener('touchstart', (e) => {
            e.stopPropagation();
            element.classList.add('clicked');
        }, {passive: true});
        
        element.addEventListener('touchend', () => {
            setTimeout(() => {
                element.classList.remove('clicked');
            }, 100);
        });
    });
});
