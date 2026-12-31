const fail = (error, status) => Response.json({ error }, { status });

export async function POST(req) {
  const { name, email, message, company } = (await req.json().catch(() => null)) || {};
  if (company) return Response.json({ ok: true }); // spam bot
  const valid = [name, email, message].every((v) => typeof v === 'string' && v.trim());
  if (!valid || !/^\S+@\S+\.\S+$/.test(email) || message.length > 3000) {
    return fail('Please fill in all fields correctly.', 400);
  }
  const { RESEND_API_KEY, CONTACT_TO } = process.env;
  if (!RESEND_API_KEY || !CONTACT_TO) return fail('The contact form is not set up yet.', 503);

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: 'Portfolio <onboarding@resend.dev>',
      to: CONTACT_TO,
      reply_to: email,
      subject: `Portfolio message from ${name.slice(0, 100)}`,
      text: `${message}\n\nFrom: ${name} <${email}>`,
    }),
  });
  return res.ok ? Response.json({ ok: true }) : fail('Could not send. Please try again.', 502);
}
