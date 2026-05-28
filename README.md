# InterviewIQ 🚀

InterviewIQ is an immersive, AI-powered mock interview platform designed to help candidates ace behavioral and technical engineering rounds. It features simulated voice-to-text engines, adaptive AI interviewers, and comprehensive post-session performance evaluations.

---

## 🎨 Premium Visual Upgrade
This version has been visually transformed with a modern **Deep Slate & Mint-Emerald Contrast System** modeled after leading platforms like Stripe, Vercel, and Linear:
* **Dynamic Canvas:** Features an interactive vertical sliding background grid.
* **Refined Aesthetics:** Glassmorphic navigation headers, tailored profile indicators, custom-designed input focus states, and beautiful score analytics charts.

---

## 🛠️ Tech Stack
* **Frontend:** React, Tailwind CSS, Vite, Redux Toolkit, Framer Motion (Motion), Recharts
* **Backend:** Node.js, Express, MongoDB (Mongoose), JSON Web Tokens (JWT)
* **Integrations:** Firebase Authentication (with auto-bypass for local testing)

---

## 🚀 Getting Started

### Prerequisites
* [Node.js](https://nodejs.org/) (v18 or higher)
* [MongoDB](https://www.mongodb.com/) (running locally on port `27017`)

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/kiransijwali04/Interview-IQ.git
   cd Interview-IQ
   ```

2. **Configure Environment Variables:**
   * **Backend Configuration (`server/.env`):**
     ```env
     PORT=8000
     MONGODB_URL=mongodb://127.0.0.1:27017/interviewiq
     JWT_SECRET=your_jwt_secret_key
     OPENROUTER_API_KEY=your_openrouter_api_key
     ```
   * **Frontend Configuration (`client/.env`):**
     ```env
     VITE_FIREBASE_APIKEY=your_firebase_api_key_or_leave_empty_for_dev_bypass
     ```

3. **Install Dependencies & Start Development Servers:**
   * **Start Backend Server:**
     ```bash
     cd server
     npm install
     npm run dev
     ```
   * **Start Frontend Server:**
     ```bash
     cd ../client
     npm install
     npm run dev
     ```

---

## 🛡️ Authentication Local Dev Bypass
To simplify local setup, the app features an automatic **Firebase Auth Bypass**:
* If `VITE_FIREBASE_APIKEY` is left blank or unconfigured in your local environment, clicking **"Continue with Google"** automatically logs you in as a **Demo Candidate** (`candidate@interviewiq.dev`) loaded with **500 mock interview credits**!
