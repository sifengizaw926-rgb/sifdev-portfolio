// Wait for the page to load completely
document.addEventListener('DOMContentLoaded', function() {
    
    // ========== INITIALIZE AOS ANIMATION ==========
    AOS.init({
        duration: 1000,
        once: true,
        offset: 100,
        easing: 'ease-in-out'
    });

    // ========== CUSTOM CURSOR WITH TRAILING EFFECT ==========
    // ✅ THIS IS PRESERVED - Works exactly as before
    const cursor = document.querySelector('.cursor');
    const cursorDot = document.querySelector('.cursor-dot');
    
    if (cursor && cursorDot) {
        let mouseX = 0, mouseY = 0;
        let cursorX = 0, cursorY = 0;
        let dotX = 0, dotY = 0;
        
        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        });
        
        function animateCursor() {
            cursorX += (mouseX - cursorX) * 0.1;
            cursorY += (mouseY - cursorY) * 0.1;
            dotX += (mouseX - dotX) * 0.3;
            dotY += (mouseY - dotY) * 0.3;
            
            cursor.style.transform = `translate(${cursorX}px, ${cursorY}px)`;
            cursorDot.style.transform = `translate(${dotX}px, ${dotY}px)`;
            
            requestAnimationFrame(animateCursor);
        }
        
        animateCursor();
        
        // Hover effect on interactive elements
        const interactiveElements = document.querySelectorAll('a, button, .project-card, .btn, .stat-item, .skill-tag');
        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursor.style.transform = `translate(${cursorX}px, ${cursorY}px) scale(1.5)`;
                cursor.style.borderColor = '#e6b422';
                cursor.style.backgroundColor = 'rgba(230, 180, 34, 0.1)';
                cursorDot.style.transform = `translate(${dotX}px, ${dotY}px) scale(1.5)`;
            });
            el.addEventListener('mouseleave', () => {
                cursor.style.transform = `translate(${cursorX}px, ${cursorY}px) scale(1)`;
                cursor.style.borderColor = '#c4a747';
                cursor.style.backgroundColor = 'transparent';
                cursorDot.style.transform = `translate(${dotX}px, ${dotY}px) scale(1)`;
            });
        });
    }

    // ========== THEME TOGGLE (IMPROVED WITH LOCALSTORAGE) ==========
    // ✅ THIS IS IMPROVED - Now saves preference and works perfectly
    const themeToggle = document.querySelector('.theme-toggle');
    
    if (themeToggle) {
        // Check for saved theme preference
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme === 'light') {
            document.body.classList.add('light-mode');
            themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
        } else {
            document.body.classList.remove('light-mode');
            themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
        }
        
        // Toggle theme on click
        themeToggle.addEventListener('click', () => {
            document.body.classList.toggle('light-mode');
            
            if (document.body.classList.contains('light-mode')) {
                themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
                localStorage.setItem('theme', 'light');
            } else {
                themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
                localStorage.setItem('theme', 'dark');
            }
        });
    }

    // ========== MOBILE MENU TOGGLE ==========
    // ✅ THIS IS PRESERVED - Works exactly as before
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
        
        document.querySelectorAll('.nav-menu a').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
            });
        });
    }

    // ========== SMOOTH SCROLLING ==========
    // ✅ THIS IS PRESERVED - Works exactly as before
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const target = document.querySelector(targetId);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // ========== ACTIVE SECTION HIGHLIGHTING ==========
    // ✅ THIS IS PRESERVED - Works exactly as before
    const sections = document.querySelectorAll('section');
    const navItems = document.querySelectorAll('.nav-menu a');
    
    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (window.scrollY >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });
        
        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href') === `#${current}`) {
                item.classList.add('active');
            }
        });
    });

    // ========== SCROLL-REVEAL ANIMATION ==========
    // ✅ THIS IS PRESERVED - Works exactly as before
    const revealElements = document.querySelectorAll('.scroll-reveal, .stagger-children');
    
    function checkReveal() {
        const windowHeight = window.innerHeight;
        const revealPoint = 150;
        
        revealElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            
            if (elementTop < windowHeight - revealPoint) {
                element.classList.add('active');
            }
        });
    }
    
    window.addEventListener('scroll', checkReveal);
    window.addEventListener('load', checkReveal);

    // ========== STATISTICS COUNTER ANIMATION (IMPROVED) ==========
    // ✅ THIS IS IMPROVED - Now handles numbers with + sign correctly
    const statNumbers = document.querySelectorAll('.stat-number');
    
    function animateNumbers() {
        statNumbers.forEach(stat => {
            const targetText = stat.textContent;
            let target;
            
            if (targetText.includes('+')) {
                target = parseInt(targetText);
            } else {
                target = parseInt(stat.getAttribute('data-target')) || parseInt(targetText);
            }
            
            if (isNaN(target)) return;
            
            const elementTop = stat.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            if (elementTop < windowHeight - 100 && !stat.classList.contains('animated')) {
                stat.classList.add('animated');
                let current = 0;
                const increment = target / 50;
                const timer = setInterval(() => {
                    current += increment;
                    if (current >= target) {
                        stat.textContent = target + (targetText.includes('+') ? '+' : '');
                        clearInterval(timer);
                    } else {
                        stat.textContent = Math.floor(current) + (targetText.includes('+') ? '+' : '');
                    }
                }, 30);
            }
        });
    }
    
    window.addEventListener('scroll', animateNumbers);
    window.addEventListener('load', animateNumbers);

    // ========== 3D TILT EFFECT ==========
    // ✅ THIS IS PRESERVED - Works exactly as before
    const tiltElements = document.querySelectorAll('.project-card, .stat-item, .contact-item');
    
    tiltElements.forEach(el => {
        el.addEventListener('mousemove', (e) => {
            const rect = el.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;
            
            el.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
        });
        
        el.addEventListener('mouseleave', () => {
            el.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)';
        });
    });

    // ========== CONTACT FORM VALIDATION ==========
    // ✅ THIS IS PRESERVED - Works exactly as before
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const message = document.getElementById('message').value.trim();
            
            if (name && email && message) {
                alert(`✨ Thank you for your message, ${name}! I'll get back to you within 24 hours. ✨`);
                contactForm.reset();
            } else {
                alert('Please fill in all fields before sending.');
            }
        });
    }

    // ========== CONSOLE LOG ==========
    console.log('🚀 Portfolio loaded successfully! | Sifen Gizaw - Frontend Developer');
});