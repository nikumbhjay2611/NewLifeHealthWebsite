# 🏥 Newlife Healthcare — Website

A modern, fully responsive React website for **Newlife Healthcare**, Hadapsar, Pune.

---

## 🚀 Getting Started

### Prerequisites
- Node.js v16+ ([download](https://nodejs.org))
- npm (comes with Node.js)

### Local Development
```bash
# 1. Install dependencies
npm install

# 2. Start dev server (opens at http://localhost:3000)
npm start
```

### Production Build
```bash
npm run build
# Outputs to /build folder — ready to deploy
```

---

## 📦 Deploy on Vercel (Recommended — Free)

1. Push this project to a **GitHub repository**
2. Go to [vercel.com](https://vercel.com) → New Project
3. Import your GitHub repo
4. Framework: **Create React App** (auto-detected)
5. Click **Deploy** — done! 🎉

`vercel.json` is already configured for SPA routing.

---

## 📧 Setting Up the Contact Form (EmailJS)

The contact form uses [EmailJS](https://www.emailjs.com) — **free tier: 200 emails/month**.

### Steps:
1. Sign up at https://www.emailjs.com
2. Go to **Email Services** → Add a service (Gmail recommended) → Note the **Service ID**
3. Go to **Email Templates** → Create a template with these variables:
   ```
   From: {{from_name}} <{{from_email}}>
   Subject: {{subject}}
   
   Name: {{from_name}}
   Email: {{from_email}}
   Phone: {{phone}}
   Subject: {{subject}}
   
   Message:
   {{message}}
   ```
   - Set **To Email** to your address or use `{{to_email}}`
   - Note the **Template ID**
4. Go to **Account** → Note your **Public Key**
5. Open `src/components/Contact.jsx` and replace:
   ```js
   const EMAILJS_SERVICE_ID  = 'YOUR_SERVICE_ID';   // e.g. 'service_abc123'
   const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID';  // e.g. 'template_xyz789'
   const EMAILJS_PUBLIC_KEY  = 'YOUR_PUBLIC_KEY';   // e.g. 'user_xxxxxxx'
   ```

---

## ➕ Adding New Products

Open `src/data/products.js` and add a new object to the `products` array:

```js
{
  id: 13,                              // unique number
  name: "Knee Walker",                 // product name
  category: "Mobility Aids",           // appears in filter — use existing or create new
  description: "Short description.",   // shown on card
  imageSrc: "https://...",             // image URL (Unsplash, your own CDN, etc.)
}
```

**That's it!** New categories automatically appear in the filter bar.

---

## 🗂️ Project Structure

```
src/
├── App.jsx                  Root component
├── index.js                 Entry point
├── index.css                Global CSS + CSS variables + animations
├── data/
│   └── products.js          ← Add/edit products here
└── components/
    ├── Navbar.jsx/.css      Sticky nav, burger menu, scroll-aware glass effect
    ├── Hero.jsx/.css        3-slide carousel with animations + stats ticker
    ├── About.jsx/.css       Company overview with feature cards
    ├── Products.jsx/.css    Filterable product grid
    ├── Contact.jsx/.css     EmailJS form + info panel
    └── Footer.jsx/.css      4-column footer
```

---

## 🎨 Customization

All colors live in `src/index.css` as CSS variables:
```css
:root {
  --teal: #0e9e8a;        /* primary brand color */
  --accent: #00d4bb;      /* highlight / CTA color */
  --teal-deep: #075f54;   /* dark backgrounds */
  /* ... */
}
```

Change `--teal` and `--accent` to re-brand instantly.

---

## 📞 Business Info

| Field | Value |
|---|---|
| Phone | 9665124471 / 9665224821 |
| GSTIN | 27BSLPJ4896F1Z7 |
| Address | Shop No.34, Amar Samruddhi, Opp. Mulchand Mill, Ravi Darshan Chowk, Hadapsar, Pune – 411028 |
