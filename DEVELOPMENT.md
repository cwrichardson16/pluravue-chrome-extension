# PluraVue Chrome Extension Development Guide

## Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Load extension in Chrome:**
   ```bash
   npm run dev
   ```
   This will open Chrome with the extension loaded and navigate to the test page.

3. **Validate extension:**
   ```bash
   npm run validate
   ```

4. **Package for distribution:**
   ```bash
   npm run package
   ```

## Development Workflow

### Local Development
- Use `npm run dev` to test the extension with live reload
- Edit files in your IDE
- Chrome will automatically reload the extension when files change

### Testing
- Use `npm run test` to run the extension in a clean Chrome instance
- Test on `test-page.html` for local development

### Building
- Use `npm run build` to validate and prepare for distribution
- Use `npm run package` to create a ZIP file for Chrome Web Store

## Project Structure

```
├── manifest.json              # Extension configuration
├── background.js              # Service worker
├── content.js                 # Content script
├── floating-button.css        # Styles for floating button
├── icons/                     # Extension icons
├── backend-implementation/     # Backend integration code
├── test-page.html            # Test page for development
├── package.json              # Node.js dependencies and scripts
├── web-ext-config.json       # Web-ext configuration
└── README.md                 # Project documentation
```

## Configuration

### API Endpoints
Update the API endpoint in `background.js`:
```javascript
const PLURAVUE_API_BASE_URL = 'https://your-pluravue-api-domain.com/api';
```

### Permissions
Update `host_permissions` in `manifest.json` for your API domain.

## Chrome Web Store Submission

1. Run `npm run package` to create distribution ZIP
2. Update API endpoints to production URLs
3. Test thoroughly on multiple websites
4. Submit to Chrome Web Store Developer Dashboard

## Troubleshooting

- **Extension not loading**: Check `chrome://extensions/` for error messages
- **API calls failing**: Verify host_permissions in manifest.json
- **Styling issues**: Check CSS file paths and content script injection
