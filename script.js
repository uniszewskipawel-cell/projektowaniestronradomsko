document.addEventListener('DOMContentLoaded', function() {
    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Check if it's an external link (contains interaktywa.pl)
            if (href.includes('interaktywa.pl')) {
                // External link - let it work normally
                return;
            }
            
            // Internal link - prevent default and scroll
            e.preventDefault();
            
            // Remove active class from all links
            navLinks.forEach(l => l.classList.remove('active'));
            
            // Add active class to clicked link
            this.classList.add('active');
            
            // Smooth scroll to section
            const targetSection = document.querySelector(href);
            if (targetSection) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetSection.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Header scroll effect
    const header = document.querySelector('.header');
    let lastScroll = 0;
    
    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            header.style.background = 'rgba(255, 255, 255, 0.98)';
            header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.15)';
        } else {
            header.style.background = 'rgba(255, 255, 255, 0.98)';
            header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
        }
        
        lastScroll = currentScroll;
    });

    // CTA buttons functionality
    const primaryBtn = document.querySelector('.btn-primary');
    const secondaryBtn = document.querySelector('.btn-secondary');
    
    if (primaryBtn) {
        primaryBtn.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href && href.includes('interaktywa.pl')) {
                // External link - let it work normally
                return;
            }
            
            // Internal functionality if needed
            e.preventDefault();
            
            // Scroll to contact section
            const contactSection = document.querySelector('#contact');
            if (contactSection) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = contactSection.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    }
    
    if (secondaryBtn) {
        secondaryBtn.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href && href.includes('interaktywa.pl')) {
                // External link - let it work normally
                return;
            }
            
            // Internal functionality if needed
            e.preventDefault();
            
            // Scroll to portfolio section
            const portfolioSection = document.querySelector('#portfolio');
            if (portfolioSection) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = portfolioSection.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    }

    // Header CTA button functionality
    const headerCTA = document.querySelector('.header-cta');
    if (headerCTA) {
        headerCTA.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href && href.includes('interaktywa.pl')) {
                // External link - let it work normally
                return;
            }
            
            // Internal functionality if needed
            e.preventDefault();
            
            // Scroll to contact section
            const contactSection = document.querySelector('#contact');
            if (contactSection) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = contactSection.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    }

    // Service buttons functionality
    const serviceBtns = document.querySelectorAll('.service-btn');
    serviceBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href && href.includes('interaktywa.pl')) {
                // External link - let it work normally
                return;
            }
            
            // Internal functionality if needed
            e.preventDefault();
            
            // Scroll to contact section
            const contactSection = document.querySelector('#contact');
            if (contactSection) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = contactSection.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Banner button functionality
    const bannerBtn = document.querySelector('.banner-btn');
    if (bannerBtn) {
        bannerBtn.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href && href.includes('interaktywa.pl')) {
                // External link - let it work normally
                return;
            }
            
            // Internal functionality if needed
            e.preventDefault();
            
            // Scroll to contact form
            const contactForm = document.querySelector('#contact-form');
            if (contactForm) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = contactForm.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    }

    // Contact form submission
    const contactForm = document.querySelector('.contact-form form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const name = this.querySelector('input[type="text"]').value;
            const email = this.querySelector('input[type="email"]').value;
            const phone = this.querySelector('input[type="tel"]').value;
            const service = this.querySelector('select')?.value || '';
            const message = this.querySelector('textarea').value;
            
            // Create success modal
            const modal = document.createElement('div');
            modal.style.cssText = `
                position: fixed;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                background: white;
                padding: 50px;
                border-radius: 25px;
                box-shadow: 0 30px 60px rgba(0,0,0,0.3);
                z-index: 10000;
                max-width: 500px;
                text-align: center;
                font-family: 'Roboto', sans-serif;
            `;
            
            modal.innerHTML = `
                <div style="font-size: 80px; margin-bottom: 30px;">🎉</div>
                <h3 style="color: #ff6b35; margin-bottom: 25px; font-size: 32px; font-weight: 900;">Dziękujemy za zapytanie!</h3>
                <p style="color: #7f8c8d; margin-bottom: 35px; line-height: 1.8; font-size: 16px;">
                    Twoje zapytanie zostało pomyślnie wysłane. Nasz ekspert skontaktuje się z Tobą w ciągu 24 godzin, aby omówić szczegóły Twojego projektu projektowania stron w Radomsku.
                </p>
                <button id="closeModal" style="
                    background: linear-gradient(135deg, #ff6b35, #e55a2b);
                    color: white;
                    border: none;
                    padding: 18px 36px;
                    border-radius: 30px;
                    cursor: pointer;
                    font-weight: 700;
                    font-size: 16px;
                    box-shadow: 0 6px 20px rgba(255, 107, 53, 0.3);
                    transition: all 0.3s ease;
                ">Super!</button>
            `;
            
            // Add backdrop
            const backdrop = document.createElement('div');
            backdrop.style.cssText = `
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0,0,0,0.7);
                z-index: 9999;
                backdrop-filter: blur(8px);
            `;
            
            document.body.appendChild(backdrop);
            document.body.appendChild(modal);
            
            // Add hover effect to button
            const modalBtn = document.getElementById('closeModal');
            modalBtn.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-3px)';
                this.style.boxShadow = '0 8px 25px rgba(255, 107, 53, 0.4)';
            });
            modalBtn.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0)';
                this.style.boxShadow = '0 6px 20px rgba(255, 107, 53, 0.3)';
            });
            
            // Close modal functionality
            function closeModal() {
                document.body.removeChild(backdrop);
                document.body.removeChild(modal);
                // Reset form
                contactForm.reset();
            }
            
            document.getElementById('closeModal').addEventListener('click', closeModal);
            backdrop.addEventListener('click', closeModal);
        });
    }

    // Intersection Observer for animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const animateElements = document.querySelectorAll('.service-card, .portfolio-item, .info-card, .tech-category');
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(40px)';
        el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        observer.observe(el);
    });

    // Update active navigation based on scroll position
    const sections = document.querySelectorAll('section[id]');
    const navLinksList = document.querySelectorAll('.nav-link');

    function updateActiveNav() {
        const scrollY = window.pageYOffset;
        const headerHeight = document.querySelector('.header').offsetHeight;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - headerHeight - 100;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLinksList.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', updateActiveNav);

    // Parallax effect for hero background
    const heroBackground = document.querySelector('.hero-background');
    if (heroBackground) {
        window.addEventListener('scroll', function() {
            const scrolled = window.pageYOffset;
            const parallax = scrolled * 0.6;
            heroBackground.style.transform = `translateY(${parallax}px)`;
        });
    }

    // Add hover effects to service cards
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-15px) scale(1.03)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Add hover effects to portfolio items
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    portfolioItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-12px) scale(1.02)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Add hover effects to info cards
    const infoCards = document.querySelectorAll('.info-card');
    infoCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Add hover effects to tech items
    const techItems = document.querySelectorAll('.tech-item');
    techItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px) scale(1.05)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Typing effect for hero title
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        const originalText = heroTitle.textContent;
        heroTitle.textContent = '';
        let charIndex = 0;
        
        function typeWriter() {
            if (charIndex < originalText.length) {
                heroTitle.textContent += originalText.charAt(charIndex);
                charIndex++;
                setTimeout(typeWriter, 35);
            }
        }
        
        // Start typing effect after page load
        setTimeout(typeWriter, 800);
    }

    // Animated counter for project stats
    const statValues = document.querySelectorAll('.stat-value');
    const animateCounter = (element) => {
        const text = element.textContent;
        const hasPlus = text.includes('+');
        const hasPercent = text.includes('%');
        const hasStar = text.includes('★');
        const hasHash = text.includes('#');
        
        let target = parseInt(text.replace(/[^\d]/g, ''));
        if (isNaN(target)) target = 100;
        
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;
        
        const updateCounter = () => {
            current += step;
            if (current < target) {
                let displayValue = Math.floor(current);
                if (hasPlus) displayValue += '+';
                else if (hasPercent) displayValue += '%';
                else if (hasStar) displayValue += '★';
                else if (hasHash) displayValue += '#';
                element.textContent = displayValue;
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = text;
            }
        };
        
        updateCounter();
    };

    // Trigger counter animation when stats are visible
    const statsObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
                animateCounter(entry.target);
                entry.target.classList.add('animated');
            }
        });
    }, { threshold: 0.6 });

    statValues.forEach(stat => {
        statsObserver.observe(stat);
    });

    // Visual card 3D effect
    const visualCard = document.querySelector('.visual-card');
    if (visualCard) {
        visualCard.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;
            
            this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });
        
        visualCard.addEventListener('mouseleave', function() {
            this.style.transform = 'perspective(1000px) rotateY(-5deg)';
        });
    }
});
