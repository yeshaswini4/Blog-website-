// Modern Blog Website JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Initialize animations
    initializeAnimations();
    
    // Initialize search functionality
    initializeSearch();
    
    // Initialize smooth scrolling
    initializeSmoothScrolling();
    
    // Add scroll effects
    addScrollEffects();
});

// Enhanced comment functionality
function addComment(postId) {
    const nameInput = document.getElementById(`name${postId}`);
    const messageInput = document.getElementById(`message${postId}`);
    const commentsList = document.getElementById(`commentList${postId}`);
    
    const name = nameInput.value.trim();
    const message = messageInput.value.trim();
    
    if (!name || !message) {
        showNotification('Please fill in both name and comment fields!', 'error');
        return;
    }
    
    // Generate unique comment ID
    const commentId = `comment-${Date.now()}`;
    
    // Create enhanced comment element
    const commentDiv = document.createElement('div');
    commentDiv.className = 'comment';
    commentDiv.id = commentId;
    commentDiv.innerHTML = `
        <div class="comment-header">
            <div class="comment-author">
                <div class="avatar">
                    ${name.charAt(0).toUpperCase()}
                </div>
                <div class="author-info">
                    <span class="author-name">${escapeHtml(name)}</span>
                    <span class="comment-time">
                        <i class="fas fa-clock"></i> ${new Date().toLocaleString()}
                    </span>
                </div>
            </div>
        </div>
        <div class="comment-text">${escapeHtml(message)}</div>
        <div class="comment-actions">
            <button onclick="addCommentReaction('${commentId}', 'like')" class="reaction-btn">
                <i class="fas fa-thumbs-up"></i> <span class="like-count">0</span>
            </button>
            <button onclick="addCommentReaction('${commentId}', 'heart')" class="reaction-btn">
                <i class="fas fa-heart"></i> <span class="heart-count">0</span>
            </button>
            <button onclick="replyToComment('${commentId}')" class="reply-btn">
                <i class="fas fa-reply"></i> Reply
            </button>
        </div>
    `;
    
    // Add comment to list
    commentsList.appendChild(commentDiv);
    
    // Update comment count
    updateCommentCount();
    
    // Clear inputs
    nameInput.value = '';
    messageInput.value = '';
    
    // Show success notification
    showNotification('💬 Comment added successfully!', 'success');
    
    // Scroll to new comment
    commentDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function updateCommentCount() {
    const totalComments = document.querySelectorAll('.comment').length;
    const commentCountElement = document.getElementById('totalComments');
    if (commentCountElement) {
        commentCountElement.textContent = totalComments;
    }
}

function replyToComment(commentId) {
    showNotification('Reply feature coming soon!', 'info');
}

// Enhanced like functionality
function toggleLike(postId) {
    const likeBtn = document.querySelector(`#post${postId} .like-btn`);
    const likeIcon = likeBtn.querySelector('i');
    const likeCount = likeBtn.querySelector('.like-count');
    
    let currentCount = parseInt(likeCount.textContent);
    
    if (likeBtn.classList.contains('liked')) {
        // Unlike
        likeBtn.classList.remove('liked');
        likeIcon.className = 'far fa-heart';
        likeCount.textContent = currentCount - 1;
        showNotification('💔 Like removed', 'info');
    } else {
        // Like
        likeBtn.classList.add('liked');
        likeIcon.className = 'fas fa-heart';
        likeCount.textContent = currentCount + 1;
        showNotification('❤️ Post liked!', 'success');
        
        // Add multiple heart animations
        createHeartAnimation(likeBtn);
        createFloatingHearts(likeBtn);
        
        // Update total likes
        updateTotalLikes();
    }
}

function updateTotalLikes() {
    const allLikeCounts = document.querySelectorAll('.like-count');
    let total = 0;
    allLikeCounts.forEach(count => {
        total += parseInt(count.textContent);
    });
    
    const totalLikesElement = document.getElementById('totalLikes');
    if (totalLikesElement) {
        totalLikesElement.textContent = total;
    }
}

function createFloatingHearts(button) {
    for (let i = 0; i < 5; i++) {
        setTimeout(() => {
            const heart = document.createElement('i');
            heart.className = 'fas fa-heart';
            heart.style.cssText = `
                position: absolute;
                color: #e91e63;
                font-size: ${Math.random() * 1 + 0.5}rem;
                pointer-events: none;
                animation: floatHeart ${Math.random() * 2 + 2}s ease-out forwards;
                z-index: 1000;
            `;
            
            const rect = button.getBoundingClientRect();
            heart.style.left = rect.left + Math.random() * rect.width + 'px';
            heart.style.top = rect.top + 'px';
            
            document.body.appendChild(heart);
            
            setTimeout(() => heart.remove(), 3000);
        }, i * 200);
    }
    
    // Add CSS for floating hearts
    if (!document.getElementById('floatHeartsStyle')) {
        const style = document.createElement('style');
        style.id = 'floatHeartsStyle';
        style.textContent = `
            @keyframes floatHeart {
                0% {
                    transform: translateY(0) rotate(0deg);
                    opacity: 1;
                }
                100% {
                    transform: translateY(-100px) rotate(180deg);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// Share functionality
function sharePost(title) {
    if (navigator.share) {
        navigator.share({
            title: title,
            text: `Check out this amazing blog post: ${title}`,
            url: window.location.href
        }).then(() => {
            showNotification('Post shared successfully!', 'success');
        }).catch(() => {
            fallbackShare(title);
        });
    } else {
        fallbackShare(title);
    }
}

function fallbackShare(title) {
    const url = window.location.href;
    const text = `Check out this amazing blog post: ${title} - ${url}`;
    
    if (navigator.clipboard) {
        navigator.clipboard.writeText(text).then(() => {
            showNotification('Link copied to clipboard!', 'success');
        });
    } else {
        // Fallback for older browsers
        const textArea = document.createElement('textarea');
        textArea.value = text;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
        showNotification('Link copied to clipboard!', 'success');
    }
}

// Search functionality
function initializeSearch() {
    const searchInput = document.getElementById('searchInput');
    const posts = document.querySelectorAll('.post');
    
    searchInput.addEventListener('input', function() {
        const searchTerm = this.value.toLowerCase();
        
        posts.forEach(post => {
            const title = post.querySelector('.post-title').textContent.toLowerCase();
            const content = post.querySelector('.post-content').textContent.toLowerCase();
            const category = post.querySelector('.post-category').textContent.toLowerCase();
            
            if (title.includes(searchTerm) || content.includes(searchTerm) || category.includes(searchTerm)) {
                post.style.display = 'block';
                post.style.animation = 'fadeInUp 0.5s ease-out';
            } else {
                post.style.display = 'none';
            }
        });
        
        // Show "no results" message if needed
        const visiblePosts = Array.from(posts).filter(post => post.style.display !== 'none');
        showSearchResults(visiblePosts.length, searchTerm);
    });
}

function showSearchResults(count, term) {
    // Remove existing search message
    const existingMessage = document.querySelector('.search-message');
    if (existingMessage) {
        existingMessage.remove();
    }
    
    if (term && count === 0) {
        const message = document.createElement('div');
        message.className = 'search-message';
        message.innerHTML = `
            <div style="text-align: center; padding: 3rem; color: #666;">
                <i class="fas fa-search" style="font-size: 3rem; margin-bottom: 1rem; opacity: 0.5;"></i>
                <h3>No posts found for "${term}"</h3>
                <p>Try searching with different keywords.</p>
            </div>
        `;
        document.querySelector('.posts-grid').appendChild(message);
    }
}

// Smooth scrolling for navigation links
function initializeSmoothScrolling() {
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const offsetTop = targetElement.offsetTop - 100; // Account for fixed navbar
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Scroll effects
function addScrollEffects() {
    const navbar = document.querySelector('.navbar');
    let lastScrollTop = 0;
    
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        // Navbar hide/show on scroll
        if (scrollTop > lastScrollTop && scrollTop > 100) {
            navbar.style.transform = 'translateY(-100%)';
        } else {
            navbar.style.transform = 'translateY(0)';
        }
        lastScrollTop = scrollTop;
        
        // Parallax effect for hero section
        const hero = document.querySelector('.hero');
        if (hero) {
            const scrolled = window.pageYOffset;
            hero.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
        
        // Animate posts on scroll
        animateOnScroll();
    });
}

function animateOnScroll() {
    const posts = document.querySelectorAll('.post');
    const windowHeight = window.innerHeight;
    
    posts.forEach(post => {
        const postTop = post.getBoundingClientRect().top;
        
        if (postTop < windowHeight - 100) {
            post.style.opacity = '1';
            post.style.transform = 'translateY(0)';
        }
    });
}

// Initialize animations
function initializeAnimations() {
    // Set initial state for posts
    const posts = document.querySelectorAll('.post');
    posts.forEach((post, index) => {
        post.style.opacity = '0';
        post.style.transform = 'translateY(50px)';
        post.style.transition = 'all 0.6s ease-out';
        post.style.transitionDelay = `${index * 0.1}s`;
    });
    
    // Trigger initial animation
    setTimeout(() => {
        posts.forEach(post => {
            post.style.opacity = '1';
            post.style.transform = 'translateY(0)';
        });
    }, 100);
}

// Heart animation for likes
function createHeartAnimation(button) {
    const heart = document.createElement('i');
    heart.className = 'fas fa-heart';
    heart.style.cssText = `
        position: absolute;
        color: #e91e63;
        font-size: 1.5rem;
        pointer-events: none;
        animation: heartFloat 1s ease-out forwards;
        z-index: 1000;
    `;
    
    const rect = button.getBoundingClientRect();
    heart.style.left = rect.left + rect.width / 2 + 'px';
    heart.style.top = rect.top + 'px';
    
    document.body.appendChild(heart);
    
    // Enhanced CSS animation
    if (!document.getElementById('heartFloatStyle')) {
        const style = document.createElement('style');
        style.id = 'heartFloatStyle';
        style.textContent = `
            @keyframes heartFloat {
                0% {
                    transform: translateY(0) scale(1) rotate(0deg);
                    opacity: 1;
                }
                50% {
                    transform: translateY(-25px) scale(1.3) rotate(10deg);
                    opacity: 0.8;
                }
                100% {
                    transform: translateY(-50px) scale(1.5) rotate(20deg);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    // Remove heart after animation
    setTimeout(() => {
        heart.remove();
        style.remove();
    }, 1000);
}

// Notification system
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());
    
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    
    const icons = {
        success: 'fas fa-check-circle',
        error: 'fas fa-exclamation-circle',
        info: 'fas fa-info-circle'
    };
    
    notification.innerHTML = `
        <i class="${icons[type]}"></i>
        <span>${message}</span>
    `;
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#4CAF50' : type === 'error' ? '#f44336' : '#2196F3'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 10px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 10000;
        display: flex;
        align-items: center;
        gap: 0.5rem;
        font-weight: 500;
        animation: slideInRight 0.3s ease-out;
        max-width: 300px;
    `;
    
    // Add slide animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInRight {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
    `;
    document.head.appendChild(style);
    
    document.body.appendChild(notification);
    
    // Auto remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideInRight 0.3s ease-out reverse';
        setTimeout(() => {
            notification.remove();
            style.remove();
        }, 300);
    }, 3000);
}

