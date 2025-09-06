// ===== FASHION BLOG CONFIGURATION =====

// Global configuration object
const CONFIG = {
    // Site Information
    site: {
        name: 'StyleVogue',
        tagline: 'Your premier destination for fashion inspiration',
        url: 'https://stylevogue.com',
        email: 'info@stylevogue.com',
        phone: '+1 (555) 123-4567',
        address: '123 Fashion Avenue, New York, NY 10001'
    },
    
    // API Configuration
    api: {
        baseURL: 'https://api.stylevogue.com/v1',
        timeout: 10000,
        retryAttempts: 3,
        endpoints: {
            newsletter: '/newsletter/subscribe',
            contact: '/contact/submit',
            trends: '/trends',
            posts: '/posts',
            search: '/search'
        }
    },
    
    // Social Media Links
    social: {
        facebook: 'https://facebook.com/stylevogue',
        instagram: 'https://instagram.com/stylevogue',
        twitter: 'https://twitter.com/stylevogue',
        pinterest: 'https://pinterest.com/stylevogue',
        linkedin: 'https://linkedin.com/company/stylevogue',
        youtube: 'https://youtube.com/stylevogue'
    },
    
    // Feature Flags
    features: {
        newsletter: true,
        comments: true,
        sharing: true,
        search: true,
        darkMode: false,
        analytics: true,
        lazyLoading: true,
        animations: true,
        pushNotifications: false
    },
    
    // UI Configuration
    ui: {
        theme: {
            primaryColor: '#667eea',
            secondaryColor: '#764ba2',
            accentColor: '#ff6b6b',
            successColor: '#4CAF50',
            warningColor: '#ff9800',
            errorColor: '#f44336',
            infoColor: '#2196F3'
        },
        animation: {
            duration: 300,
            easing: 'ease',
            delayIncrement: 100
        },
        breakpoints: {
            mobile: 480,
            tablet: 768,
            desktop: 1024,
            large: 1200
        }
    },
    
    // Content Configuration
    content: {
        postsPerPage: 9,
        excerptLength: 150,
        trendingThreshold: 100,
        popularityDecay: 0.9,
        maxSearchResults: 20
    },
    
    // Analytics Configuration
    analytics: {
        googleAnalytics: 'GA-XXXXXXX-X',
        facebookPixel: 'XXXXXXXXX',
        hotjarId: 'XXXXXXX',
        trackingEvents: [
            'page_view',
            'post_read',
            'newsletter_subscribe',
            'form_submit',
            'search_query',
            'social_share'
        ]
    },
    
    // Performance Configuration
    performance: {
        lazyLoadOffset: 100,
        imageQuality: 85,
        cacheExpiry: 3600000, // 1 hour
        preloadImages: 3,
        maxConcurrentRequests: 5
    },
    
    // Form Configuration
    forms: {
        newsletter: {
            validation: {
                email: {
                    required: true,
                    pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/
                }
            },
            messages: {
                success: 'Thank you for subscribing!',
                error: 'Subscription failed. Please try again.',
                duplicate: 'You are already subscribed.'
            }
        },
        contact: {
            validation: {
                name: {
                    required: true,
                    minLength: 2,
                    maxLength: 100
                },
                email: {
                    required: true,
                    pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/
                },
                message: {
                    required: true,
                    minLength: 10,
                    maxLength: 1000
                }
            },
            messages: {
                success: 'Message sent successfully!',
                error: 'Failed to send message. Please try again.'
            },
            autoSave: true
        }
    },
    
    // Search Configuration
    search: {
        minQueryLength: 3,
        debounceDelay: 300,
        maxSuggestions: 5,
        categories: [
            'all',
            'trends',
            'style',
            'beauty',
            'accessories',
            'sustainable'
        ]
    },
    
    // Notification Configuration
    notifications: {
        duration: 5000,
        position: 'top-right',
        maxVisible: 3,
        showClose: true,
        autoHide: true,
        animations: true
    },
    
    // Security Configuration
    security: {
        csrfProtection: true,
        xssProtection: true,
        contentSecurityPolicy: true,
        rateLimiting: {
            enabled: true,
            maxRequests: 100,
            windowMs: 900000 // 15 minutes
        }
    }
};

