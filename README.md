# Gowtham's Portfolio

My personal website, showing my projects, skills, internships and resume.

**Live site: [gowthamporfolio.netlify.app](https://gowthamporfolio.netlify.app/)**

[![Home page of the portfolio website](images/portfolio.webp)](https://gowthamporfolio.netlify.app/)

## Features

- **Projects from GitHub:** the project cards come from the repositories pinned on my GitHub profile. If the pinned list can't be loaded, the site shows my recent public repositories instead.
- **Contact form:** messages are handled by Netlify Forms, with a hidden field to catch spam.
- **Resume page:** view the resume in the browser or download it as a PDF.
- **Responsive and accessible:** works on phones and desktops, supports keyboard navigation and respects reduced-motion settings.

## Tech stack

| Part | Built with |
|---|---|
| Frontend | HTML, CSS and JavaScript, with no framework or build step |
| Backend | A Netlify Function that calls the GitHub GraphQL API |
| Hosting and forms | Netlify |

## Featured projects

| Project | Description | Links |
|---|---|---|
| NEXBUY | Product price comparison with price history, alerts and recommendations | [Code](https://github.com/Code-With-Gowtham/Product-price-Intelligence) · [Demo](https://nexbuy-iov2.onrender.com) |
| ClientComb CRM | Leads, customers, deals, and GST quotations and invoices | [Code](https://github.com/Code-With-Gowtham/NextPulse_CRM) · [Demo](https://clientcomb-crm.onrender.com) |
| Advanced Timetable Generator | Desktop app that builds clash-free class timetables | [Code](https://github.com/Code-With-Gowtham/Advanced-Time-Table-Generator-) |
| Vertex Engineering College OS | Student, attendance and marks management for a college | [Code](https://github.com/Code-With-Gowtham/Student_management) |

The demos may take up to a minute to start.

## Run it locally

Clone the repository:

```bash
git clone https://github.com/Code-With-Gowtham/portfolio.git
cd portfolio
```

**Quick preview** (needs Python):

```bash
python -m http.server 8000
```

Open http://localhost:8000. This server can't run the Netlify Function, so the page shows recent public repositories instead of pinned ones.

**With pinned projects** (needs Node.js and a GitHub personal access token):

1. Install the Netlify CLI: `npm install -g netlify-cli`
2. Set the `GITHUB_TOKEN` environment variable to your token. Never commit it.
3. Run `netlify dev` and open the address it prints.

The contact form only works on the deployed site.

## Project structure

```text
├── index.html                          Main page
├── style.css                           Styles for the main page
├── style.js                            Project cards and page behaviour
├── resume.html                         Resume page
├── resume.jpg, resume.pdf              Resume image and download
├── favicon.svg                         Browser tab icon
├── images/                             Project screenshots and link preview
└── netlify/functions/pinned-repos.mjs  Fetches pinned GitHub repositories
```

## Deploy your own copy

1. Fork this repository and import it into Netlify.
2. Add `GITHUB_TOKEN` to the site's environment variables.
3. Change the GitHub username in `style.js` and `netlify/functions/pinned-repos.mjs`.
4. Edit `projectDetails` in `style.js` to set each card's title, description, tags, screenshot and demo link.
5. Replace the personal details, resume files and images with your own.
6. Turn on form detection under **Forms** in Netlify, then redeploy.

## Contact

- [LinkedIn](https://www.linkedin.com/in/gowtham-p-3372682a7)
- [GitHub](https://github.com/Code-With-Gowtham)
- [Contact form](https://gowthamporfolio.netlify.app/#contact)
