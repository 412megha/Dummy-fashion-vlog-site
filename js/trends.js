// ===== TRENDS PAGE JAVASCRIPT =====

document.addEventListener('DOMContentLoaded', function() {
    initializeTrendsPage();
});

// ===== TRENDS PAGE INITIALIZATION =====
function initializeTrendsPage() {
    setupFilterButtons();
    setupSeasonTabs();
    setupTrendCards();
    setupForecastInteraction();
    setupInfluenceCards();
    initializeTrendAnimations();
}

// ===== FILTER FUNCTIONALITY =====
function setupFilterButtons() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const trendCards = document.querySelectorAll('.trend-card');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const filter = this.dataset.filter;
            
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // Filter trend cards
            filterTrendCards(filter, trendCards);
            
            // Show notification
            const filterText = filter === 'all' ? 'All Trends' : this.textContent;
            showNotification(`Showing ${filterText}`, 'info');
        });
    });
}

function filterTrendCards(filter, cards) {
    cards.forEach(card => {
        const category = card.dataset.category;
        
        if (filter === 'all' || category === filter) {
            card.style.display = 'block';
            card.style.animation = 'fadeInUp 0.5s ease';
        } else {
            card.style.display = 'none';
        }
    });
    
    // Recalculate grid layout after filtering
    setTimeout(() => {
        const trendingGrid = document.querySelector('.trending-grid');
        if (trendingGrid) {
            trendingGrid.style.animation = 'none';
            trendingGrid.offsetHeight; // Trigger reflow
            trendingGrid.style.animation = 'fadeIn 0.3s ease';
        }
    }, 100);
}

// ===== SEASON TABS FUNCTIONALITY =====
function setupSeasonTabs() {
    const seasonTabs = document.querySelectorAll('.season-tab');
    const seasonContents = document.querySelectorAll('.season-content');
    
    seasonTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const season = this.dataset.season;
            
            // Update active tab
            seasonTabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            
            // Show corresponding content
            seasonContents.forEach(content => {
                content.classList.remove('active');
                if (content.id === `${season}-content`) {
                    content.classList.add('active');
                }
            });
            
            // Animate trend items in the active season
            animateSeasonContent(season);
            
            showNotification(`Viewing ${season} trends`, 'info');
        });
    });
}

function animateSeasonContent(season) {
    const activeContent = document.querySelector(`#${season}-content`);
    if (activeContent) {
        const trendItems = activeContent.querySelectorAll('.trend-item');
        
        trendItems.forEach((item, index) => {
            item.style.opacity = '0';
            item.style.transform = 'translateX(-30px)';
            
            setTimeout(() => {
                item.style.transition = 'all 0.5s ease';
                item.style.opacity = '1';
                item.style.transform = 'translateX(0)';
            }, index * 100);
        });
    }
}

// ===== TREND CARDS INTERACTION =====
function setupTrendCards() {
    const trendCards = document.querySelectorAll('.trend-card');
    
    trendCards.forEach(card => {
        card.addEventListener('click', function() {
            const title = this.querySelector('h3').textContent;
            const category = this.querySelector('.trend-category').textContent;
            
            // Add loading state
            const originalContent = this.innerHTML;
            this.style.opacity = '0.8';
            
            setTimeout(() => {
                this.style.opacity = '1';
                showTrendDetails(title, category);
            }, 500);
        });
        
        // Add hover effects for trend images
        const trendImage = card.querySelector('.trend-image');
        if (trendImage) {
            card.addEventListener('mouseenter', function() {
                const img = trendImage.querySelector('img');
                if (img) {
                    img.style.transform = 'scale(1.1)';
                }
            });
            
            card.addEventListener('mouseleave', function() {
                const img = trendImage.querySelector('img');
                if (img) {
                    img.style.transform = 'scale(1)';
                }
            });
        }
    });
}

function showTrendDetails(title, category) {
    // Create modal or show detailed view
    const modal = createTrendModal(title, category);
    document.body.appendChild(modal);
    
    setTimeout(() => {
        modal.classList.add('active');
    }, 10);
}

function createTrendModal(title, category) {
    const modal = document.createElement('div');
    modal.className = 'trend-modal';
    modal.innerHTML = `
        <div class="modal-overlay"></div>
        <div class="modal-content">
            <button class="modal-close">&times;</button>
            <div class="modal-header">
                <span class="modal-category">${category}</span>
                <h2>${title}</h2>
            </div>
            <div class="modal-body">
                <div class="trend-details">
                    <div class="detail-section">
                        <h3>Trend Overview</h3>
                        <p>This trend represents a significant shift in fashion preferences, combining style with functionality. Perfect for the modern wardrobe.</p>
                    </div>
                    <div class="detail-section">
                        <h3>How to Wear</h3>
                        <ul>
                            <li>Pair with neutral accessories for a balanced look</li>
                            <li>Layer strategically for different occasions</li>
                            <li>Consider your body type and personal style</li>
                        </ul>
                    </div>
                    <div class="detail-section">
                        <h3>Shop the Look</h3>
                        <div class="shop-buttons">
                            <button class="shop-btn">View Similar Items</button>
                            <button class="shop-btn secondary">Save to Wishlist</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Add modal styles
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        z-index: 10000;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
    `;
    
    // Close modal functionality
    const closeBtn = modal.querySelector('.modal-close');
    const overlay = modal.querySelector('.modal-overlay');
    
    [closeBtn, overlay].forEach(element => {
        element.addEventListener('click', () => {
            modal.classList.remove('active');
            setTimeout(() => modal.remove(), 300);
        });
    });
    
    return modal;
}

