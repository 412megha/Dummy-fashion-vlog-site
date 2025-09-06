// ===== CONTACT PAGE JAVASCRIPT =====

document.addEventListener('DOMContentLoaded', function() {
    initializeContactPage();
});

// ===== CONTACT PAGE INITIALIZATION =====
function initializeContactPage() {
    setupContactForm();
    setupFAQAccordion();
    setupTeamInteractions();
    setupMapInteractions();
    initializeFormValidation();
}

// ===== CONTACT FORM FUNCTIONALITY =====
function setupContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', handleFormSubmission);
        
        // Add real-time validation
        const formInputs = contactForm.querySelectorAll('input, textarea, select');
        formInputs.forEach(input => {
            input.addEventListener('blur', validateField);
            input.addEventListener('input', clearFieldError);
        });
        
        // Character counter for message textarea
        const messageField = document.getElementById('message');
        if (messageField) {
            setupCharacterCounter(messageField);
        }
    }
}

function handleFormSubmission(e) {
    e.preventDefault();
    
    const form = e.target;
    const submitBtn = form.querySelector('.submit-btn');
    const originalBtnText = submitBtn.innerHTML;
    
    // Validate all fields
    if (!validateForm(form)) {
        showNotification('Please fix the errors and try again', 'error');
        return;
    }
    
    // Show loading state
    submitBtn.innerHTML = '<span class="loading"></span> Sending...';
    submitBtn.disabled = true;
    
    // Collect form data
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());
    
    // Simulate form submission
    simulateFormSubmission(data)
        .then(response => {
            showNotification('Message sent successfully! We\'ll get back to you soon.', 'success');
            form.reset();
            
            // Send confirmation email (simulated)
            sendConfirmationEmail(data.email);
        })
        .catch(error => {
            showNotification('Failed to send message. Please try again.', 'error');
            console.error('Form submission error:', error);
        })
        .finally(() => {
            submitBtn.innerHTML = originalBtnText;
            submitBtn.disabled = false;
        });
}

function simulateFormSubmission(data) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            // Simulate random success/failure for demo
            if (Math.random() > 0.1) { // 90% success rate
                resolve({ status: 'success', message: 'Form submitted successfully' });
            } else {
                reject(new Error('Simulated network error'));
            }
        }, 2000);
    });
}

function sendConfirmationEmail(email) {
    // Simulate sending confirmation email
    setTimeout(() => {
        showNotification(`Confirmation email sent to ${email}`, 'info');
    }, 3000);
}

// ===== FORM VALIDATION =====
function validateForm(form) {
    let isValid = true;
    const requiredFields = form.querySelectorAll('[required]');
    
    requiredFields.forEach(field => {
        if (!validateField({ target: field })) {
            isValid = false;
        }
    });
    
    return isValid;
}

function validateField(e) {
    const field = e.target;
    const value = field.value.trim();
    const fieldType = field.type;
    const fieldName = field.name;
    
    // Clear previous errors
    clearFieldError({ target: field });
    
    let isValid = true;
    let errorMessage = '';
    
    // Required field validation
    if (field.hasAttribute('required') && !value) {
        errorMessage = `${getFieldLabel(field)} is required`;
        isValid = false;
    } else {
        // Type-specific validation
        switch (fieldType) {
            case 'email':
                if (value && !isValidEmail(value)) {
                    errorMessage = 'Please enter a valid email address';
                    isValid = false;
                }
                break;
            case 'tel':
                if (value && !isValidPhone(value)) {
                    errorMessage = 'Please enter a valid phone number';
                    isValid = false;
                }
                break;
        }
        
        // Field-specific validation
        if (fieldName === 'message' && value && value.length < 10) {
            errorMessage = 'Message must be at least 10 characters long';
            isValid = false;
        }
    }
    
    if (!isValid) {
        showFieldError(field, errorMessage);
    }
    
    return isValid;
}

function clearFieldError(e) {
    const field = e.target;
    const errorElement = field.parentNode.querySelector('.field-error');
    
    if (errorElement) {
        errorElement.remove();
    }
    
    field.classList.remove('error');
}

function showFieldError(field, message) {
    field.classList.add('error');
    
    const errorElement = document.createElement('div');
    errorElement.className = 'field-error';
    errorElement.textContent = message;
    
    field.parentNode.appendChild(errorElement);
}

