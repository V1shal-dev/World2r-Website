document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navbar = document.querySelector('.navbar');
    const scrollTopBtn = document.getElementById('scrollTop');

    if (hamburger) {
        hamburger.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            hamburger.classList.toggle('active');
        });
    }

    document.querySelectorAll('.nav-menu a').forEach(function(link) {
        link.addEventListener('click', function() {
            if (navMenu) {
                navMenu.classList.remove('active');
            }
            if (hamburger) {
                hamburger.classList.remove('active');
            }
        });
    });

    document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    window.addEventListener('scroll', function() {
        let current = '';
        const sections = document.querySelectorAll('section[id]');
        
        sections.forEach(function(section) {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        document.querySelectorAll('.nav-menu a').forEach(function(link) {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });

        if (window.scrollY > 100 && navbar) {
            navbar.style.background = 'rgba(10, 10, 10, 0.98)';
            navbar.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.3)';
        } else if (navbar) {
            navbar.style.background = 'rgba(10, 10, 10, 0.95)';
            navbar.style.boxShadow = 'none';
        }

        if (window.scrollY > 500 && scrollTopBtn) {
            scrollTopBtn.classList.add('visible');
        } else if (scrollTopBtn) {
            scrollTopBtn.classList.remove('visible');
        }
    });

    function updateCountdown() {
        const targetDate = new Date('2025-01-01T00:00:00').getTime();
        const now = new Date().getTime();
        const difference = targetDate - now;

        if (difference > 0) {
            const days = Math.floor(difference / (1000 * 60 * 60 * 24));
            const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((difference % (1000 * 60)) / 1000);

            const countdownValues = document.querySelectorAll('.countdown-value');
            if (countdownValues.length >= 4) {
                countdownValues[0].textContent = days;
                countdownValues[1].textContent = hours.toString().padStart(2, '0');
                countdownValues[2].textContent = minutes.toString().padStart(2, '0');
                countdownValues[3].textContent = seconds.toString().padStart(2, '0');
            }
        }
    }

    setInterval(updateCountdown, 1000);
    updateCountdown();

    if (scrollTopBtn) {
        scrollTopBtn.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    document.querySelectorAll('.event-card, .blog-card, .guide-item, .stat-item').forEach(function(el) {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    const tabBtns = document.querySelectorAll('.tab-btn');
    tabBtns.forEach(function(btn, index) {
        btn.addEventListener('click', function() {
            tabBtns.forEach(function(b) {
                b.classList.remove('active');
            });
            btn.classList.add('active');
        });
    });

    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = newsletterForm.querySelector('input[type="email"]').value;
            
            if (email) {
                alert('Thank you for subscribing! You will receive updates at: ' + email);
                newsletterForm.reset();
            }
        });
    }



    document.querySelectorAll('.event-card, .blog-card').forEach(function(card) {
        card.addEventListener('mouseenter', function() {
            this.style.boxShadow = '0 20px 60px rgba(168, 255, 122, 0.2)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.boxShadow = 'none';
        });
    });

    let currentTestimonial = 0;
    const testimonials = [
        {
            text: "At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident, similique sunt in culpa qui officia deserunt mollitia",
            author: "ANA BETSY",
            role: "FOUNDER",
            image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop"
        },
        {
            text: "Excepturi sint occaecati cupiditate non provident, similique sunt in culpa qui officia deserunt mollitia animi, id est laborum et dolorum fuga. Et harum quidem rerum facilis est et expedita distinctio.",
            author: "JOHN SMITH",
            role: "CEO",
            image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop"
        }
    ];

    const prevBtn = document.querySelector('.testimonial-nav .nav-arrow:first-child');
    const nextBtn = document.querySelector('.testimonial-nav .nav-arrow:last-child');

    function updateTestimonial() {
        const testimonial = testimonials[currentTestimonial];
        const testimonialText = document.querySelector('.testimonial-text');
        const authorName = document.querySelector('.testimonial-author h4');
        const authorRole = document.querySelector('.testimonial-author p');
        const authorImg = document.querySelector('.testimonial-author img');
        
        if (testimonialText) testimonialText.textContent = testimonial.text;
        if (authorName) authorName.textContent = testimonial.author;
        if (authorRole) authorRole.textContent = testimonial.role;
        if (authorImg) authorImg.src = testimonial.image;
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', function() {
            currentTestimonial = (currentTestimonial - 1 + testimonials.length) % testimonials.length;
            updateTestimonial();
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', function() {
            currentTestimonial = (currentTestimonial + 1) % testimonials.length;
            updateTestimonial();
        });
    }

    function animateCounter(element, target, duration) {
        duration = duration || 2000;
        let start = 0;
        const increment = target / (duration / 16);
        
        const timer = setInterval(function() {
            start += increment;
            if (start >= target) {
                element.textContent = target + '+';
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(start) + '+';
            }
        }, 16);
    }

    const statsObserver = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
                const statItems = entry.target.querySelectorAll('.stat-item h3');
                statItems.forEach(function(item) {
                    const value = parseInt(item.textContent);
                    item.textContent = '0+';
                    animateCounter(item, value);
                });
                entry.target.classList.add('animated');
            }
        });
    }, { threshold: 0.5 });

    const aboutStats = document.querySelector('.about-stats');
    if (aboutStats) {
        statsObserver.observe(aboutStats);
    }

    const searchIcon = document.querySelector('.search-icon');
    if (searchIcon) {
        searchIcon.addEventListener('click', function() {
            const searchQuery = prompt('Enter your search query:');
            if (searchQuery) {
                alert('Search functionality will be implemented with backend integration');
            }
        });
    }

    document.querySelectorAll('.event-card').forEach(function(card) {
        card.addEventListener('click', function() {
            const eventTitle = card.querySelector('h3').textContent;
            console.log('Event clicked:', eventTitle);
        });
    });

    document.querySelectorAll('.blog-card').forEach(function(card) {
        card.addEventListener('click', function() {
            const blogTitle = card.querySelector('h3').textContent;
            console.log('Blog clicked:', blogTitle);
        });
    });

    document.querySelectorAll('.circle-btn, .arrow-btn').forEach(function(btn) {
        btn.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.1) rotate(45deg)';
        });
        
        btn.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1) rotate(0deg)';
        });
    });

    window.addEventListener('load', function() {
        document.body.style.opacity = '0';
        setTimeout(function() {
            document.body.style.transition = 'opacity 0.5s ease';
            document.body.style.opacity = '1';
        }, 100);
    });

    console.log('%c Welcome to Evento! ', 'background: #a8ff7a; color: #0a0a0a; font-size: 20px; font-weight: bold; padding: 10px;');
    console.log('%c Event Planning & Management System ', 'background: #2d1b69; color: #ffffff; font-size: 14px; padding: 5px;');
});