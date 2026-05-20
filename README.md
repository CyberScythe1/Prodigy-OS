# 🚀 Prodigy95 OS

**An intelligent, retro-futuristic workspace powered by Next.js, Firebase, and Google Gemini APIs.**

![Prodigy95 OS Banner](./public/screenshots/youtube-ai.png)

Prodigy95 OS is a comprehensive AI-powered web application built to simulate a sleek, productive desktop environment. It seamlessly integrates powerful Large Language Models (LLMs) to enhance daily productivity, featuring intelligent job searching, one-click YouTube video summarization, and a synchronized markdown notes ecosystem.

## ✨ Features

- 🖥️ **Retro-Futuristic Desktop UI:** Built using Next.js 16 (App Router), React 19, and Framer Motion for smooth, native-feeling micro-animations and window management.
- 🔐 **Secure Authentication:** Fully integrated Google OAuth via Firebase Authentication to securely manage user sessions.
- 📝 **Optimistic Notes Ecosystem:** A lightning-fast, hierarchical notes/folder application with Zustand state management. Features optimistic UI updates for instantaneous CRUD operations, seamlessly syncing in the background with Firebase Firestore.
- 📹 **YouTube AI Summarizer:** Extracts transcripts from YouTube videos using Firecrawl and processes them via the Google Gemini API to generate structured Executive Summaries and Key Insights.
- 💼 **Intelligent Job Search:** Scrapes and processes remote job boards via LLM extraction to find tailored opportunities based on your specific keywords and locations.
- 📊 **Analytical Tracking:** Tracks your productivity stats (videos summarized, jobs scanned) and persists them natively to Firebase Cloud Firestore using atomic increments to prevent cross-device conflicts.
- 🔔 **Global Toast Notifications:** Custom-built interactive success & error handling replacing standard browser alerts.

---

## 📸 Previews

### YouTube AI Summarizer
Automatically extract key insights and save them straight to your Notes.
![YouTube AI](./public/screenshots/youtube-ai.png)

### Lightning Fast Notes
An optimistic UI that feels like a native desktop application.
![Notes App](./public/screenshots/notes-app.png)

---

## 🛠️ Tech Stack

- **Frontend:** Next.js 16 (React 19), Tailwind CSS, Framer Motion
- **State Management:** Zustand
- **Backend & DB:** Firebase (Auth, Firestore), Next.js Serverless Route Handlers
- **AI & Scraping:** Google Gemini API (`gemini-2.5-flash`), Firecrawl API
- **Deployment:** Vercel (Edge-optimized)

---

## 🚀 Getting Started (Make It Your Own)

To run Prodigy95 OS locally or deploy it to your own Vercel account, follow these steps.

### 1. Clone the Repository
```bash
git clone https://github.com/CyberScythe1/Prodigy-OS.git
cd Prodigy-OS
npm install
```

### 2. Configure Environment Variables
Create a `.env.local` file in the root directory and populate it with your specific API keys:

```env
# Firebase Client Configuration (From Firebase Console)
NEXT_PUBLIC_FIREBASE_API_KEY="your-api-key"
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN="your-auth-domain.firebaseapp.com"
NEXT_PUBLIC_FIREBASE_PROJECT_ID="your-project-id"
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET="your-storage-bucket.appspot.com"
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID="your-sender-id"
NEXT_PUBLIC_FIREBASE_APP_ID="your-app-id"

# AI & Scraping Services
GEMINI_API_KEY="your-google-gemini-key"
FIRECRAWL_API_KEY="your-firecrawl-key"

# (Optional) Firebase Admin SDK for strict server-side validation
FIREBASE_PROJECT_ID="your-project-id"
FIREBASE_CLIENT_EMAIL="your-service-account-email"
FIREBASE_PRIVATE_KEY="your-service-account-private-key"
```

### 3. Setup Firebase
1. Create a Firebase project at [console.firebase.google.com](https://console.firebase.google.com/).
2. Enable **Firestore Database** (start in production mode).
3. Enable **Authentication** and turn on the **Google Sign-In** provider.
4. Ensure your local or deployed domains (`localhost`, `your-app.vercel.app`) are added to the **Authorized Domains** list in Firebase Authentication settings.

### 4. Run the Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser. The application will guide you to sign in with Google to access the tools.

---

## 🚀 Deployment

The fastest way to deploy this application is using [Vercel](https://vercel.com/):
1. Import the repository into your Vercel dashboard.
2. Copy the contents of your `.env.local` file into the **Environment Variables** section in Vercel.
3. Click **Deploy**.
4. Remember to add your new Vercel domain to your Firebase Authentication Authorized Domains list!

---
*Designed & Engineered for maximum productivity.*
