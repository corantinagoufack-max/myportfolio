// Main JavaScript for Portfolio

document.addEventListener('DOMContentLoaded', function() {
    // Mobile Navigation Toggle
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    mobileToggle.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        this.innerHTML = navMenu.classList.contains('active') 
            ? '<i class="fas fa-times"></i>' 
            : '<i class="fas fa-bars"></i>';
    });
    
    // Close mobile menu when clicking a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            mobileToggle.innerHTML = '<i class="fas fa-bars"></i>';
        });
    });
    
    // Header scroll effect
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Active nav link on scroll
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (pageYOffset >= sectionTop - 100) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
    
    // Animate skill bars on scroll
    const skillBars = document.querySelectorAll('.skill-level');
    
    const animateSkillBars = () => {
        skillBars.forEach(bar => {
            const level = bar.getAttribute('data-level');
            if (isElementInViewport(bar)) {
                bar.style.width = `${level}%`;
            }
        });
    };
    
    // Check if element is in viewport
    function isElementInViewport(el) {
        const rect = el.getBoundingClientRect();
        return (
            rect.top <= (window.innerHeight || document.documentElement.clientHeight) &&
            rect.bottom >= 0
        );
    }
    
    window.addEventListener('scroll', animateSkillBars);
    animateSkillBars(); // Initial check
    
    // Project filtering
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');
            
            const filterValue = this.getAttribute('data-filter');
            const projectCards = document.querySelectorAll('.project-card');
            
            projectCards.forEach(card => {
                if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                    }, 10);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.8)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
    
    // Contact form submission
    const contactForm = document.getElementById('contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const data = Object.fromEntries(formData);
            
            // Here you would typically send this to a server
            console.log('Form submitted:', data);
            
            // Show success message
            showNotification('Message sent successfully!', 'success');
            
            // Reset form
            this.reset();
        });
    }
    
    // Fix WhatsApp links
    fixWhatsAppLinks();
    
    // Setup CV Download
    setupCVDownload();
    
    // Initialize projects
    initializeProjects();
    
    // Theme toggle
    const themeToggle = document.querySelector('.theme-toggle');
    if (themeToggle) {
        const themeIcon = themeToggle.querySelector('i');
        
        themeToggle.addEventListener('click', function() {
            document.body.classList.toggle('light-theme');
            
            if (document.body.classList.contains('light-theme')) {
                themeIcon.className = 'fas fa-sun';
                localStorage.setItem('theme', 'light');
            } else {
                themeIcon.className = 'fas fa-moon';
                localStorage.setItem('theme', 'dark');
            }
        });
        
        // Check for saved theme preference
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme === 'light') {
            document.body.classList.add('light-theme');
            themeIcon.className = 'fas fa-sun';
        }
    }
});

// Notification function
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
        <span>${message}</span>
    `;
    
    // Add styles for notification
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 1.5rem;
        background: ${type === 'success' ? '#4CAF50' : '#f44336'};
        color: white;
        border-radius: 8px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.3);
        display: flex;
        align-items: center;
        gap: 0.75rem;
        z-index: 10000;
        opacity: 0;
        transform: translateX(100%);
        transition: all 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.opacity = '1';
        notification.style.transform = 'translateX(0)';
    }, 10);
    
    // Remove after 5 seconds
    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 5000);
}

// Fix all WhatsApp links
function fixWhatsAppLinks() {
    const whatsappLinks = document.querySelectorAll('[id*="whatsapp"], .whatsapp-link');
    
    whatsappLinks.forEach(link => {
        // Extract phone number from text or use default
        let phoneNumber = '+237657666104';
        
        // Try to get phone from nearby text
        const phoneText = link.textContent || link.querySelector('p')?.textContent || '';
        const match = phoneText.match(/\+?[\d\s\-\(\)]+/);
        if (match) {
            phoneNumber = match[0].replace(/\D/g, '');
        }
        
        // Ensure it starts with country code
        if (!phoneNumber.startsWith('237')) {
            phoneNumber = '237' + phoneNumber.replace(/^0+/, '');
        }
        
        // Set WhatsApp URL
        link.href = `https://wa.me/${phoneNumber}`;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        
        // Add click tracking
        link.addEventListener('click', function(e) {
            console.log('Opening WhatsApp chat with:', phoneNumber);
        });
    });
    
    // Also fix contact info WhatsApp
    const whatsappElements = document.querySelectorAll('#contact-whatsapp, #info-whatsapp');
    whatsappElements.forEach(element => {
        if (element.tagName !== 'A') {
            // Make it clickable
            const phoneNumber = element.textContent.replace(/\D/g, '');
            element.style.cursor = 'pointer';
            element.title = 'Click to chat on WhatsApp';
            element.addEventListener('click', function() {
                window.open(`https://wa.me/${phoneNumber}`, '_blank');
            });
        }
    });
}

