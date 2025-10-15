// PluraVue Fax Integration - Background Script
// Handles API communication with PluraVue backend

// Configuration - PluraVue API Integration
const PLURAVUE_API_BASE_URL = 'https://your-cloudfront-domain.cloudfront.net';
const PLURAVUE_API_ENDPOINT = '/api/extension/faxes';

// Simple authentication state management
async function isUserLoggedIn() {
    const { pluravueUserLoggedIn } = await chrome.storage.local.get(['pluravueUserLoggedIn']);
    return !!pluravueUserLoggedIn;
}

async function setUserLoggedIn(loggedIn) {
    await chrome.storage.local.set({ pluravueUserLoggedIn: loggedIn });
}

// Listen for messages from content script
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    console.log('PluraVue Background: Received message:', request);
    
    if (request.action === 'sendFax') {
        console.log('PluraVue Background: Processing fax request...');
        
        handleFaxRequest(request.data)
            .then(response => {
                console.log('PluraVue Background: Fax request completed:', response);
                sendResponse(response);
            })
            .catch(error => {
                console.error('PluraVue Background: Error processing fax request:', error);
                sendResponse({
                    success: false,
                    error: error.message || 'Failed to send fax'
                });
            });
        
        // Return true to indicate we will send a response asynchronously
        return true;
    }
    
    if (request.action === 'checkLoginStatus') {
        console.log('PluraVue Background: Checking login status...');
        isUserLoggedIn().then(loggedIn => {
            sendResponse({ loggedIn });
        });
        return true;
    }
    
    if (request.action === 'login') {
        console.log('PluraVue Background: User logged in');
        setUserLoggedIn(true).then(() => {
            sendResponse({ success: true });
        });
        return true;
    }
    
    if (request.action === 'logout') {
        console.log('PluraVue Background: User logged out');
        setUserLoggedIn(false).then(() => {
            sendResponse({ success: true });
        });
        return true;
    }
});

// Handle fax sending request
async function handleFaxRequest(data) {
    try {
        console.log('PluraVue Background: Validating fax data...');
        
        // Validate required data
        if (!validateFaxData(data)) {
            console.error('PluraVue Background: Validation failed');
            throw new Error('Invalid or missing required data');
        }
        
        console.log('PluraVue Background: Data validation passed');
        
        // Prepare API request
        const apiData = prepareApiData(data);
        console.log('PluraVue Background: Prepared API data:', apiData);
        
        // Send to PluraVue API
        console.log('PluraVue Background: Sending to mock API...');
        const response = await sendToPluraVueAPI(apiData);
        console.log('PluraVue Background: API response received:', response);
        
        return {
            success: true,
            data: response
        };
        
    } catch (error) {
        console.error('PluraVue Background: Error handling fax request:', error);
        return {
            success: false,
            error: error.message || 'Failed to send fax'
        };
    }
}

// Validate fax data
function validateFaxData(data) {
    const requiredFields = [
        'patientName',
        'dateOfBirth',
        'providerName',
        'specialistName',
        'specialistFax',
        'treatmentDate',
        'reportType',
        'urgency'
    ];
    
    for (const field of requiredFields) {
        if (!data[field] || data[field].trim() === '') {
            console.error(`Missing required field: ${field}`);
            return false;
        }
    }
    
    // Validate fax number format
    const faxRegex = /^\(\d{3}\)\s\d{3}-\d{4}$/;
    if (!faxRegex.test(data.specialistFax)) {
        console.error('Invalid fax number format');
        return false;
    }
    
    // Validate dates
    const dob = new Date(data.dateOfBirth);
    const treatmentDate = new Date(data.treatmentDate);
    const today = new Date();
    
    if (isNaN(dob.getTime()) || dob > today) {
        console.error('Invalid date of birth');
        return false;
    }
    
    if (isNaN(treatmentDate.getTime()) || treatmentDate > today) {
        console.error('Invalid treatment date');
        return false;
    }
    
    return true;
}

// Prepare data for API
function prepareApiData(data) {
    return {
        patient: {
            name: data.patientName.trim(),
            dateOfBirth: data.dateOfBirth
        },
        referringProvider: {
            name: data.providerName.trim()
        },
        specialist: {
            name: data.specialistName.trim(),
            faxNumber: data.specialistFax
        },
        treatment: {
            date: data.treatmentDate,
            reportType: data.reportType,
            urgency: data.urgency
        },
        notes: data.notes ? data.notes.trim() : '',
        timestamp: new Date().toISOString(),
        source: 'chrome_extension'
    };
}

// Mock API call for testing (replace with real API later)
async function sendToPluraVueAPI(data) {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Mock successful response
    return {
        success: true,
        requestId: 'mock-' + Date.now(),
        message: 'Fax request received successfully',
        timestamp: new Date().toISOString()
    };
}


// Handle extension installation/update
chrome.runtime.onInstalled.addListener((details) => {
    if (details.reason === 'install') {
        console.log('PluraVue Fax Extension installed');
        
        // Set default badge text
        chrome.action.setBadgeText({
            text: ''
        });
        
        chrome.action.setBadgeBackgroundColor({
            color: '#667eea'
        });
    } else if (details.reason === 'update') {
        console.log('PluraVue Fax Extension updated');
    }
});

// Handle extension startup
chrome.runtime.onStartup.addListener(() => {
    console.log('PluraVue Fax Extension started');
});

// Error handling for uncaught errors
self.addEventListener('error', (event) => {
    console.error('Background script error:', event.error);
});

self.addEventListener('unhandledrejection', (event) => {
    console.error('Background script unhandled rejection:', event.reason);
    event.preventDefault();
});