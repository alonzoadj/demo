
import { z } from 'zod';

export const LeadSchema = z.object({
    name: z.string().min(2, 'Name must be at least 2 characters'),
    email: z.string().email('Invalid email address'),
    website: z.string().url('Invalid website URL'),
    message: z.string().optional()
});

export const NewsletterSchema = z.object({
    email: z.string().email('Invalid email address')
});
