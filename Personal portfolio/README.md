# 🚀 Interactive Developer Portfolio Website

Welcome to my personal developer portfolio website! This project is a modern, responsive, and glassmorphic single-page web app designed to showcase my projects, skills, and frontend development capabilities. It utilizes Vanilla CSS Custom Properties for themes and integrates real-time web APIs using asynchronous JavaScript.

---

## 🎨 Live Features

*   **Dynamic Theme Customizer:** Cycle through 4 curated color schemes (*Default Emerald, Cyberpunk Neon, Nord Frost, and Sunset Amber*). Your visual preference is automatically saved in `localStorage` so it persists across page refreshes.
*   **Bhopal Weather Status:** A real-time weather badge showing my local weather, conditions, and temperature, updated dynamically via the Open-Meteo API.
*   **Latest from GitHub:** Integrates with the GitHub REST API to fetch my latest non-fork public repositories dynamically, rendering cards with language badges and star counters.
*   **Live Currency Converter:** An interactive, glassmorphic widget inside the *Playground* section that calculates exchange rates on-the-fly using the ExchangeRate-API.
*   **Interactive Resume Modal:** A printable and clean modal summary of my skills, education, and experience, accessible through both the contact cards and optional extras.

---

## 🛠️ Tech Stack & APIs Used

### Technologies
*   **HTML5** – Semantic structures, screen reader attributes, and modal markup.
*   **CSS3** – Custom properties (for theme engine), CSS Grid & Flexbox, micro-animations, and glassmorphism styling.
*   **JavaScript (ES6+)** – Asynchronous `fetch` calls, dynamic DOM manipulation, IntersectionObserver (slide-in animations), and state persistence.

### Integration APIs (Key-Free & Direct)
1.  **Open-Meteo API** – For fetching live weather temperature and conditions.
2.  **GitHub REST API** – For loading real-time public repositories.
3.  **ExchangeRate-API** – For retrieving current global exchange values.

---

## 💻 Local Setup and Running

Since this project is built entirely with pure HTML, CSS, and Vanilla JavaScript, it requires no installation dependencies. You can run it locally in seconds:

### Method 1: Double-Click (Simple)
Simply open `index.html` directly in any web browser.

### Method 2: Local HTTP Server (Python)
To prevent potential CORS limitations from some APIs when loading from file paths, you can run a lightweight server:
1. Open your terminal/command prompt in the project folder.
2. Run the following command:
   ```bash
   python -m http.server 8000
   ```
3. Open `http://localhost:8000/` in your browser.

---

## 📬 Contact & Links
*   **GitHub:** [@sarthak806](https://github.com/sarthak806)
*   **LinkedIn:** [Sarthak Pandey](https://www.linkedin.com/in/sarthak-pandey-967463272/)
*   **Email:** sarthakpandey346@gmail.com
