/* ==========================================
   Renuka Choudhary Portfolio - JavaScript
   ========================================== */

document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================
    // 1. Preloader Screen
    // ==========================================
    const preloader = document.getElementById('preloader-overlay');
    window.addEventListener('load', () => {
        if (preloader) {
            preloader.style.opacity = '0';
            setTimeout(() => {
                preloader.style.visibility = 'hidden';
            }, 600); // Wait for CSS transition to complete
        }
    });
    // Fallback if load event already fired or delayed
    setTimeout(() => {
        if (preloader && preloader.style.visibility !== 'hidden') {
            preloader.style.opacity = '0';
            setTimeout(() => {
                preloader.style.visibility = 'hidden';
            }, 600);
        }
    }, 2000);

    // ==========================================
    // 2. Light / Dark Theme Toggle
    // ==========================================
    const themeBtn = document.getElementById('theme-toggle-button');
    const htmlElement = document.documentElement;

    // Check localStorage or default to Dark mode
    const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';
    htmlElement.setAttribute('data-theme', savedTheme);

    if (themeBtn) {
        themeBtn.addEventListener('click', () => {
            const currentTheme = htmlElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            
            htmlElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('portfolio-theme', newTheme);
        });
    }

    // ==========================================
    // 3. Canvas Particle Background (AI / Tech theme)
    // ==========================================
    const canvas = document.getElementById('particles-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let particles = [];
        let mouse = { x: null, y: null, radius: 120 };

        // Handle Resize
        const resizeCanvas = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            initParticles();
        };
        
        window.addEventListener('resize', resizeCanvas);
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        // Particle Class
        class Particle {
            constructor(x, y, dx, dy, size, color) {
                this.x = x;
                this.y = y;
                this.dx = dx;
                this.dy = dy;
                this.size = size;
                this.color = color;
            }

            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2, false);
                ctx.fillStyle = this.color;
                ctx.fill();
            }

            update() {
                // Keep inside screen
                if (this.x + this.size > canvas.width || this.x - this.size < 0) {
                    this.dx = -this.dx;
                }
                if (this.y + this.size > canvas.height || this.y - this.size < 0) {
                    this.dy = -this.dy;
                }

                // Check mouse proximity
                if (mouse.x && mouse.y) {
                    let distX = this.x - mouse.x;
                    let distY = this.y - mouse.y;
                    let distance = Math.sqrt(distX * distX + distY * distY);
                    
                    if (distance < mouse.radius) {
                        // Push away from mouse
                        if (mouse.x < this.x && this.x < canvas.width - this.size * 10) {
                            this.x += 1.5;
                        }
                        if (mouse.x > this.x && this.x > this.size * 10) {
                            this.x -= 1.5;
                        }
                        if (mouse.y < this.y && this.y < canvas.height - this.size * 10) {
                            this.y += 1.5;
                        }
                        if (mouse.y > this.y && this.y > this.size * 10) {
                            this.y -= 1.5;
                        }
                    }
                }

                this.x += this.dx;
                this.y += this.dy;
                this.draw();
            }
        }

        // Initialize particle array
        const initParticles = () => {
            particles = [];
            let numberOfParticles = Math.floor((canvas.width * canvas.height) / 13000);
            if (numberOfParticles > 120) numberOfParticles = 120; // Cap to avoid CPU load
            
            const isLight = htmlElement.getAttribute('data-theme') === 'light';
            const baseColor = isLight ? 'rgba(139, 92, 246, 0.15)' : 'rgba(168, 85, 247, 0.2)';

            for (let i = 0; i < numberOfParticles; i++) {
                let size = Math.random() * 2 + 1;
                let x = Math.random() * (canvas.width - size * 2) + size;
                let y = Math.random() * (canvas.height - size * 2) + size;
                let dx = (Math.random() - 0.5) * 0.4;
                let dy = (Math.random() - 0.5) * 0.4;
                
                particles.push(new Particle(x, y, dx, dy, size, baseColor));
            }
        };

        // Draw connecting lines
        const connect = () => {
            const isLight = htmlElement.getAttribute('data-theme') === 'light';
            const lineColor = isLight ? 'rgba(6, 182, 212, 0.04)' : 'rgba(6, 182, 212, 0.08)';
            const maxDistance = 110;

            for (let a = 0; a < particles.length; a++) {
                for (let b = a; b < particles.length; b++) {
                    let distX = particles[a].x - particles[b].x;
                    let distY = particles[a].y - particles[b].y;
                    let distance = Math.sqrt(distX * distX + distY * distY);

                    if (distance < maxDistance) {
                        ctx.strokeStyle = lineColor;
                        ctx.lineWidth = 0.8;
                        ctx.beginPath();
                        ctx.moveTo(particles[a].x, particles[a].y);
                        ctx.lineTo(particles[b].x, particles[b].y);
                        ctx.stroke();
                    }
                }
            }
        };

        // Track Mouse
        window.addEventListener('mousemove', (e) => {
            mouse.x = e.x;
            mouse.y = e.y;
        });

        window.addEventListener('mouseout', () => {
            mouse.x = null;
            mouse.y = null;
        });

        // Animation Loop
        const animate = () => {
            requestAnimationFrame(animate);
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            for (let i = 0; i < particles.length; i++) {
                particles[i].update();
            }
            connect();
        };

        initParticles();
        animate();

        // Re-init particles color on theme toggle change
        const observer = new MutationObserver((mutations) => {
            mutations.forEach((mutation) => {
                if (mutation.attributeName === 'data-theme') {
                    initParticles();
                }
            });
        });
        observer.observe(htmlElement, { attributes: true });
    }

    // ==========================================
    // 4. Animated Typing Effect
    // ==========================================
    const rolesElement = document.getElementById('typing-roles');
    if (rolesElement) {
        const roles = [
            "AI & ML Enthusiast",
            "Web Developer",
            "UI/UX Designer",
            "Problem Solver",
            "Future AI Architect"
        ];
        
        let roleIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let typingSpeed = 100;

        const type = () => {
            const currentRole = roles[roleIndex];
            
            if (isDeleting) {
                rolesElement.textContent = currentRole.substring(0, charIndex - 1);
                charIndex--;
                typingSpeed = 40; // delete faster
            } else {
                rolesElement.textContent = currentRole.substring(0, charIndex + 1);
                charIndex++;
                typingSpeed = 100;
            }

            if (!isDeleting && charIndex === currentRole.length) {
                isDeleting = true;
                typingSpeed = 1800; // Pause at full word
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                roleIndex = (roleIndex + 1) % roles.length;
                typingSpeed = 500; // Pause before typing next
            }

            setTimeout(type, typingSpeed);
        };

        // Start Typing cycle
        setTimeout(type, 1000);
    }

    // ==========================================
    // 5. Scroll Progress and Header Styling
    // ==========================================
    const scrollProgress = document.getElementById('scroll-progress');
    const header = document.getElementById('site-header');
    const toTopBtn = document.getElementById('scroll-to-top-button');

    window.addEventListener('scroll', () => {
        const winScroll = document.documentElement.scrollTop || document.body.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;

        // Progress bar width
        if (scrollProgress) {
            scrollProgress.style.width = scrolled + '%';
        }

        // Header class
        if (header) {
            if (winScroll > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        }

        // Back to Top button
        if (toTopBtn) {
            if (winScroll > 400) {
                toTopBtn.classList.add('show');
            } else {
                toTopBtn.classList.remove('show');
            }
        }

        // Active Navigation Link on Scroll
        const sections = document.querySelectorAll('section');
        const navLinks = document.querySelectorAll('.nav-link');
        let currentSectionId = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop - 150;
            const sectionHeight = section.clientHeight;
            if (winScroll >= sectionTop && winScroll < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        if (currentSectionId) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${currentSectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });

    if (toTopBtn) {
        toTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // ==========================================
    // 6. Mobile Navigation Menu Toggle
    // ==========================================
    const menuToggleBtn = document.getElementById('mobile-menu-toggle');
    const navMenu = document.getElementById('navigation-links');

    if (menuToggleBtn && navMenu) {
        menuToggleBtn.addEventListener('click', () => {
            navMenu.classList.toggle('open');
            // Toggle hamburger icon between bars and close
            const icon = menuToggleBtn.querySelector('i');
            if (icon) {
                icon.classList.toggle('fa-bars');
                icon.classList.toggle('fa-xmark');
            }
        });

        // Close menu when clicking nav links
        const navLinks = navMenu.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('open');
                const icon = menuToggleBtn.querySelector('i');
                if (icon) {
                    icon.classList.add('fa-bars');
                    icon.classList.remove('fa-xmark');
                }
            });
        });
    }

    // ==========================================
    // 7. Portfolio Filtering
    // ==========================================
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active classes
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const category = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                const cardCategory = card.getAttribute('data-category');
                
                // Animate filter
                if (category === 'all' || cardCategory === category) {
                    card.style.display = 'flex';
                    setTimeout(() => {
                        card.style.transform = 'scale(1)';
                        card.style.opacity = '1';
                    }, 50);
                } else {
                    card.style.transform = 'scale(0.8)';
                    card.style.opacity = '0';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });

    // ==========================================
    // 8. Contact Form Validation & Toast Message
    // ==========================================
    const contactForm = document.getElementById('portfolio-contact-form');
    const toast = document.getElementById('custom-toast-notification');
    const toastMsg = document.getElementById('toast-message');

    const showToast = (message) => {
        if (toast && toastMsg) {
            toastMsg.textContent = message;
            toast.classList.add('show');
            setTimeout(() => {
                toast.classList.remove('show');
            }, 3500);
        }
    };

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const nameInput = document.getElementById('form-name');
            const emailInput = document.getElementById('form-email');
            const messageInput = document.getElementById('form-message');
            
            const nameError = document.getElementById('name-validation-error');
            const emailError = document.getElementById('email-validation-error');
            const messageError = document.getElementById('message-validation-error');
            
            let isValid = true;

            // Validate Name
            if (nameInput.value.trim() === '') {
                nameError.style.display = 'block';
                nameInput.style.borderColor = '#ef4444';
                isValid = false;
            } else {
                nameError.style.display = 'none';
                nameInput.style.borderColor = 'var(--border-card)';
            }

            // Validate Email
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(emailInput.value.trim())) {
                emailError.style.display = 'block';
                emailInput.style.borderColor = '#ef4444';
                isValid = false;
            } else {
                emailError.style.display = 'none';
                emailInput.style.borderColor = 'var(--border-card)';
            }

            // Validate Message
            if (messageInput.value.trim() === '') {
                messageError.style.display = 'block';
                messageInput.style.borderColor = '#ef4444';
                isValid = false;
            } else {
                messageError.style.display = 'none';
                messageInput.style.borderColor = 'var(--border-card)';
            }

            if (isValid) {
                // Simulate Form Submission Success
                const submitBtn = document.getElementById('submit-contact-form');
                if (submitBtn) {
                    submitBtn.disabled = true;
                    submitBtn.innerHTML = 'Sending... <i class="fa-solid fa-spinner fa-spin"></i>';
                }

                setTimeout(() => {
                    showToast('Message sent successfully! I will reach out soon.');
                    contactForm.reset();
                    
                    if (submitBtn) {
                        submitBtn.disabled = false;
                        submitBtn.innerHTML = 'Send Message <i class="fa-solid fa-paper-plane"></i>';
                    }
                }, 1500);
            }
        });

        // Clear error markings on key input
        const inputs = contactForm.querySelectorAll('.form-control');
        inputs.forEach(input => {
            input.addEventListener('input', () => {
                input.style.borderColor = 'var(--border-card)';
                const errorSpan = input.parentElement.querySelector('.form-validation-error');
                if (errorSpan) {
                    errorSpan.style.display = 'none';
                }
            });
        });
    }

    // ==========================================
    // 9. IntersectionObserver - Scroll Reveal & Skill Bars
    // ==========================================
    const revealItems = document.querySelectorAll('.reveal-item');
    const skillBars = document.querySelectorAll('.skill-bar-fill');

    const revealCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                
                // If it's a skill category card, trigger child skill bar fills
                if (entry.target.classList.contains('skills-category-card')) {
                    const fills = entry.target.querySelectorAll('.skill-bar-fill');
                    fills.forEach(fill => {
                        const targetPct = fill.getAttribute('data-percentage');
                        fill.style.width = targetPct;
                    });
                }
                
                observer.unobserve(entry.target);
            }
        });
    };

    const revealObserver = new IntersectionObserver(revealCallback, {
        root: null,
        threshold: 0.12,
        rootMargin: '0px 0px -50px 0px'
    });

    revealItems.forEach(item => {
        revealObserver.observe(item);
    });

    // Also observe the detailed skills cards specifically for skill bar animations
    const skillCategoryCards = document.querySelectorAll('.skills-category-card');
    skillCategoryCards.forEach(card => {
        revealObserver.observe(card);
    });

    // ==========================================
    // 10. Fake Resume Generator Fallback
    // ==========================================
    const downloadResumeBtn = document.getElementById('download-resume-btn');
    if (downloadResumeBtn) {
        downloadResumeBtn.addEventListener('click', (e) => {
            // Check if href is still `#` (no physical file uploaded yet)
            if (downloadResumeBtn.getAttribute('href') === '#') {
                e.preventDefault();
                
                // Generate a styled placeholder Text/HTML representing a Resume as a fallback Blob download
                const resumeContent = `=====================================================
RENUKA CHOUDHARY - RESUME (COMPUTER SCIENCE ENGINEERING)
=====================================================
Email: renuswa25@gmail.com | Phone: +91 8602021075
Location: Indore, Madhya Pradesh, India
LinkedIn: https://www.linkedin.com/in/renuka-choudhary-07015a330
GitHub: https://github.com/RenukaChoudhary25-swa

OBJECTIVE
-----------------------------------------------------
Computer Science Engineering student specializing in Artificial Intelligence and Machine Learning.
Passionate about deploying scalable intelligent architectures, ethical AI designs, and responsive frontend systems.

EDUCATION
-----------------------------------------------------
* B.Tech in CSE (Artificial Intelligence & Machine Learning)
  Acropolis Institute of Technology, Indore
  Expected Graduation: 2028 | Current CGPA: 7.39

TECHNICAL SKILLS
-----------------------------------------------------
* Languages: C++, Java, Python, JavaScript
* Web: HTML5, CSS3, React.js, Node.js
* AI/ML: TensorFlow, Scikit-learn, OpenCV
* Databases: MySQL, MongoDB
* Developer Tools: Git, GitHub, VS Code, Figma
* Soft Skills: Problem Solving, Teamwork, Communication, Leadership

EXPERIENCE & PROJECTS
-----------------------------------------------------
* Freelance Web Developer (2025 - Present)
  Designed responsive portfolios and modern landing pages for professional clients.
  Optimized layouts for search engines, speed performance, and accessibility.

* Personal Portfolio Website
  futuristic dashboard overview, dark/light theme, custom AI particle graphics, scroll reveal.

* Student Management System
  CRUD administration system using HTML, CSS, JavaScript, and MySQL backend.

* Weather Forecasting App
  Integration of OpenWeather REST API to display weather conditions and wind speed forecasts.

* To-Do List Application
  Task management tool with browser local storage caching and check transitions.

ACHIEVEMENTS & ENGAGEMENTS
-----------------------------------------------------
* Kriyeta Hackathon (Participant)
* Prayatna Hackathon (Participant)
* Google Gemini AI Workshop (Attended)
=====================================================`;
                
                const blob = new Blob([resumeContent], { type: 'text/plain' });
                const url = URL.createObjectURL(blob);
                
                // Temporarily alter button attributes to trigger browser text download
                downloadResumeBtn.setAttribute('href', url);
                downloadResumeBtn.setAttribute('download', 'Renuka_Choudhary_Resume.txt');
                
                // Simulate click again to trigger download
                downloadResumeBtn.click();
                
                // Reset
                setTimeout(() => {
                    downloadResumeBtn.setAttribute('href', '#');
                    URL.revokeObjectURL(url);
                }, 100);
                
                showToast('Downloading Resume Resume text template...');
            }
        });
    }

});