// Setup CV Download functionality
function setupCVDownload() {
    // Check for CV download button
    let cvButton = document.getElementById('cv-download-btn');
    
    // If button doesn't exist, create one
    if (!cvButton) {
        // Check if there's a CV download button in hero section
        const heroCta = document.querySelector('.hero-cta');
        if (heroCta) {
            cvButton = document.createElement('a');
            cvButton.id = 'cv-download-btn';
            cvButton.className = 'btn btn-primary';
            cvButton.innerHTML = '<i class="fas fa-download"></i> Download CV';
            heroCta.appendChild(cvButton);
        }
    }
    
    if (cvButton) {
        // Set up CV download
        cvButton.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Define CV file path
            const cvFilePath = 'assets/documents/CV-Alapani-Corantin.pdf';
            const cvFileName = 'CV-Alapani-Corantin.pdf';
            
            // Create a temporary link to trigger download
            const link = document.createElement('a');
            link.href = cvFilePath;
            link.download = cvFileName;
            link.target = '_blank';
            
            // Try to download the file
            fetch(cvFilePath)
                .then(response => {
                    if (response.ok) {
                        return response.blob();
                    }
                    throw new Error('CV file not found');
                })
                .then(blob => {
                    const url = window.URL.createObjectURL(blob);
                    link.href = url;
                    document.body.appendChild(link);
                    link.click();
                    document.body.removeChild(link);
                    window.URL.revokeObjectURL(url);
                    
                    showNotification('CV downloaded successfully!', 'success');
                })
                .catch(error => {
                    console.warn('CV file not found, creating sample CV:', error);
                    
                    // Create a sample CV as fallback
                    createSampleCV();
                });
        });
    }
}

