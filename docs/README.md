# Yeshiva Landing Page — Developer Guide

A complete, production-ready landing page for ישיבה גבוהה "לעבדך באמת".

This package contains a single-file HTML prototype (`index.html`) that can be:

1. **Deployed as-is** to any static host (Vercel, Netlify, Cloudflare Pages)
2. **Ported to Astro** for the best SEO and performance (recommended)
3. **Ported to Next.js** if the team prefers React

---

## What's Included

- ✅ All 14 sections from the spec doc, fully designed
- ✅ Full Hebrew RTL support
- ✅ Mobile-first responsive (375px → 1920px+)
- ✅ Complete SEO setup: meta tags, Open Graph, Twitter Card
- ✅ Schema.org structured data: `EducationalOrganization`, `Event`, `FAQPage`
- ✅ Sticky mobile CTA bar
- ✅ Working registration form (needs endpoint connected)
- ✅ Scroll-reveal animations
- ✅ Smooth scroll navigation
- ✅ WhatsApp deep link with pre-filled message
- ✅ Tap-to-call phone link
- ✅ FAQ with accordion (uses native `<details>`)
- ✅ Accessible: semantic HTML, keyboard navigation, `prefers-reduced-motion`

---

## Quick Start — Deploy As-Is

The easiest path to live:

```bash
# Option A: Vercel
npm i -g vercel
vercel deploy

# Option B: Netlify
# Drag-and-drop index.html into netlify.app/drop

# Option C: Cloudflare Pages
# Connect a GitHub repo and deploy index.html
```

All three are free, all support custom domains, all auto-HTTPS.

---

## Recommended: Port to Astro

Astro is the best choice for this kind of marketing/landing page. It:

- Ships **zero JavaScript by default** → fastest possible loading
- Gets perfect Lighthouse scores out of the box
- Supports components like React/Vue/Svelte if needed later
- Easy CMS integration for future Rabbi-editable content

### Port Steps

```bash
npm create astro@latest yeshiva-site
cd yeshiva-site
npm install
```

Choose: **Empty project, TypeScript: relaxed, no integrations.**

Then:

```bash
# Move the HTML content into pages/index.astro
# Split into components in src/components/
#   - Hero.astro
#   - ForWhom.astro
#   - Pillars.astro
#   - Schedule.astro
#   - Rabbis.astro
#   - FAQ.astro
#   - RegisterForm.astro
#   - StickyCTA.astro

# Move CSS to src/styles/global.css and import in pages/index.astro
```

The HTML is already cleanly structured — you're mostly cutting and pasting into separate files.

### Astro Config Snippet

```js
// astro.config.mjs
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://your-domain.co.il',
  i18n: {
    defaultLocale: 'he',
    locales: ['he'],
  },
});
```

---

## Deploy to Vercel

```bash
# From your project root
vercel link
vercel deploy --prod
```

Then:

1. **Vercel Dashboard → Settings → Domains** → add your custom domain
2. Update DNS to point to Vercel (instructions in the dashboard)
3. **Vercel Dashboard → Analytics** → enable Vercel Analytics (free)
4. **Vercel Dashboard → Environment Variables** → add any secrets

---

## Form Integration

The form currently shows an `alert()` placeholder. Connect it to a real backend.

### Option A: Formspree (easiest, free tier)

1. Sign up at https://formspree.io
2. Create a new form, get your form ID
3. Replace the form's JavaScript handler:

```js
document.getElementById('register-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const form = e.target;
  const formData = new FormData(form);

  try {
    const response = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
      method: 'POST',
      body: formData,
      headers: { Accept: 'application/json' }
    });

    if (response.ok) {
      window.location.href = '/thank-you.html';
    } else {
      alert('שגיאה בשליחה. נסה שוב או צור קשר ישיר.');
    }
  } catch (err) {
    alert('שגיאה בשליחה. נסה שוב או צור קשר ישיר.');
  }
});
```

Formspree forwards submissions to email and can integrate with Slack, Google Sheets, Zapier.

### Option B: Resend + Vercel Functions (more control)

If using Next.js/Astro on Vercel, create an API route:

