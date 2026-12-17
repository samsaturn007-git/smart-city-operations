import express from 'express';
import 'dotenv/config';
import nodemailer from 'nodemailer';

const router = express.Router();

// Create reusable transporter object using Gmail SMTP
const transporter = nodemailer.createTransport({
  host: 'smtp.gmail.com',
  port: 587,
  secure: false, // true for 465, false for other ports
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS
  }
});

// Email sending endpoint
router.post('/send', async (req, res) => {
  try {
    const { to, subject, message } = req.body;

    // Send mail
    if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
      throw new Error('SMTP credentials are missing');
    }
    const info = await transporter.sendMail({
      from: { name: "Smart City Traffic System", address: process.env.SMTP_USER },
      to: to,
      subject: subject,
      text: message,
      html: message.replace(/\n/g, '<br>')
    });

    console.log('Message sent: %s', info.messageId);
    res.json({ success: true, messageId: info.messageId });
  } catch (error) {
    console.error('Error sending email:', error);
    res.status(500).json({ error: 'Failed to send email' });
  }
});

export default router;