# LearnYT

[![Chrome Web Store](https://img.shields.io/badge/Chrome%20Web%20Store-Install%20LearnYT%20v1.2.0-2563eb?style=for-the-badge&logo=googlechrome&logoColor=white)](https://chromewebstore.google.com/detail/ojdmdeemjjbffpdcihmgnofhkkmaaomb)
[![Manifest V3](https://img.shields.io/badge/Manifest-V3-0ea5e9?style=for-the-badge)](public/manifest.json)
[![Privacy](https://img.shields.io/badge/Privacy-Local--First-22c55e?style=for-the-badge)](https://haripri0109r.github.io/learn_yt/privacy-policy.html)

**Transform YouTube into a distraction-free learning environment.**

👉 **[Install LearnYT from the Chrome Web Store](https://chromewebstore.google.com/detail/ojdmdeemjjbffpdcihmgnofhkkmaaomb)**

---

## 📖 Overview (v1.2.0)

LearnYT is a Manifest V3 Chrome extension built for students, developers, and lifelong learners who use YouTube to study. Rather than relying on brittle entertainment blocklists alone, LearnYT v1.2.0 enforces an **Educational-First** filtering architecture directly in your browser so you stay focused on your study topic without distractions.

### ✨ Key Features

- **🎯 Educational-First Feed Filtering**: Filters YouTube's **Homepage**, **Search Results**, **Watch Sidebar**, and **Subscriptions** (`/feed/subscriptions`, `/feed/channels`, and left Subscriptions drawer) to show affirmatively educational content while hiding entertainment and off-topic clickbait.
- **🚫 100% YouTube Shorts Elimination**: Unconditionally pauses, mutes, locks playback, and blocks `/shorts/*` routes (including educational Shorts), while hiding Shorts navigation buttons, shelves, carousels, and channel Shorts tabs across YouTube.
- **🛡️ Active Watch-Page Protection**: Guards against unhydrated placeholder titles (`"(110) YouTube"`), discards stale SPA metadata on navigation, and pauses/mutes/locks confirmed entertainment videos inside `#movie_player`—while leaving educational videos and active playlists untouched.
- **🧭 Personalized Learning Paths & Custom Topics**: Start Focus, Strict, or Always-On sessions with built-in career paths (**AI/ML**, **Data Science**, **Java Full Stack**, **Cyber Security**, **DevOps**, **UI/UX**) or custom study topics and keywords.
- **📊 Local Focus Analytics & CSV Export**: Track daily blocked/allowed counts, Shorts blocked, learning time, and session history in the built-in dashboard, with one-click RFC-4180 CSV export.
- **🔒 100% Local-First Privacy**: All classification, keyword expansion, preferences, and analytics run locally on your device using `chrome.storage.local`—zero external servers, zero telemetry, and zero third-party tracking.

---

## 🚀 How to Install

### Option 1: Chrome Web Store (Recommended)

1. Visit **[LearnYT on the Chrome Web Store](https://chromewebstore.google.com/detail/ojdmdeemjjbffpdcihmgnofhkkmaaomb)**.
2. Click **Add to Chrome**.
3. Pin the LearnYT icon to your toolbar, enter your study topic (e.g., `DSA`, `Spring Boot`, `Machine Learning`), and start a session.

### Option 2: Build & Load Unpacked Locally

```bash
git clone https://github.com/haripri0109r/learn_yt.git
cd learn_yt
npm install
npm run build
```

1. Open Chrome and navigate to `chrome://extensions`.
2. Enable **Developer mode** (top-right).
3. Click **Load unpacked** and select the generated `dist/` directory.

---

## 🛠️ Tech Stack

- **Frontend**: React 19, TypeScript 5, Tailwind CSS 4, Vite 6
- **Extension Architecture**: Chrome Manifest V3 (`storage`, `activeTab`, `tabs`, host-scoped to `*://*.youtube.com/*`) with self-contained IIFE content bundles (`document_start` CSS + `document_idle` observer/classifier)
- **Storage**: `chrome.storage.local` only

---

## 🔒 Privacy Policy

LearnYT processes all YouTube metadata and stores all preferences, session history, and analytics locally on your device. Read the full policy here:

👉 **[LearnYT Privacy Policy](https://haripri0109r.github.io/learn_yt/privacy-policy.html)**

---

## 📄 License

This project is licensed under the MIT License.

## 👨‍💻 Author

**Haripriyan A** — [GitHub](https://github.com/haripri0109r)
