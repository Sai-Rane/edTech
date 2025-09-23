# ClassIQ – EdTech React App

A simple EdTech front-end built with Vite + React. It includes a landing layout with a navbar and footer, authentication screens, and a courses listing page. Styling is done with plain CSS and the global font is Poppins (via Google Fonts).

## Features

- **Routing** with `react-router-dom` (`/`, `/login`, `/signup`, `/courses`)
- **Layout** via `Body` with persistent `Navbar` and conditional `Footer` (hidden on `/login` and `/signup`)
- **Auth Forms** using `react-hook-form` with validation messages
- **Courses** list rendered from a data object in `src/utils/CoursesObject.js`
- **Responsive UI** for Login and Footer, consistent design tokens (colors, spacing)

## Tech Stack

- **React + Vite**
- **react-router-dom** for client routing
- **react-hook-form** for form handling
- **Plain CSS** modules per component
- **Google Fonts**: Poppins (weights 400/500/600/700)

## Project Structure

```
src/
  assets/images/              # Logos and course images
  components/
    Body/Body.jsx             # Layout wrapper (Navbar + Outlet + Footer)
    Navbar/Navbar.jsx         # Top navigation
    Footer/Footer.jsx         # Footer with subscribe form and links
    Login/Login.jsx           # Login form (validation with react-hook-form)
    Signup/Signup.jsx         # Signup form (same styling/validation)
    Courses/Courses.jsx       # Courses list + basic cards
  utils/CoursesObject.js      # Course data (image URLs + meta)
  App.jsx                     # Routes
  App.css                     # Global styles (Poppins font, container)
```

## Routes

- `/` – Root layout
- `/login` – Login form
- `/signup` – Signup form
- `/courses` – Courses grid/list

## Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev
```

## Notes

- Images used by courses are imported in `src/utils/CoursesObject.js` to ensure bundler resolution.
- For demo purposes, credentials may be saved to `localStorage` in form submit handlers — do not use this in production.
