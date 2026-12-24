<div align="center">
  <img src="https://github.com/Da6-Dev/davi-portfolio/blob/master/public/apple-touch-icon.png?raw=true" alt="Logo" width="100">
  <h1><b>Personal Portfolio v2</b></h1>
  <p>A modern, dynamic, and multilingual web application to showcase my projects and skills.</p>

  <p>
    <a href="https://davipsss.netlify.app" target="_blank">
      <img src="https://img.shields.io/badge/View%20Live-3b82f6?style=for-the-badge&logo=netlify&logoColor=white" alt="Live Demo">
    </a>
    <img src="https://img.shields.io/badge/License-MIT-green?style=for-the-badge" alt="MIT License">
    [![Build Check](https://github.com/Da6-Dev/davi-portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/Da6-Dev/davi-portfolio/actions/workflows/ci.yml)
  </p>

  <p><a href="README.md">🇧🇷 Ler em Português</a></p>
</div>

<br>

<div align="center">
  <em>A preview of the portfolio in action.</em>
  <br><br>
  <img src="https://github.com/Da6-Dev/davi-portfolio/blob/master/cover.png?raw=true&v=2" alt="Portfolio Preview">
</div>

---

## 🚀 About The Project

This project is the second version of my personal portfolio, rebuilt from scratch to be a robust and scalable platform that reflects my skills in modern web development. The main goal is to have a central hub that updates automatically as I develop new projects, without needing to change the portfolio's code.

<br>

## ✨ Key Features

* **🎨 Responsive Design:** Fully adaptive interface with sidebar navigation on desktop and a bottom bar on mobile.
* **🌗 Light & Dark Theme:** Theme switcher persisted in `localStorage`.
* **🌍 Multilingual Support (i18n):** Available in Portuguese and English with automatic browser language detection and manual toggle.
* **🔗 Dynamic Projects from GitHub:** Consumes the GitHub API in real time. To add a new project:
  1. Add the `portfolio` topic to the repository.
  2. Include a `cover.png` image.
  3. (Optional) Add a `description.json` file for multilingual descriptions.
* **📄 Project Detail Pages:** Dedicated page per project that fetches and renders its `README.md`.
* **📊 Real-time Counters with Firebase:**
  * **Unique View Counter:** Registers each new visitor (once per browser).
  * **Like Counter:** Interactive button backed by Firestore.
* **🏷️ Dynamic Page Titles:** Updates the browser tab title per page for better UX and SEO.

<br>

## 🛠️ Tech Stack

<div align="center">
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React">
  <img src="https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite">
  <img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS">
  <img src="https://img.shields.io/badge/Firebase-FFCA28?style=for-the-badge&logo=firebase&logoColor=black" alt="Firebase">
  <img src="https://img.shields.io/badge/i18next-26A69A?style=for-the-badge&logo=i18next&logoColor=white" alt="i18next">
  <img src="https://img.shields.io/badge/Netlify-00C7B7?style=for-the-badge&logo=netlify&logoColor=white" alt="Netlify">
</div>

<br>

## ⚙️ Running Locally

### Prerequisites
* [Node.js](https://nodejs.org/) (v18+)
* [Git](https://git-scm.com/)

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Da6-Dev/davi-portfolio.git
   ```

2. **Navigate to the project folder:**
   ```bash
   cd davi-portfolio
   ```

3. **Install dependencies:**
   ```bash
   npm install
   ```

4. **Set up environment variables:**
   Create a `.env` file in the project root with your Firebase credentials:
   ```env
   VITE_FIREBASE_API_KEY="YOUR_API_KEY"
   VITE_FIREBASE_AUTH_DOMAIN="YOUR_AUTH_DOMAIN"
   VITE_FIREBASE_PROJECT_ID="YOUR_PROJECT_ID"
   VITE_FIREBASE_STORAGE_BUCKET="YOUR_STORAGE_BUCKET"
   VITE_FIREBASE_MESSAGING_SENDER_ID="YOUR_MESSAGING_SENDER_ID"
   VITE_FIREBASE_APP_ID="YOUR_APP_ID"
   ```

5. **Start the development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 📄 License

This project is licensed under the [MIT](LICENSE) License.

<p align="center">
  Developed by <a href="https://github.com/Da6-Dev">Davi Passos</a>.
</p>
