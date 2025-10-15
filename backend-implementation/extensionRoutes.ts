// apps/api/src/routes/extension.ts
import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { createExtensionRequest, extensionLogin } from '../controllers/extensionController';
import { requireAuth } from '../middleware/auth';

const router: Router = Router();

// Rate limiting for extension endpoints
const extensionRateLimit = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 50, // Limit each IP to 50 requests per windowMs
  message: {
    error: 'Too many extension requests from this IP',
    retryAfter: '15 minutes'
  },
  standardHeaders: true,
  legacyHeaders: false,
  skip: (req) => {
    // Skip rate limiting for health checks
    return req.path === '/health';
  },
});

// Apply rate limiting to all extension routes
router.use(extensionRateLimit);

// Extension authentication endpoint (public)
router.get('/auth/extension-login', extensionLogin);

// Extension fax endpoint (requires authentication)
router.post('/faxes', requireAuth, (req, res, next) => {
  void createExtensionRequest(req, res, next);
});

// Extension health check
router.get('/health', (req, res) => {
  res.json({
    status: 'healthy',
    service: 'extension-api',
    timestamp: new Date().toISOString(),
  });
});

export default router;
