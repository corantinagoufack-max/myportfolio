// Personal Information Configuration
// Update this file with your personal details

const personalInfo = {
    // Basic Information
    name: "Alapani",
    fullName: "Alapani Corantin (PromptForge)",
    title: "AI-Full Stack Developer",
    email: "promptforge237@gmail.com",
    whatsapp: "+237657666104", // Clean number without spaces for WhatsApp links
    whatsappDisplay: "+237 657 66 61 04", // Formatted for display
    education: "Institut Universitaire Saint Jean Du Cameroun (IUSJC)",
    
    // CV Download Link
    cvUrl: "assets/documents/CV-Alapani-Corantin.pdf", // Path to your CV file
    cvFileName: "CV-Alapani-Corantin.pdf", // File name for download
    
    // Social Links
    social: {
        github: "https://github.com/PromptForge237",
        linkedin: "https://linkedin.com/in/alapani-corantin",
        twitter: "https://twitter.com/promptforge",
        discord: "https://discord.gg/promptforge237"
    },
    
    // About Me
    about: {
        intro: "I'm a passionate full-stack developer specializing in AI-integrated applications. My journey began at Institut Universitaire Saint Jean Du Cameroun More precisely at the etokkoss campus, where I discovered the power of combining technology with creative problem-solving.",
        quote: "I believe in creating software that not only functions flawlessly but also understands and adapts to user needs through intelligent design.",
        stats: {
            projects: "10+",
            satisfaction: "100%",
            experience: "3+"
        }
    },
    
    // Skills
    skills: {
        frontend: [
            { name: "React", level: 95 },
            { name: "Angular", level: 95 },
            { name: "Next.js", level: 90 },
            { name: "TypeScript", level: 85 },
            { name: "Tailwind CSS", level: 88 }
        ],
        backend: [
            { name: "Node.js", level: 90 },
            { name: "Python", level: 85 },
            { name: "PostgreSQL", level: 88 },
            { name: "MongoDB", level: 82 }
        ],
        ai: [
            { name: "OpenAI API", level: 92 },
            { name: "TensorFlow", level: 80 },
            { name: "LangChain", level: 85 },
            { name: "Prompt Engineering", level: 90 }
        ]
    },
    
    // Contact Information
    contact: {
        email: "promptforge237@gmail.com",
        whatsapp: "+237657666104",
        whatsappDisplay: "+237 657 66 61 04",
        location: "Remote - Available Worldwide"
    }
};