// Create sample CV as fallback
function createSampleCV() {
    const cvContent = `
PROMTPFORGE - ALAPANI CORANTIN JUNIOR
AI-Full Stack Developer
=====================================

CONTACT INFORMATION:
--------------------
Email: promptforge237@gmail.com
WhatsApp: +237 657 66 61 04
Portfolio: https://promptforge-portfolio.netlify.app
Location: Remote - Available Worldwide

EDUCATION:
----------
Institut Universitaire Saint Jean Du Cameroun (IUSJC)
Bachelor's in Mobile & Web Application Development
Expected Graduation: 2027

TECHNICAL SKILLS:
-----------------
Frontend: React, Angular, Next.js, TypeScript, Tailwind CSS
Backend: Node.js, Python, PostgreSQL, MongoDB, FastAPI
AI/ML: OpenAI API, TensorFlow, LangChain, Prompt Engineering
Tools: Git, Docker, CI/CD, Agile/Scrum, REST APIs

EXPERIENCE:
-----------
AI-Full Stack Developer | PromptForge (2022 - Present)
• Founded and developed AI-powered applications for global clients
• Integrated AI models into production web applications
• Built responsive dashboards with real-time analytics
• Reduced development time by 40% through AI code generation

PROJECTS:
---------
1. AI Code Assistant
   - CLI tool converting natural language to React components
   - Technologies: Node.js, OpenAI API, React
   - Features: Code generation, error detection, optimization

2. Analytics Dashboard
   - Business intelligence platform with AI insights
   - Technologies: Next.js, PostgreSQL, D3.js
   - Features: Real-time data visualization, predictive analytics

3. DevTools Suite
   - Collection of prompt-enhanced development tools
   - Technologies: TypeScript, Vue 3, WebSocket
   - Features: Code generators, API testers, performance monitors

4. AI Chat Mobile App
   - Cross-platform AI conversation application
   - Technologies: React Native, Firebase, OpenAI
   - Features: Natural language processing, multilingual support

CERTIFICATIONS:
---------------
• Full Stack Web Development Certification
• AI & Machine Learning Specialization
• Prompt Engineering Certification

LANGUAGES:
----------
English (Fluent), French (Native)

REFERENCES:
-----------
Available upon request

© 2024 PromptForge. All rights reserved.
    `;
    
    const blob = new Blob([cvContent], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'CV-Alapani-Corantin.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
    
    showNotification('Sample CV downloaded! Add your PDF to assets/documents/', 'success');
}

// Projects data and initialization
function initializeProjects() {
    const projects = [
        {
            id: 1,
            title: "AI Code Assistant",
            description: "Intelligent CLI tool that converts natural language prompts into production-ready React components.",
            category: "ai",
            tags: ["Node.js", "OpenAI", "React", "CLI"],
            image: "assets/images/projects/ai-assistant.jpg",
            github: "https://github.com/PromptForge237",
            demo: "#"
        },
        {
            id: 2,
            title: "Analytics Dashboard",
            description: "Full-stack business intelligence platform with AI-powered insights and real-time data visualization.",
            category: "web",
            tags: ["Next.js", "PostgreSQL", "D3.js", "FastAPI"],
            image: "assets/images/projects/dashboard.jpg",
            github: "https://github.com/PromptForge237",
            demo: "#"
        },
        {
            id: 3,
            title: "DevTools Suite",
            description: "Collection of prompt-enhanced development tools including code generators and API testers.",
            category: "web",
            tags: ["TypeScript", "Vue 3", "WebSocket", "Docker"],
            image: "assets/images/projects/devtools.jpg",
            github: "https://github.com/PromptForge237",
            demo: "#"
        },
        {
            id: 4,
            title: "AI Chat Mobile App",
            description: "Cross-platform mobile application with advanced AI conversation capabilities.",
            category: "mobile",
            tags: ["React Native", "Firebase", "OpenAI", "Redux"],
            image: "assets/images/projects/chat-app.jpg",
            github: "https://github.com/PromptForge237",
            demo: "#"
        }
    ];
    
    const projectsGrid = document.querySelector('.projects-grid');
    
    if (projectsGrid) {
        projectsGrid.innerHTML = projects.map(project => `
            <div class="project-card" data-category="${project.category}">
                <div class="project-image">
                    <img src="${project.image}" alt="${project.title}" onerror="this.src='https://via.placeholder.com/400x200/0a192f/64ffda?text=${encodeURIComponent(project.title)}'">
                </div>
                <div class="project-content">
                    <h3 class="project-title">${project.title}</h3>
                    <p class="project-description">${project.description}</p>
                    <div class="project-tags">
                        ${project.tags.map(tag => `<span class="project-tag">${tag}</span>`).join('')}
                    </div>
                    <div class="project-links">
                        <a href="${project.github}" class="project-link" target="_blank" rel="noopener noreferrer">
                            <i class="fab fa-github"></i> Code
                        </a>
                        ${project.demo !== '#' ? `
                        <a href="${project.demo}" class="project-link" target="_blank" rel="noopener noreferrer">
                            <i class="fas fa-external-link-alt"></i> Live Demo
                        </a>
                        ` : ''}
                    </div>
                </div>
            </div>
        `).join('');
        
        // Update project cards variable after they're created
        const projectCards = document.querySelectorAll('.project-card');
        projectCards.forEach(card => {
            card.style.opacity = '1';
            card.style.transform = 'scale(1)';
        });
    }
}