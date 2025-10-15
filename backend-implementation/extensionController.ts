// apps/api/src/controllers/extensionController.ts
import { Request, Response, NextFunction } from 'express';
import { ExtensionRequestCreateSchema, transformExtensionToRequest } from '@pluravue/core/schemas/extensionRequest';
import { AuthContextSchema } from '@pluravue/core/schemas/auth';
import { createRequestSvc } from '@pluravue/core/services/requestService';
import { createTelnyxFaxService } from '@pluravue/core/services/faxService';
import { S3StorageService } from '@pluravue/core/services/storageService';
import { AuditService } from '@pluravue/core/services/auditService';
import { createS3Config } from '@pluravue/core/config/s3';
import { HttpError } from '@pluravue/core/errors/httpError';

export const createExtensionRequest = async (
  req: Request, 
  res: Response, 
  next: NextFunction
) => {
  try {
    // Parse and validate authentication context
    const auth = AuthContextSchema.parse(req.auth);
    
    // Parse and validate extension request data
    const validation = ExtensionRequestCreateSchema.parse(req.body);
    
    // Transform extension data to your existing RequestCreate format
    const requestData = transformExtensionToRequest(validation);
    
    // Use your existing service with proper error handling
    const doc = await createRequestSvc(
      auth,
      requestData,
      createTelnyxFaxService(),
      new S3StorageService(createS3Config()),
    );
    
    // HIPAA-compliant audit logging
    await AuditService.logRequestEvent(
      'create_request_extension',
      auth.userId,
      auth.clinicId,
      doc.id,
      req.ipAddress || 'unknown',
      req.get('User-Agent') || 'unknown',
      {
        source: 'chrome_extension',
        patientName: `${requestData.firstName} ${requestData.lastName}`,
        specialistName: requestData.specialist.name,
        reportType: requestData.reportType,
        urgency: requestData.urgency,
        extensionTimestamp: validation.timestamp,
        userAgent: req.get('User-Agent'),
        ipAddress: req.ipAddress,
      },
    );
    
    res.status(201).json({
      success: true,
      requestId: doc.id,
      message: 'Fax request created successfully',
      status: doc.status,
      timestamp: new Date().toISOString(),
    });
    
  } catch (err) {
    // Log failure with proper context for HIPAA compliance
    const auth = req.auth;
    if (auth) {
      await AuditService.logFailure({
        userId: auth.userId,
        clinicId: auth.clinicId,
        action: 'create_request_extension',
        resourceType: 'request',
        ipAddress: req.ipAddress || 'unknown',
        userAgent: req.get('User-Agent') || 'unknown',
        details: { 
          error: String(err),
          source: 'chrome_extension',
          requestBody: req.body, // Log for debugging (remove in production)
        },
      });
    }
    
    // Use your existing error handling pattern
    next(new HttpError(`Failed to create extension request: ${String(err)}`, 500));
  }
};

// Extension authentication endpoint
export const extensionLogin = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    // Generate temporary auth code for OAuth flow
    const authCode = generateAuthCode();
    
    // Store auth code temporarily (with short expiry)
    await storeAuthCode(authCode, req.ipAddress);
    
    // Redirect to your existing login flow with extension context
    const loginUrl = `${process.env.FRONTEND_URL}/login?extension_auth=${authCode}&return=extension`;
    
    res.redirect(loginUrl);
    
  } catch (err) {
    next(new HttpError(`Extension login failed: ${String(err)}`, 500));
  }
};

// Helper functions
function generateAuthCode(): string {
  return Math.random().toString(36).substring(2, 15) + 
         Math.random().toString(36).substring(2, 15);
}

async function storeAuthCode(code: string, ipAddress?: string): Promise<void> {
  // Store in Redis or database with 5-minute expiry
  // Implementation depends on your existing session storage
  console.log(`Storing auth code ${code} for IP ${ipAddress}`);
}
