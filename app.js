// State Management
let currentCategory = 'All';
let currentPage = 1;
let searchQuery = '';
const articlesPerPage = 6;

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    renderArticles();
    window.scrollTo(0, 0);
});

// Mobile Menu Toggle
function toggleMobileMenu() {
    const mobileNav = document.getElementById('mobile-nav');
    mobileNav.classList.toggle('active');
}

// Filter by Category
function filterByCategory(category) {
    currentCategory = category;
    currentPage = 1;
    
    // Update active button
    const buttons = document.querySelectorAll('.category-btn');
    buttons.forEach(btn => {
        if (btn.textContent === category) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
    
    renderArticles();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Search Articles
function filterArticles() {
    searchQuery = document.getElementById('search-input').value.toLowerCase();
    currentPage = 1;
    renderArticles();
}

// Get Filtered Articles
function getFilteredArticles() {
    return articles.filter(article => {
        const matchesCategory = currentCategory === 'All' || article.category === currentCategory;
        const matchesSearch = searchQuery === '' || 
            article.title.toLowerCase().includes(searchQuery) ||
            article.excerpt.toLowerCase().includes(searchQuery) ||
            article.category.toLowerCase().includes(searchQuery);
        
        return matchesCategory && matchesSearch;
    });
}

// Render Articles
function renderArticles() {
    const filteredArticles = getFilteredArticles();
    const grid = document.getElementById('articles-grid');
    const noResults = document.getElementById('no-results');
    
    if (filteredArticles.length === 0) {
        grid.innerHTML = '';
        noResults.style.display = 'block';
        document.getElementById('pagination').innerHTML = '';
        return;
    }
    
    noResults.style.display = 'none';
    
    // Pagination
    const startIndex = (currentPage - 1) * articlesPerPage;
    const endIndex = startIndex + articlesPerPage;
    const paginatedArticles = filteredArticles.slice(startIndex, endIndex);
    
    // Render article cards
    grid.innerHTML = paginatedArticles.map(article => `
        <div class="article-card" onclick="openArticle(${article.id})">
            <img src="${article.image}" alt="${article.title}" class="article-image">
            <div class="article-content">
                <span class="article-category">${article.category}</span>
                <h3 class="article-title">${article.title}</h3>
                <p class="article-excerpt">${article.excerpt}</p>
                <div class="article-meta">
                    <span>📅 ${formatDate(article.date)}</span>
                    <span>⏱️ ${article.readTime}</span>
                </div>
            </div>
        </div>
    `).join('');
    
    // Render pagination
    renderPagination(filteredArticles.length);
}

// Render Pagination
function renderPagination(totalArticles) {
    const totalPages = Math.ceil(totalArticles / articlesPerPage);
    const pagination = document.getElementById('pagination');
    
    if (totalPages <= 1) {
        pagination.innerHTML = '';
        return;
    }
    
    let html = '';
    
    // Previous button
    html += `<button class="page-btn" onclick="changePage(${currentPage - 1})" ${currentPage === 1 ? 'disabled' : ''}>←</button>`;
    
    // Page numbers
    for (let i = 1; i <= totalPages; i++) {
        html += `<button class="page-btn ${i === currentPage ? 'active' : ''}" onclick="changePage(${i})">${i}</button>`;
    }
    
    // Next button
    html += `<button class="page-btn" onclick="changePage(${currentPage + 1})" ${currentPage === totalPages ? 'disabled' : ''}>→</button>`;
    
    pagination.innerHTML = html;
}

// Change Page
function changePage(page) {
    const totalPages = Math.ceil(getFilteredArticles().length / articlesPerPage);
    if (page < 1 || page > totalPages) return;
    
    currentPage = page;
    renderArticles();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Format Date
function formatDate(dateString) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
}

// Open Article Detail
function openArticle(id) {
    // Redirect to individual article page
    window.location.href = 'article-' + id + '.html';
}

// Close Modal
function closeModal() {
    document.getElementById('article-modal').classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Close modal on background click
document.getElementById('article-modal').addEventListener('click', function(e) {
    if (e.target === this) {
        closeModal();
    }
});

// Navigation Functions
function showHome() {
    location.reload();
}

function showAbout() {
    document.getElementById('main-content').innerHTML = `
        <section class="hero">
            <div class="container">
                <h1 style="animation: fadeIn 0.8s ease-out;">About DailyNourish</h1>
                <p style="animation: slideUp 0.8s ease-out;">Inspiring and empowering you to live your best life through curated insights, thoughtful recommendations, and authentic stories</p>
            </div>
        </section>
        
        <section class="container" style="padding: 80px 20px;">
            <div style="max-width: 800px; margin: 0 auto;">
                <h2 style="font-size: 32px; margin-bottom: 24px; color: var(--primary);">Our Story</h2>
                <p style="color: var(--secondary); line-height: 1.8; margin-bottom: 20px;">
                    DailyNourish was born from a simple belief: that everyone deserves access to thoughtful, well-researched content that enriches their daily life. In a world overflowing with information, we saw a need for a trusted source that cuts through the noise.
                </p>
                <p style="color: var(--secondary); line-height: 1.8; margin-bottom: 20px;">
                    Founded in 2024, our team of passionate writers, researchers, and lifestyle enthusiasts curate content across fashion, beauty, home, travel, finance, and food. Each article is crafted with care, backed by research, and designed to provide real value to our readers.
                </p>
                <p style="color: var(--secondary); line-height: 1.8; margin-bottom: 40px;">
                    We believe in quality over quantity, authenticity over hype, and genuine connection with our community. Welcome to DailyNourish—your daily dose of inspiration.
                </p>
                
                <h2 style="font-size: 32px; margin-bottom: 24px; color: var(--primary); margin-top: 60px;">Our Mission</h2>
                <p style="color: var(--secondary); line-height: 1.8; margin-bottom: 20px; font-size: 18px;">
                    To nourish the daily lives of our readers with insightful, inspiring, and actionable content that helps them make informed decisions, discover new possibilities, and live more fulfilling lives.
                </p>
                
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 40px; margin-top: 60px;">
                    <div style="text-align: center;">
                        <div style="font-size: 36px; font-weight: 700; color: var(--accent); margin-bottom: 8px;">6</div>
                        <div style="color: var(--secondary);">Content Categories</div>
                    </div>
                    <div style="text-align: center;">
                        <div style="font-size: 36px; font-weight: 700; color: var(--accent); margin-bottom: 8px;">50+</div>
                        <div style="color: var(--secondary);">Articles Published</div>
                    </div>
                    <div style="text-align: center;">
                        <div style="font-size: 36px; font-weight: 700; color: var(--accent); margin-bottom: 8px;">10K+</div>
                        <div style="color: var(--secondary);">Monthly Readers</div>
                    </div>
                </div>
            </div>
        </section>
    `;
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function showContact() {
    document.getElementById('main-content').innerHTML = `
        <section class="hero">
            <div class="container">
                <h1 style="animation: fadeIn 0.8s ease-out;">Get in Touch</h1>
                <p style="animation: slideUp 0.8s ease-out;">Have a question, suggestion, or collaboration idea? We'd love to hear from you.</p>
            </div>
        </section>
        
        <section class="container" style="padding: 80px 20px;">
            <div style="max-width: 800px; margin: 0 auto;">
                <h2 style="font-size: 32px; margin-bottom: 32px; color: var(--primary);">Send Us a Message</h2>
                <form onsubmit="handleContactSubmit(event)" style="display: flex; flex-direction: column; gap: 24px;">
                    <div>
                        <label style="display: block; margin-bottom: 8px; font-weight: 500;">Your Name</label>
                        <input type="text" required style="width: 100%; padding: 12px 16px; border: 1px solid #ddd; border-radius: 8px; font-family: inherit; font-size: 16px;" placeholder="John Doe">
                    </div>
                    <div>
                        <label style="display: block; margin-bottom: 8px; font-weight: 500;">Email Address</label>
                        <input type="email" required style="width: 100%; padding: 12px 16px; border: 1px solid #ddd; border-radius: 8px; font-family: inherit; font-size: 16px;" placeholder="john@example.com">
                    </div>
                    <div>
                        <label style="display: block; margin-bottom: 8px; font-weight: 500;">Subject</label>
                        <input type="text" required style="width: 100%; padding: 12px 16px; border: 1px solid #ddd; border-radius: 8px; font-family: inherit; font-size: 16px;" placeholder="What's this about?">
                    </div>
                    <div>
                        <label style="display: block; margin-bottom: 8px; font-weight: 500;">Message</label>
                        <textarea required rows="6" style="width: 100%; padding: 12px 16px; border: 1px solid #ddd; border-radius: 8px; font-family: inherit; font-size: 16px; resize: vertical;" placeholder="Tell us more..."></textarea>
                    </div>
                    <button type="submit" style="padding: 16px 32px; background: var(--primary); color: white; border: none; border-radius: 8px; font-weight: 600; font-size: 16px; cursor: pointer; transition: all 0.3s;">
                        Send Message
                    </button>
                </form>
                
                <div style="margin-top: 80px; padding-top: 60px; border-top: 1px solid #e5e5e5;">
                    <h3 style="font-size: 24px; margin-bottom: 24px; color: var(--primary);">Contact Information</h3>
                    <div style="display: flex; flex-direction: column; gap: 20px;">
                        <div style="display: flex; gap: 16px; align-items: start;">
                            <div style="width: 40px; height: 40px; background: rgba(139, 115, 85, 0.1); border-radius: 50%; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">📧</div>
                            <div>
                                <div style="font-weight: 600; margin-bottom: 4px;">Email</div>
                                <a href="mailto:hello@dailynourish.com" style="color: var(--secondary); text-decoration: none;">hello@dailynourish.com</a>
                            </div>
                        </div>
                        <div style="display: flex; gap: 16px; align-items: start;">
                            <div style="width: 40px; height: 40px; background: rgba(139, 115, 85, 0.1); border-radius: 50%; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">📍</div>
                            <div>
                                <div style="font-weight: 600; margin-bottom: 4px;">Location</div>
                                <div style="color: var(--secondary);">San Francisco, CA</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    `;
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function handleContactSubmit(e) {
    e.preventDefault();
    alert('Thank you for your message! We\'ll get back to you soon.');
    e.target.reset();
}

// Keyboard Navigation
document.addEventListener('keydown', function(e) {
    const modal = document.getElementById('article-modal');
    if (modal.classList.contains('active') && e.key === 'Escape') {
        closeModal();
    }
});

