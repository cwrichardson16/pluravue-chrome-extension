# Contributing to PluraVue Chrome Extension

Thank you for your interest in contributing to the PluraVue Chrome Extension! This document provides guidelines for contributing to the project.

## Development Setup

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Chrome browser
- Git

### Getting Started

1. **Fork and clone the repository:**
   ```bash
   git clone https://github.com/YOUR_USERNAME/pluravue-chrome-extension.git
   cd pluravue-chrome-extension
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start development:**
   ```bash
   npm run dev
   ```

## Development Workflow

### Branching Strategy
- `main` - Production-ready code
- `develop` - Integration branch for features
- `feature/*` - Feature branches
- `bugfix/*` - Bug fix branches
- `hotfix/*` - Critical production fixes

### Making Changes

1. **Create a feature branch:**
   ```bash
   git checkout -b feature/your-feature-name
   ```

2. **Make your changes** following the coding standards below

3. **Test your changes:**
   ```bash
   npm run validate
   npm run test
   ```

4. **Commit your changes:**
   ```bash
   git add .
   git commit -m "feat: add your feature description"
   ```

5. **Push and create a Pull Request:**
   ```bash
   git push origin feature/your-feature-name
   ```

## Coding Standards

### JavaScript/TypeScript
- Use ES6+ features
- Follow consistent naming conventions
- Add JSDoc comments for functions
- Use meaningful variable and function names

### Chrome Extension Specific
- Follow Chrome Extension Manifest V3 guidelines
- Minimize permissions requested
- Use service workers instead of background pages
- Implement proper error handling

### Code Style
- Use 2 spaces for indentation
- Use semicolons
- Use single quotes for strings
- Use trailing commas in objects/arrays

## Testing

### Manual Testing
- Test on multiple websites
- Test with different Chrome versions
- Verify API integration works correctly
- Test form validation and error handling

### Automated Testing
```bash
npm run validate  # Lint and validate extension
npm run test     # Run extension in test environment
```

## Pull Request Guidelines

### Before Submitting
- [ ] Code follows project coding standards
- [ ] All tests pass
- [ ] Extension validates without errors
- [ ] Manual testing completed
- [ ] Documentation updated if needed

### Pull Request Template
- **Description:** What does this PR do?
- **Type:** feat, fix, docs, style, refactor, test, chore
- **Testing:** How was this tested?
- **Screenshots:** If UI changes, include screenshots

## Issue Reporting

### Bug Reports
When reporting bugs, please include:
- Chrome version
- Extension version
- Steps to reproduce
- Expected vs actual behavior
- Console errors (if any)

### Feature Requests
For feature requests, please include:
- Use case description
- Proposed solution
- Alternative solutions considered
- Additional context

## Security

- Never commit API keys or sensitive data
- Use environment variables for configuration
- Follow security best practices for Chrome extensions
- Report security vulnerabilities privately

## Release Process

1. Update version in `manifest.json` and `package.json`
2. Update `CHANGELOG.md`
3. Create release tag
4. Build and test extension package
5. Submit to Chrome Web Store

## Questions?

If you have questions about contributing, please:
- Open an issue for discussion
- Check existing issues and pull requests
- Review the documentation in `README.md` and `DEVELOPMENT.md`

Thank you for contributing! 🚀
