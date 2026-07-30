# Ishwar S Patil | Portfolio Website

A modern, responsive personal portfolio built with React and Vite. This project showcases a developer’s profile through a polished single-page experience featuring a hero section, about section, skills, featured projects, and a contact form.

## ✨ Overview

This portfolio is designed to present a professional online presence in a clean and visually appealing way. It combines modern frontend practices with a simple structure, making it easy to customize for personal branding or future expansion.

## 🚀 Features

- Responsive one-page portfolio layout
- Smooth navigation between sections
- Dynamic hero section with a time-based greeting
- About section with personal introduction and profile image
- Skills section with visual progress indicators
- Projects section with project cards and links
- Contact section with a simple interactive form
- Light/dark theme toggle with saved preference
- Fast development experience using Vite

## 🛠️ Tech Stack

- React 19
- Vite 8
- React Router DOM
- CSS3
- ESLint

## 📁 Project Structure

```bash
src/
├── components/
│   ├── About/
│   ├── Contact/
│   ├── Footer/
│   ├── Header/
│   ├── Hero/
│   ├── Projects/
│   ├── Skills/
│   └── ThemeToggle/
├── data/
│   └── projects.js
├── App.jsx
├── main.jsx
└── index.css
```

## ▶️ Getting Started

### Prerequisites

Make sure you have the following installed:

- Node.js (recommended: latest LTS version)
- npm or yarn

### Installation

1. Clone the repository:

```bash
git clone <your-repository-url>
cd portfolio
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Open your browser and visit:

```bash
http://localhost:5173
```

## 📦 Available Scripts

- `npm run dev` — starts the local development server
- `npm run build` — builds the app for production
- `npm run preview` — previews the production build locally
- `npm run lint` — runs ESLint checks

## 🧱 Build Verification

The project was verified successfully by running:

```bash
npm run build
```

This completed successfully and generated a production build in the `dist` folder.

## 🎨 Customization

You can personalize the portfolio by updating:

- The content in the component files under `src/components`
- Project data in `src/data/projects.js`
- Styling in each component’s CSS file
- Images in the `public` folder

## 📝 Notes

The contact form is currently front-end only and shows a confirmation alert when submitted. For production use, it can be connected to a backend or email service.

## 🤝 Contact

Feel free to reach out through the contact section on the website if you want to connect or discuss opportunities.

## ⭐ Acknowledgements

- React
- Vite
- Open-source community and modern web development tools
