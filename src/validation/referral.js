import { z } from 'zod';

// Schema for creating a referral
export const referralSchema = z.object({
  receiver_org_id: z.string(),
  patient_name: z.string(),
  insurance_number: z.string(),
  notes: z.string().optional(),
});

// Schema for updating referral status
export const statusSchema = z.object({
  status: z.enum(['pending', 'accepted', 'rejected', 'completed'], 'Invalid status'),
});