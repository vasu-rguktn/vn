/* ==========================================================================
   VASU NENINTHE // SPACE PORTFOLIO ENGINE (REACT + HTM + STARFIELD)
   ========================================================================== */

const PORTFOLIO_DATA = {
  identity: {
    penName: "vasu neninthe",
    fullName: "SRINIVASU CHALLAPALLI",
    brand: "VasTLabs",
    location: "Nuzvid, Andhra Pradesh, India",
    resumeUrl: "assets/resume.pdf",
    github: "https://github.com/vasu-rguktn",
    linkedin: "https://www.linkedin.com/in/vasu-neninthe/",
    instagram: "https://www.instagram.com/vasu_neninthe/",
    hackerrank: "https://www.hackerrank.com/profile/Vasu9491"
  },

  roles: [
    "Software Developer",
    "Assistant Professor",
    "Screenwriter",
    "AI Builder",
    "Storyteller"
  ],

  experienceRoles: [
    {
      date: "02/2024 – Present",
      role: "Assistant Professor & Associate Training & Placement Officer",
      org: "AP IIIT – RGUKT, Nuzvid"
    },
    {
      date: "11/2022 – 07/2023",
      role: "Graduate Technical Trainee",
      org: "Intel Technology India Pvt. Ltd, Bangalore"
    },
    {
      date: "01/2023 – 09/2023",
      role: "M.Tech · Computer Science & Engineering",
      org: "JNTU Kakinada"
    },
    {
      date: "03/2021 – 04/2021",
      role: "Freelance Web Developer",
      org: "Angeline Consulting Inc, Guntur"
    },
    {
      date: "06/2017 – 08/2021",
      role: "B.Tech · Computer Science & Engineering",
      org: "St. Mary's Group of Institutions, Guntur"
    },
    {
      date: "05/2019 – 06/2019",
      role: "Cyber Security Intern",
      org: "Supraja Technologies"
    },
    {
      date: "08/2017 – 03/2021",
      role: "NSS Volunteer / Organiser / Coordinator",
      org: "National Service Scheme"
    }
  ],

  skills: [
    { name: "HTML5", category: "web", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/html5/html5-original.svg" },
    { name: "CSS3", category: "web", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/css3/css3-original.svg" },
    { name: "JavaScript", category: "web", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/javascript/javascript-original.svg" },
    { name: "React", category: "web", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/react/react-original.svg" },
    { name: "Node.js", category: "web", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/nodejs/nodejs-original.svg" },
    { name: "Express.js", category: "web", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/express/express-original.svg", mono: true },
    { name: "MongoDB", category: "web", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/mongodb/mongodb-original.svg" },
    { name: "ASP.NET MVC", category: "web", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/dot-net/dot-net-original.svg" },
    { name: "WordPress", category: "web", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/wordpress/wordpress-plain.svg", mono: true },

    { name: "Python", category: "data-ai", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/python/python-original.svg" },
    { name: "SQL", category: "data-ai", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/mysql/mysql-original.svg" },
    { name: "MS Excel", category: "data-ai", icon: "assets/icons/excel.svg" },
    { name: "Power BI", category: "data-ai", icon: "assets/icons/powerbi.svg" },
    { name: "Machine Learning", category: "data-ai", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/scikitlearn/scikitlearn-original.svg" },
    { name: "Deep Learning", category: "data-ai", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/pytorch/pytorch-original.svg" },
    { name: "GenAI & Gemini", category: "data-ai", icon: "https://cdn.jsdelivr.net/npm/simple-icons@v13/icons/googlegemini.svg", mono: true },
    { name: "LLMs", category: "data-ai", icon: "https://cdn.jsdelivr.net/npm/simple-icons@v13/icons/openai.svg", mono: true },
    { name: "Agentic AI", category: "data-ai", icon: "https://cdn.jsdelivr.net/npm/simple-icons@v13/icons/langchain.svg", mono: true },

    { name: "Figma", category: "design", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/figma/figma-original.svg" },
    { name: "Photoshop", category: "design", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/photoshop/photoshop-original.svg" },
    { name: "Justinmind", category: "design", icon: "assets/icons/justinmind.svg" },
    { name: "Digital Marketing", category: "design", icon: "https://cdn.jsdelivr.net/npm/simple-icons@v13/icons/googleanalytics.svg", mono: true },

    { name: "Linux", category: "systems", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/linux/linux-original.svg" },
    { name: "Networking", category: "systems", icon: "https://cdn.jsdelivr.net/npm/simple-icons@v13/icons/cisco.svg", mono: true },
    { name: "Git & GitHub", category: "systems", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/git/git-original.svg" },
    { name: "Azure DevOps", category: "systems", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/azuredevops/azuredevops-original.svg" },
    { name: "Blockchain (Corda)", category: "systems", icon: "assets/icons/corda.svg" },
    { name: "Ethical Hacking / VAPT", category: "systems", icon: "https://cdn.jsdelivr.net/npm/simple-icons@v13/icons/kalilinux.svg", mono: true }
  ],

  projects: [
    {
      title: "Dharma",
      tag: "GovTech · Project Lead",
      desc: "Case Management System built with the District Police Office.",
      tech: ["Full Stack", "DBMS", "RBAC"],
      url: "https://github.com/vasu-rguktn"
    },
    {
      title: "70MM ai",
      tag: "GenAI · VasTLabs",
      desc: "Gemini film pre-production pipeline: idea to script, storyboard, and schedule.",
      tech: ["Gemini API", "Agentic AI", "React"],
      url: "https://github.com/vasu-rguktn"
    },
    {
      title: "VasTLabs Exam Platform",
      tag: "EdTech · VasTLabs",
      desc: "Proctored college exam platform with role dashboards and code execution.",
      tech: ["MERN", "Code Runner"],
      url: "https://github.com/vasu-rguktn"
    },
    {
      title: "Mail Sentinel AI",
      tag: "AI Automation",
      desc: "Gmail monitoring and intelligence assistant for placement mailboxes.",
      tech: ["Python", "LLMs", "Gmail API"],
      url: "https://github.com/vasu-rguktn"
    },
    {
      title: "RGUKT-N Lab Manual Portal",
      tag: "Campus Web",
      desc: "Lab manual archive and student practical submission portal.",
      tech: ["Web Tech", "SQL"],
      url: "https://github.com/vasu-rguktn"
    },
    {
      title: "AttendMate",
      tag: "Campus Utility",
      desc: "Section-wise attendance app with an interactive seat-grid interface.",
      tech: ["JavaScript", "DBMS"],
      url: "https://github.com/vasu-rguktn"
    },
    {
      title: "Mission Database Galaxy",
      tag: "Gamified SPA",
      desc: "Space-themed interactive SPA teaching DBMS to first-year students.",
      tech: ["SPA", "SQL Quests"],
      url: "https://github.com/vasu-rguktn"
    },
    {
      title: "Frame Notes",
      tag: "Cinema · Peer Review",
      desc: "Anonymous peer-review workspace for filmmakers and writers.",
      tech: ["MERN", "UI Design"],
      url: "https://github.com/vasu-rguktn"
    },
    {
      title: "Crowdsourcing Trust (Corda)",
      tag: "Research · IIP 2023",
      desc: "Blockchain credibility and traceability architecture using R3 Corda.",
      tech: ["R3 Corda", "Blockchain"],
      url: "https://github.com/vasu-rguktn"
    },
    {
      title: "Movie Recommendation System",
      tag: "Machine Learning",
      desc: "Collaborative filtering recommendation engine for cinema discovery.",
      tech: ["Python", "ML", "Pandas"],
      url: "https://github.com/vasu-rguktn"
    }
  ],

  highlights: [
    { value: "6+", label: "Hackathons Handled" },
    { value: "15+", label: "Projects Led" },
    { value: "SIH '24", label: "Winning Team Mentor" },
    { value: "IIP '23", label: "Research Publication" }
  ],

  scripts: [
    {
      genre: "Modern Romance · Drama",
      title: "RUKHMIKA VASANTH LA 50TH BREAK UP",
      theme: "A bittersweet loop of modern love, second chances, and growing up."
    },
    {
      genre: "Love Story · Village & Startup",
      title: "SEETHA KALISENU KRISHNANU",
      theme: "A tender romance woven through handloom sarees, village roots, and a startup dream."
    },
    {
      genre: "Youthful Drama · Father & Son",
      title: "VALMIKI RAAYANI RAMAYANAM",
      theme: "A coming-of-age bond between a restless teenager and his father."
    },
    {
      genre: "Urban Rom-Com",
      title: "TRAFFIC LO PELLI CHUPULU",
      theme: "An unexpected matchmaking spark caught in the chaos of city gridlock."
    }
  ]
};

/* ==========================================================================
   LIGHTWEIGHT STARFIELD & SHOOTING STARS
   ========================================================================== */

function initStarfield() {
  const canvas = document.getElementById("starfield");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const count = window.innerWidth < 768 ? 65 : 130;
  let w = 0;
  let h = 0;
  let px = 0;
  let py = 0;

  const stars = Array.from({ length: count }, () => ({
    x: Math.random(),
    y: Math.random(),
    r: Math.random() * 1.6 + 0.4,
    z: Math.random() * 0.7 + 0.3,
    phase: Math.random() * Math.PI * 2
  }));

  const meteors = [];
  let lastMeteor = 0;

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener("resize", resize, { passive: true });

  if (!reduced) {
    window.addEventListener("pointermove", (e) => {
      px = (e.clientX / w - 0.5) * 16;
      py = (e.clientY / h - 0.5) * 16;
    }, { passive: true });
  }

  function frame(now) {
    ctx.clearRect(0, 0, w, h);
    const scrollOffset = window.scrollY * 0.06;

    for (const s of stars) {
      s.phase += 0.018;
      const alpha = 0.38 + Math.sin(s.phase) * 0.35;
      const sx = ((s.x * w - px * s.z) + w) % w;
      const sy = ((s.y * h - scrollOffset * s.z - py * s.z) + h * 4) % h;
      ctx.fillStyle = s.z > 0.76 ? `rgba(56, 189, 248, ${alpha})` : `rgba(248, 250, 252, ${alpha})`;
      ctx.beginPath();
      ctx.arc(sx, sy, s.r, 0, Math.PI * 2);
      ctx.fill();
    }

    if (!reduced) {
      if (now - lastMeteor > 3500 && Math.random() < 0.025) {
        lastMeteor = now;
        meteors.push({
          x: Math.random() * w * 0.8,
          y: Math.random() * h * 0.35,
          vx: 10 + Math.random() * 4,
          vy: 4 + Math.random() * 2.5,
          life: 1
        });
      }

      for (let i = meteors.length - 1; i >= 0; i--) {
        const m = meteors[i];
        const grad = ctx.createLinearGradient(m.x, m.y, m.x - m.vx * 8, m.y - m.vy * 8);
        grad.addColorStop(0, `rgba(251, 191, 36, ${m.life})`);
        grad.addColorStop(1, "rgba(99, 102, 241, 0)");
        ctx.strokeStyle = grad;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(m.x, m.y);
        ctx.lineTo(m.x - m.vx * 8, m.y - m.vy * 8);
        ctx.stroke();

        m.x += m.vx;
        m.y += m.vy;
        m.life -= 0.024;
        if (m.life <= 0) meteors.splice(i, 1);
      }

      requestAnimationFrame(frame);
    }
  }

  requestAnimationFrame(frame);
}

/* ==========================================================================
   REACT + HTM APP
   ========================================================================== */

(() => {
  "use strict";

  const { useState, useEffect } = window.React;
  const html = window.htm.bind(window.React.createElement);

  const NAV_LINKS = [
    { id: "about", label: "About" },
    { id: "experience", label: "Experience" },
    { id: "skills", label: "Skills" },
    { id: "projects", label: "Projects" },
    { id: "writing", label: "Writing" }
  ];

  function App() {
    const [roleIdx, setRoleIdx] = useState(0);
    const [activeSection, setActiveSection] = useState("about");
    const [skillTab, setSkillTab] = useState("all");

    useEffect(() => {
      initStarfield();
    }, []);

    // Rotate role smoothly
    useEffect(() => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced) return;
      const id = setInterval(() => {
        setRoleIdx((i) => (i + 1) % PORTFOLIO_DATA.roles.length);
      }, 2600);
      return () => clearInterval(id);
    }, []);

    // Scroll reveal + spotlight card glow
    useEffect(() => {
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add("is-visible");
              obs.unobserve(e.target);
            }
          });
        },
        { threshold: 0.12 }
      );
      document.querySelectorAll(".reveal").forEach((el) => obs.observe(el));

      const onMove = (e) => {
        const card = e.target.closest(".glass-card");
        if (!card) return;
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - r.left}px`);
        card.style.setProperty("--my", `${e.clientY - r.top}px`);
      };
      document.addEventListener("pointermove", onMove, { passive: true });

      return () => {
        obs.disconnect();
        document.removeEventListener("pointermove", onMove);
      };
    }, [skillTab]);

    // Scroll spy
    useEffect(() => {
      const onScroll = () => {
        const y = window.scrollY + 160;
        let current = "about";
        for (const item of NAV_LINKS) {
          const sec = document.getElementById(item.id);
          if (sec && sec.offsetTop <= y) current = item.id;
        }
        setActiveSection(current);
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      return () => window.removeEventListener("scroll", onScroll);
    }, []);

    const closeNav = () => {
      const el = document.getElementById("cosmosNav");
      if (el && el.classList.contains("show") && window.bootstrap) {
        window.bootstrap.Collapse.getOrCreateInstance(el).hide();
      }
    };

    const filteredSkills = skillTab === "all"
      ? PORTFOLIO_DATA.skills
      : PORTFOLIO_DATA.skills.filter((s) => s.category === skillTab);

    return html`
      <div>
        <!-- Floating Glass Navbar -->
        <div className="nav-wrapper">
          <nav className="navbar navbar-expand-lg glass-nav" aria-label="Primary Navigation">
            <a className="navbar-brand brand-cursive" href="#top">${PORTFOLIO_DATA.identity.penName}</a>

            <button
              className="navbar-toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#cosmosNav"
              aria-controls="cosmosNav"
              aria-expanded="false"
              aria-label="Toggle navigation"
            >
              <span aria-hidden="true">☰</span>
            </button>

            <div className="collapse navbar-collapse" id="cosmosNav">
              <ul className="navbar-nav mx-auto gap-lg-1 py-2 py-lg-0">
                ${NAV_LINKS.map((n) => html`
                  <li className="nav-item" key=${n.id}>
                    <a
                      className=${`nav-link ${activeSection === n.id ? "active" : ""}`}
                      href=${`#${n.id}`}
                      onClick=${closeNav}
                    >
                      ${n.label}
                    </a>
                  </li>
                `)}
              </ul>

              <div className="d-flex gap-2 pb-2 pb-lg-0">
                <a
                  href=${PORTFOLIO_DATA.identity.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-social-glass py-1 px-3"
                  style=${{ minHeight: "38px", fontSize: "0.8rem" }}
                >
                  GitHub ↗
                </a>
              </div>
            </div>
          </nav>
        </div>

        <main id="main-content">
          <!-- Hero -->
          <header id="top" className="hero-stage">
            <div className="orbit-halo" aria-hidden="true"></div>

            <div className="container text-center position-relative">
              <span className="hero-kicker">
                <span className="kicker-dot" aria-hidden="true"></span>
                <span>${PORTFOLIO_DATA.identity.brand} · ${PORTFOLIO_DATA.identity.location}</span>
              </span>

              <h1 className="hero-signature">${PORTFOLIO_DATA.identity.penName}</h1>
              <p className="hero-tagline-name">${PORTFOLIO_DATA.identity.fullName}</p>

              <p className="hero-role-line mb-4">
                <span className="hero-role-accent">${PORTFOLIO_DATA.roles[roleIdx]}</span>
              </p>

              <div className="d-flex flex-wrap justify-content-center gap-2 gap-md-3">
                <a href=${PORTFOLIO_DATA.identity.linkedin} target="_blank" rel="noopener noreferrer" className="btn-cosmos">
                  LinkedIn ↗
                </a>
                <a href=${PORTFOLIO_DATA.identity.github} target="_blank" rel="noopener noreferrer" className="btn-social-glass">
                  GitHub ↗
                </a>
                <a href=${PORTFOLIO_DATA.identity.instagram} target="_blank" rel="noopener noreferrer" className="btn-social-glass">
                  Instagram ↗
                </a>
                <a href=${PORTFOLIO_DATA.identity.resumeUrl} download="Srinivasu_Challapalli_Resume.pdf" className="btn-social-glass">
                  Résumé ↓
                </a>
              </div>
            </div>
          </header>

          <!-- About (Concise, No Image) -->
          <section id="about" className="space-section">
            <div className="container">
              <div className="glass-card reveal">
                <div className="row align-items-center g-4">
                  <div className="col-lg-7">
                    <div className="section-eyebrow">About</div>
                    <h2 className="section-title mb-3">Code, Teaching & Cinema.</h2>
                    <p className="mb-0" style=${{ color: "var(--text-soft)", maxWidth: "56ch" }}>
                      Assistant Professor & Associate TPO at AP IIIT – RGUKT Nuzvid, building software under <strong>VasTLabs</strong> and crafting screenplays as <strong>neninthe</strong>.
                    </p>
                  </div>
                  <div className="col-lg-5 d-flex flex-wrap gap-2 justify-content-lg-end">
                    <span className="chip">AP IIIT – RGUKT Nuzvid</span>
                    <span className="chip">VasTLabs</span>
                    <span className="chip">Telugu · English · Hindi</span>
                    <span className="chip">Google Local Guide · Lv. 5</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <!-- Experience (Job Roles Only) -->
          <section id="experience" className="space-section">
            <div className="container">
              <div className="reveal">
                <div className="section-eyebrow">Experience</div>
                <h2 className="section-title">Career & Roles</h2>
              </div>

              <div className="role-timeline">
                ${PORTFOLIO_DATA.experienceRoles.map((item) => html`
                  <article className="glass-card role-card reveal" key=${item.date + item.role}>
                    <div className="role-date">${item.date}</div>
                    <h3 className="role-title">${item.role}</h3>
                    <div className="role-org">${item.org}</div>
                  </article>
                `)}
              </div>
            </div>
          </section>

          <!-- Skills -->
          <section id="skills" className="space-section">
            <div className="container">
              <div className="reveal">
                <div className="section-eyebrow">Toolkit</div>
                <h2 className="section-title mb-3">Skills & Stack</h2>
              </div>

              <div className="d-flex flex-wrap gap-2 mb-4 reveal" role="tablist" aria-label="Filter skills">
                ${[
                  { id: "all", label: "All" },
                  { id: "web", label: "Web" },
                  { id: "data-ai", label: "Data & AI" },
                  { id: "design", label: "Design" },
                  { id: "systems", label: "Systems" }
                ].map((t) => html`
                  <button
                    key=${t.id}
                    type="button"
                    role="tab"
                    aria-selected=${skillTab === t.id}
                    className=${`filter-tab ${skillTab === t.id ? "active" : ""}`}
                    onClick=${() => setSkillTab(t.id)}
                  >
                    ${t.label}
                  </button>
                `)}
              </div>

              <div className="row row-cols-2 row-cols-sm-3 row-cols-md-4 row-cols-lg-5 g-3 reveal">
                ${filteredSkills.map((s) => html`
                  <div className="col" key=${s.name}>
                    <div className="skill-pill h-100">
                      <img
                        src=${s.icon}
                        alt=${`${s.name} icon`}
                        className=${s.mono ? "icon-mono" : ""}
                        loading="lazy"
                        onError=${(e) => { e.target.src = "assets/favicon.svg"; }}
                      />
                      <span className="small fw-semibold">${s.name}</span>
                    </div>
                  </div>
                `)}
              </div>
            </div>
          </section>

          <!-- Projects & Highlights -->
          <section id="projects" className="space-section">
            <div className="container">
              <div className="reveal">
                <div className="section-eyebrow">Selected Work</div>
                <h2 className="section-title">Projects & Impact</h2>
              </div>

              <div className="row row-cols-2 row-cols-md-4 g-3 mb-4 reveal">
                ${PORTFOLIO_DATA.highlights.map((h) => html`
                  <div className="col" key=${h.label}>
                    <div className="glass-card text-center py-3 h-100">
                      <div className="fs-2 fw-bold" style=${{ fontFamily: "Syne, sans-serif", color: "var(--gold)" }}>${h.value}</div>
                      <div className="small" style=${{ color: "var(--text-muted)" }}>${h.label}</div>
                    </div>
                  </div>
                `)}
              </div>

              <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-3">
                ${PORTFOLIO_DATA.projects.map((p) => html`
                  <div className="col reveal" key=${p.title}>
                    <article className="glass-card h-100 d-flex flex-column justify-content-between">
                      <div>
                        <span className="project-tag">${p.tag}</span>
                        <h3 className="project-name">${p.title}</h3>
                        <p className="small mb-3" style=${{ color: "var(--text-soft)" }}>${p.desc}</p>
                      </div>
                      <div className="d-flex align-items-center justify-content-between gap-2 pt-2 border-top" style=${{ borderColor: "var(--border-glass)" }}>
                        <div className="d-flex flex-wrap gap-1">
                          ${p.tech.map((t) => html`<span className="chip" key=${t}>${t}</span>`)}
                        </div>
                        <a href=${p.url} target="_blank" rel="noopener noreferrer" className="small fw-semibold" style=${{ color: "var(--cyan)" }}>
                          Code ↗
                        </a>
                      </div>
                    </article>
                  </div>
                `)}
              </div>
            </div>
          </section>

          <!-- Writing -->
          <section id="writing" className="space-section">
            <div className="container">
              <div className="reveal">
                <div className="section-eyebrow">Screenwriting · neninthe</div>
                <h2 className="section-title">Stories in Orbit</h2>
              </div>

              <div className="row g-3 reveal">
                ${PORTFOLIO_DATA.scripts.map((s) => html`
                  <div className="col-sm-6 col-lg-3" key=${s.title}>
                    <article className="glass-card h-100 d-flex flex-column justify-content-between">
                      <div>
                        <span className="project-tag">${s.genre}</span>
                        <h3 className="script-title-courier">${s.title}</h3>
                      </div>
                      <p className="small mb-0" style=${{ color: "var(--text-soft)" }}>${s.theme}</p>
                    </article>
                  </div>
                `)}
              </div>
            </div>
          </section>
        </main>

        <!-- Minimal Footer with Socials Only -->
        <footer className="space-footer">
          <div className="container d-flex flex-wrap justify-content-between align-items-center gap-3">
            <div>
              <span className="brand-cursive me-3">${PORTFOLIO_DATA.identity.penName}</span>
              <span className="small" style=${{ color: "var(--text-muted)" }}>
                ${PORTFOLIO_DATA.identity.fullName} · ${PORTFOLIO_DATA.identity.brand}
              </span>
            </div>
            <div className="d-flex flex-wrap gap-2">
              <a href=${PORTFOLIO_DATA.identity.linkedin} target="_blank" rel="noopener noreferrer" className="btn-social-glass py-1 px-3" style=${{ minHeight: "40px" }}>LinkedIn ↗</a>
              <a href=${PORTFOLIO_DATA.identity.instagram} target="_blank" rel="noopener noreferrer" className="btn-social-glass py-1 px-3" style=${{ minHeight: "40px" }}>Instagram ↗</a>
              <a href=${PORTFOLIO_DATA.identity.github} target="_blank" rel="noopener noreferrer" className="btn-social-glass py-1 px-3" style=${{ minHeight: "40px" }}>GitHub ↗</a>
            </div>
          </div>
        </footer>
      </div>
    `;
  }

  document.addEventListener("DOMContentLoaded", () => {
    const rootEl = document.getElementById("root");
    if (rootEl && window.ReactDOM) {
      window.ReactDOM.createRoot(rootEl).render(html`<${App} />`);
    }
  });
})();
