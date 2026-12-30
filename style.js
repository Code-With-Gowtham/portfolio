
const username = "Code-With-Gowtham";
const excludeRepo = "Code-With-Gowtham";

// Card text for each repository, keyed by its GitHub name.
// Repositories not listed here show their GitHub description and main language.
const projectDetails = {
  "Product-price-Intelligence": {
    title: "NEXBUY – Product Price Intelligence",
    liveUrl: "https://nexbuy-iov2.onrender.com",
    image: "images/nexbuy.webp",
    note: "The demo may take up to a minute to start.",
    description:
      "Compares product prices across stores, tracks price history and sends target-price alerts. Recommends products using TF-IDF text similarity.",
    tech: ["Python", "FastAPI", "scikit-learn", "MySQL", "JavaScript"]
  },
  "NextPulse_CRM": {
    title: "ClientComb CRM",
    liveUrl: "https://clientcomb-crm.onrender.com",
    image: "images/clientcomb.webp",
    note: "The demo may take up to a minute to start.",
    description:
      "A CRM for managing leads, customers and deals, with a Kanban pipeline, GST quotations and invoices, role-based access and an optional AI assistant.",
    tech: ["Python", "FastAPI", "MySQL", "JavaScript", "Claude API"]
  },
  "Advanced-Time-Table-Generator-": {
    title: "Advanced Timetable Generator",
    description:
      "A desktop app that builds timetables for multiple classes with constraint-based scheduling, prevents teacher clashes and exports to PDF and Excel.",
    tech: ["Electron", "React", "Node.js", "SQLite"]
  },
  "Student_management": {
    title: "Vertex Engineering College OS",
    description:
      "A college management platform for students, courses, attendance and marks, with admin, faculty and student roles and an analytics dashboard.",
    tech: ["React", "FastAPI", "MySQL", "JWT"]
  },
  "react-application": {
    title: "React Practice App",
    description:
      "A small app for practising React fundamentals: page routing, reusable components and shared state with Redux Toolkit.",
    tech: ["React", "Redux Toolkit", "React Router", "Vite"]
  },
  "portfolio": {
    title: "Portfolio Website",
    liveUrl: "https://gowthamporfolio.netlify.app/",
    image: "images/portfolio.webp",
    description:
      "This website. It loads my pinned GitHub projects through a Netlify serverless function and the GitHub GraphQL API.",
    tech: ["HTML", "CSS", "JavaScript", "Netlify Functions"]
  }
};

async function fetchPublicRepos() {
  const allRepos = [];

  for (let page = 1; ; page++) {
    const response = await fetch(
      `https://api.github.com/users/${username}/repos?sort=updated&per_page=100&page=${page}`
    );

    if (!response.ok) {
      throw new Error(`GitHub repositories returned ${response.status}.`);
    }

    const repos = await response.json();
    allRepos.push(...repos);
    if (repos.length < 100) break;
  }

  return allRepos.filter(repo => !repo.fork && repo.name !== excludeRepo);
}

async function fetchPinnedRepos() {
  const response = await fetch("/.netlify/functions/pinned-repos");

  if (!response.ok) {
    throw new Error(`Pinned repositories returned ${response.status}.`);
  }

  const repos = await response.json();
  if (!Array.isArray(repos)) {
    throw new Error("Pinned repositories response is invalid.");
  }
  return repos;
}