// Utility function to escape HTML
function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, function(m) { return map[m]; });
}

// Enhanced loading with progress
window.addEventListener('load', function() {
    document.body.classList.add('loaded');
    showNotification('🚀 TechVibe Blog loaded successfully!', 'success');
    
    // Add loading screen
    const loadingScreen = document.createElement('div');
    loadingScreen.id = 'loadingScreen';
    loadingScreen.innerHTML = `
        <div class="loading-content">
            <div class="loading-logo">
                <i class="fas fa-blog"></i>
                <h2>TechVibe</h2>
            </div>
            <div class="loading-bar">
                <div class="loading-progress"></div>
            </div>
            <p>Loading amazing content...</p>
        </div>
    `;
    
    const style = document.createElement('style');
    style.textContent = `
        #loadingScreen {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 10000;
            color: white;
            opacity: 0;
            visibility: hidden;
            transition: all 0.5s ease;
        }
        .loading-content {
            text-align: center;
        }
        .loading-logo {
            font-size: 3rem;
            margin-bottom: 2rem;
        }
        .loading-bar {
            width: 200px;
            height: 4px;
            background: rgba(255,255,255,0.3);
            border-radius: 2px;
            overflow: hidden;
            margin: 1rem auto;
        }
        .loading-progress {
            height: 100%;
            background: white;
            width: 0%;
            animation: loadingProgress 2s ease-out;
        }
        @keyframes loadingProgress {
            0% { width: 0%; }
            100% { width: 100%; }
        }
    `;
    
    document.head.appendChild(style);
    document.body.appendChild(loadingScreen);
    
    // Show loading for first-time visitors
    if (!localStorage.getItem('visited')) {
        loadingScreen.style.opacity = '1';
        loadingScreen.style.visibility = 'visible';
        
        setTimeout(() => {
            loadingScreen.style.opacity = '0';
            loadingScreen.style.visibility = 'hidden';
            localStorage.setItem('visited', 'true');
        }, 2500);
    }
});

