document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navMenu = document.querySelector('.nav-menu');

    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            mobileMenuBtn.classList.toggle('active');
            
            if (navMenu.classList.contains('active')) {
                mobileMenuBtn.innerHTML = '<i class="fa-solid fa-xmark"></i>';
            } else {
                mobileMenuBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';
            }
        });
    }

    // Header Scroll Effect
    const header = document.querySelector('.header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        // Reveal Animations
        revealElements();
    });

    // Reveal Elements on Scroll
    const reveals = document.querySelectorAll('.reveal');
    
    function revealElements() {
        const windowHeight = window.innerHeight;
        const elementVisible = 150;
        
        reveals.forEach(reveal => {
            const elementTop = reveal.getBoundingClientRect().top;
            if (elementTop < windowHeight - elementVisible) {
                reveal.classList.add('active');
            }
        });
    }
    
    // Initial trigger
    revealElements();

    // Active Menu Item
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        if (link.getAttribute('href') === currentPage) {
            link.classList.add('active');
        }
    });

    // Property Filters (Simple Simulation)
    const filterSelects = document.querySelectorAll('.filter-group select');
    const searchInput = document.querySelector('.filter-group input[type="text"]');
    const propertyCards = document.querySelectorAll('.property-card');
    const resetBtn = document.querySelector('.btn-reset-filters');

    function applyFilters() {
        if (!propertyCards.length) return;

        let type = document.getElementById('filter-tipo')?.value.toLowerCase() || '';
        let search = searchInput?.value.toLowerCase() || '';
        
        propertyCards.forEach(card => {
            let matchesType = type === '' || card.dataset.type === type;
            let title = card.querySelector('.property-title').textContent.toLowerCase();
            let matchesSearch = search === '' || title.includes(search);
            
            if (matchesType && matchesSearch) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    }

    if (filterSelects) {
        filterSelects.forEach(select => select.addEventListener('change', applyFilters));
    }
    
    if (searchInput) {
        searchInput.addEventListener('keyup', applyFilters);
    }
    
    if (resetBtn) {
        resetBtn.addEventListener('click', (e) => {
            e.preventDefault();
            filterSelects.forEach(select => select.value = '');
            if(searchInput) searchInput.value = '';
            applyFilters();
        });
    }

    // Form Validation (Contact / Captação)
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        // Skip filter form and newsletter
        if(form.classList.contains('filters-form') || form.classList.contains('newsletter-form')) return;

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            let isValid = true;
            const requiredInputs = form.querySelectorAll('input[required], textarea[required]');
            
            requiredInputs.forEach(input => {
                if (!input.value.trim()) {
                    isValid = false;
                    input.style.borderColor = 'red';
                } else {
                    input.style.borderColor = 'var(--color-border)';
                }
            });

            if (isValid) {
                const btn = form.querySelector('button[type="submit"]');
                const originalText = btn.textContent;
                
                btn.textContent = 'Enviando...';
                btn.disabled = true;
                
                // Simulate send
                setTimeout(() => {
                    btn.textContent = 'Mensagem Enviada!';
                    btn.style.backgroundColor = 'var(--color-primary)';
                    form.reset();
                    
                    setTimeout(() => {
                        btn.textContent = originalText;
                        btn.disabled = false;
                    }, 3000);
                }, 1500);
            }
        });
        
        // Remove red border on input
        const inputs = form.querySelectorAll('input, textarea');
        inputs.forEach(input => {
            input.addEventListener('input', () => {
                input.style.borderColor = 'var(--color-border)';
            });
        });
    });
    
    // Gallery Image Swap (Property Details)
    const mainImg = document.querySelector('.gallery-main');
    const thumbnails = document.querySelectorAll('.gallery-thumb');
    
    if (mainImg && thumbnails.length) {
        thumbnails.forEach(thumb => {
            thumb.addEventListener('click', () => {
                const mainSrc = mainImg.src;
                mainImg.src = thumb.src;
                thumb.src = mainSrc;
            });
        });
    }
});