// ===== FORECAST INTERACTION =====
function setupForecastInteraction() {
    const forecastItems = document.querySelectorAll('.forecast-item');
    
    forecastItems.forEach(item => {
        item.addEventListener('click', function() {
            const month = this.querySelector('.month').textContent;
            const trends = Array.from(this.querySelectorAll('.trend-tag'))
                              .map(tag => tag.textContent);
            
            showForecastDetails(month, trends);
        });
        
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px) scale(1.02)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
}

function showForecastDetails(month, trends) {
    const trendsText = trends.join(', ');
    showNotification(`${month} forecast: ${trendsText}`, 'info');
}

// ===== INFLUENCE CARDS =====
function setupInfluenceCards() {
    const influenceCards = document.querySelectorAll('.influence-card');
    
    influenceCards.forEach(card => {
        card.addEventListener('click', function() {
            const title = this.querySelector('h3').textContent;
            showInfluenceDetails(title);
        });
    });
}

function showInfluenceDetails(influence) {
    const details = {
        'Sustainability': 'Environmental consciousness is driving major changes in fashion production, with brands focusing on eco-friendly materials and ethical manufacturing processes.',
        'Social Media': 'Platforms like TikTok and Instagram have democratized fashion, allowing trends to spread rapidly and giving voice to diverse creators and influencers.',
        'Global Culture': 'Cross-cultural exchange continues to inspire fashion, bringing diverse traditions and aesthetics into mainstream fashion consciousness.'
    };
    
    const detail = details[influence] || 'This influence is shaping the future of fashion in significant ways.';
    showNotification(detail, 'info');
}

// ===== TREND ANIMATIONS =====
function initializeTrendAnimations() {
    // Animate trend cards on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const trendObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                
                // Stagger animation for cards in the same grid
                const siblings = Array.from(entry.target.parentElement.children);
                const index = siblings.indexOf(entry.target);
                entry.target.style.animationDelay = `${index * 100}ms`;
            }
        });
    }, observerOptions);
    
    // Observe all trend cards
    document.querySelectorAll('.trend-card, .forecast-item, .influence-card').forEach(card => {
        trendObserver.observe(card);
    });
}

// ===== TREND POPULARITY TRACKER =====
class TrendPopularityTracker {
    constructor() {
        this.trends = new Map();
        this.initializeTracking();
    }
    
    initializeTracking() {
        document.querySelectorAll('.trend-card').forEach(card => {
            const title = card.querySelector('h3').textContent;
            this.trends.set(title, {
                views: Math.floor(Math.random() * 1000) + 100,
                likes: Math.floor(Math.random() * 500) + 50,
                shares: Math.floor(Math.random() * 100) + 10
            });
        });
    }
    
    incrementView(trendTitle) {
        if (this.trends.has(trendTitle)) {
            const trend = this.trends.get(trendTitle);
            trend.views += 1;
            this.updatePopularityDisplay(trendTitle);
        }
    }
    
    updatePopularityDisplay(trendTitle) {
        const trend = this.trends.get(trendTitle);
        if (trend && trend.views % 10 === 0) {
            showNotification(`${trendTitle} is trending! ${trend.views} views`, 'success');
        }
    }
}

// Initialize trend tracker
const trendTracker = new TrendPopularityTracker();

// ===== ADVANCED FILTERING =====
class TrendFilter {
    constructor() {
        this.filters = {
            category: 'all',
            popularity: 'all',
            season: 'all'
        };
        this.setupAdvancedFilters();
    }
    
    setupAdvancedFilters() {
        // Add advanced filter dropdown if it exists
        const advancedFilterToggle = document.querySelector('.advanced-filter-toggle');
        if (advancedFilterToggle) {
            advancedFilterToggle.addEventListener('click', this.toggleAdvancedFilters.bind(this));
        }
    }
    
    toggleAdvancedFilters() {
        const advancedFilters = document.querySelector('.advanced-filters');
        if (advancedFilters) {
            advancedFilters.classList.toggle('active');
        }
    }
    
    applyFilter(filterType, value) {
        this.filters[filterType] = value;
        this.filterTrends();
    }
    
