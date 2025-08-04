# Gemini Frontend Clone Assignment

 Frontend Developer Role**

A modern Gemini-style AI chat interface built using React with simulated OTP login, chatroom management, AI conversations, image upload support, and modern UI/UX features.

## 🚀 Live Demo

👉 [Live Site](https://your-live-deployment-url.com)  
(Deployed on Vercel or Netlify)

## 📦 Tech Stack

| Feature               | Stack/Library                          |
|----------------------|----------------------------------------|
| Framework            | React (or Next.js 15)                  |
| Styling              | Tailwind CSS                           |
| State Management     | Zustand (or Redux)                     |
| Form Validation      | React Hook Form + Zod                  |
| Deployment           | Vercel or Netlify                      |
| Image Handling       | Base64 / Preview URLs (no backend)     |

---

## ✨ Features

### 1. 🔐 Authentication (OTP Login)
- OTP-based login/signup with country code picker
- Country codes fetched via `restcountries.com` API
- Simulated OTP send/verify using `setTimeout`
- Form validation with `React Hook Form + Zod`

### 2. 📋 Dashboard
- Chatroom list with create/delete functionality
- Toast notifications for user actions
- Debounced search bar to filter chatrooms
- Data persistence using `localStorage`

### 3. 💬 Chat Interface
- Full chat UI with:
  - AI + User messages with timestamps
  - Typing indicator: “Gemini is typing…”
  - Simulated AI replies with throttling delays
- Reverse infinite scroll to simulate pagination
- Image uploads (preview or base64)
- Copy-to-clipboard on message hover
- Auto-scroll to latest messages

### 4. 🌍 Global UX
- Mobile responsive layout
- Dark mode toggle
- Skeleton loaders during message loads
- Accessible via keyboard for all core actions


To run the 
step 1 : npm install
step 2 : npm start
---

## 🧑‍💻 Folder Structure

