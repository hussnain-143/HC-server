import { z } from 'zod';

// Schema for user registration
export const registerSchema = z.object({
  name: z.string().min(2 , 'Name must be at least 2 characters long'),
  password: z.string().min(6, 'Password must be at least 6 characters long'),
  type: z.enum(['clinic', 'pharmacy', 'home_health', 'nursing_home', 'transportation', 'dme'], 'Invalid type'),
  role: z.enum(['sender', 'receiver', 'both'], 'Invalid role'),
  contact_info: z.object({
    email: z.string().email('Invalid email address'),
    phone: z.string().min(10, 'Invalid contact phone number'),
  }, 'Invalid contact information'),
});

// Schema for user login
export const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters long'),
});