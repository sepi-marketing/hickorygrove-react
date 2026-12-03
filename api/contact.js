// Optional serverless contact endpoint (Vercel-style). GitHub Pages cannot run it; on a host that can, set
// RESEND_API_KEY (a Resend key for a verified hickorygrovecamp.com sender) and point VITE_CONTACT_FORM_ENDPOINT
// at /api/contact.
export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).end();
  }
  if (!req.headers['content-type']?.startsWith('application/json')) return res.status(415).end();
  if (req.headers.origin !== 'https://' + req.headers.host) return res.status(403).end();

  const length = Number(req.headers['content-length'] || 0);
  if (length > 65536) return res.status(413).end();
  const data = req.body || {};
  if (JSON.stringify(data).length > 65536) return res.status(413).end();
  const name = typeof data.Name === 'string' ? data.Name.trim() : '';
  const email = typeof data.Email === 'string' ? data.Email.trim() : '';
  const message = typeof data.Message === 'string' ? data.Message.trim() : '';
  if (data.company || !name || name.length > 200 || !message || message.length > 10000 ||
      email.length > 254 || !/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(email)) {
    return res.status(400).json({ ok: false });
  }
  const key = process.env.RESEND_API_KEY || process.env.hickory_grove_camp_resend;
  if (!key) return res.status(503).json({ ok: false });
  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + key, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: 'Hickory Grove Camp <website@hickorygrovecamp.com>',
        to: ['happycamper@hickorygrovecamp.com'],
        reply_to: email,
        subject: 'Website message – Hickory Grove Camp',
        text: 'Name: ' + name + '\nEmail: ' + email + '\n\n' + message,
      }),
      signal: AbortSignal.timeout(15000),
    });
    const result = await response.json();
    if (response.ok && result.id) {
      console.info('Contact email accepted', result.id);
      return res.status(200).json({ ok: true, id: result.id });
    }
    console.error('Contact email rejected', response.status, result.name);
  } catch {
    console.error('Contact email service unavailable');
  }
  return res.status(502).json({ ok: false });
}
