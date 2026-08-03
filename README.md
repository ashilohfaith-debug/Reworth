# ReWorth — AI Waste Detector

A modern, responsive, and beautiful AI-powered waste identification website built for the Science Competition.

ReWorth uses **Google Gemini AI** to identify waste items and suggest proper recycling methods, helping you discover value in everyday waste and participate in a circular economy.

---

## 🎯 Features

- **🤖 AI Waste Detector** — Capture an image via your webcam or upload a file. The website directly calls the Google Gemini API to analyze the item.
- **📷 Instant Prompt Flow** — If you don't have a Gemini API Key configured, the website automatically prompts you to enter one once a photo is captured.
- **📖 Recycling Guide** — Complete bilingual (English & தமிழ்) guide with steps, tips, and instructions for 10 waste categories.
- **🌙 Theme Toggle** — Beautiful Dark Mode and Light Mode support with smooth transitions.
- **🌐 Bilingual Support** — Toggle language between English and தமிழ் instantly.
- **⚡ Serverless & Lightweight** — 100% client-side. No complex backend servers, local databases, or API configurations are required.

---

## 🚀 How to Run

Since the application is 100% static, there is **no setup required**:

1. **Double-click `index.html`** to open the site directly in your web browser.
2. Alternatively, serve it locally using a simple HTTP server:
   ```bash
   npx serve .
   ```
   Or use VS Code's *Live Server* extension.

---

## 🔑 How to use Gemini AI

1. Get a free API key at **[Google AI Studio](https://aistudio.google.com/app/apikey)**.
2. Go to the **AI Detector** section.
3. Click **📷 Camera** to capture a photo, or click **⬆ Upload** to select an image from your computer.
4. Once you capture the photo or upload the file:
   - If you haven't saved a key yet, a popup will ask for your Gemini API key.
   - Paste your key and click **Save & Analyze**.
5. The website will call Gemini and display the result:
   - **Waste Type** (e.g., Plastic Bottle, Aluminum Can)
   - **Category** (e.g., Recyclable Plastic, Metal)
   - **Disposal Instructions**
   - **Recycling Suggestions**
   - **Explanation** of why it belongs to that category.
6. The key is saved in your browser's local storage so you don't have to enter it again.
7. To change or update your API key at any time, click the **🤖 button** on the bottom-right of the screen.

---

## 📁 Project Structure

```
ReWorth/
├── css/
│   └── style.css       # Custom design system, styling, animations, and gradients
├── js/
│   ├── icons.js        # Placeholder for inline icon rendering (keeps page fast)
│   └── script.js       # Camera capture, local storage key setup, and direct Gemini API call logic
├── index.html          # Cleaned single-page HTML layout
└── README.md           # This document
```

*Have fun building a greener future!* ♻
