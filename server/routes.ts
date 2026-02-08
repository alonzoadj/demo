
import { Router, Request, Response } from 'express';
import { LeadSchema, NewsletterSchema } from './schemas';
import { z } from 'zod';

export const apiRouter = Router();

apiRouter.post('/leads', (req: Request, res: Response) => {
    try {
        const data = LeadSchema.parse(req.body);

        // In a real application, you would save this to a database
        // or send an email notification
        console.log('New Lead Received:', data);

        res.status(200).json({ success: true, message: 'Lead received successfully' });
    } catch (error) {
        if (error instanceof z.ZodError) {
            res.status(400).json({ success: false, errors: error.errors });
        } else {
            res.status(500).json({ success: false, message: 'Internal server error' });
        }
    }
});

apiRouter.post('/newsletter', (req: Request, res: Response) => {
    try {
        const data = NewsletterSchema.parse(req.body);

        // In a real application, save to DB or email service
        console.log('New Newsletter Subscription:', data);

        res.status(200).json({ success: true, message: 'Subscribed successfully' });
    } catch (error) {
        if (error instanceof z.ZodError) {
            res.status(400).json({ success: false, errors: error.errors });
        } else {
            res.status(500).json({ success: false, message: 'Internal server error' });
        }
    }
});