// Environment-specific configurations
const ENVIRONMENTS = {
    development: {
        api: {
            baseURL: 'http://localhost:3000/api/v1',
            debug: true
        },
        features: {
            analytics: false,
            pushNotifications: false
        },
        performance: {
            cacheExpiry: 0 // No caching in development
        }
    },
    
    staging: {
        api: {
            baseURL: 'https://staging-api.stylevogue.com/v1',
            debug: true
        },
        analytics: {
            googleAnalytics: 'GA-STAGING-X'
        }
    },
    
    production: {
        api: {
            baseURL: 'https://api.stylevogue.com/v1',
            debug: false
        },
        features: {
            analytics: true,
            pushNotifications: true
        },
        security: {
            csrfProtection: true,
            xssProtection: true,
            contentSecurityPolicy: true
        }
    }
};

// Utility functions for configuration
class ConfigManager {
    constructor() {
        this.environment = this.detectEnvironment();
        this.config = this.mergeConfig();
    }
    
    detectEnvironment() {
        const hostname = window.location.hostname;
        
        if (hostname === 'localhost' || hostname === '127.0.0.1') {
            return 'development';
        } else if (hostname.includes('staging')) {
            return 'staging';
        } else {
            return 'production';
        }
    }
    
    mergeConfig() {
        const envConfig = ENVIRONMENTS[this.environment] || {};
        return this.deepMerge(CONFIG, envConfig);
    }
    
    deepMerge(target, source) {
        const result = { ...target };
        
        for (const key in source) {
            if (source[key] && typeof source[key] === 'object' && !Array.isArray(source[key])) {
                result[key] = this.deepMerge(target[key] || {}, source[key]);
            } else {
                result[key] = source[key];
            }
        }
        
        return result;
    }
    
    get(path, defaultValue = null) {
        const keys = path.split('.');
        let current = this.config;
        
        for (const key of keys) {
            if (current && typeof current === 'object' && key in current) {
                current = current[key];
            } else {
                return defaultValue;
            }
        }
        
        return current;
    }
    
    set(path, value) {
        const keys = path.split('.');
        let current = this.config;
        
        for (let i = 0; i < keys.length - 1; i++) {
            const key = keys[i];
            if (!current[key] || typeof current[key] !== 'object') {
                current[key] = {};
            }
            current = current[key];
        }
        
        current[keys[keys.length - 1]] = value;
    }
    
    isFeatureEnabled(feature) {
        return this.get(`features.${feature}`, false);
    }
    
    getThemeColor(color) {
        return this.get(`ui.theme.${color}`);
    }
    
    getApiEndpoint(endpoint) {
        const baseURL = this.get('api.baseURL');
        const path = this.get(`api.endpoints.${endpoint}`);
        return baseURL + path;
    }
    
    getSocialLink(platform) {
        return this.get(`social.${platform}`);
    }
    
    getBreakpoint(size) {
        return this.get(`ui.breakpoints.${size}`);
    }
    
    isDebugMode() {
        return this.get('api.debug', false);
    }
    
    getFormConfig(formName) {
        return this.get(`forms.${formName}`);
    }
    
    getValidationRules(formName, fieldName) {
        return this.get(`forms.${formName}.validation.${fieldName}`, {});
    }
    
    getFormMessage(formName, messageType) {
        return this.get(`forms.${formName}.messages.${messageType}`);
    }
}

// Create global config instance
const AppConfig = new ConfigManager();

// Export configuration for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { CONFIG, ENVIRONMENTS, AppConfig };
}

// Global utility functions using configuration
function logDebug(message, ...args) {
    if (AppConfig.isDebugMode()) {
        console.log(`[${AppConfig.get('site.name')}] ${message}`, ...args);
    }
}

function trackEvent(eventName, properties = {}) {
    if (AppConfig.isFeatureEnabled('analytics')) {
        // Track event with configured analytics service
        const trackingEvents = AppConfig.get('analytics.trackingEvents', []);
        
        if (trackingEvents.includes(eventName)) {
            logDebug(`Tracking event: ${eventName}`, properties);
            
            // Integration with analytics services would go here
            if (typeof gtag !== 'undefined') {
                gtag('event', eventName, properties);
            }
        }
    }
}

