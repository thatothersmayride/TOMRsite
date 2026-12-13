// Cloudflare Pages Function: newsletter signup on /contact.
// Runs at  POST /api/subscribe  and emails each new signup to TOMR's Gmail.
//
// Sending uses Resend (resend.com, free tier). Setup, once:
//   1. Create a free Resend account using thatothersmayride@gmail.com.
//      (Without your own domain, Resend only delivers to the account's own address. That's all we need.)
//   2. In Resend, create an API key.
//   3. In Cloudflare: Workers & Pages → this project → Settings → Variables and Secrets, add
//        RESEND_API_KEY = (the key, as a Secret)
//        NOTIFY_EMAIL   = thatothersmayride@gmail.com
//   4. Redeploy. Signups then arrive in Gmail with the subject "New TOMR newsletter signup".

export async function onRequestPost({ request, env }) {
  const back = (state) => Response.redirect(new URL(`/contact?subscribed=${state}#subscribe`, request.url).toString(), 303);

  let form;
  try { form = await request.formData(); } catch { return back('error'); }

  // Spam trap: real people never fill in this hidden field.
  if ((form.get('website') || '').toString().trim()) return back('1');

  const email = (form.get('email') || '').toString().trim();
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return back('error');

  if (!env.RESEND_API_KEY || !env.NOTIFY_EMAIL) return back('error');

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { 'Authorization': `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: 'TOMR Website <onboarding@resend.dev>',
      to: [env.NOTIFY_EMAIL],
      reply_to: email,
      subject: 'New TOMR newsletter signup',
      text: `New newsletter signup from the website:\n\n${email}\n\nSigned up: ${new Date().toUTCString()}\n\nAdd this address to your newsletter list.`,
    }),
  });

  return back(res.ok ? '1' : 'error');
}

// Anyone opening /api/subscribe directly just gets sent to the Contact page.
export async function onRequestGet({ request }) {
  return Response.redirect(new URL('/contact', request.url).toString(), 302);
}
