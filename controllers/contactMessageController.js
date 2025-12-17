// controllers/contactMessageController.js
import ContactMessage from '../models/ContactMessage.js';

const isEmail = (value = '') => {
  const v = String(value).trim();
  // simple + safe email check
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
};

export const createContactMessage = async (req, res) => {
  try {
    const name = String(req.body?.name || '').trim();
    const email = String(req.body?.email || '').trim().toLowerCase();
    const service = String(req.body?.service || '').trim();
    const phone = String(req.body?.phone || '').trim();
    const message = String(req.body?.message || '').trim();

    if (!name || name.length < 2) {
      return res.status(400).json({ ok: false, message: 'Name is required.' });
    }
    if (!email || !isEmail(email)) {
      return res.status(400).json({ ok: false, message: 'Valid email is required.' });
    }
    if (!service) {
      return res.status(400).json({ ok: false, message: 'Service is required.' });
    }
    if (!message || message.length < 5) {
      return res.status(400).json({ ok: false, message: 'Message is required.' });
    }

    const ipRaw = req.headers['x-forwarded-for'] || '';
    const ip = String(ipRaw).split(',')[0].trim() || req.socket?.remoteAddress || '';

    const doc = await ContactMessage.create({
      name,
      email,
      service,
      phone,
      message,
      meta: {
        ip,
        userAgent: req.get('user-agent') || '',
        origin: req.get('origin') || '',
      },
    });

    return res.status(201).json({ ok: true, id: doc._id, createdAt: doc.createdAt });
  } catch (err) {
    console.error('createContactMessage error:', err?.message || err);
    return res.status(500).json({ ok: false, message: 'Server error' });
  }
};
