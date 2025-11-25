// ===================================
// QUIZ FUNCTIONALITY
// ===================================
function toggleAnswer(answerId) {
    const answer = document.getElementById(answerId);
    if (answer) {
        if (answer.style.display === 'none' || answer.style.display === '') {
            answer.style.display = 'block';
        } else {
            answer.style.display = 'none';
        }
    }
}

// ===================================
// ACCORDION FUNCTIONALITY
// ===================================
document.addEventListener('DOMContentLoaded', function() {
    initAccordions();
});

function initAccordions() {
    const accordionHeaders = document.querySelectorAll('.accordion-header');
    
    accordionHeaders.forEach(header => {
        header.addEventListener('click', function() {
            const section = this.parentElement;
            const wasActive = section.classList.contains('active');
            
            // Toggle current section
            if (wasActive) {
                section.classList.remove('active');
            } else {
                section.classList.add('active');
                section.classList.add('completed');
                
                // Smooth scroll to section
                setTimeout(() => {
                    section.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }, 100);
            }
            
            updateProgress();
        });
    });
    
    // Expand All button
    const expandAllBtn = document.getElementById('expandAll');
    if (expandAllBtn) {
        expandAllBtn.addEventListener('click', function() {
            document.querySelectorAll('.accordion-section').forEach(section => {
                section.classList.add('active', 'completed');
            });
            updateProgress();
        });
    }
    
    // Collapse All button
    const collapseAllBtn = document.getElementById('collapseAll');
    if (collapseAllBtn) {
        collapseAllBtn.addEventListener('click', function() {
            document.querySelectorAll('.accordion-section').forEach(section => {
                section.classList.remove('active');
            });
        });
    }
    
    // Auto-open first section on page load
    const firstSection = document.querySelector('.accordion-section');
    if (firstSection) {
        setTimeout(() => {
            firstSection.classList.add('active');
        }, 300);
    }
    
    // Load saved progress
    loadProgress();
}

function updateProgress() {
    const completedSections = document.querySelectorAll('.accordion-section.completed').length;
    const lessonId = document.body.dataset.lessonId;
    
    if (lessonId) {
        localStorage.setItem(`progress-${lessonId}`, completedSections);
    }
}

function loadProgress() {
    const lessonId = document.body.dataset.lessonId;
    if (lessonId) {
        const savedProgress = localStorage.getItem(`progress-${lessonId}`);
        if (savedProgress) {
            const sections = document.querySelectorAll('.accordion-section');
            const progressCount = parseInt(savedProgress);
            
            sections.forEach((section, index) => {
                if (index < progressCount) {
                    section.classList.add('completed');
                }
            });
        }
    }
}

// ===================================
// SIDEBAR NAVIGATION
// ===================================

// Active sidebar navigation based on scroll
const lessonSections = document.querySelectorAll('.content-section');
const lessonNavItems = document.querySelectorAll('.lesson-nav-item');

function updateLessonNav() {
    let current = '';
    const scrollPosition = window.pageYOffset + 150;
    
    lessonSections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        const sectionId = section.getAttribute('id');
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            current = sectionId;
        }
    });
    
    lessonNavItems.forEach(item => {
        item.classList.remove('active');
        const href = item.getAttribute('href');
        if (href === `#${current}`) {
            item.classList.add('active');
        }
    });
}

if (lessonSections.length > 0) {
    window.addEventListener('scroll', updateLessonNav);
    updateLessonNav(); // Initial call
}

// Smooth scroll for lesson nav items
lessonNavItems.forEach(item => {
    item.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            const offsetTop = targetSection.offsetTop - 100;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Expand/collapse sections on mobile (optional feature)
const sectionHeadings = document.querySelectorAll('.section-heading');

if (window.innerWidth <= 768) {
    sectionHeadings.forEach(heading => {
        heading.style.cursor = 'pointer';
        heading.addEventListener('click', function() {
            const section = this.closest('.content-section');
            section.classList.toggle('collapsed');
        });
    });
}

// Progress tracking
function calculateProgress() {
    const windowHeight = window.innerHeight;
    const documentHeight = document.documentElement.scrollHeight - windowHeight;
    const scrolled = window.pageYOffset;
    const progress = (scrolled / documentHeight) * 100;
    
    // Update progress bar if exists
    const progressBar = document.querySelector('.progress-bar');
    if (progressBar) {
        progressBar.style.width = `${progress}%`;
    }
    
    // Update reading time estimate
    const remainingHeight = documentHeight - scrolled;
    const averageReadingSpeed = 200; // pixels per second (adjust as needed)
    const estimatedTimeSeconds = Math.ceil(remainingHeight / averageReadingSpeed);
    const estimatedTimeMinutes = Math.ceil(estimatedTimeSeconds / 60);
    
    const timeEstimate = document.querySelector('.time-estimate');
    if (timeEstimate) {
        timeEstimate.textContent = `${estimatedTimeMinutes} min resterend`;
    }
}

window.addEventListener('scroll', calculateProgress);
calculateProgress(); // Initial call

// Highlight code blocks (if any)
const codeBlocks = document.querySelectorAll('pre code');
codeBlocks.forEach(block => {
    block.classList.add('highlight-code');
});

// Add copy button to code blocks
codeBlocks.forEach(block => {
    const button = document.createElement('button');
    button.className = 'copy-code-btn';
    button.textContent = 'Kopieer';
    button.addEventListener('click', () => {
        const code = block.textContent;
        navigator.clipboard.writeText(code).then(() => {
            button.textContent = 'Gekopieerd!';
            setTimeout(() => {
                button.textContent = 'Kopieer';
            }, 2000);
        });
    });
    block.parentElement.style.position = 'relative';
    block.parentElement.appendChild(button);
});

// Lazy load images for performance
const images = document.querySelectorAll('img[data-src]');
const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.dataset.src;
            img.removeAttribute('data-src');
            observer.unobserve(img);
        }
    });
});

