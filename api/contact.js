// Vercel serverless function: the bot token stays on the server.
module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const { TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID } = process.env;
  if (!TELEGRAM_BOT_TOKEN || !TELEGRAM_CHAT_ID) {
    return res.status(500).json({ error: 'Server sozlanmagan' });
  }

  const clean = (v, max) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
  const body = req.body || {};
  const name = clean(body.name, 100);
  const email = clean(body.email, 150);
  const message = clean(body.message, 2000);
  if (!name || !email || !message) {
    return res.status(400).json({ error: "Barcha maydonlarni to'ldiring" });
  }

  try {
    const r = await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: TELEGRAM_CHAT_ID,
        text: `Yangi xabar (Portfolio)\n\nIsm: ${name}\nEmail: ${email}\nXabar: ${message}`,
      }),
    });
    return res.status(r.ok ? 200 : 502).json({ ok: r.ok });
  } catch {
    return res.status(502).json({ ok: false });
  }
};
