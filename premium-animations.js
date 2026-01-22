/* ========================================
   PREMIUM 3D ANIMATIONS & INTERACTIONS
   TechVibe Blog - Enhanced JavaScript
   ======================================== */

// ===== SMOOTH SCROLL PROGRESS BAR =====
window.addEventListener('scroll', () => {
    const scrollProgress = document.getElementById('progressBar');
    if (scrollProgress) {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrollPercentage = (scrollTop / scrollHeight) * 100;
        scrollProgress.style.width = scrollPercentage + '%';
    }
});

// ===== PARALLAX EFFECT FOR HERO SECTION =====
window.addEventListener('scroll', () => {
    const hero = document.querySelector('.hero');
    if (hero) {
        const scrolled = window.pageYOffset;
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
        hero.style.opacity = 1 - (scrolled / 600);
    }
});

// ===== 3D TILT EFFECT FOR POST CARDS =====
const posts = document.querySelectorAll('.post');
posts.forEach(post => {
    post.addEventListener('mousemove', (e) => {
        const rect = post.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;
        
        post.style.transform = `
            perspective(1000px)
            rotateX(${rotateX}deg)
            rotateY(${rotateY}deg)
            translateY(-15px)
            translateZ(20px)
        `;
    });
    
    post.addEventListener('mouseleave', () => {
        post.style.transform = '';
    });
});

// ===== FEATURE CARDS 3D TILT =====
const featureCards = document.querySelectorAll('.feature-card');
featureCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 15;
        const rotateY = (centerX - x) / 15;
        
        card.style.transform = `
            perspective(1000px)
            rotateX(${rotateX}deg)
            rotateY(${rotateY}deg)
            translateY(-10px)
            translateZ(20px)
        `;
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = '';
    });
});

// ===== ANIMATED NUMBER COUNTER FOR STATS =====
function animateCounter(element, target, duration = 2000) {
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target.toLocaleString();
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current).toLocaleString();
        }
    }, 16);
}

// Trigger counter animation when stats come into view
const observerOptions = {
    threshold: 0.5,
    rootMargin: '0px'
};

const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statNumber = entry.target.querySelector('.stat-number');
            if (statNumber && !statNumber.classList.contains('animated')) {
                const targetValue = parseInt(statNumber.textContent.replace(/,/g, ''));
                animateCounter(statNumber, targetValue);
                statNumber.classList.add('animated');
            }
        }
    });
}, observerOptions);

document.querySelectorAll('.stat-item').forEach(stat => {
    statsObserver.observe(stat);
});

// ===== SMOOTH REVEAL ANIMATIONS ON SCROLL =====
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
});

// Apply to posts and feature cards
document.querySelectorAll('.post, .feature-card').forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(50px)';
    element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    revealObserver.observe(element);
});

// ===== NAVBAR GLASS EFFECT ON SCROLL =====
const navbar = document.querySelector('.navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.style.background = 'rgba(255, 255, 255, 0.25)';
        navbar.style.boxShadow = '0 12px 40px rgba(0, 0, 0, 0.15)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.15)';
        navbar.style.boxShadow = '0 8px 32px rgba(0, 0, 0, 0.1)';
    }
    
    // Hide navbar on scroll down, show on scroll up
    if (currentScroll > lastScroll && currentScroll > 500) {
        navbar.style.transform = 'translateY(-100%)';
    } else {
        navbar.style.transform = 'translateY(0)';
    }
    
    lastScroll = currentScroll;
});

// ===== FLOATING ACTION BUTTON TOGGLE =====
const mainFab = document.getElementById('mainFab');
const fabContainer = document.querySelector('.fab-container');

if (mainFab && fabContainer) {
    mainFab.addEventListener('click', () => {
        fabContainer.classList.toggle('active');
    });
    
    // Close FAB when clicking outside
    document.addEventListener('click', (e) => {
        if (!fabContainer.contains(e.target)) {
            fabContainer.classList.remove('active');
        }
    });
}

// ===== SMOOTH SCROLL TO TOP =====
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// ===== THEME SWITCHER WITH SMOOTH TRANSITIONS =====
const themeButtons = document.querySelectorAll('.theme-btn');
themeButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        const theme = btn.getAttribute('data-theme');
        
        // Remove active class from all buttons
        themeButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        // Apply theme
        document.body.className = theme ? `theme-${theme}` : '';
        
        // Save theme preference
        localStorage.setItem('selectedTheme', theme);
        
        // Add transition effect
        document.body.style.transition = 'background 0.5s ease';
    });
});

