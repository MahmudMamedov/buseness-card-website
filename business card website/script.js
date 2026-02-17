// ===== DOM Elements =====
const preloader = document.querySelector('.preloader');
const themeToggle = document.getElementById('themeToggle');
const menuToggle = document.querySelector('.menu-toggle');
const mobileMenu = document.querySelector('.mobile-menu');
const mobileMenuClose = document.querySelector('.mobile-menu-close');
const backToTop = document.getElementById('backToTop');
const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');
const modalTriggers = document.querySelectorAll('.modal-trigger');
const modals = document.querySelectorAll('.modal');
const copyButtons = document.querySelectorAll('.copy-btn');
const toast = document.getElementById('toast');

// ===== Preloader =====
window.addEventListener('load', () => {
    setTimeout(() => {
        preloader.style.opacity = '0';
        preloader.style.visibility = 'hidden';
    }, 1000);
});

// ===== Theme Toggle =====
themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-theme');
    
    const icon = themeToggle.querySelector('i');
    if (document.body.classList.contains('dark-theme')) {
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
        localStorage.setItem('theme', 'dark');
    } else {
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
        localStorage.setItem('theme', 'light');
    }
});

// Check saved theme
if (localStorage.getItem('theme') === 'dark') {
    document.body.classList.add('dark-theme');
    themeToggle.querySelector('i').classList.remove('fa-moon');
    themeToggle.querySelector('i').classList.add('fa-sun');
}

// ===== Mobile Menu =====
menuToggle.addEventListener('click', () => {
    mobileMenu.classList.add('active');
    document.body.style.overflow = 'hidden';
});

mobileMenuClose.addEventListener('click', () => {
    mobileMenu.classList.remove('active');
    document.body.style.overflow = 'auto';
});

// Close mobile menu when clicking on links
document.querySelectorAll('.mobile-nav-link').forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
        document.body.style.overflow = 'auto';
    });
});

// ===== Smooth Scrolling =====
navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId.startsWith('#')) {
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                // Update active nav links
                navLinks.forEach(l => l.classList.remove('active'));
                this.classList.add('active');
                
                // Smooth scroll
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        }
    });
});

// ===== Animate on Scroll =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
        }
    });
}, observerOptions);

// Observe elements
document.querySelectorAll('.expertise-card, .contact-card, .stat-item').forEach(el => {
    observer.observe(el);
});

// ===== Typing Animation =====
class TypeWriter {
    constructor(txtElement, words, wait = 3000) {
        this.txtElement = txtElement;
        this.words = words;
        this.txt = '';
        this.wordIndex = 0;
        this.wait = parseInt(wait, 10);
        this.type();
        this.isDeleting = false;
    }

    type() {
        const current = this.wordIndex % this.words.length;
        const fullTxt = this.words[current];

        if (this.isDeleting) {
            this.txt = fullTxt.substring(0, this.txt.length - 1);
        } else {
            this.txt = fullTxt.substring(0, this.txt.length + 1);
        }

        this.txtElement.innerHTML = `<span class="typed-text">${this.txt}</span><span class="cursor">&nbsp;</span>`;

        let typeSpeed = 100;

        if (this.isDeleting) {
            typeSpeed /= 2;
        }

        if (!this.isDeleting && this.txt === fullTxt) {
            typeSpeed = this.wait;
            this.isDeleting = true;
        } else if (this.isDeleting && this.txt === '') {
            this.isDeleting = false;
            this.wordIndex++;
            typeSpeed = 500;
        }

        setTimeout(() => this.type(), typeSpeed);
    }
}

// Init typing animation
document.addEventListener('DOMContentLoaded', () => {
    const txtElement = document.querySelector('.typed-text');
    const words = JSON.parse(txtElement.getAttribute('data-words') || '["Full-Stack Developer", "Tech Lead", "Architecture Consultant", "Problem Solver"]');
    const wait = txtElement.getAttribute('data-wait') || 3000;
    
    if (txtElement) {
        new TypeWriter(txtElement, words, wait);
    }
});

// ===== Counter Animation =====
const counters = document.querySelectorAll('.stat-number');
const speed = 200;

const startCounter = (counter) => {
    const target = +counter.getAttribute('data-count');
    const count = +counter.innerText;
    const increment = target / speed;

    if (count < target) {
        counter.innerText = Math.ceil(count + increment);
        setTimeout(() => startCounter(counter), 1);
    } else {
        counter.innerText = target;
    }
};

const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            startCounter(entry.target);
            counterObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

counters.forEach(counter => {
    counterObserver.observe(counter);
});

// ===== Modal System =====
modalTriggers.forEach(trigger => {
    trigger.addEventListener('click', () => {
        const modalId = trigger.getAttribute('data-modal');
        const modal = document.getElementById(`${modalId}Modal`);
        
        if (modal) {
            modal.style.display = 'block';
            document.body.style.overflow = 'hidden';
            
            // Close modal on overlay click
            modal.querySelector('.modal-overlay').addEventListener('click', () => {
                modal.style.display = 'none';
                document.body.style.overflow = 'auto';
            });
            
            // Close modal on close button click
            modal.querySelector('.modal-close').addEventListener('click', () => {
                modal.style.display = 'none';
                document.body.style.overflow = 'auto';
            });
        }
    });
});

