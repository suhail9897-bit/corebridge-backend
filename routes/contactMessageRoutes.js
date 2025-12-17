// routes/contactMessageRoutes.js
import express from 'express';
import { createContactMessage } from '../controllers/contactMessageController.js';

const router = express.Router();

// Public: store a contact form message
// POST /api/contact/message
router.post('/message', createContactMessage);

export default router;