function getResponsiveBreakpoint() {
    const width = window.innerWidth;
    const breakpoints = AppConfig.get('ui.breakpoints');
    
    if (width <= breakpoints.mobile) return 'mobile';
    if (width <= breakpoints.tablet) return 'tablet';
    if (width <= breakpoints.desktop) return 'desktop';
    return 'large';
}

function formatApiUrl(endpoint, params = {}) {
    let url = AppConfig.getApiEndpoint(endpoint);
    
    // Replace URL parameters
    Object.keys(params).forEach(key => {
        url = url.replace(`:${key}`, params[key]);
    });
    
    return url;
}

function validateFormField(formName, fieldName, value) {
    const rules = AppConfig.getValidationRules(formName, fieldName);
    const errors = [];
    
    if (rules.required && !value.trim()) {
        errors.push(`${fieldName} is required`);
    }
    
    if (rules.minLength && value.length < rules.minLength) {
        errors.push(`${fieldName} must be at least ${rules.minLength} characters`);
    }
    
    if (rules.maxLength && value.length > rules.maxLength) {
        errors.push(`${fieldName} must be no more than ${rules.maxLength} characters`);
    }
    
    if (rules.pattern && !rules.pattern.test(value)) {
        errors.push(`${fieldName} format is invalid`);
    }
    
    return errors;
}

// CSS Custom Properties injection
function injectThemeVariables() {
    const theme = AppConfig.get('ui.theme');
    const root = document.documentElement;
    
    Object.keys(theme).forEach(key => {
        const cssVar = `--${key.replace(/([A-Z])/g, '-$1').toLowerCase()}`;
        root.style.setProperty(cssVar, theme[key]);
    });
}

// Initialize theme variables when DOM is loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', injectThemeVariables);
} else {
    injectThemeVariables();
}

// Performance monitoring
function measurePerformance(name, fn) {
    if (AppConfig.isDebugMode()) {
        const start = performance.now();
        const result = fn();
        const end = performance.now();
        logDebug(`Performance: ${name} took ${end - start}ms`);
        return result;
    }
    return fn();
}

// Error handling with configuration
function handleError(error, context = 'general') {
    logDebug(`Error in ${context}:`, error);
    
    if (AppConfig.isFeatureEnabled('analytics')) {
        trackEvent('error', {
            error_type: error.name,
            error_message: error.message,
            context: context
        });
    }
    
    // Show user-friendly error message
    if (typeof showNotification !== 'undefined') {
        const errorMessage = AppConfig.get(`errors.${context}`, 'An unexpected error occurred');
        showNotification(errorMessage, 'error');
    }
}

// Storage utilities with configuration
const Storage = {
    set(key, value, expiry = null) {
        const item = {
            value: value,
            timestamp: Date.now(),
            expiry: expiry || AppConfig.get('performance.cacheExpiry')
        };
        
        try {
            localStorage.setItem(`${AppConfig.get('site.name')}_${key}`, JSON.stringify(item));
        } catch (error) {
            handleError(error, 'storage');
        }
    },
    
    get(key, defaultValue = null) {
        try {
            const item = localStorage.getItem(`${AppConfig.get('site.name')}_${key}`);
            if (!item) return defaultValue;
            
            const parsed = JSON.parse(item);
            
            // Check expiry
            if (Date.now() - parsed.timestamp > parsed.expiry) {
                this.remove(key);
                return defaultValue;
            }
            
            return parsed.value;
        } catch (error) {
            handleError(error, 'storage');
            return defaultValue;
        }
    },
    
    remove(key) {
        try {
            localStorage.removeItem(`${AppConfig.get('site.name')}_${key}`);
        } catch (error) {
            handleError(error, 'storage');
        }
    },
    
    clear() {
        try {
            const prefix = `${AppConfig.get('site.name')}_`;
            Object.keys(localStorage).forEach(key => {
                if (key.startsWith(prefix)) {
                    localStorage.removeItem(key);
                }
            });
        } catch (error) {
            handleError(error, 'storage');
        }
    }
};

// Make configuration available globally
window.AppConfig = AppConfig;
window.Storage = Storage;
window.trackEvent = trackEvent;
window.logDebug = logDebug;
window.handleError = handleError;