// Premium Features

// Analytics Dashboard
function updateAnalytics() {
    const totalViews = document.getElementById('totalViews');
    const totalLikes = document.getElementById('totalLikes');
    const totalComments = document.getElementById('totalComments');
    
    // Simulate real-time updates
    setInterval(() => {
        const currentViews = parseInt(totalViews.textContent.replace(',', ''));
        totalViews.textContent = (currentViews + Math.floor(Math.random() * 3)).toLocaleString();
    }, 10000);
}

// Theme Customizer
function initializeThemeCustomizer() {
    const themeButtons = document.querySelectorAll('.theme-btn');
    
    themeButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const theme = this.dataset.theme;
            applyTheme(theme);
            
            // Update active state
            themeButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            showNotification(`Theme changed to ${theme}!`, 'success');
        });
    });
}

function applyTheme(theme) {
    document.body.className = document.body.className.replace(/theme-\w+/g, '');
    if (theme !== 'default') {
        document.body.classList.add(`theme-${theme}`);
    }
    localStorage.setItem('selectedTheme', theme);
}

// AI Assistant
const aiResponses = {
    'hello': 'Hi there! Welcome to TechVibe Blog! How can I help you today?',
    'blog': 'This blog covers web development, productivity tips, and healthy lifestyle content!',
    'posts': 'We have 3 amazing posts: Web Development Future, Productivity Tips, and Healthy Living!',
    'contact': 'You can reach us through our social media links in the footer!',
    'subscribe': 'Click the subscribe button to get our latest posts delivered to your inbox!',
    'default': 'That\'s an interesting question! I\'m still learning. Try asking about our blog posts, themes, or features!'
};

