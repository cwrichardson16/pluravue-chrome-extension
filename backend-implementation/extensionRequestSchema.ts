// packages/core/src/schemas/extensionRequest.ts
import { z } from 'zod';

// Phone number validation (E164 format)
const E164PhoneSchema = z.string().regex(
  /^\+[1-9]\d{1,14}$/,
  'Phone number must be in E164 format (e.g., +15551234567)'
);

// Report type enum (matching your existing patterns)
export const ReportTypeEnum = z.enum([
  'Consultation',
  'Follow-up', 
  'Procedure',
  'Lab Results',
  'Imaging',
  'Pathology',
  'Other'
]);

// Urgency enum (matching your existing patterns)
export const UrgencyEnum = z.enum([
  'Routine',
  'Urgent', 
  'Stat'
]);

// Extension-specific request schema
export const ExtensionRequestCreateSchema = z.object({
  patient: z.object({
    name: z.string().min(1, 'Patient name is required').max(100, 'Patient name too long'),
    dateOfBirth: z.coerce.date().refine(
      (date) => date <= new Date(),
      'Date of birth cannot be in the future'
    ),
  }),
  referringProvider: z.object({
    name: z.string().min(1, 'Provider name is required').max(100, 'Provider name too long'),
  }),
  specialist: z.object({
    name: z.string().min(1, 'Specialist name is required').max(100, 'Specialist name too long'),
    faxNumber: z.string().regex(
      /^\(\d{3}\)\s\d{3}-\d{4}$/,
      'Fax number must be in format (555) 123-4567'
    ),
  }),
  treatment: z.object({
    date: z.coerce.date().refine(
      (date) => date <= new Date(),
      'Treatment date cannot be in the future'
    ),
    reportType: ReportTypeEnum,
    urgency: UrgencyEnum.default('Routine'),
  }),
  notes: z.string().optional(),
  source: z.literal('chrome_extension'),
  timestamp: z.string().datetime(),
});

export type ExtensionRequestCreate = z.infer<typeof ExtensionRequestCreateSchema>;

// Transform extension data to your existing RequestCreate format
export function transformExtensionToRequest(extensionData: ExtensionRequestCreate) {
  const nameParts = extensionData.patient.name.trim().split(' ');
  const firstName = nameParts[0] || '';
  const lastName = nameParts.slice(1).join(' ') || '';
  
  // Convert fax number from (555) 123-4567 to E164 format
  const faxNumber = extensionData.specialist.faxNumber
    .replace(/\D/g, '') // Remove all non-digits
    .replace(/^1/, '') // Remove leading 1 if present
    .padStart(10, '0'); // Ensure 10 digits
  const e164Fax = `+1${faxNumber}`;
  
  return {
    firstName,
    lastName,
    dob: extensionData.patient.dateOfBirth,
    specialist: {
      name: extensionData.specialist.name,
      fax: e164Fax,
      address: '', // Extension doesn't provide this
    },
    reportType: extensionData.treatment.reportType,
    urgency: extensionData.treatment.urgency,
    notes: extensionData.notes || '',
    dateOfService: extensionData.treatment.date.toISOString(),
  };
}