images.forEach(img => imageObserver.observe(img));

// Add animation to elements as they come into view
const animateOnScroll = document.querySelectorAll('.content-block, .info-box, .highlight-box, .rule-card');

const animationObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
});

animateOnScroll.forEach((element, index) => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(20px)';
    element.style.transition = `all 0.6s ease ${index * 0.05}s`;
    animationObserver.observe(element);
});

// Print functionality
const printBtn = document.querySelector('.print-lesson-btn');
if (printBtn) {
    printBtn.addEventListener('click', () => {
        window.print();
    });
}

// Bookmark functionality (localStorage)
const bookmarkBtns = document.querySelectorAll('.bookmark-btn');
bookmarkBtns.forEach(btn => {
    const lessonId = btn.dataset.lessonId;
    
    // Check if already bookmarked
    const bookmarks = JSON.parse(localStorage.getItem('scrumBookmarks') || '[]');
    if (bookmarks.includes(lessonId)) {
        btn.classList.add('bookmarked');
        btn.textContent = '★ Gebookmarked';
    }
    
    btn.addEventListener('click', () => {
        let bookmarks = JSON.parse(localStorage.getItem('scrumBookmarks') || '[]');
        
        if (bookmarks.includes(lessonId)) {
            // Remove bookmark
            bookmarks = bookmarks.filter(id => id !== lessonId);
            btn.classList.remove('bookmarked');
            btn.textContent = '☆ Bookmark';
        } else {
            // Add bookmark
            bookmarks.push(lessonId);
            btn.classList.add('bookmarked');
            btn.textContent = '★ Gebookmarked';
        }
        
        localStorage.setItem('scrumBookmarks', JSON.stringify(bookmarks));
    });
});

// Feedback widget (optional)
const feedbackBtns = document.querySelectorAll('.feedback-btn');
feedbackBtns.forEach(btn => {
    btn.addEventListener('click', function() {
        const feedback = this.dataset.feedback;
        console.log(`Feedback: ${feedback}`);
        
        // Show thank you message
        const message = document.createElement('div');
        message.className = 'feedback-thanks';
        message.textContent = 'Bedankt voor je feedback! 🙏';
        this.parentElement.appendChild(message);
        
        setTimeout(() => {
            message.remove();
        }, 3000);
        
        // Disable buttons after voting
        feedbackBtns.forEach(b => b.disabled = true);
    });
});

// Track lesson completion
function trackLessonProgress() {
    const lessonId = document.body.dataset.lessonId;
    if (!lessonId) return;
    
    const progress = JSON.parse(localStorage.getItem('scrumProgress') || '{}');
    
    // Mark as visited
    if (!progress[lessonId]) {
        progress[lessonId] = {
            visited: true,
            visitedAt: new Date().toISOString(),
            completed: false
        };
    }
    
    // Check if scrolled to bottom (lesson completed)
    window.addEventListener('scroll', () => {
        const scrollPercentage = (window.pageYOffset / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
        
        if (scrollPercentage > 90 && !progress[lessonId].completed) {
            progress[lessonId].completed = true;
            progress[lessonId].completedAt = new Date().toISOString();
            localStorage.setItem('scrumProgress', JSON.stringify(progress));
            
            // Show completion notification
            showCompletionNotification();
        }
    });
    
    localStorage.setItem('scrumProgress', JSON.stringify(progress));
}

function showCompletionNotification() {
    const notification = document.createElement('div');
    notification.className = 'completion-notification';
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-icon">🎉</span>
            <div class="notification-text">
                <strong>Les voltooid!</strong>
                <p>Goed gedaan! Klaar voor de volgende?</p>
            </div>
        </div>
    `;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 5000);
}

// Initialize tracking
if (document.body.dataset.lessonId) {
    trackLessonProgress();
}

// Easter egg - Konami code
let konamiCode = [];
const konamiPattern = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.key);
    konamiCode = konamiCode.slice(-10);
    
    if (konamiCode.join(',') === konamiPattern.join(',')) {
        document.body.style.animation = 'rainbow 2s infinite';
        setTimeout(() => {
            document.body.style.animation = '';
        }, 5000);
    }
});
