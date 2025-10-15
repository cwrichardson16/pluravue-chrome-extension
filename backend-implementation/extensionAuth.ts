// apps/api/src/routes/auth.ts - Add this to your existing auth routes

// Add extension-specific authentication handling
router.get('/extension-callback', async (req, res, next) => {
  try {
    const { code, state } = req.query;
    
    if (!code) {
      return res.status(400).json({
        error: 'Missing authorization code',
        message: 'Extension authentication failed'
      });
    }
    
    // Validate the auth code (check against stored codes)
    const isValidCode = await validateAuthCode(code as string);
    
    if (!isValidCode) {
      return res.status(400).json({
        error: 'Invalid authorization code',
        message: 'Extension authentication failed'
      });
    }
    
    // Generate JWT token for extension
    const token = jwt.sign(
      { 
        userId: req.user?.id,
        clinicId: req.user?.clinicId,
        source: 'chrome_extension',
        exp: Math.floor(Date.now() / 1000) + (24 * 60 * 60) // 24 hours
      },
      process.env.JWT_SECRET!
    );
    
    // Redirect back to extension with token
    const redirectUrl = `chrome-extension://${process.env.EXTENSION_ID}/auth-callback.html?token=${token}`;
    res.redirect(redirectUrl);
    
  } catch (err) {
    next(new HttpError(`Extension callback failed: ${String(err)}`, 500));
  }
});

// Helper function to validate auth codes
async function validateAuthCode(code: string): Promise<boolean> {
  // Implement validation against your session storage
  // This should check if the code exists and hasn't expired
  return true; // Placeholder
}
