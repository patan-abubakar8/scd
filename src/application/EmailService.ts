// ─── Brevo Transactional Email Service ────────────────────────────────────────
// Uses the Brevo v3 REST API (SMTP key doubles as API key for this endpoint).

const BREVO_API_URL = 'https://api.brevo.com/v3/smtp/email';
const BREVO_API_KEY = import.meta.env.VITE_BREVO_API_KEY || '';
const OWNER_EMAIL = 'patan.abubakar.2002@gmail.com';
const SENDER_NAME = 'Super Ceiling Decorations';

export interface IAppointmentFormData {
  name: string;
  phone: string;
  email?: string;
  address?: string;
}

export interface IEmailResult {
  success: boolean;
  error?: string;
}

export const sendAppointmentEmail = async (
  formData: IAppointmentFormData
): Promise<IEmailResult> => {
  const htmlContent = buildEmailHtml(formData);

  const payload = {
    sender: { name: SENDER_NAME, email: OWNER_EMAIL },
    to: [{ email: OWNER_EMAIL, name: 'Abu Bakar' }],
    subject: `📅 New Appointment Request — ${formData.name}`,
    htmlContent,
  };

  try {
    const response = await fetch(BREVO_API_URL, {
      method: 'POST',
      headers: {
        'accept': 'application/json',
        'api-key': BREVO_API_KEY,
        'content-type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const errorBody = await response.json().catch(() => ({}));
      const message = (errorBody as { message?: string }).message ?? `HTTP ${response.status}`;
      return { success: false, error: message };
    }

    return { success: true };
  } catch (err) {
    return { success: false, error: (err as Error).message ?? 'Network error' };
  }
};

// ─── Email HTML template ──────────────────────────────────────────────────────
const buildEmailHtml = (data: IAppointmentFormData): string => `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8" />
  <style>
    body { font-family: 'Segoe UI', Arial, sans-serif; background: #f8f8f4; margin: 0; padding: 24px; }
    .card { background: #fff; border-radius: 12px; max-width: 520px; margin: 0 auto;
            border: 1px solid #ede8df; overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.06); }
    .header { background: #111; padding: 28px 32px; }
    .logo { color: #fff; font-size: 28px; font-weight: 800; letter-spacing: -1px; }
    .logo span { color: #b8972e; }
    .subtitle { color: #aaa; font-size: 13px; margin-top: 4px; }
    .body { padding: 28px 32px; }
    .title { font-size: 18px; font-weight: 700; color: #111; margin: 0 0 20px; }
    .row { display: flex; padding: 12px 0; border-bottom: 1px solid #f0ede8; gap: 16px; }
    .row:last-child { border-bottom: none; }
    .label { font-size: 12px; font-weight: 600; color: #b8972e; text-transform: uppercase;
             letter-spacing: 0.06em; min-width: 90px; padding-top: 2px; }
    .value { font-size: 14px; color: #333; font-weight: 500; line-height: 1.5; }
    .footer { background: #fafaf8; padding: 16px 32px; font-size: 12px; color: #999;
              text-align: center; border-top: 1px solid #ede8df; }
  </style>
</head>
<body>
  <div class="card">
    <div class="header">
      <div class="logo">SCD<span>.</span></div>
      <div class="subtitle">Super Ceiling Decorations</div>
    </div>
    <div class="body">
      <p class="title">📅 New Appointment Request</p>
      <div class="row">
        <span class="label">Name</span>
        <span class="value">${escapeHtml(data.name)}</span>
      </div>
      <div class="row">
        <span class="label">Phone</span>
        <span class="value">${escapeHtml(data.phone)}</span>
      </div>
      ${data.email ? `
      <div class="row">
        <span class="label">Email</span>
        <span class="value">${escapeHtml(data.email)}</span>
      </div>` : ''}
      ${data.address ? `
      <div class="row">
        <span class="label">Address</span>
        <span class="value">${escapeHtml(data.address)}</span>
      </div>` : ''}
    </div>
    <div class="footer">Sent from your website — Super Ceiling Decorations</div>
  </div>
</body>
</html>
`;

const escapeHtml = (str: string): string =>
  str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
