# Akash Kumar — Portfolio 2026

Ultra-premium Java Full Stack Developer portfolio built with React + Vite + Framer Motion.

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Run locally
npm run dev
# Opens at: http://localhost:5173

# 3. Build for production
npm run build

# 4. Preview production build
npm run preview
```

## 📁 Project Structure

```
portfolio-final/
├── public/               ← Put your images & PDF here
│   ├── profile.jpg           ← Your profile photo
│   ├── Akash_Kumar_Resume.pdf
│   ├── Calculator.png
│   ├── NotesApp.png
│   ├── Text-To-Speech.png
│   ├── To_Do_List.png
│   ├── Student-Management-System.png
│   ├── Library_management_System.png
│   └── logo.png
├── src/
│   ├── App.jsx           ← Main portfolio component
│   ├── index.css         ← All styles (CSS variables, dark/light mode)
│   └── main.jsx          ← React entry point
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## 🖼️ Required Public Assets

Place these files in the `/public` folder:

| File | Description |
|------|-------------|
| `profile.jpg` | Your photo (shown in hero section) |
| `Akash_Kumar_Resume.pdf` | Your CV (linked from Resume button) |
| `Calculator.png` | Calculator project screenshot |
| `NotesApp.png` | Notes app screenshot |
| `Text-To-Speech.png` | TTS app screenshot |
| `To_Do_List.png` | Todo list screenshot |
| `Student-Management-System.png` | SMS screenshot |
| `Library_management_System.png` | LMS screenshot |

## 🌗 Dark / Light Mode

The portfolio defaults to **dark mode**. Click the ☀️/🌙 button in the nav to toggle. Preference is saved in `localStorage`.

## 🚢 Deploy to Vercel (Recommended)

1. Push this folder to a GitHub repo
2. Go to [vercel.com](https://vercel.com) → New Project
3. Import your repo
4. Settings:
   - **Framework:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
5. Click Deploy ✅

## 🚢 Deploy to Netlify

1. Push to GitHub
2. Go to [netlify.com](https://netlify.com) → New Site from Git
3. Build command: `npm run build`
4. Publish directory: `dist`

## ✏️ Customisation

All personal data is in `src/App.jsx` at the top — update the `ME` object:

```js
const ME = {
  name: "Akash Kumar",
  email: "aakashkumar572@gmail.com",
  phone: "+91 9910360596",
  github: "https://github.com/Akash00032",
  linkedin: "https://www.linkedin.com/in/aakash-kumar-479a781b7",
  // ...
};
```

Update `PROJECTS`, `SKILLS`, `TIMELINE`, and `CERTS` arrays for your latest content.
