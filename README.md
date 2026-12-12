# Frida's Memorial Clinic: Hospital Website

**A responsive, multi-page website for a fictional hospital, built with React 19, Vite and Bootstrap 5, and deployed automatically to GitHub Pages.**

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white)
![Bootstrap](https://img.shields.io/badge/Bootstrap-5-7952B3?logo=bootstrap&logoColor=white)
![React Router](https://img.shields.io/badge/React%20Router-7-CA4245?logo=reactrouter&logoColor=white)
![GitHub Pages](https://img.shields.io/badge/deploy-GitHub%20Pages-222222?logo=githubpages&logoColor=white)

**Live site:** https://slimjoey56.github.io/FrIda-s-Memorial-Clinic-/

## Features

- **Four pages** with client-side routing: Home, Services, About and Contact
- **Services grid** of six departments (General Medicine, Paediatrics, Surgery, Internal Medicine, Ultrasound & Imaging, 24/7 Pharmacy), stored as data and displayed by one reusable `ServiceCard` component
- **Accessible detail modal:** an `aria-modal` dialog that closes on Escape or a click outside it, and locks page scrolling while open
- **Scroll animations** with AOS, and each page opens scrolled to the top
- **Responsive layout** from mobile to desktop using Bootstrap's grid
- **Contact / appointment form**: a controlled React form with HTML5 validation and a confirmation message (front end only; nothing is sent to a server)
- **404 page** for unknown URLs

## Engineering

- Component-based structure: `Topbar`, `NavBar`, `Hero`, `ServicesGrid`, `ServiceCard`, `Footer`
- Content kept separate from layout: departments in `src/data/services.js`, contact details and navigation in `src/config/site.js`
- PropTypes on reusable components, plus accessible markup (labelled form fields, keyboard-closable dialog, `aria` attributes)
- ESLint with React Hooks rules
- **CI/CD:** on every push to `main`, GitHub Actions installs dependencies, lints, builds with Vite and publishes `dist/` to GitHub Pages

## Run locally

```bash
git clone https://github.com/Slimjoey56/FrIda-s-Memorial-Clinic-.git
cd FrIda-s-Memorial-Clinic-
npm install
npm run dev       # development server
npm run build     # production build in dist/
npm run lint      # code quality checks
```

## Project structure

```text
src/
├── components/   # NavBar, Hero, ServiceCard, ServicesGrid, Footer, ...
├── pages/        # Home, Services, About, Contact
├── data/         # services content
├── config/       # clinic details and navigation links
├── App.jsx       # routes
└── main.jsx      # entry point (router, Bootstrap, AOS)
```

## Next steps

- Connect the appointment form to a backend or form service
- A detailed page for each department
- Automated accessibility checks (axe) in CI

The clinic is fictional and the site is a portfolio project. Don't enter real patient information.

## Author

**Jehosaphat Brobbey Impiani**
[GitHub](https://github.com/Slimjoey56) · [LinkedIn](https://www.linkedin.com/in/jehosaphat-brobbey-impiani-9797b8252/)
