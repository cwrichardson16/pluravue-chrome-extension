# PluraVue Fax Integration Chrome Extension

A minimal Chrome extension for sending specialist referral faxes through PluraVue Software.

## Features

- ✅ **Manual Data Entry Only** - No data scraping or content scripts
- ✅ **Minimal Permissions** - Only activeTab and your API domain
- ✅ **Clean Form Interface** - Professional, user-friendly design
- ✅ **Real-time Validation** - Client-side form validation
- ✅ **API Integration** - Direct communication with PluraVue backend

## Setup Instructions

### 1. Update API Configuration

Before using the extension, update the API endpoint in `background.js`:

```javascript
const PLURAVUE_API_BASE_URL = 'https://your-pluravue-api-domain.com/api';
```

Replace `your-pluravue-api-domain.com` with your actual PluraVue API domain.

### 2. Update Manifest Permissions

Update the `host_permissions` in `manifest.json`:

```json
"host_permissions": ["https://your-actual-api-domain.com/*"]
```

### 3. Load Extension in Chrome

1. Open Chrome and go to `chrome://extensions/`
2. Enable "Developer mode" (toggle in top right)
3. Click "Load unpacked"
4. Select this extension folder
5. The extension will appear in your Chrome toolbar

### 4. Test the Extension

1. Click the PluraVue Fax icon in your Chrome toolbar
2. Fill out the form with test data
3. Click "Send Fax" to test the API integration

## File Structure

```
PluraVue_MVP_Extension/
├── manifest.json          # Extension configuration
├── popup.html            # Main form interface
├── popup.css             # Form styling
├── popup.js              # Form handling and validation
├── background.js         # API communication
├── icons/                # Extension icons
│   ├── icon_16.png       # 16x16 icon
│   ├── icon_48.png       # 48x48 icon
│   └── icon_128.png      # 128x128 icon
└── README.md             # This file
```

## Form Fields

### Required Fields:
- **Patient Name** - Full name of the patient
- **Date of Birth** - Patient's date of birth
- **Provider Name** - Referring provider's name
- **Specialist Name** - Specialist's name
- **Specialist Fax Number** - Specialist's fax number (formatted automatically)
- **Treatment Date** - Date of treatment
- **Report Type** - Dropdown: Consultation, Follow-up, Procedure, Lab Results, Imaging, Pathology, Other
- **Urgency** - Dropdown: Routine, Urgent, Stat

### Optional Fields:
- **Notes** - Additional information or special instructions

## API Integration

The extension sends data to your PluraVue API in the following format:

```json
{
  "patient": {
    "name": "John Doe",
    "dateOfBirth": "1990-01-01"
  },
  "referringProvider": {
    "name": "Dr. Smith"
  },
  "specialist": {
    "name": "Dr. Johnson",
    "faxNumber": "(555) 123-4567"
  },
  "treatment": {
    "date": "2024-01-15",
    "reportType": "Consultation",
    "urgency": "Routine"
  },
  "notes": "Additional information",
  "timestamp": "2024-01-15T10:30:00.000Z",
  "source": "chrome_extension"
}
```

## Chrome Web Store Submission

### Privacy Policy Requirements

For Chrome Web Store submission, you'll need to address these privacy questions:

1. **Single Purpose**: "Send specialist referral faxes through PluraVue Software"
2. **Data Collection**: "Only data manually entered by users in the form"
3. **Data Usage**: "Data is sent to PluraVue API for fax processing"
4. **Data Storage**: "No data is stored locally or by the extension"
5. **Permissions**: "activeTab - to show popup; host_permissions - to communicate with PluraVue API"

### Package for Submission

1. Create a ZIP file containing all extension files
2. Ensure all file paths are correct
3. Test the extension thoroughly
4. Update API endpoints to production URLs

## Security Features

- ✅ No data scraping or content script injection
- ✅ Minimal permissions (only activeTab + API domain)
- ✅ Client-side validation only
- ✅ No local data storage
- ✅ Secure API communication

## Support

For technical support or questions about the PluraVue API integration, contact your PluraVue support team.

## Version History

- **v1.0.0** - Initial release with basic fax form functionality


