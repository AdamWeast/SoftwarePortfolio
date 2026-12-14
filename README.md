# Software Portfolio

A personal software development portfolio designed to showcase
my technical background, professional experience, and software
engineering projects.

## Technologies

- JavaScript
- React
- React Router
- HTML5
- CSS3
- Node.js
- npm
- Vite
- Git and GitHub
- Netlify

## Features

- Responsive desktop and mobile layouts
- Centralized theme and color configuration
- Reusable React components
- Configuration-driven page routing
- Dynamically generated project cards
- Dynamic project detail pages
- Configurable screenshots and image galleries
- Embedded YouTube demonstrations and development logs
- Direct email and LinkedIn contact methods

## Project Structure

```text
SoftwarePortfolio/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── Footer.jsx
│   │   ├── MediaCard.jsx
│   │   ├── NavBar.jsx
│   │   ├── NavItem.jsx
│   │   └── ProjectCard.jsx
│   ├── config/
│   │   ├── PageConfig.js
│   │   └── ProjectConfig.js
│   ├── pages/
│   │   ├── About.jsx
│   │   ├── Contact.jsx
│   │   ├── Home.jsx
│   │   ├── ProjectDetails.jsx
│   │   └── Projects.jsx
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

## Getting Started

### Prerequisites

- Node.js
- npm

### Install Dependencies

```bash
npm install
```

### Run the Development Server

```bash
npm run dev
```

### Build for Production

```bash
npm run build
```

### Preview the Production Build

```bash
npm run preview
```

## Architecture

The application separates project data, page configuration,
reusable components, and presentation styling.

Page routes and navigation are defined in PageConfig.js.

Project information, screenshots, videos, and external links
are defined in ProjectConfig.js.

Project detail pages are generated dynamically, allowing
additional projects to be introduced without creating
additional page components.

## Deployment

The application is configured for static hosting through Netlify.

- Build command: npm run build
- Publish directory: dist

## Author

Adam Cebulski