// Cloudflare Worker: sends the visitor an SMS (and optionally you one) after feedback is submitted.
// Secrets are stored in Cloudflare, never in the web page. See ../SMS-SETUP.md
const ok = (cors, code = 200) => new Response('', { status: code, headers: cors });

export default {
  async fetch(req, env) {
    const cors = {
      'Access-Control-Allow-Origin': env.ALLOWED_ORIGIN,
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    };
    if (req.method === 'OPTIONS') return ok(cors, 204);
    // only your own website may use this (stops strangers sending SMS at your cost)
    if (req.method !== 'POST' || req.headers.get('Origin') !== env.ALLOWED_ORIGIN) return ok(cors, 403);

    let d;
    try { d = await req.json(); } catch { return ok(cors, 400); }

    const to = String(d.to || '');
    if (!/^\+[1-9]\d{7,14}$/.test(to)) return ok(cors, 400);
    const clean = (v, n) => String(v || '').replace(/[^\p{L}\p{N} .,'&–-]/gu, '').trim().slice(0, n);
    const name = clean(d.name, 30), company = clean(d.company, 45), rating = Math.min(5, Math.max(0, parseInt(d.rating) || 0));

    const send = (number, body) => {
      const p = new URLSearchParams({ To: number, Body: body });
      if (env.TWILIO_MESSAGING_SID) p.set('MessagingServiceSid', env.TWILIO_MESSAGING_SID);
      else p.set('From', env.TWILIO_FROM);
      return fetch(`https://api.twilio.com/2010-04-01/Accounts/${env.TWILIO_SID}/Messages.json`, {
        method: 'POST',
        headers: { Authorization: 'Basic ' + btoa(env.TWILIO_SID + ':' + env.TWILIO_TOKEN), 'Content-Type': 'application/x-www-form-urlencoded' },
        body: p,
      });
    };

    const jobs = [send(to, `Hi ${name}, thank you for your feedback at Sri Lanka Expo 2027 (${company}, ${rating}/5). We have received it and truly appreciate your time. - AccoladeVentures`)];
    if (env.OWNER_PHONE) jobs.push(send(env.OWNER_PHONE, `New Expo feedback: ${name}, ${to}, ${company}, ${rating}/5`));
    const res = await Promise.allSettled(jobs);
    return ok(cors, res[0].status === 'fulfilled' && res[0].value.ok ? 200 : 502);
  },
};
