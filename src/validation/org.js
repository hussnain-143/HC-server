import { z } from 'zod';

// Schema for organization creation
export const coverageSchema = z.array(z.object({
  state: z.string(),
  county: z.string(),
  city: z.string(),
  zip_code: z.string(),
}), 'Invalid coverage area');