// Load saved theme on page load
window.addEventListener('DOMContentLoaded', () => {
    const savedTheme = localStorage.getItem('selectedTheme');
    if (savedTheme) {
        document.body.className = `theme-${savedTheme}`;
        const activeBtn = document.querySelector(`[data-theme="${savedTheme}"]`);
        if (activeBtn) {
            themeButtons.forEach(b => b.classList.remove('active'));
            activeBtn.classList.add('active');
        }
    }
});

// ===== NEWSLETTER MODAL =====
function openNewsletter() {
    const modal = document.getElementById('newsletterModal');
    if (modal) {
        modal.style.display = 'block';
        modal.classList.add('active');
        setTimeout(() => {
            modal.querySelector('.modal-content').style.transform = 'scale(1) translateY(0)';
        }, 10);
    }
}

function closeNewsletter() {
    const modal = document.getElementById('newsletterModal');
    if (modal) {
        modal.querySelector('.modal-content').style.transform = 'scale(0.9) translateY(-50px)';
        setTimeout(() => {
            modal.style.display = 'none';
            modal.classList.remove('active');
        }, 300);
    }
}

// Close modal when clicking outside
window.addEventListener('click', (e) => {
    const modal = document.getElementById('newsletterModal');
    if (e.target === modal) {
        closeNewsletter();
    }
});

// ===== DARK MODE TOGGLE =====
function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    localStorage.setItem('darkMode', isDark);
    
    // Update icon
    const icon = document.querySelector('.fab-option i.fa-moon');
    if (icon) {
        icon.className = isDark ? 'fas fa-sun' : 'fas fa-moon';
    }
}

// Load dark mode preference
window.addEventListener('DOMContentLoaded', () => {
    const darkMode = localStorage.getItem('darkMode') === 'true';
    if (darkMode) {
        document.body.classList.add('dark-mode');
        const icon = document.querySelector('.fab-option i.fa-moon');
        if (icon) {
            icon.className = 'fas fa-sun';
        }
    }
});

// ===== LIKE BUTTON ANIMATION =====
function toggleLike(postId) {
    const likeBtn = event.currentTarget;
    const icon = likeBtn.querySelector('i');
    const countSpan = likeBtn.querySelector('.like-count');
    let count = parseInt(countSpan.textContent);
    
    if (likeBtn.classList.contains('liked')) {
        likeBtn.classList.remove('liked');
        icon.classList.remove('fas');
        icon.classList.add('far');
        count--;
        
        // Remove from localStorage
        localStorage.removeItem(`post-${postId}-liked`);
    } else {
        likeBtn.classList.add('liked');
        icon.classList.remove('far');
        icon.classList.add('fas');
        count++;
        
        // Create heart particles
        createHeartParticles(likeBtn);
        
        // Save to localStorage
        localStorage.setItem(`post-${postId}-liked`, 'true');
    }
    
    countSpan.textContent = count;
    
    // Update total likes
    updateTotalLikes();
}

// Create floating heart particles on like
function createHeartParticles(button) {
    const rect = button.getBoundingClientRect();
    const colors = ['#e91e63', '#ff6090', '#ff4081'];
    
    for (let i = 0; i < 10; i++) {
        const heart = document.createElement('i');
        heart.className = 'fas fa-heart';
        heart.style.position = 'fixed';
        heart.style.left = rect.left + rect.width / 2 + 'px';
        heart.style.top = rect.top + rect.height / 2 + 'px';
        heart.style.color = colors[Math.floor(Math.random() * colors.length)];
        heart.style.fontSize = Math.random() * 20 + 10 + 'px';
        heart.style.pointerEvents = 'none';
        heart.style.zIndex = '10000';
        heart.style.opacity = '1';
        heart.style.transition = 'all 1s ease-out';
        
        document.body.appendChild(heart);
        
        setTimeout(() => {
            const angle = (Math.random() * 360) * Math.PI / 180;
            const distance = Math.random() * 100 + 50;
            heart.style.transform = `translate(${Math.cos(angle) * distance}px, ${Math.sin(angle) * distance - 100}px) scale(0)`;
            heart.style.opacity = '0';
        }, 10);
        
        setTimeout(() => {
            heart.remove();
        }, 1000);
    }
}