    filterTrends() {
        const trendCards = document.querySelectorAll('.trend-card');
        
        trendCards.forEach(card => {
            let shouldShow = true;
            
            // Apply category filter
            if (this.filters.category !== 'all') {
                const category = card.dataset.category;
                if (category !== this.filters.category) {
                    shouldShow = false;
                }
            }
            
            // Apply other filters as needed
            
            card.style.display = shouldShow ? 'block' : 'none';
        });
    }
}

// Initialize advanced filter system
const trendFilter = new TrendFilter();

// ===== TREND SHARING =====
function setupTrendSharing() {
    document.querySelectorAll('.trend-card').forEach(card => {
        // Add share button to each trend card
        const shareBtn = document.createElement('button');
        shareBtn.className = 'trend-share-btn';
        shareBtn.innerHTML = '<i class="fas fa-share-alt"></i>';
        shareBtn.title = 'Share this trend';
        
        card.appendChild(shareBtn);
        
        shareBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            const title = card.querySelector('h3').textContent;
            shareTrend(title);
        });
    });
}

function shareTrend(title) {
    if (navigator.share) {
        navigator.share({
            title: `Fashion Trend: ${title}`,
            text: `Check out this amazing fashion trend: ${title}`,
            url: window.location.href
        });
    } else {
        // Fallback for browsers without Web Share API
        const url = window.location.href;
        navigator.clipboard.writeText(`Check out this trend: ${title} - ${url}`)
            .then(() => {
                showNotification('Trend link copied to clipboard!', 'success');
            })
            .catch(() => {
                showNotification('Unable to share trend', 'error');
            });
    }
}

// Initialize trend sharing
setTimeout(setupTrendSharing, 1000);

// ===== MODAL STYLES INJECTION =====
const modalStyles = `
    .trend-modal.active {
        opacity: 1;
        visibility: visible;
    }
    
    .modal-overlay {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.8);
        cursor: pointer;
    }
    
    .modal-content {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: white;
        border-radius: 20px;
        max-width: 600px;
        width: 90%;
        max-height: 80vh;
        overflow-y: auto;
        box-shadow: 0 20px 60px rgba(0,0,0,0.3);
    }
    
    .modal-close {
        position: absolute;
        top: 1rem;
        right: 1rem;
        background: none;
        border: none;
        font-size: 2rem;
        cursor: pointer;
        color: #666;
        z-index: 1;
    }
    
    .modal-header {
        padding: 2rem 2rem 1rem;
        border-bottom: 1px solid #e9ecef;
    }
    
    .modal-category {
        background: linear-gradient(135deg, #667eea, #764ba2);
        color: white;
        padding: 0.5rem 1rem;
        border-radius: 20px;
        font-size: 0.8rem;
        font-weight: 600;
    }
    
    .modal-header h2 {
        margin: 1rem 0 0 0;
        color: #333;
    }
    
    .modal-body {
        padding: 2rem;
    }
    
    .detail-section {
        margin-bottom: 2rem;
    }
    
    .detail-section h3 {
        color: #333;
        margin-bottom: 1rem;
        font-size: 1.2rem;
    }
    
    .detail-section ul {
        list-style: none;
        padding: 0;
    }
    
    .detail-section li {
        padding: 0.5rem 0;
        border-bottom: 1px solid #f0f0f0;
    }
    
    .detail-section li:before {
        content: "✓";
        color: #667eea;
        font-weight: bold;
        margin-right: 0.5rem;
    }
    
    .shop-buttons {
        display: flex;
        gap: 1rem;
        flex-wrap: wrap;
    }
    
    .shop-btn {
        background: linear-gradient(135deg, #667eea, #764ba2);
        color: white;
        border: none;
        padding: 0.8rem 1.5rem;
        border-radius: 25px;
        cursor: pointer;
        font-weight: 600;
        transition: all 0.3s ease;
    }
    
    .shop-btn.secondary {
        background: #f8f9fa;
        color: #667eea;
        border: 2px solid #667eea;
    }
    
    .shop-btn:hover {
        transform: translateY(-2px);
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
    }
    
    .trend-share-btn {
        position: absolute;
        top: 1rem;
        right: 1rem;
        background: rgba(255,255,255,0.9);
        border: none;
        width: 40px;
        height: 40px;
        border-radius: 50%;
        cursor: pointer;
        color: #667eea;
        font-size: 1rem;
        transition: all 0.3s ease;
        opacity: 0;
        transform: scale(0.8);
    }
    
    .trend-card:hover .trend-share-btn {
        opacity: 1;
        transform: scale(1);
    }
    
    .trend-share-btn:hover {
        background: #667eea;
        color: white;
        transform: scale(1.1);
    }
    
    .animate-in {
        animation: slideInUp 0.6s ease forwards;
    }
    
    @keyframes slideInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;

// Inject modal styles
const modalStyleSheet = document.createElement('style');
modalStyleSheet.textContent = modalStyles;
document.head.appendChild(modalStyleSheet);