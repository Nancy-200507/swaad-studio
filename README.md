# Swaad Studio — Landing Page

A premium single-page site for Swaad Studio, built with React, Tailwind CSS, and Framer Motion.

## Run it

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (usually `http://localhost:5173`).

## Replace with your real logo

Your logo file wasn't attached when this was generated, so `src/components/Logo.jsx`
currently renders a wordmark placeholder in the brand colors. To swap it in:

1. Drop your logo file into `public/` (e.g. `public/logo.svg` or `public/logo.png`).
2. In `src/components/Logo.jsx`, replace the `<svg>...</svg>` mark with:
   ```jsx
   <img src="/logo.svg" alt="Swaad Studio" className="h-9 w-auto" />
   ```

## Replace placeholder images

All photography is pulled from Unsplash as placeholders (`Portfolio.jsx`,
`Transformation.jsx`). Swap the `src` URLs for real client photos before launch —
`alt` text on each `<img>` notes exactly what to replace it with.

## WhatsApp number

Update `WHATSAPP_NUMBER` at the top of `src/components/Contact.jsx` with your
real business WhatsApp number (country code, no `+` or spaces).

## Contact form

The form in `Contact.jsx` currently just shows a success state on submit.
Wire `handleSubmit` up to your backend, or a service like Formspree,
Resend, or a serverless function, to actually deliver submissions.

## Structure

```
src/
  components/
    Navbar.jsx
    Logo.jsx
    Hero.jsx
    Services.jsx
    Transformation.jsx   ← scroll-driven before/after "vendor to brand" reveal
    Portfolio.jsx
    Testimonials.jsx
    Contact.jsx
    Footer.jsx
  App.jsx
  main.jsx
  index.css
```