function sendAIMessage() {
    const input = document.getElementById('aiInput');
    const messages = document.getElementById('chatMessages');
    const userMessage = input.value.trim().toLowerCase();
    
    if (!userMessage) return;
    
    // Add user message
    addChatMessage(input.value, 'user');
    input.value = '';
    
    // Simulate AI thinking
    setTimeout(() => {
        const response = findAIResponse(userMessage);
        addChatMessage(response, 'ai');
    }, 1000);
}

function addChatMessage(message, sender) {
    const messages = document.getElementById('chatMessages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `chat-message ${sender}`;
    messageDiv.innerHTML = `
        <div class="message-content">
            ${sender === 'ai' ? '<i class="fas fa-robot"></i>' : '<i class="fas fa-user"></i>'} 
            ${message}
        </div>
    `;
    messages.appendChild(messageDiv);
    messages.scrollTop = messages.scrollHeight;
}

function findAIResponse(message) {
    for (const [key, response] of Object.entries(aiResponses)) {
        if (message.includes(key)) {
            return response;
        }
    }
    return aiResponses.default;
}

// Floating Action Button
function initializeFAB() {
    const fab = document.getElementById('mainFab');
    const fabContainer = document.querySelector('.fab-container');
    
    fab.addEventListener('click', function() {
        fabContainer.classList.toggle('active');
    });
    
    // Close FAB when clicking outside
    document.addEventListener('click', function(e) {
        if (!fabContainer.contains(e.target)) {
            fabContainer.classList.remove('active');
        }
    });
}

function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    showNotification('Scrolled to top!', 'info');
}

function toggleDarkMode() {
    document.body.classList.toggle('theme-dark');
    const isDark = document.body.classList.contains('theme-dark');
    showNotification(`${isDark ? 'Dark' : 'Light'} mode activated!`, 'info');
    localStorage.setItem('darkMode', isDark);
}

// Newsletter Modal
function openNewsletter() {
    document.getElementById('newsletterModal').style.display = 'block';
}

function closeNewsletter() {
    document.getElementById('newsletterModal').style.display = 'none';
}

// Progress Bar
function updateProgressBar() {
    const progressBar = document.getElementById('progressBar');
    const scrollTop = window.pageYOffset;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = (scrollTop / docHeight) * 100;
    progressBar.style.width = scrollPercent + '%';
}