function getFieldLabel(field) {
    const label = field.parentNode.querySelector('label');
    return label ? label.textContent.replace('*', '').trim() : field.name;
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function isValidPhone(phone) {
    const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
    return phoneRegex.test(phone.replace(/\D/g, ''));
}

// ===== CHARACTER COUNTER =====
function setupCharacterCounter(textarea) {
    const maxLength = 1000;
    textarea.setAttribute('maxlength', maxLength);
    
    const counter = document.createElement('div');
    counter.className = 'character-counter';
    counter.innerHTML = `<span class="current">0</span> / ${maxLength} characters`;
    
    textarea.parentNode.appendChild(counter);
    
    textarea.addEventListener('input', function() {
        const currentLength = this.value.length;
        const currentSpan = counter.querySelector('.current');
        currentSpan.textContent = currentLength;
        
        // Color coding based on usage
        if (currentLength > maxLength * 0.9) {
            counter.classList.add('warning');
        } else {
            counter.classList.remove('warning');
        }
    });
}

// ===== FAQ ACCORDION =====
function setupFAQAccordion() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');
        const icon = question.querySelector('i');
        
        question.addEventListener('click', function() {
            const isActive = item.classList.contains('active');
            
            // Close all other FAQ items
            faqItems.forEach(otherItem => {
                otherItem.classList.remove('active');
                const otherIcon = otherItem.querySelector('.faq-question i');
                otherIcon.classList.remove('fa-minus');
                otherIcon.classList.add('fa-plus');
            });
            
            // Toggle current item
            if (!isActive) {
                item.classList.add('active');
                icon.classList.remove('fa-plus');
                icon.classList.add('fa-minus');
                
                // Smooth animation
                answer.style.maxHeight = answer.scrollHeight + 'px';
            } else {
                answer.style.maxHeight = '0';
            }
        });
        
        // Initialize closed state
        answer.style.maxHeight = '0';
    });
}

// ===== TEAM INTERACTIONS =====
function setupTeamInteractions() {
    const teamMembers = document.querySelectorAll('.team-member');
    
    teamMembers.forEach(member => {
        member.addEventListener('click', function() {
            const name = this.querySelector('h4').textContent;
            const role = this.querySelector('.member-role').textContent;
            const email = this.querySelector('.member-email').textContent;
            
            showTeamMemberModal(name, role, email);
        });
        
        // Email link functionality
        const emailLink = member.querySelector('.member-email');
        if (emailLink) {
            emailLink.addEventListener('click', function(e) {
                e.stopPropagation();
                const email = this.textContent;
                window.location.href = `mailto:${email}`;
            });
        }
    });
}

function showTeamMemberModal(name, role, email) {
    const modal = createTeamModal(name, role, email);
    document.body.appendChild(modal);
    
    setTimeout(() => {
        modal.classList.add('active');
    }, 10);
}

