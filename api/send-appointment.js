// Vercel Serverless Function: send-appointment
// Reads `BREVO_API_KEY` from process.env (configure in Vercel dashboard)

const BREVO_API_URL = 'https://api.brevo.com/v3/smtp/email';
const OWNER_EMAIL = 'patan.abubakar.2002@gmail.com';
const SENDER_NAME = 'Super Ceiling Decorations';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ message: 'Method not allowed' });

  const body = req.body;
  if (!body) return res.status(400).json({ message: 'Missing request body' });

  const payload = {
    sender: body.sender || { name: SENDER_NAME, email: OWNER_EMAIL },
    to: body.to || [{ email: OWNER_EMAIL, name: 'Abu Bakar' }],
    subject: body.subject || `📅 New Appointment Request — ${body.name || 'Unknown'}`,
    htmlContent: body.htmlContent || buildEmailHtml(body),
  };

  const apiKey = process.env.BREVO_API_KEY;
  if (!apiKey) return res.status(500).json({ message: 'BREVO_API_KEY not configured' });

  try {
    const fetchRes = await fetch(BREVO_API_URL, {
      method: 'POST',
      headers: {
        accept: 'application/json',
        'content-type': 'application/json',
        'api-key': apiKey,
      },
      body: JSON.stringify(payload),
    });

    if (!fetchRes.ok) {
      const errBody = await fetchRes.text().catch(() => '');
      return res.status(502).json({ message: 'Brevo error', details: errBody });
    }

    return res.status(200).json({ success: true });
  } catch (err) {
    return res.status(500).json({ message: 'Network error', error: String(err) });
  }
}

function buildEmailHtml(data = {}) {
  const escapeHtml = (str = '') => String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  return `
    <!DOCTYPE html>
    <html><head><meta charset="utf-8"></head><body>
      <h2>New Appointment Request</h2>
      <p><strong>Name:</strong> ${escapeHtml(data.name)}</p>
      <p><strong>Phone:</strong> ${escapeHtml(data.phone)}</p>
      <p><strong>Email:</strong> ${escapeHtml(data.email || '')}</p>
      <p><strong>Address:</strong> ${escapeHtml(data.address || '')}</p>
    </body></html>`;
}