```ts
// /api/register.ts
import { Resend } from 'resend';
const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  const data = await request.json();

  await resend.emails.send({
    from: 'אתר הישיבה <noreply@your-domain.co.il>',
    to: 'kolhatora@gmail.com',
    subject: `הרשמה חדשה: ${data.name}`,
    html: `
      <h2>הרשמה לשבת גיבוש</h2>
      <p><strong>שם:</strong> ${data.name}</p>
      <p><strong>טלפון:</strong> ${data.phone}</p>
      <p><strong>ישיבה:</strong> ${data.origin}</p>
      <p><strong>שלב:</strong> ${data.stage}</p>
      <p><strong>הערה:</strong> ${data.note}</p>
    `
  });

  return Response.json({ ok: true });
}
```

### Option C: Google Sheets via Apps Script (free, integrates with existing rabbi workflow)

Search "Google Apps Script form to sheet" — there are many tutorials. Free, no third-party service needed.

---

## SEO Checklist (Pre-Launch)

Before going live:

- [ ] Replace `https://example.com/` in all `<link rel="canonical">` and OG tags with your real domain
- [ ] Replace `https://example.com/og.jpg` with a real 1200×630 OG image (branded yeshiva image)
- [ ] Replace `https://example.com/logo.png` in Schema.org with real logo URL
- [ ] Replace `<iframe src="...">` for the YouTube video with the real video ID
- [ ] Replace gallery `<div>` placeholders with real `<img>` tags + `alt` text in Hebrew
- [ ] Replace rabbi initials in `.rabbi-photo` with real photos (`<img>` inside the div)
- [ ] Update the Event schema `startDate` to the actual שבת גיבוש date
- [ ] Generate and submit a sitemap.xml to Google Search Console
- [ ] Add robots.txt: `User-agent: *\nAllow: /\nSitemap: https://your-domain.co.il/sitemap.xml`
- [ ] Connect Google Analytics 4
- [ ] Set up Google Business Profile (huge SEO win)
- [ ] Test the Open Graph image with the Facebook Sharing Debugger
- [ ] Test the WhatsApp link preview by sending the URL to yourself
- [ ] Run Lighthouse audit, aim for 95+ on Performance and SEO
- [ ] Run https://search.google.com/test/rich-results to verify Schema.org

---

## Color Tokens

All colors are CSS variables at the top of `<style>`:

```css
--ink:          #1a1a2e   /* main text */
--paper:        #faf7f2   /* cream background */
--navy:         #1e3a5f   /* primary brand color */
--gold:         #b8893d   /* accent — pull quotes, decorative */
--sage:         #5a7c5e   /* secondary accent */
--rose:         #a4453d   /* urgency / red CTAs */
--whatsapp:     #25d366
```

Change these to instantly re-theme the entire site.

---

## Typography

- **Display font:** Frank Ruhl Libre (beautiful Hebrew serif — like a printed sefer)
- **Body font:** Heebo (refined Hebrew sans-serif)

Both are loaded from Google Fonts. No license fees, no setup.

---

## Performance Notes

Currently the page loads:
- 2 web fonts from Google Fonts (~80kb)
- ~28kb of HTML+CSS (uncompressed)
- ~3kb of JS

That's about **110kb total** — extremely fast. Lighthouse should score 95+ on every metric.

To improve further:
- Self-host the fonts in `/fonts/` and use `font-display: swap`
- Add real images with `loading="lazy"` and `width`/`height` attributes
- Pre-compress assets (Vercel and Netlify do this automatically)

---

## Maintenance

Future updates:
- Most edits are inline text in `index.html` — easy to change
- Schedule changes: search for `<ol class="schedule-list">` and edit `<li>` items
- FAQ changes: search for `<div class="faq-list">` and edit `<details>` items
- Rabbi changes: search for `<section class="rabbis"` and edit rabbi cards
- Pillars changes: search for `<section class="pillars"` and edit articles

When you port to Astro, consider adding a lightweight CMS like:
- **Sanity** (free tier, generous)
- **Decap CMS** (free, Git-based)
- **Tina** (free, Git-based, visual editing)

Any of these will let the Rabbi edit content via a web form.

---

## Final Notes

- ⚠️ The form is currently a placeholder (`alert()`). **Connect a real backend before going live.**
- ⚠️ The YouTube embed is a placeholder. **Replace with real video ID.**
- ⚠️ Gallery placeholders need real images.
- ⚠️ Rabbi photo circles use initials — replace with real photos when available.

Everything else is production-ready.

Good luck — בעז"ה תצליחו במלאכת הקודש.