// Load liked posts from localStorage
window.addEventListener('DOMContentLoaded', () => {
    for (let i = 1; i <= 3; i++) {
        const isLiked = localStorage.getItem(`post-${i}-liked`) === 'true';
        if (isLiked) {
            const likeBtn = document.querySelector(`#post${i} .like-btn`);
            if (likeBtn) {
                likeBtn.classList.add('liked');
                const icon = likeBtn.querySelector('i');
                icon.classList.remove('far');
                icon.classList.add('fas');
                const countSpan = likeBtn.querySelector('.like-count');
                countSpan.textContent = parseInt(countSpan.textContent) + 1;
            }
        }
    }
    updateTotalLikes();
});

// ===== SHARE BUTTON WITH ANIMATION =====
function sharePost(title) {
    const btn = event.currentTarget;
    
    // Add ripple effect
    const ripple = document.createElement('span');
    ripple.style.position = 'absolute';
    ripple.style.borderRadius = '50%';
    ripple.style.background = 'rgba(255, 255, 255, 0.6)';
    ripple.style.width = '20px';
    ripple.style.height = '20px';
    ripple.style.transform = 'scale(0)';
    ripple.style.animation = 'ripple 0.6s ease-out';
    
    btn.style.position = 'relative';
    btn.appendChild(ripple);
    
    setTimeout(() => ripple.remove(), 600);
    
    // Share functionality
    if (navigator.share) {
        navigator.share({
            title: title,
            text: `Check out this article: ${title}`,
            url: window.location.href
        }).catch(err => console.log('Error sharing:', err));
    } else {
        // Fallback: copy to clipboard
        navigator.clipboard.writeText(window.location.href);
        showNotification('Link copied to clipboard!');
    }
}

// Add ripple animation
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ===== NOTIFICATION SYSTEM =====
function showNotification(message) {
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: linear-gradient(135deg, #667eea, #764ba2);
        color: white;
        padding: 1rem 2rem;
        border-radius: 10px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
        z-index: 10000;
        animation: slideInRight 0.5s ease, slideOutRight 0.5s ease 2.5s;
        font-weight: 500;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => notification.remove(), 3000);
}

// Add notification animations
const notificationStyle = document.createElement('style');
notificationStyle.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(notificationStyle);

// ===== COMMENTS FUNCTIONALITY =====
function addComment(postId) {
    const nameInput = document.getElementById(`name${postId}`);
    const messageInput = document.getElementById(`message${postId}`);
    const commentsList = document.getElementById(`commentList${postId}`);
    
    if (!nameInput.value || !messageInput.value) {
        showNotification('Please fill in all fields!');
        return;
    }
    
    const comment = document.createElement('div');
    comment.className = 'comment';
    comment.style.opacity = '0';
    comment.style.transform = 'translateX(-30px)';
    
    const now = new Date();
    const timeString = now.toLocaleString();
    
    comment.innerHTML = `
        <div class="comment-author">${nameInput.value}</div>
        <div class="comment-text">${messageInput.value}</div>
        <div class="comment-time">${timeString}</div>
    `;
    
    commentsList.appendChild(comment);
    
    // Animate in
    setTimeout(() => {
        comment.style.transition = 'all 0.5s ease';
        comment.style.opacity = '1';
        comment.style.transform = 'translateX(0)';
    }, 10);
    
    // Clear inputs
    nameInput.value = '';
    messageInput.value = '';
    
    // Update total comments
    updateTotalComments();
    
    showNotification('Comment added successfully!');
}

// ===== UPDATE ANALYTICS =====
function updateTotalLikes() {
    const totalLikesElement = document.getElementById('totalLikes');
    if (totalLikesElement) {
        let total = 0;
        for (let i = 1; i <= 3; i++) {
            const likeBtn = document.querySelector(`#post${i} .like-btn`);
            if (likeBtn) {
                const count = parseInt(likeBtn.querySelector('.like-count').textContent);
                total += count;
            }
        }
        totalLikesElement.textContent = total;
    }
}

