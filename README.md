# SK Tawfiq — Developer Portfolio

A responsive personal portfolio built with React to showcase my skills, projects, and journey as a frontend developer.

🔗 **Live Portfolio:** https://sktawfiq.github.io/portfolio/

📦 **GitHub Repository:** https://github.com/sktawfiq/portfolio

---

## About

I'm a Computer Science graduate from Bangladesh pursuing a career in frontend and web development.

I enjoy building responsive, accessible, and user-friendly web experiences while continuously improving my skills through practical projects.

This portfolio brings together my introduction, technical skills, selected projects, and professional contact information.

## Preview

![Portfolio desktop preview](screenshots/portfolio-desktop.png)

[View the full-page screenshot](screenshots/portfolio-full-page.png)

**Live Website:** [sktawfiq.github.io/portfolio](https://sktawfiq.github.io/portfolio/)

**Repository:** [github.com/sktawfiq/portfolio](https://github.com/sktawfiq/portfolio)

## Features

- Responsive layout for desktop, tablet, and mobile
- Component-based architecture using React
- Reusable project card component
- Data-driven project cards and social profile links
- About, Skills, Projects, and Contact sections
- Email-based resume request
- Skip-to-main-content link
- Keyboard-visible focus indicators
- Reduced-motion preference support
- Responsive project grid
- Semantic HTML landmarks

## Technologies

- React
- JavaScript
- HTML5
- CSS3
- Vite

## Development Tools

- npm
- ESLint
- Git
- GitHub
- GitHub Actions
- GitHub Pages

## Project Structure

```text
Portfolio/
├── .github/
│   └── workflows/
│       └── deploy.yml
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── screenshots/
│   ├── portfolio-desktop.png
│   └── portfolio-full-page.png
├── src/
│   ├── components/
│   │   ├── About.jsx
│   │   ├── Contact.jsx
│   │   ├── Footer.jsx
│   │   ├── Header.jsx
│   │   ├── Hero.jsx
│   │   ├── ProjectCard.jsx
│   │   ├── Projects.jsx
│   │   ├── Skills.jsx
│   │   └── SocialLinks.jsx
│   ├── data/
│   │   ├── projects.js
│   │   ├── skills.js
│   │   └── socialLinks.js
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .gitignore
├── eslint.config.js
├── index.html
├── package-lock.json
├── package.json
├── README.md
└── vite.config.js
```

## Run Locally

### Requirements

- Node.js
- npm

### Installation

Clone the repository:

```bash
git clone https://github.com/sktawfiq/portfolio.git
```

Navigate into the project:

```bash
cd portfolio
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Create a production build:

```bash
npm run build
```

Run ESLint:

```bash
npm run lint
```

## Selected Projects

| Project                   | Description                                     | Demo                                                           |
| ------------------------- | ----------------------------------------------- | -------------------------------------------------------------- |
| Professional Profile Card | Responsive profile card built with HTML and CSS | Not deployed                                                   |
| Landing Page              | Responsive landing page                         | [Live Demo](https://sktawfiq.github.io/landing-page/)          |
| Company Website Clone     | Responsive website recreation                   | [Live Demo](https://sktawfiq.github.io/company-website-clone/) |
| Todo App                  | JavaScript task manager with Local Storage      | [Live Demo](https://sktawfiq.github.io/todo-app/)              |
| Movie Search App          | Movie search application using the OMDb API     | Deployment pending                                             |

## What I Practiced

- Building reusable React components
- Passing data through props
- Rendering data-driven UI with array mapping
- Organizing project data separately from presentation
- Responsive layout using CSS Flexbox and Grid
- Semantic HTML and keyboard accessibility
- Production builds with Vite
- Automated deployment using GitHub Actions and GitHub Pages

## Accessibility

The portfolio includes:

- Semantic page landmarks
- Skip navigation link
- Keyboard-visible focus styles
- Responsive navigation layout
- Reduced-motion support
- Descriptive link labels

## Future Improvements

- Add individual project screenshots and verified source repository links
- Add LinkedIn when my professional profile is established
- Continue refining accessibility, SEO, and performance

## Author

**SK Tawfiq**

- GitHub: [@sktawfiq](https://github.com/sktawfiq)

---

Built with React and Vite.