async function showProjects() {
  const grid = document.getElementById("projects-list");

  // The two requests are independent, so one failing does not affect the other
  const publicRequest = fetchPublicRepos();
  publicRequest
    .then(repos => {
      document.getElementById("projects-count").textContent = repos.length;
      document.getElementById("stats").hidden = false;
    })
    .catch(error => console.warn("Repository count unavailable.", error));

  try {
    // Pinned repositories require the Netlify function; use public repos on static hosts.
    let projects;
    try {
      projects = await fetchPinnedRepos();
    } catch (error) {
      console.warn("Pinned repositories unavailable; showing public repositories instead.", error);
      projects = (await publicRequest).slice(0, 6).map(repo => ({
        name: repo.name,
        description: repo.description || "Explore this project.",
        html_url: repo.html_url,
        homepage_url: repo.homepage,
        language: repo.language || "Not specified"
      }));
    }

    // Display pinned repositories or the static-host fallback
    grid.replaceChildren();

    // Projects with a screenshot come first so the rows stay even
    const hasImage = repo => Boolean(projectDetails[repo.name]?.image);
    projects.sort((a, b) => hasImage(b) - hasImage(a));

    projects.forEach(repo => {
      const details = projectDetails[repo.name] || {};
      const projectTitle = details.title || repo.name.replace(/[-_]+/g, " ").trim();

      const card = document.createElement("article");
      card.className = "project-card";

      if (details.image) {
        const image = document.createElement("img");
        image.className = "project-image";
        image.src = details.image;
        image.alt = `Screenshot of ${projectTitle}`;
        image.width = 800;
        image.height = 500;
        image.loading = "lazy";
        card.appendChild(image);
      }

      const title = document.createElement("h3");
      title.textContent = projectTitle;

      const description = document.createElement("p");
      description.className = "project-description";
      description.textContent = details.description || repo.description;

      const techList = document.createElement("ul");
      techList.className = "project-tech";
      const tech =
        details.tech || (repo.language !== "Not specified" ? [repo.language] : []);
      tech.forEach(name => {
        const item = document.createElement("li");
        item.textContent = name;
        techList.appendChild(item);
      });

      const actions = document.createElement("div");
      actions.className = "project-actions";

      const repoLink = document.createElement("a");
      repoLink.href = repo.html_url;
      repoLink.target = "_blank";
      repoLink.rel = "noopener noreferrer";
      repoLink.textContent = "View Code";
      repoLink.setAttribute("aria-label", `View code for ${projectTitle}`);
      actions.appendChild(repoLink);

      // The Website field on GitHub wins; liveUrl is used when it is empty
      const liveAddress = repo.homepage_url || details.liveUrl;
      if (liveAddress) {
        try {
          const liveUrl = new URL(liveAddress);
          if (liveUrl.protocol !== "https:" && liveUrl.protocol !== "http:") {
            throw new Error("Live project URL must use HTTP or HTTPS.");
          }

          const liveLink = document.createElement("a");
          liveLink.href = liveUrl.href;
          liveLink.target = "_blank";
          liveLink.rel = "noopener noreferrer";
          liveLink.className = "live-link";
          liveLink.textContent = "Live Demo";
          liveLink.setAttribute("aria-label", `Live demo of ${projectTitle}`);
          actions.appendChild(liveLink);
        } catch (error) {
          console.warn(`Ignoring invalid live URL for ${repo.name}.`, error);
        }
      }

      card.append(title, description);
      if (tech.length > 0) card.appendChild(techList);
      if (details.note) {
        const note = document.createElement("p");
        note.className = "project-note";
        note.textContent = details.note;
        card.appendChild(note);
      }
      card.appendChild(actions);
      grid.appendChild(card);
    });

    if (projects.length === 0) {
      grid.textContent = "No pinned repositories found.";
    }

  } catch (error) {
    console.error(error);
    grid.textContent =
      "Could not load projects. Please try again later.";
  }
}

showProjects();

const sections = document.querySelectorAll("section");

if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          sectionObserver.unobserve(entry.target);
        }
      });
    },
    { rootMargin: "0px 0px -100px 0px" }
  );

  sections.forEach(section => sectionObserver.observe(section));
} else {
  sections.forEach(section => section.classList.add("visible"));
}

// Highlight the menu link for the section being read
const menuLinks = document.querySelectorAll('.nav-links a[href^="#"]');

if ("IntersectionObserver" in window) {
  const menuObserver = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        const link = [...menuLinks].find(
          item => item.getAttribute("href") === `#${entry.target.id}`
        );
        if (!link) return;
        if (entry.isIntersecting) link.setAttribute("aria-current", "true");
        else link.removeAttribute("aria-current");
      });
    },
    { rootMargin: "-40% 0px -59% 0px" }
  );

  sections.forEach(section => menuObserver.observe(section));
}