function createTeamModal(name, role, email) {
    const modal = document.createElement('div');
    modal.className = 'team-modal';
    modal.innerHTML = `
        <div class="modal-overlay"></div>
        <div class="modal-content">
            <button class="modal-close">&times;</button>
            <div class="team-modal-header">
                <div class="member-avatar-large">
                    <i class="fas fa-user"></i>
                </div>
                <h2>${name}</h2>
                <p class="role">${role}</p>
            </div>
            <div class="team-modal-body">
                <div class="contact-member">
                    <h3>Get in Touch</h3>
                    <p>Feel free to reach out directly for specific inquiries related to ${role.toLowerCase()}.</p>
                    <a href="mailto:${email}" class="email-btn">
                        <i class="fas fa-envelope"></i>
                        Send Email
                    </a>
                </div>
                <div class="member-expertise">
                    <h3>Expertise</h3>
                    <ul class="expertise-list">
                        ${getExpertiseList(role)}
                    </ul>
                </div>
            </div>
        </div>
    `;
    
    // Modal functionality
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

function getExpertiseList(role) {
    const expertise = {
        'Editor-in-Chief': [
            'Content Strategy',
            'Editorial Direction',
            'Fashion Journalism',
            'Brand Partnerships'
        ],
        'Creative Director': [
            'Visual Design',
            'Brand Identity',
            'Creative Campaigns',
            'Art Direction'
        ],
        'Fashion Photographer': [
            'Fashion Photography',
            'Portrait Photography',
            'Studio Lighting',
            'Post-Production'
        ]
    };
    
    const skills = expertise[role] || ['Fashion Industry Expert'];
    return skills.map(skill => `<li>${skill}</li>`).join('');
}

// ===== MAP INTERACTIONS =====
function setupMapInteractions() {
    const directionsBtn = document.querySelector('.directions-btn');
    const mapPlaceholder = document.querySelector('.map-placeholder');
    
    if (directionsBtn) {
        directionsBtn.addEventListener('click', function() {
            const address = '123 Fashion Avenue, New York, NY 10001';
            const mapUrl = `https://www.google.com/maps/search/${encodeURIComponent(address)}`;
            
            showNotification('Opening directions in a new tab...', 'info');
            
            setTimeout(() => {
                window.open(mapUrl, '_blank');
            }, 1000);
        });
    }
    
    if (mapPlaceholder) {
        mapPlaceholder.addEventListener('click', function() {
            this.classList.add('expanded');
            showNotification('Interactive map would load here in a real application', 'info');
        });
    }
}

// ===== FORM AUTO-SAVE =====
function initializeFormAutoSave() {
    const form = document.getElementById('contactForm');
    if (!form) return;
    
    const formFields = form.querySelectorAll('input, textarea, select');
    const STORAGE_KEY = 'contact_form_draft';
    
    // Load saved data
    loadFormData(formFields);
    
    // Save data on input
    formFields.forEach(field => {
        field.addEventListener('input', debounce(() => {
            saveFormData(formFields);
        }, 1000));
    });
    
    // Clear saved data on successful submission
    form.addEventListener('submit', () => {
        clearSavedFormData();
    });
}

function saveFormData(fields) {
    const data = {};
    fields.forEach(field => {
        if (field.type === 'checkbox') {
            data[field.name] = field.checked;
        } else {
            data[field.name] = field.value;
        }
    });
    
    localStorage.setItem('contact_form_draft', JSON.stringify(data));
}

function loadFormData(fields) {
    try {
        const savedData = localStorage.getItem('contact_form_draft');
        if (savedData) {
            const data = JSON.parse(savedData);
            
            fields.forEach(field => {
                if (data[field.name] !== undefined) {
                    if (field.type === 'checkbox') {
                        field.checked = data[field.name];
                    } else {
                        field.value = data[field.name];
                    }
                }
            });
            
            showNotification('Draft restored from previous session', 'info');
        }
    } catch (error) {
        console.error('Error loading form data:', error);
    }
}

function clearSavedFormData() {
    localStorage.removeItem('contact_form_draft');
}

// ===== ENHANCED FORM VALIDATION =====
function initializeFormValidation() {
    const form = document.getElementById('contactForm');
    if (!form) return;
    
    // Add custom validation messages
    const validationMessages = {
        name: {
            required: 'Please enter your full name',
            minLength: 'Name must be at least 2 characters long'
        },
        email: {
            required: 'Email address is required',
            invalid: 'Please enter a valid email address'
        },
        subject: {
            required: 'Please select a subject'
        },
        message: {
            required: 'Please enter your message',
            minLength: 'Message must be at least 10 characters long'
        }
    };
    
    // Enhanced validation logic
    Object.keys(validationMessages).forEach(fieldName => {
        const field = form.querySelector(`[name="${fieldName}"]`);
        if (field) {
            field.setAttribute('data-validation', JSON.stringify(validationMessages[fieldName]));
        }
    });
}

// ===== UTILITY FUNCTIONS =====
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// ===== CONTACT PAGE STYLES =====
const contactPageStyles = `
    .field-error {
        color: #dc3545;
        font-size: 0.875rem;
        margin-top: 0.25rem;
        display: block;
    }
    
    .form-group input.error,
    .form-group textarea.error,
    .form-group select.error {
        border-color: #dc3545;
        box-shadow: 0 0 0 3px rgba(220, 53, 69, 0.1);
    }
    
    .character-counter {
        font-size: 0.8rem;
        color: #666;
        text-align: right;
        margin-top: 0.25rem;
    }
    
    .character-counter.warning {
        color: #ff6b6b;
    }
    
    .checkbox-label {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        cursor: pointer;
        font-size: 0.9rem;
    }
    
    .checkbox-label input[type="checkbox"] {
        width: auto;
        margin: 0;
    }
    
    .faq-item {
        background: white;
        border-radius: 10px;
        margin-bottom: 1rem;
        box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        overflow: hidden;
    }
    
    .faq-question {
        padding: 1.5rem;
        cursor: pointer;
        display: flex;
        justify-content: space-between;
        align-items: center;
        transition: background 0.3s ease;
    }
    
    .faq-question:hover {
        background: #f8f9fa;
    }
    
    .faq-question h4 {
        margin: 0;
        color: #333;
    }
    
    .faq-question i {
        color: #667eea;
        transition: transform 0.3s ease;
    }
    
    .faq-answer {
        padding: 0 1.5rem;
        overflow: hidden;
        transition: max-height 0.3s ease, padding 0.3s ease;
    }
    
    .faq-item.active .faq-answer {
        padding: 0 1.5rem 1.5rem;
    }
    
    .faq-section {
        padding: 4rem 0;
        background: #f8f9fa;
    }
    
    .faq-grid {
        max-width: 800px;
        margin: 0 auto;
    }
    
    .map-section {
        padding: 4rem 0;
        background: white;
    }
    
    .map-container {
        display: grid;
        grid-template-columns: 2fr 1fr;
        gap: 3rem;
        margin-top: 3rem;
    }
    
    .map-placeholder {
        background: linear-gradient(135deg, #667eea, #764ba2);
        color: white;
        padding: 4rem;
        border-radius: 20px;
        text-align: center;
        cursor: pointer;
        transition: all 0.3s ease;
        position: relative;
        overflow: hidden;
    }
    
    .map-placeholder::before {
        content: '';
        position: absolute;
        top: 0;
        left: -100%;
        width: 100%;
        height: 100%;
        background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
        transition: 0.5s;
    }
    
    .map-placeholder:hover::before {
        left: 100%;
    }
    
    .map-placeholder:hover {
        transform: scale(1.02);
    }
    
    .map-placeholder i {
        font-size: 4rem;
        margin-bottom: 1rem;
    }
    
    .map-placeholder h3 {
        margin-bottom: 0.5rem;
    }
    
    .directions-btn {
        background: rgba(255,255,255,0.2);
        color: white;
        border: 2px solid white;
        padding: 0.8rem 1.5rem;
        border-radius: 25px;
        cursor: pointer;
        font-weight: 600;
        margin-top: 1rem;
        transition: all 0.3s ease;
    }
    
    .directions-btn:hover {
        background: white;
        color: #667eea;
    }
    
    .location-details {
        background: #f8f9fa;
        padding: 2rem;
        border-radius: 20px;
    }
    
    .location-details h4 {
        margin-bottom: 1.5rem;
        color: #333;
    }
    
    .location-details ul {
        list-style: none;
        padding: 0;
        margin-bottom: 1.5rem;
    }
    
    .location-details li {
        display: flex;
        align-items: center;
        gap: 0.8rem;
        margin-bottom: 0.8rem;
        padding: 0.5rem 0;
    }
    
    .location-details i {
        color: #667eea;
        width: 20px;
    }
    
    .visit-note {
        font-style: italic;
        color: #666;
        font-size: 0.9rem;
    }
    
    .team-contact-section {
        padding: 4rem 0;
        background: #f8f9fa;
    }
    
    .team-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
        gap: 2rem;
        margin-top: 3rem;
    }
    
    .team-member {
        background: white;
        padding: 2rem;
        border-radius: 20px;
        text-align: center;
        cursor: pointer;
        transition: all 0.3s ease;
        box-shadow: 0 5px 20px rgba(0,0,0,0.1);
    }
    
    .team-member:hover {
        transform: translateY(-5px);
        box-shadow: 0 10px 30px rgba(0,0,0,0.15);
    }
    
    .member-avatar {
        width: 80px;
        height: 80px;
        background: linear-gradient(135deg, #667eea, #764ba2);
        color: white;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 2rem;
        margin: 0 auto 1rem;
    }
    
    .team-member h4 {
        color: #333;
        margin-bottom: 0.5rem;
    }
    
    .member-role {
        color: #667eea;
        font-weight: 600;
        margin-bottom: 0.5rem;
    }
    
    .member-email {
        color: #666;
        font-size: 0.9rem;
        margin-bottom: 1rem;
        cursor: pointer;
    }
    
    .member-email:hover {
        color: #667eea;
    }
    
    .member-social {
        display: flex;
        justify-content: center;
        gap: 0.5rem;
    }
    
    .member-social a {
        width: 30px;
        height: 30px;
        background: #f8f9fa;
        color: #667eea;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: all 0.3s ease;
    }
    
    .member-social a:hover {
        background: #667eea;
        color: white;
    }
    
    .social-contact {
        margin-top: 2rem;
        padding-top: 2rem;
        border-top: 1px solid #e9ecef;
    }
    
    .social-contact h4 {
        margin-bottom: 1rem;
        color: #333;
    }
    
    @media (max-width: 768px) {
        .map-container {
            grid-template-columns: 1fr;
        }
        
        .team-grid {
            grid-template-columns: 1fr;
        }
    }
`;

// Inject styles
const contactStyleSheet = document.createElement('style');
contactStyleSheet.textContent = contactPageStyles;
document.head.appendChild(contactStyleSheet);

// Initialize auto-save after DOM is loaded
setTimeout(initializeFormAutoSave, 1000);