// Enhanced Comment System with Reactions
function addCommentReaction(commentId, reaction) {
    const comment = document.getElementById(commentId);
    if (!comment) return;
    
    let reactionsDiv = comment.querySelector('.comment-reactions');
    if (!reactionsDiv) {
        reactionsDiv = document.createElement('div');
        reactionsDiv.className = 'comment-reactions';
        reactionsDiv.innerHTML = `
            <button onclick="addCommentReaction('${commentId}', 'like')" class="reaction-btn">
                <i class="fas fa-thumbs-up"></i> <span class="like-count">0</span>
            </button>
            <button onclick="addCommentReaction('${commentId}', 'heart')" class="reaction-btn">
                <i class="fas fa-heart"></i> <span class="heart-count">0</span>
            </button>
        `;
        comment.appendChild(reactionsDiv);
    }
    
    const reactionBtn = reactionsDiv.querySelector(`.${reaction}-count`);
    const currentCount = parseInt(reactionBtn.textContent);
    reactionBtn.textContent = currentCount + 1;
    
    showNotification(`Added ${reaction} reaction!`, 'success');
}

// Voice Search
function initializeVoiceSearch() {
    if ('webkitSpeechRecognition' in window) {
        const recognition = new webkitSpeechRecognition();
        recognition.continuous = false;
        recognition.interimResults = false;
        recognition.lang = 'en-US';
        
        const voiceBtn = document.createElement('button');
        voiceBtn.innerHTML = '<i class="fas fa-microphone"></i>';
        voiceBtn.className = 'voice-search-btn';
        voiceBtn.style.cssText = `
            position: absolute;
            right: 3rem;
            top: 50%;
            transform: translateY(-50%);
            background: none;
            border: none;
            color: #667eea;
            font-size: 1.2rem;
            cursor: pointer;
        `;
        
        document.querySelector('.search-container').appendChild(voiceBtn);
        
        voiceBtn.addEventListener('click', function() {
            recognition.start();
            this.style.color = '#e91e63';
            showNotification('Listening...', 'info');
        });
        
        recognition.onresult = function(event) {
            const searchInput = document.getElementById('searchInput');
            searchInput.value = event.results[0][0].transcript;
            searchInput.dispatchEvent(new Event('input'));
            voiceBtn.style.color = '#667eea';
            showNotification('Voice search completed!', 'success');
        };
        
        recognition.onerror = function() {
            voiceBtn.style.color = '#667eea';
            showNotification('Voice search failed. Please try again.', 'error');
        };
    }
}

// Initialize all premium features
document.addEventListener('DOMContentLoaded', function() {
    // Initialize existing features
    initializeAnimations();
    initializeSearch();
    initializeSmoothScrolling();
    addScrollEffects();
    
    // Initialize premium features
    updateAnalytics();
    initializeThemeCustomizer();
    initializeFAB();
    initializeVoiceSearch();
    
    // Load saved preferences
    const savedTheme = localStorage.getItem('selectedTheme');
    if (savedTheme) {
        applyTheme(savedTheme);
        document.querySelector(`[data-theme="${savedTheme}"]`)?.classList.add('active');
    }
    
    const darkMode = localStorage.getItem('darkMode') === 'true';
    if (darkMode) {
        document.body.classList.add('theme-dark');
    }
    
    // Add progress bar listener
    window.addEventListener('scroll', updateProgressBar);
    
    // Newsletter form handler
    document.querySelector('.newsletter-form').addEventListener('submit', function(e) {
        e.preventDefault();
        showNotification('Thank you for subscribing!', 'success');
        closeNewsletter();
    });
    
    // AI input enter key
    document.getElementById('aiInput').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            sendAIMessage();
        }
    });
});

// Easter egg - Konami code
let konamiCode = [];
const konamiSequence = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65];

document.addEventListener('keydown', function(e) {
    konamiCode.push(e.keyCode);
    if (konamiCode.length > konamiSequence.length) konamiCode.shift();
    if (konamiCode.join(',') === konamiSequence.join(',')) {
        activateEasterEgg();
        konamiCode = [];
    }
});

function activateEasterEgg() {
    showNotification('🎉 Ultimate Easter Egg Activated!', 'success');
    document.body.style.animation = 'rainbow 3s ease infinite';
    
    const style = document.createElement('style');
    style.textContent = `
        @keyframes rainbow {
            0% { filter: hue-rotate(0deg); }
            100% { filter: hue-rotate(360deg); }
        }
    `;
    document.head.appendChild(style);
    
    setTimeout(() => {
        document.body.style.animation = '';
        style.remove();
    }, 10000);
}