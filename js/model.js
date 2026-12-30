/* =====================================================================
   MODEL — the data and state of the app. Never touches the DOM.
   Edit your content here: featured projects, skills, image overrides.
   ===================================================================== */

const Model = {

  githubUser: "SethO99",

  // Where the contact form delivers (via formsubmit.co relay)
  contactEmail: "obengseth21@gmail.com",

  // App state (read/written by the Controller, displayed by the View)
  state: {
    screen: "home",        // which screen is showing
    menuIndex: 0,          // selected item on the home menu
    reposLoaded: false,
    skillsBuilt: false,
  },

  // ---- Featured projects (hand-written, shown above the GitHub feed) ----
  featured: [
    {
      title: "SHOWER RUN",
      tag: "JavaScript", color: "#5c5af1", live: true,
      url: "https://github.com",
      cta: "View on GitHub →",
      img: "assets/projects/ShowerRun.png",
      desc: "Interactive browser-based game and web experience built with JavaScript, HTML, and CSS.",
    },
    {
      title: "PIZZA SHOP SIM",
      tag: "Java", color: "#b07219",
      url: "https://github.com",
      cta: "View on GitHub →",
      img: "assets/projects/Pizza-Shop-Sim.png",
      desc: "Object-oriented shop simulation game implementing order queues, state management, and game logic in Java.",
    },
    {
      title: "FLAPPY CLONE",
      tag: "Java", color: "#b07219",
      url: "https://github.com",
      cta: "View on GitHub →",
      img: "assets/projects/FLAPPY_CLONE.png",
      desc: "Arcade physics and collision-detection clone built from scratch in Java.",
    },
    {
      title: "SNAKE",
      tag: "Python", color: "#3572A5",
      url: "https://github.com",
      cta: "View on GitHub →",
      img: "assets/projects/SNAKE.png",
      desc: "Classic arcade Snake implementation in Python focusing on game loops, grid coordinates, and input handling.",
    },
  ],

  // Repos already shown in "featured" get hidden from the automatic GitHub feed below
  featuredRepoNames: [
    "ShowerRun",
    "Pizza-Shop-Sim",
    "FLAPPY_CLONE",
    "SNAKE",
  ],

  // Shown if the GitHub API can't be reached
  fallbackRepos: [
    {
      name: "GameCraftersGame1", language: "C++", stargazers_count: 0,
      html_url: "https://github.com",
      description: "Collaborative game development project built with the Game Crafters club.",
    },
    {
      name: "FirstGame", language: "C++", stargazers_count: 0,
      html_url: "https://github.com",
      description: "Foundational game programming prototype exploring 2D rendering, sprites, and movement mechanics.",
    },
  ],

  // Optional thumbnail overrides: repo name → image path.
  // Anything not listed is looked up at assets/projects/<RepoName>.png
  projectImages: {
    // "GameCraftersGame1": "assets/projects/gamecrafters.png",
  },

  langColors: {
    JavaScript: "#5c5af1", TypeScript: "#3178c6", Python: "#3572A5",
    PHP: "#4F5D95", CSS: "#663399", HTML: "#e34c26",
    "Jupyter Notebook": "#DA5B0B", MATLAB: "#e16737", Java: "#b07219",
    C: "#555", "C++": "#f34b7d", R: "#276DC3",
  },

  // ---- Skills screen ----
  skills: [
    { group: "Programming Languages", items: [
      ["C++", 82], ["Python", 85],
      ["Java", 80], ["JavaScript · HTML · CSS", 78],
      ["R", 75],
    ]},
    { group: "CS & Data Analytics", items: [
      ["Data Structures & Algorithms", 84], ["Object-Oriented Programming", 86],
      ["Computer Architecture", 78], ["Data Visualization (Matplotlib)", 82],
      ["Linear Algebra & Statistics", 80],
    ]},
    { group: "Tools & Product Workflow", items: [
      ["Git & GitHub", 88], ["VS Code · macOS CLI", 86],
      ["Game Development & Prototyping", 82], ["Agile & Iterative Sprints", 85],
      ["Technical Documentation", 84],
    ]},
  ],

  // ---- Data fetching ----
  async fetchRepos() {
    const skip = new Set(this.featuredRepoNames);
    try {
      const res = await fetch(
        `https://api.github.com/users/${this.githubUser}/repos?per_page=100&sort=updated`
      );
      if (!res.ok) throw new Error(res.status);
      const repos = (await res.json()).filter(r => !r.fork && !skip.has(r.name));
      return { repos, live: true };
    } catch {
      return { repos: this.fallbackRepos.filter(r => !skip.has(r.name)), live: false };
    }
  },
};