// Initialize personal info when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Set basic information in About section
    document.getElementById('info-name').textContent = personalInfo.fullName;
    document.getElementById('info-email').textContent = personalInfo.email;
    document.getElementById('info-education').textContent = personalInfo.education;
    document.getElementById('info-whatsapp').textContent = personalInfo.whatsappDisplay;
    
    // Make WhatsApp clickable in About section
    const infoWhatsapp = document.getElementById('info-whatsapp');
    if (infoWhatsapp) {
        infoWhatsapp.style.cursor = 'pointer';
        infoWhatsapp.title = 'Click to chat on WhatsApp';
        infoWhatsapp.addEventListener('click', function() {
            window.open(`https://wa.me/${personalInfo.whatsapp}`, '_blank');
        });
    }
    
    // Set contact information
    document.getElementById('contact-email').textContent = personalInfo.contact.email;
    document.getElementById('contact-whatsapp').textContent = personalInfo.contact.whatsappDisplay;
    
    // Make WhatsApp clickable in Contact section
    const contactWhatsapp = document.getElementById('contact-whatsapp');
    if (contactWhatsapp) {
        contactWhatsapp.style.cursor = 'pointer';
        contactWhatsapp.title = 'Click to chat on WhatsApp';
        contactWhatsapp.addEventListener('click', function() {
            window.open(`https://wa.me/${personalInfo.whatsapp}`, '_blank');
        });
    }
    
    // Set WhatsApp Chat Now link
    const whatsappLink = document.getElementById('whatsapp-chat');
    if (whatsappLink) {
        whatsappLink.href = `https://wa.me/${personalInfo.whatsapp}`;
        whatsappLink.target = '_blank';
        whatsappLink.rel = 'noopener noreferrer';
    }
    
    // Set all CV download links
    setupAllCVDownloadLinks();
    
    // Set social links with proper attributes
    const socialLinks = {
        github: document.querySelector('.social-link[href*="github"], .social-link .fa-github'),
        linkedin: document.querySelector('.social-link[href*="linkedin"], .social-link .fa-linkedin'),
        twitter: document.querySelector('.social-link[href*="twitter"], .social-link .fa-twitter'),
        discord: document.querySelector('.social-link[href*="discord"], .social-link .fa-discord')
    };
    
    Object.keys(socialLinks).forEach(platform => {
        if (socialLinks[platform] && personalInfo.social[platform]) {
            // Find the parent link element
            let linkElement = socialLinks[platform];
            if (linkElement.tagName !== 'A') {
                linkElement = linkElement.closest('a');
            }
            
            if (linkElement) {
                linkElement.href = personalInfo.social[platform];
                linkElement.target = '_blank';
                linkElement.rel = 'noopener noreferrer';
                linkElement.title = `Visit my ${platform} profile`;
            }
        }
    });
    
    // Update stats
    const stats = [
        personalInfo.about.stats.projects,
        personalInfo.about.stats.satisfaction,
        personalInfo.about.stats.experience
    ];
    
    document.querySelectorAll('.stat-number').forEach((element, index) => {
        if (stats[index]) {
            element.textContent = stats[index];
        }
    });
    
    // Set email mailto link
    const emailLink = document.querySelector('a[href^="mailto:"]');
    if (emailLink) {
        emailLink.href = `mailto:${personalInfo.email}`;
    }
});

// Setup all CV download links
function setupAllCVDownloadLinks() {
    const cvDownloadSelectors = [
        '#cv-download-btn',
        '#nav-cv-download',
        '#about-cv-download',
        '#projects-cv-download',
        '#contact-cv-download',
        '#footer-cv-download',
        '.timeline-cv-link'
    ];
    
    cvDownloadSelectors.forEach(selector => {
        const elements = document.querySelectorAll(selector);
        elements.forEach(element => {
            element.addEventListener('click', function(e) {
                e.preventDefault();
                downloadCV();
            });
        });
    });
}

// Download CV function
function downloadCV() {
    const cvFilePath = personalInfo.cvUrl || 'assets/documents/CV-Alapani-Corantin.pdf';
    const cvFileName = personalInfo.cvFileName || 'CV-Alapani-Corantin.pdf';
    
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
}

// Create sample CV as fallback
function createSampleCV() {
    const cvContent = `
PROMTPFORGE - ALAPANI CORANTIN JUNIOR
AI-Full Stack Developer
=====================================

CONTACT INFORMATION:
--------------------
Name: ${personalInfo.fullName}
Email: ${personalInfo.email}
WhatsApp: ${personalInfo.whatsappDisplay}
Portfolio: https://promptforge-portfolio.netlify.app
Location: Remote - Available Worldwide

EDUCATION:
----------
${personalInfo.education}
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

© ${new Date().getFullYear()} PromptForge. All rights reserved.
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

// Function to update profile picture
function updateProfilePicture(imageUrl) {
    const profilePic = document.getElementById('profile-picture');
    if (profilePic) {
        profilePic.src = imageUrl;
        profilePic.onerror = function() {
            this.src = 'assets/images/default-profile.jpg';
        };
    }
}

// Function to update project images
function updateProjectImage(projectId, imageUrl) {
    const projectImage = document.querySelector(`.project-card[data-project-id="${projectId}"] .project-image img`);
    if (projectImage) {
        projectImage.src = imageUrl;
    }
}

// Export for use in main.js
if (typeof module !== 'undefined' && module.exports) {
    module.exports = personalInfo;
}