// Close modal on ESC key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        modals.forEach(modal => {
            if (modal.style.display === 'block') {
                modal.style.display = 'none';
                document.body.style.overflow = 'auto';
            }
        });
    }
});

// ===== Copy to Clipboard =====
copyButtons.forEach(button => {
    button.addEventListener('click', () => {
        const textToCopy = button.getAttribute('data-text');
        
        navigator.clipboard.writeText(textToCopy).then(() => {
            showToast('Текст скопирован в буфер обмена');
        }).catch(err => {
            console.error('Ошибка копирования: ', err);
            showToast('Ошибка копирования');
        });
    });
});

// ===== Toast Notification =====
function showToast(message) {
    const toastMessage = toast.querySelector('.toast-message');
    toastMessage.textContent = message;
    toast.style.display = 'flex';
    
    setTimeout(() => {
        toast.style.display = 'none';
    }, 3000);
}

// ===== Back to Top =====
window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        backToTop.classList.add('visible');
    } else {
        backToTop.classList.remove('visible');
    }
});

backToTop.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ===== WhatsApp & Telegram Actions =====
document.getElementById('openWhatsApp')?.addEventListener('click', () => {
    window.open('https://wa.me/79991234567', '_blank');
});

document.getElementById('openTelegram')?.addEventListener('click', () => {
    window.open('https://t.me/alexeypetrov', '_blank');
});

// ===== Technologies Data =====
const technologies = [
    { name: 'React', icon: 'fab fa-react', color: '#61DAFB' },
    { name: 'Vue.js', icon: 'fab fa-vuejs', color: '#4FC08D' },
    { name: 'Node.js', icon: 'fab fa-node-js', color: '#339933' },
    { name: 'TypeScript', icon: 'fas fa-code', color: '#3178C6' },
    { name: 'Python', icon: 'fab fa-python', color: '#3776AB' },
    { name: 'Docker', icon: 'fab fa-docker', color: '#2496ED' },
    { name: 'AWS', icon: 'fab fa-aws', color: '#FF9900' },
    { name: 'MongoDB', icon: 'fas fa-database', color: '#47A248' },
    { name: 'GraphQL', icon: 'fas fa-project-diagram', color: '#E10098' },
    { name: 'Redis', icon: 'fas fa-bolt', color: '#DC382D' },
    { name: 'Kubernetes', icon: 'fas fa-ship', color: '#326CE5' },
    { name: 'Git', icon: 'fab fa-git-alt', color: '#F05032' }
];

const techGrid = document.querySelector('.tech-grid');
if (techGrid) {
    technologies.forEach(tech => {
        const techItem = document.createElement('div');
        techItem.className = 'tech-item';
        techItem.innerHTML = `
            <div class="tech-icon" style="color: ${tech.color}">
                <i class="${tech.icon}"></i>
            </div>
            <div class="tech-name">${tech.name}</div>
        `;
        techGrid.appendChild(techItem);
    });
}

// ===== Timeline Data =====
const timelineData = [
    {
        year: '2022 - Present',
        title: 'Senior Full-Stack Developer',
        company: 'TechCorp Inc.',
        description: 'Leading development of enterprise SaaS platform with microservices architecture.'
    },
    {
        year: '2020 - 2022',
        title: 'Tech Lead',
        company: 'StartupXYZ',
        description: 'Built and scaled tech team from 3 to 15 developers. Implemented CI/CD pipelines.'
    },
    {
        year: '2018 - 2020',
        title: 'Full-Stack Developer',
        company: 'DigitalAgency',
        description: 'Developed 50+ web applications for clients across various industries.'
    },
    {
        year: '2016 - 2018',
        title: 'Frontend Developer',
        company: 'WebStudio',
        description: 'Created responsive websites and web applications using modern frameworks.'
    }
];

const timeline = document.querySelector('.timeline');
if (timeline) {
    timelineData.forEach((item, index) => {
        const timelineItem = document.createElement('div');
        timelineItem.className = `timeline-item ${index % 2 === 0 ? 'left' : 'right'}`;
        timelineItem.innerHTML = `
            <div class="timeline-content">
                <div class="timeline-year">${item.year}</div>
                <h3 class="timeline-title">${item.title}</h3>
                <div class="timeline-company">${item.company}</div>
                <p class="timeline-description">${item.description}</p>
            </div>
            <div class="timeline-dot"></div>
        `;
        timeline.appendChild(timelineItem);
    });
}

// ===== Current Year in Footer =====
document.getElementById('currentYear').textContent = new Date().getFullYear();

// ===== Parallax Effect =====
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const rate = scrolled * -0.5;
    
    document.querySelectorAll('.floating-element').forEach((el, index) => {
        el.style.transform = `translateY(${rate * (0.5 + index * 0.1)}px)`;
    });
});

// ===== Initialize Animations =====
document.addEventListener('DOMContentLoaded', () => {
    // Add animation classes to elements
    const animatedElements = document.querySelectorAll('.expertise-card, .contact-card, .tech-item');
    animatedElements.forEach((el, index) => {
        el.style.animationDelay = `${index * 0.1}s`;
    });
});