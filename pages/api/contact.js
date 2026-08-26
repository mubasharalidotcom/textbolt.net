export default function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, error: 'Method not allowed' });
  }

  const { name, email, subject, message, website } = req.body || {};

  // Honeypot check
  if (website) {
    return res.status(200).json({ success: true });
  }

  // Validate
  const errors = [];
  if (!name || name.trim().length < 2) errors.push('Name must be at least 2 characters.');
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.push('Please enter a valid email.');
  if (!subject || subject.trim().length < 3) errors.push('Subject must be at least 3 characters.');
  if (!message || message.trim().length < 10) errors.push('Message must be at least 10 characters.');

  if (errors.length > 0) {
    return res.status(422).json({ success: false, errors });
  }

  // In production, send email here via nodemailer/SendGrid/Resend
  // For now, just log and return success
  console.log('[Contact Form]', { name, email, subject, message: message.slice(0, 100) });

  return res.status(200).json({ success: true, message: 'Message sent successfully!' });
}
