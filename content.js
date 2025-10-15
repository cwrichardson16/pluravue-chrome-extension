// PluraVue Floating Button - Content Script
// Adds a floating button to the bottom right of web pages

(function() {
    'use strict';
    
    // Check if button already exists
    if (document.getElementById('pluravue-floating-button')) {
        return;
    }
    
    // Create floating button container
    const buttonContainer = document.createElement('div');
    buttonContainer.id = 'pluravue-floating-button';
    buttonContainer.className = 'pluravue-floating-container';
    
    // Create the floating logo
    const floatingButton = document.createElement('div');
    floatingButton.id = 'pluravue-btn';
    floatingButton.className = 'pluravue-floating-logo';
    floatingButton.innerHTML = `
        <img src="${chrome.runtime.getURL('icons/icon_128.png')}" alt="PluraVue" class="pluravue-logo-img">
    `;
    
    // Create the popup form
    const popupForm = document.createElement('div');
    popupForm.id = 'pluravue-popup';
    popupForm.className = 'pluravue-popup';
    popupForm.innerHTML = `
        <div class="pluravue-popup-header">
            <div class="pluravue-popup-logo">
                <img src="${chrome.runtime.getURL('icons/icon_48.png')}" alt="PluraVue" class="pluravue-header-logo">
                <span>PluraVue</span>
            </div>
            <button class="pluravue-close-btn" id="pluravue-close">×</button>
        </div>
        <div class="pluravue-popup-content">
            <!-- Login Screen -->
            <div id="pluravue-login-screen" class="pluravue-login-screen">
                <div class="pluravue-login-content">
                    <div class="pluravue-login-header">
                        <h2>Welcome to PluraVue</h2>
                        <p>Please log in to send faxes</p>
                    </div>
                    <form id="pluravue-login-form">
                        <div class="pluravue-form-group">
                            <label for="pluravue-email">Email Address</label>
                            <input type="email" id="pluravue-email" name="email" placeholder="Enter your email" required>
                        </div>
                        <div class="pluravue-form-group">
                            <label for="pluravue-password">Password</label>
                            <input type="password" id="pluravue-password" name="password" placeholder="Enter your password" required>
                        </div>
                        <div class="pluravue-form-actions">
                            <button type="submit" class="pluravue-login-btn">
                                <span class="btn-text">Log In</span>
                                <span class="btn-loading" style="display: none;">Logging in...</span>
                            </button>
                        </div>
                    </form>
                    <div class="pluravue-login-footer">
                        <p class="pluravue-test-credentials">
                            <strong>Test Credentials:</strong><br>
                            Email: test@example.com<br>
                            Password: password123
                        </p>
                    </div>
                    <div id="pluravue-login-status" class="pluravue-status" style="display: none;"></div>
                </div>
            </div>
            
            <!-- Fax Form Screen (hidden initially) -->
            <div id="pluravue-fax-screen" class="pluravue-fax-screen" style="display: none;">
                <div class="pluravue-user-info">
                    <span id="pluravue-user-email"></span>
                    <button id="pluravue-logout-btn" class="pluravue-logout-btn">Logout</button>
                </div>
                <form id="pluravue-form">
                    <div class="pluravue-form-section">
                        <h3>Patient Information</h3>
                        <div class="pluravue-form-row">
                            <div class="pluravue-form-group">
                                <label for="pluravue-patient-name">Patient Name *</label>
                                <input type="text" id="pluravue-patient-name" name="patientName" required>
                            </div>
                            <div class="pluravue-form-group">
                                <label for="pluravue-dob">Date of Birth *</label>
                                <input type="date" id="pluravue-dob" name="dateOfBirth" required>
                            </div>
                        </div>
                    </div>
                    
                    <div class="pluravue-form-section">
                        <h3>Provider & Specialist</h3>
                        <div class="pluravue-form-row">
                            <div class="pluravue-form-group">
                                <label for="pluravue-provider">Provider Name *</label>
                                <input type="text" id="pluravue-provider" name="providerName" required>
                            </div>
                            <div class="pluravue-form-group">
                                <label for="pluravue-specialist">Specialist Name *</label>
                                <input type="text" id="pluravue-specialist" name="specialistName" required>
                            </div>
                        </div>
                        <div class="pluravue-form-group">
                            <label for="pluravue-fax">Specialist Fax Number *</label>
                            <input type="tel" id="pluravue-fax" name="specialistFax" placeholder="(555) 123-4567" required>
                        </div>
                    </div>
                    
                    <div class="pluravue-form-section">
                        <h3>Treatment Information</h3>
                        <div class="pluravue-form-row">
                            <div class="pluravue-form-group">
                                <label for="pluravue-treatment-date">Treatment Date *</label>
                                <input type="date" id="pluravue-treatment-date" name="treatmentDate" required>
                            </div>
                            <div class="pluravue-form-group">
                                <label for="pluravue-urgency">Urgency *</label>
                                <select id="pluravue-urgency" name="urgency" required>
                                    <option value="">Select urgency...</option>
                                    <option value="Routine">Routine</option>
                                    <option value="Urgent">Urgent</option>
                                    <option value="Stat">Stat</option>
                                </select>
                            </div>
                        </div>
                        <div class="pluravue-form-group">
                            <label for="pluravue-report-type">Report Type *</label>
                            <select id="pluravue-report-type" name="reportType" required>
                                <option value="">Select report type...</option>
                                <option value="Consultation">Consultation</option>
                                <option value="Follow-up">Follow-up</option>
                                <option value="Procedure">Procedure</option>
                                <option value="Lab Results">Lab Results</option>
                                <option value="Imaging">Imaging</option>
                                <option value="Pathology">Pathology</option>
                                <option value="Other">Other</option>
                            </select>
                            <div id="pluravue-custom-report-type" class="pluravue-custom-field" style="display: none;">
                                <label for="pluravue-custom-report-input">Custom Report Type *</label>
                                <input type="text" id="pluravue-custom-report-input" name="customReportType" placeholder="Enter custom report type...">
                            </div>
                        </div>
                    </div>
                    
                    <div class="pluravue-form-section">
                        <h3>Additional Notes</h3>
                        <div class="pluravue-form-group">
                            <label for="pluravue-notes">Notes (Optional)</label>
                            <textarea id="pluravue-notes" name="notes" rows="3" placeholder="Additional information..."></textarea>
                        </div>
                    </div>
                    
                    <div class="pluravue-form-actions">
                        <button type="submit" class="pluravue-send-btn">
                            <span class="btn-text">Send Fax</span>
                            <span class="btn-loading" style="display: none;">Sending...</span>
                        </button>
                    </div>
                </form>
                
                <div id="pluravue-status" class="pluravue-status" style="display: none;"></div>
            </div>
        </div>
    `;
    
    // Add elements to page
    buttonContainer.appendChild(floatingButton);
    buttonContainer.appendChild(popupForm);
    document.body.appendChild(buttonContainer);
    
    // Make the popup draggable with smooth performance
    let isDragging = false;
    let startX, startY, initialX, initialY;

    const popupHeader = popupForm.querySelector('.pluravue-popup-header');
    
    popupHeader.addEventListener('mousedown', dragStart);
    document.addEventListener('mousemove', drag);
    document.addEventListener('mouseup', dragEnd);

    function dragStart(e) {
        if (e.target.classList.contains('pluravue-close-btn')) return;
        
        isDragging = true;
        startX = e.clientX;
        startY = e.clientY;
        
        // Get current transform values
        const transform = popupForm.style.transform;
        const matches = transform.match(/translate\(([^,]+),\s*([^)]+)\)/);
        initialX = matches ? parseFloat(matches[1]) : 0;
        initialY = matches ? parseFloat(matches[2]) : 0;
        
        // Add smooth dragging class
        popupForm.classList.add('pluravue-dragging');
        
        e.preventDefault();
    }

    function drag(e) {
        if (!isDragging) return;
        
        e.preventDefault();
        
        const deltaX = e.clientX - startX;
        const deltaY = e.clientY - startY;
        
        const newX = initialX + deltaX;
        const newY = initialY + deltaY;
        
        popupForm.style.transform = `translate(${newX}px, ${newY}px)`;
    }

    function dragEnd(e) {
        if (!isDragging) return;
        
        isDragging = false;
        popupForm.classList.remove('pluravue-dragging');
    }

    // Authentication state management
    let isLoggedIn = false;
    let userEmail = '';
    
    // Check login status when popup opens
    async function checkLoginStatus() {
        try {
            const response = await chrome.runtime.sendMessage({ action: 'checkLoginStatus' });
            isLoggedIn = response.loggedIn;
            
            if (isLoggedIn) {
                showFaxScreen();
            } else {
                showLoginScreen();
            }
        } catch (error) {
            console.error('Error checking login status:', error);
            showLoginScreen();
        }
    }
    
    // Show login screen
    function showLoginScreen() {
        document.getElementById('pluravue-login-screen').style.display = 'block';
        document.getElementById('pluravue-fax-screen').style.display = 'none';
    }
    
    // Show fax screen
    function showFaxScreen() {
        document.getElementById('pluravue-login-screen').style.display = 'none';
        document.getElementById('pluravue-fax-screen').style.display = 'block';
        document.getElementById('pluravue-user-email').textContent = userEmail;
    }
    
    // Event listeners
    floatingButton.addEventListener('click', function() {
        popupForm.classList.toggle('pluravue-popup-open');
        // Reset position when opening
        if (popupForm.classList.contains('pluravue-popup-open')) {
            popupForm.style.transform = 'translate(0, 0)';
            checkLoginStatus(); // Check login status when opening
        }
    });
    
    document.getElementById('pluravue-close').addEventListener('click', function() {
        popupForm.classList.remove('pluravue-popup-open');
    });
    
    // Close popup when clicking outside
    document.addEventListener('click', function(e) {
        if (!buttonContainer.contains(e.target)) {
            popupForm.classList.remove('pluravue-popup-open');
        }
    });
    
    // Login form submission
    document.getElementById('pluravue-login-form').addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const formData = new FormData(e.target);
        const email = formData.get('email');
        const password = formData.get('password');
        
        // Show loading state
        const submitBtn = e.target.querySelector('.pluravue-login-btn');
        const btnText = submitBtn.querySelector('.btn-text');
        const btnLoading = submitBtn.querySelector('.btn-loading');
        
        submitBtn.disabled = true;
        btnText.style.display = 'none';
        btnLoading.style.display = 'inline';
        
        try {
            // Mock login validation
            await new Promise(resolve => setTimeout(resolve, 1000));
            
            if (email === 'test@example.com' && password === 'password123') {
                // Login successful
                userEmail = email;
                isLoggedIn = true;
                
                // Notify background script
                await chrome.runtime.sendMessage({ action: 'login' });
                
                // Show fax screen
                showFaxScreen();
                
                showStatus('Login successful!', 'success');
            } else {
                showStatus('Invalid email or password. Please try again.', 'error');
            }
        } catch (error) {
            showStatus(`Login error: ${error.message}`, 'error');
        } finally {
            submitBtn.disabled = false;
            btnText.style.display = 'inline';
            btnLoading.style.display = 'none';
        }
    });
    
    // Logout functionality
    document.getElementById('pluravue-logout-btn').addEventListener('click', async function() {
        try {
            // Notify background script
            await chrome.runtime.sendMessage({ action: 'logout' });
            
            // Reset state
            isLoggedIn = false;
            userEmail = '';
            
            // Show login screen
            showLoginScreen();
            
            // Clear form
            document.getElementById('pluravue-login-form').reset();
            
            showStatus('Logged out successfully', 'success');
        } catch (error) {
            showStatus(`Logout error: ${error.message}`, 'error');
        }
    });
    
    // Form submission
    document.getElementById('pluravue-form').addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const formData = new FormData(e.target);
        const data = Object.fromEntries(formData.entries());
        
        // Show loading state
        const submitBtn = e.target.querySelector('.pluravue-send-btn');
        const btnText = submitBtn.querySelector('.btn-text');
        const btnLoading = submitBtn.querySelector('.btn-loading');
        
        submitBtn.disabled = true;
        btnText.style.display = 'none';
        btnLoading.style.display = 'inline';
        
        try {
            // Handle custom report type
            if (data.reportType === 'Other' && data.customReportType) {
                data.reportType = data.customReportType;
            }
            
            console.log('PluraVue: Sending fax data:', data);
            
            // Send to background script
            const response = await chrome.runtime.sendMessage({
                action: 'sendFax',
                data: data
            });
            
            console.log('PluraVue: Received response from background:', response);
            
            if (response.success) {
                showStatus('Fax sent successfully!', 'success');
                e.target.reset();
                // Keep popup open longer so user can see success message
                setTimeout(() => {
                    popupForm.classList.remove('pluravue-popup-open');
                }, 5000);
            } else {
                showStatus(`Error: ${response.error || 'Failed to send fax'}`, 'error');
            }
        } catch (error) {
            showStatus(`Error: ${error.message || 'Failed to send fax'}`, 'error');
        } finally {
            submitBtn.disabled = false;
            btnText.style.display = 'inline';
            btnLoading.style.display = 'none';
        }
    });
    
    // Format fax number
    document.getElementById('pluravue-fax').addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length >= 6) {
            value = `(${value.slice(0, 3)}) ${value.slice(3, 6)}-${value.slice(6, 10)}`;
        } else if (value.length >= 3) {
            value = `(${value.slice(0, 3)}) ${value.slice(3)}`;
        }
        e.target.value = value;
    });
    
    // Handle custom report type field
    const reportTypeSelect = document.getElementById('pluravue-report-type');
    const customReportField = document.getElementById('pluravue-custom-report-type');
    const customReportInput = document.getElementById('pluravue-custom-report-input');
    
    reportTypeSelect.addEventListener('change', function(e) {
        if (e.target.value === 'Other') {
            customReportField.style.display = 'block';
            customReportInput.required = true;
            customReportInput.focus();
        } else {
            customReportField.style.display = 'none';
            customReportInput.required = false;
            customReportInput.value = '';
        }
    });
    
    function showStatus(message, type) {
        // Create toast notification outside the popup
        const toast = document.createElement('div');
        toast.className = `pluravue-toast pluravue-toast-${type}`;
        toast.textContent = message;
        
        // Add toast to page
        document.body.appendChild(toast);
        
        // Show toast with animation
        setTimeout(() => {
            toast.classList.add('pluravue-toast-show');
        }, 100);
        
        // Auto-hide after delay
        const hideDelay = type === 'success' ? 4000 : 6000;
        setTimeout(() => {
            toast.classList.remove('pluravue-toast-show');
            setTimeout(() => {
                if (toast.parentNode) {
                    toast.parentNode.removeChild(toast);
                }
            }, 300);
        }, hideDelay);
        
        // Also show in popup status for reference
        const status = document.getElementById('pluravue-status');
        status.textContent = message;
        status.className = `pluravue-status pluravue-status-${type}`;
        status.style.display = 'block';
        
        if (type === 'success') {
            setTimeout(() => {
                status.style.display = 'none';
            }, 5000);
        }
    }
    
})();