function updateTotalComments() {
    const totalCommentsElement = document.getElementById('totalComments');
    if (totalCommentsElement) {
        let total = 0;
        for (let i = 1; i <= 3; i++) {
            const commentsList = document.getElementById(`commentList${i}`);
            if (commentsList) {
                total += commentsList.children.length;
            }
        }
        totalCommentsElement.textContent = total;
    }
}

// ===== AI ASSISTANT =====
function sendAIMessage() {
    const input = document.getElementById('aiInput');
    const messagesContainer = document.getElementById('chatMessages');
    
    if (!input.value.trim()) return;
    
    // Add user message
    const userMessage = document.createElement('div');
    userMessage.className = 'chat-message user';
    userMessage.textContent = input.value;
    messagesContainer.appendChild(userMessage);
    
    const userQuestion = input.value.toLowerCase();
    input.value = '';
    
    // Scroll to bottom
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
    
    // Simulate AI response
    setTimeout(() => {
        const aiMessage = document.createElement('div');
        aiMessage.className = 'chat-message ai';
        
        let response = '';
        if (userQuestion.includes('hello') || userQuestion.includes('hi')) {
            response = 'Hello! Welcome to TechVibe Blog. How can I help you today?';
        } else if (userQuestion.includes('post') || userQuestion.includes('article')) {
            response = 'We have 3 amazing posts covering Web Development, Productivity Tips, and Healthy Living. Which topic interests you?';
        } else if (userQuestion.includes('subscribe')) {
            response = 'You can subscribe to our newsletter by clicking the envelope icon in the floating action button!';
        } else {
            response = 'That\'s an interesting question! Feel free to explore our blog posts or subscribe to our newsletter for more insights.';
        }
        
        aiMessage.textContent = response;
        messagesContainer.appendChild(aiMessage);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }, 1000);
}

// Allow Enter key to send message
document.getElementById('aiInput')?.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        sendAIMessage();
    }
});

// ===== SEARCH FUNCTIONALITY =====
const searchInput = document.getElementById('searchInput');
if (searchInput) {
    searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        const posts = document.querySelectorAll('.post');
        
        posts.forEach(post => {
            const title = post.querySelector('.post-title').textContent.toLowerCase();
            const content = post.querySelector('.post-content').textContent.toLowerCase();
            const category = post.querySelector('.post-category').textContent.toLowerCase();
            
            if (title.includes(searchTerm) || content.includes(searchTerm) || category.includes(searchTerm)) {
                post.style.display = 'block';
                post.style.animation = 'fadeInUp 0.5s ease';
            } else {
                post.style.display = 'none';
            }
        });
        
        // Show message if no results
        const visiblePosts = document.querySelectorAll('.post[style*="display: block"]');
        if (visiblePosts.length === 0 && searchTerm !== '') {
            showNotification('No posts found matching your search.');
        }
    });
}

// ===== INITIALIZE PAGE VIEWS =====
window.addEventListener('DOMContentLoaded', () => {
    // Increment page views
    let views = parseInt(localStorage.getItem('totalViews') || '1247');
    views++;
    localStorage.setItem('totalViews', views);
    
    const viewsElement = document.getElementById('totalViews');
    if (viewsElement) {
        viewsElement.textContent = views.toLocaleString();
    }
});

// ===== CURSOR TRAIL EFFECT (OPTIONAL PREMIUM FEATURE) =====
let cursorTrail = [];
const maxTrailLength = 20;

document.addEventListener('mousemove', (e) => {
    if (window.innerWidth > 768) { // Only on desktop
        const trail = document.createElement('div');
        trail.style.cssText = `
            position: fixed;
            width: 8px;
            height: 8px;
            border-radius: 50%;
            background: linear-gradient(135deg, #667eea, #764ba2);
            pointer-events: none;
            z-index: 9999;
            opacity: 0.6;
            left: ${e.clientX - 4}px;
            top: ${e.clientY - 4}px;
            transition: all 0.3s ease;
        `;
        
        document.body.appendChild(trail);
        cursorTrail.push(trail);
        
        if (cursorTrail.length > maxTrailLength) {
            const oldTrail = cursorTrail.shift();
            oldTrail.style.opacity = '0';
            setTimeout(() => oldTrail.remove(), 300);
        }
        
        setTimeout(() => {
            trail.style.opacity = '0';
            trail.style.transform = 'scale(0)';
        }, 100);
    }
});

console.log('🚀 TechVibe Blog - Premium 3D Enhancements Loaded!');
