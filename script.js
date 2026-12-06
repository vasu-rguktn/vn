/* ==========================================================================
   VASU NENINTHE // MINIMALIST REACT + BOOTSTRAP PORTFOLIO
   Edit PORTFOLIO_DATA below to update any text, links, or projects.
   ========================================================================== */

const PORTFOLIO_DATA = {
  identity: {
    name: "Srinivasu Challapalli",
    nickname: "Vasu",
    penName: "neninthe",
    brand: "VasTLabs",
    location: "Nuzvid, Andhra Pradesh, India",
    email: "vasuch9959@gmail.com",
    resumeUrl: "assets/resume.pdf",
    // Replace with your YouTube embed link
    showreelUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ?rel=0",
    // Replace with your Formspree / Web3Forms endpoint
    formEndpoint: "https://formspree.io/f/YOUR_FORM_ID"
  },

  roles: [
    "Software Developer",
    "Assistant Professor",
    "Screenwriter",
    "AI Builder"
  ],

  experienceMain: [
    {
      date: "02/2024 – Present",
      role: "Assistant Professor & Associate Training & Placement Officer",
      org: "AP IIIT – RGUKT, Nuzvid",
      bullets: [
        "Teach Web Technologies and Database Management Systems (DBMS) and mentor student AI initiatives.",
        "Coordinated 6+ hackathons as College SPOC; mentored 15+ projects including the SIH-2024 Winning Team.",
        "Project Lead for Dharma, a Case Management System developed with the District Police Office."
      ]
    },
    {
      date: "11/2022 – 07/2023",
      role: "Graduate Technical Trainee (8 Months)",
      org: "Intel Technology India Pvt. Ltd, Bangalore",
      bullets: [
        "Built an ASP.NET MVC business portal (75% of core requirements delivered in 2 months).",
        "Created a Power BI dashboard tracking Azure DevOps user stories via REST APIs.",
        "Developed an ML time-series model predicting crash type, date, and site (90% milestone in 3 months)."
      ]
    },
    {
      date: "01/2023 – 09/2023",
      role: "M.Tech in Computer Science & Engineering",
      org: "JNTU Kakinada · CGPA 8.34",
      bullets: [
        "Capstone: Blockchain-based Credibility and Traceability for Crowdsourcing Services using R3 Corda."
      ]
    },
    {
      date: "03/2021 – 04/2021",
      role: "Freelance Web Developer",
      org: "Angeline Consulting Inc, Guntur",
      bullets: [
        "Built the front-end static Learning Management System (LMS) and consultancy website."
      ]
    }
  ],

  experienceEarlier: [
    {
      date: "06/2017 – 08/2021",
      role: "B.Tech in Computer Science & Engineering",
      org: "St. Mary's Group of Institutions, Guntur · CGPA 7.38",
      bullets: []
    },
    {
      date: "05/2019 – 06/2019",
      role: "Cyber Security Intern",
      org: "Supraja Technologies",
      bullets: ["Focused on ethical hacking fundamentals and VAPT."]
    },
    {
      date: "08/2017 – 03/2021",
      role: "NSS Volunteer, Organiser & Coordinator",
      org: "National Service Scheme",
      bullets: []
    },
    {
      date: "2015 – 2017",
      role: "Intermediate (MPC) · 93.5%",
      org: "Sri Prakash Junior College",
      bullets: []
    },
    {
      date: "2014 – 2015",
      role: "S.S.C · 10.00 CGPA",
      org: "Secondary School Certificate",
      bullets: []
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

  strengths: [
    "Organised",
    "Creative",
    "Collaborative",
    "Attention to Detail",
    "Quick Learner",
    "Project Management"
  ],

  projects: [
    {
      id: "dharma",
      category: "GovTech · Project Lead",
      title: "Dharma",
      desc: "Case Management System built in collaboration with the District Police Office for streamlined tracking.",
      tech: ["Full Stack", "DBMS", "RBAC"],
      codeUrl: "https://github.com/vasu-rguktn"
    },
    {
      id: "70mm-ai",
      category: "GenAI · VasTLabs",
      title: "70MM ai",
      desc: "Gemini-based film pre-production pipeline from story idea and script to storyboard, call sheets, and budget.",
      tech: ["Gemini API", "Agentic AI", "React"],
      codeUrl: "https://github.com/vasu-rguktn"
    },
    {
      id: "vastlabs-exam",
      category: "EdTech · VasTLabs",
      title: "VasTLabs Exam Platform",
      desc: "Proctored college examination platform with faculty/student roles and live code execution.",
      tech: ["MERN Stack", "Proctoring", "Code Runner"],
      codeUrl: "https://github.com/vasu-rguktn"
    },
    {
      id: "mail-sentinel",
      category: "Automation · AI",
      title: "Mail Sentinel AI",
      desc: "Automated Gmail monitoring and intelligence tool built for placement-cell mailboxes.",
      tech: ["Python", "LLMs", "Gmail API"],
      codeUrl: "https://github.com/vasu-rguktn"
    },
    {
      id: "lab-portal",
      category: "Academic · Web",
      title: "RGUKT-N Lab Manual Portal",
      desc: "Lab manual upload, public download archive, and student submission portal.",
      tech: ["Web Tech", "SQL", "UI/UX"],
      codeUrl: "https://github.com/vasu-rguktn"
    },
    {
      id: "attendmate",
      category: "Utility · Campus",
      title: "AttendMate",
      desc: "Section-wise classroom attendance application featuring an interactive seat-grid interface.",
      tech: ["JavaScript", "DBMS", "Seat Grid"],
      codeUrl: "https://github.com/vasu-rguktn"
    },
    {
      id: "db-galaxy",
      category: "EdTech · SPA",
      title: "Mission Database Galaxy",
      desc: "Gamified single-page application designed to teach DBMS fundamentals to first-year students.",
      tech: ["SPA", "SQL Quests", "CSS3"],
      codeUrl: "https://github.com/vasu-rguktn"
    },
    {
      id: "frame-notes",
      category: "Cinema · Community",
      title: "Frame Notes",
      desc: "Anonymous peer-review workspace enabling filmmakers to share structured script feedback.",
      tech: ["MERN", "Peer Review", "UI Design"],
      codeUrl: "https://github.com/vasu-rguktn"
    },
    {
      id: "corda",
      category: "Research · Blockchain",
      title: "Crowdsourcing Trust on Corda",
      desc: "Credibility and traceability framework using R3 Corda, published in IIP Series 2023.",
      tech: ["R3 Corda", "Blockchain", "Security"],
      codeUrl: "https://github.com/vasu-rguktn"
    },
    {
      id: "movie-rec",
      category: "Machine Learning",
      title: "Movie Recommendation System",
      desc: "Cinema recommendation engine using collaborative filtering and similarity scoring.",
      tech: ["Python", "ML", "Pandas"],
      codeUrl: "https://github.com/vasu-rguktn"
    }
  ],

  highlights: [
    { value: "6+", label: "Hackathons Handled" },
    { value: "15+", label: "Projects Led" },
    { value: "SIH '24", label: "Winning Team Mentor" },
    { value: "8 Mos", label: "Intel India Trainee" }
  ],

  awards: [
    { year: "2024 & 2025", title: "Smart India Hackathon — College SPOC", detail: "RGUKT Nuzvid · Mentored SIH-2024 Winning Team" },
    { year: "2018", title: "Runner Up — Intelligent Cloud Computing Hackathon on AWS", detail: "Haul Innovations" },
    { year: "2019", title: "Google Web Designer Basics", detail: "Certified · September 2019" },
    { year: "2019", title: "WIDTH — Innovation & Design Thinking", detail: "National Workshop, JNTU Kakinada · March 2019" }
  ],

  publication: {
    title: "Blockchain Based Credibility and Traceability for Crowdsourcing Services",
    venue: "Advances in Cyber Security and Digital Forensics, Vol. 3 · IIP Series (2023)"
  },

  screenplayExcerpt: `INT. STUDY ROOM - NIGHT

Rain taps softly against the windowpane. Two monitors glow quietly: a terminal compiling code on the left, a screenplay draft on the right.

                    VASU
          Code organizes the world.
          Stories remind us why we build it.

He saves the file, closes the laptop, and steps out onto the quiet balcony.`,

  upcomingScripts: [
    {
      genre: "Sci-Fi Drama",
      title: "Signal from Sector 9",
      logline: "An engineer intercepts a radio transmission from a satellite that has not launched yet."
    },
    {
      genre: "Tech Thriller",
      title: "The Last Commit",
      logline: "During a 24-hour blackout, two estranged coders must trace an anonymous commit before sunrise."
    },
    {
      genre: "Coming of Age",
      title: "Frames of Nuzvid",
      logline: "Four campus friends borrow a camera to shoot a short film nobody thinks they can finish."
    }
  ],

  socials: [
    { name: "GitHub", handle: "@vasu-rguktn", url: "https://github.com/vasu-rguktn" },
    { name: "HackerRank", handle: "Vasu9491", url: "https://www.hackerrank.com/profile/Vasu9491" },
    { name: "Email", handle: "vasuch9959@gmail.com", url: "mailto:vasuch9959@gmail.com" },
    { name: "LinkedIn", handle: "Add LinkedIn URL", url: "https://www.linkedin.com/" },
    { name: "YouTube", handle: "Add YouTube URL", url: "https://www.youtube.com/" }
  ]
};

/* ==========================================================================
   REACT + HTM APPLICATION
   ========================================================================== */

(() => {
  "use strict";

  const { useState, useEffect } = window.React;
  const html = window.htm.bind(window.React.createElement);

  const NAV_ITEMS = [
    { id: "about", label: "About" },
    { id: "experience", label: "Experience" },
    { id: "skills", label: "Skills" },
    { id: "projects", label: "Projects" },
    { id: "recognition", label: "Recognition" },
    { id: "writing", label: "Writing" },
    { id: "contact", label: "Contact" }
  ];

  function App() {
    const [theme, setTheme] = useState(() => {
      return localStorage.getItem("vasu_theme") === "dark" ? "dark" : "light";
    });
    const [activeSection, setActiveSection] = useState("about");
    const [roleIndex, setRoleIndex] = useState(0);
    const [showEarlier, setShowEarlier] = useState(false);
    const [skillFilter, setSkillFilter] = useState("all");
    const [selectedProject, setSelectedProject] = useState(null);
    const [showreelOpen, setShowreelOpen] = useState(false);
    const [formStatus, setFormStatus] = useState("");

    // Apply light/dark theme to <html>
    useEffect(() => {
      document.documentElement.setAttribute("data-theme", theme);
      localStorage.setItem("vasu_theme", theme);
    }, [theme]);

    // Subtle role text rotation
    useEffect(() => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced) return;
      const timer = setInterval(() => {
        setRoleIndex((prev) => (prev + 1) % PORTFOLIO_DATA.roles.length);
      }, 2800);
      return () => clearInterval(timer);
    }, []);

    // Smooth scroll-reveal observer
    useEffect(() => {
      const elements = document.querySelectorAll(".reveal");
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );
      elements.forEach((el) => observer.observe(el));
      return () => observer.disconnect();
    }, [showEarlier, skillFilter]);

    // Scroll spy for nav highlight
    useEffect(() => {
      const onScroll = () => {
        const y = window.scrollY + 140;
        let current = "about";
        for (const item of NAV_ITEMS) {
          const el = document.getElementById(item.id);
          if (el && el.offsetTop <= y) current = item.id;
        }
        setActiveSection(current);
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      return () => window.removeEventListener("scroll", onScroll);
    }, []);

    // Escape closes active modal
    useEffect(() => {
      const onKey = (e) => {
        if (e.key === "Escape") {
          setSelectedProject(null);
          setShowreelOpen(false);
        }
      };
      window.addEventListener("keydown", onKey);
      return () => window.removeEventListener("keydown", onKey);
    }, []);

    const filteredSkills = skillFilter === "all"
      ? PORTFOLIO_DATA.skills
      : PORTFOLIO_DATA.skills.filter((s) => s.category === skillFilter);

    const handleNavClick = () => {
      const navCollapse = document.getElementById("mainNavbar");
      if (navCollapse && navCollapse.classList.contains("show") && window.bootstrap) {
        const instance = window.bootstrap.Collapse.getOrCreateInstance(navCollapse);
        instance.hide();
      }
    };

    const handleFormSubmit = async (e) => {
      e.preventDefault();
      const form = e.target;
      const data = Object.fromEntries(new FormData(form).entries());
      const endpoint = PORTFOLIO_DATA.identity.formEndpoint;

      if (!endpoint || endpoint.includes("YOUR_FORM_ID")) {
        setFormStatus("Opening your email client...");
        window.location.href = `mailto:${PORTFOLIO_DATA.identity.email}?subject=${encodeURIComponent(
          `Portfolio Inquiry from ${data.name}`
        )}&body=${encodeURIComponent(`From: ${data.name} (${data.email})\n\n${data.message}`)}`;
        return;
      }

      setFormStatus("Sending...");
      try {
        const res = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(data)
        });
        if (res.ok) {
          setFormStatus("Message sent. Thank you for reaching out.");
          form.reset();
        } else {
          setFormStatus("Unable to send right now. Please use direct email.");
        }
      } catch {
        setFormStatus("Network error. Please use direct email.");
      }
    };

    return html`
      <div>
        <!-- Sticky Responsive Navbar -->
        <nav className="navbar navbar-expand-lg sticky-top site-navbar" aria-label="Primary Navigation">
          <div className="container">
            <a className="navbar-brand d-inline-flex align-items-baseline gap-2" href="#top">
              <span className="name-small-caps d-none d-sm-inline">Srinivasu Challapalli</span>
              <span className="handwritten-signature fs-3">Vasu neninthe</span>
            </a>

            <div className="d-flex align-items-center gap-2 order-lg-3">
              <button
                type="button"
                className="theme-btn"
                onClick=${() => setTheme(theme === "light" ? "dark" : "light")}
                aria-label="Toggle light and dark theme"
              >
                <span aria-hidden="true">${theme === "light" ? "☾" : "☀"}</span>
                <span>${theme === "light" ? "Dark" : "Light"}</span>
              </button>

              <button
                className="navbar-toggler"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#mainNavbar"
                aria-controls="mainNavbar"
                aria-expanded="false"
                aria-label="Toggle navigation"
              >
                <span aria-hidden="true">☰</span>
              </button>
            </div>

            <div className="collapse navbar-collapse order-lg-2" id="mainNavbar">
              <ul className="navbar-nav mx-auto gap-lg-1 py-2 py-lg-0">
                ${NAV_ITEMS.map((item) => html`
                  <li className="nav-item" key=${item.id}>
                    <a
                      className=${`nav-link ${activeSection === item.id ? "active" : ""}`}
                      href=${`#${item.id}`}
                      onClick=${handleNavClick}
                    >
                      ${item.label}
                    </a>
                  </li>
                `)}
              </ul>
            </div>
          </div>
        </nav>

        <main id="main-content">
          <!-- Hero -->
          <header id="top" className="hero-section">
            <div className="container">
              <div className="reveal is-visible">
                <div className="d-flex flex-wrap align-items-baseline gap-3 mb-2">
                  <span className="name-small-caps">Srinivasu Challapalli</span>
                  <span className="handwritten-signature fs-2">Vasu neninthe</span>
                </div>
                <h1 className="hero-title mb-3">
                  Engineering software, mentoring talent, and writing stories for the screen.
                </h1>
                <p className="hero-subtitle mb-4">
                  Currently serving as an <span className="hero-role-rotator">${PORTFOLIO_DATA.roles[roleIndex]}</span> in Nuzvid, India — presented by <strong>VasTLabs</strong>.
                </p>

                <div className="d-flex flex-wrap gap-3">
                  <a href="#projects" className="btn-accent">View Projects</a>
                  <a
                    href=${PORTFOLIO_DATA.identity.resumeUrl}
                    download="Srinivasu_Challapalli_Resume.pdf"
                    className="btn-outline-clean"
                  >
                    Download Résumé
                  </a>
                  <button
                    type="button"
                    className="btn-outline-clean"
                    onClick=${() => setShowreelOpen(true)}
                  >
                    Watch Showreel
                  </button>
                </div>
              </div>
            </div>
          </header>

          <!-- About -->
          <section id="about" className="section-block">
            <div className="container">
              <div className="row align-items-center g-5">
                <div className="col-md-5 col-lg-4 reveal">
                  <div className="portrait-frame mx-auto mx-md-0">
                    <img
                      src="assets/profile-placeholder.svg"
                      alt="Portrait placeholder for Srinivasu Challapalli"
                      loading="lazy"
                    />
                  </div>
                </div>

                <div className="col-md-7 col-lg-8 reveal">
                  <span className="eyebrow">About</span>
                  <h2 className="section-heading">Code by day, cinema by night.</h2>
                  <p className="prose-measure text-muted-custom mb-3">
                    I am an Assistant Professor and Associate Training &amp; Placement Officer at <strong>AP IIIT – RGUKT Nuzvid</strong>, where I teach Web Technologies and Database Management Systems, mentor AI workflows, and lead student engineering projects.
                  </p>
                  <p className="prose-measure text-muted-custom mb-0">
                    Outside academia, I build practical software under <strong>VasTLabs</strong> and write screenplays under the pen name <strong>neninthe</strong>, working steadily toward directing feature cinema.
                  </p>

                  <div className="meta-list">
                    <div>
                      <span className="meta-label">Location</span>
                      <span className="meta-value">${PORTFOLIO_DATA.identity.location}</span>
                    </div>
                    <div>
                      <span className="meta-label">Languages</span>
                      <span className="meta-value">Telugu, English, Hindi</span>
                    </div>
                    <div>
                      <span className="meta-label">Interests</span>
                      <span className="meta-value">Writing, Playing, Google Local Guide (Lv. 5)</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <!-- Experience -->
          <section id="experience" className="section-block">
            <div className="container">
              <div className="reveal">
                <span className="eyebrow">Experience</span>
                <h2 className="section-heading">Academic, industry, and leadership track.</h2>
                <p className="section-lead">Key roles across higher education, enterprise software at Intel, and independent development.</p>
              </div>

              <div className="experience-list reveal">
                ${PORTFOLIO_DATA.experienceMain.map((item) => html`
                  <article className="experience-item" key=${item.date + item.role}>
                    <div className="experience-date">${item.date}</div>
                    <h3 className="experience-role">${item.role}</h3>
                    <div className="experience-org">${item.org}</div>
                    ${item.bullets.length > 0 && html`
                      <ul className="experience-bullets">
                        ${item.bullets.map((b, idx) => html`<li key=${idx}>${b}</li>`)}
                      </ul>
                    `}
                  </article>
                `)}
              </div>

              <div className="mt-4 pt-2 reveal">
                <button
                  type="button"
                  className="btn-outline-clean"
                  aria-expanded=${showEarlier}
                  onClick=${() => setShowEarlier(!showEarlier)}
                >
                  ${showEarlier ? "Hide Earlier Education & Internships" : "Show Earlier Education & Internships (2014–2021)"}
                </button>

                ${showEarlier && html`
                  <div className="experience-list mt-4">
                    ${PORTFOLIO_DATA.experienceEarlier.map((item) => html`
                      <article className="experience-item" key=${item.date + item.role}>
                        <div className="experience-date">${item.date}</div>
                        <h3 className="experience-role">${item.role}</h3>
                        <div className="experience-org">${item.org}</div>
                        ${item.bullets.length > 0 && html`
                          <ul className="experience-bullets">
                            ${item.bullets.map((b, idx) => html`<li key=${idx}>${b}</li>`)}
                          </ul>
                        `}
                      </article>
                    `)}
                  </div>
                `}
              </div>
            </div>
          </section>

          <!-- Skills -->
          <section id="skills" className="section-block">
            <div className="container">
              <div className="reveal">
                <span className="eyebrow">Skills</span>
                <h2 className="section-heading">Technical toolkit &amp; design systems.</h2>
                <p className="section-lead">Focused stack across full-stack web engineering, data analytics, applied AI, and visual design.</p>
              </div>

              <div className="filter-pills mb-4 reveal" role="tablist" aria-label="Skill categories">
                ${[
                  { id: "all", label: "All" },
                  { id: "web", label: "Web" },
                  { id: "data-ai", label: "Data & AI" },
                  { id: "design", label: "Design" },
                  { id: "systems", label: "Systems" }
                ].map((tab) => html`
                  <button
                    key=${tab.id}
                    type="button"
                    role="tab"
                    aria-selected=${skillFilter === tab.id}
                    className=${`filter-pill ${skillFilter === tab.id ? "active" : ""}`}
                    onClick=${() => setSkillFilter(tab.id)}
                  >
                    ${tab.label}
                  </button>
                `)}
              </div>

              <div className="row row-cols-2 row-cols-sm-3 row-cols-md-4 row-cols-lg-5 g-3 reveal">
                ${filteredSkills.map((skill) => html`
                  <div className="col" key=${skill.name}>
                    <div className="skill-tile h-100">
                      <img
                        src=${skill.icon}
                        alt=${`${skill.name} icon`}
                        className=${skill.mono ? "icon-mono" : ""}
                        loading="lazy"
                        onError=${(e) => { e.target.src = "assets/favicon.svg"; }}
                      />
                      <span>${skill.name}</span>
                    </div>
                  </div>
                `)}
              </div>

              <div className="mt-4 pt-3 reveal">
                <span className="meta-label mb-2">Core Strengths</span>
                <div className="d-flex flex-wrap gap-2">
                  ${PORTFOLIO_DATA.strengths.map((s) => html`
                    <span className="strength-tag" key=${s}>${s}</span>
                  `)}
                </div>
              </div>
            </div>
          </section>

          <!-- Projects -->
          <section id="projects" className="section-block">
            <div className="container">
              <div className="reveal">
                <span className="eyebrow">Projects</span>
                <h2 className="section-heading">Selected software &amp; AI work.</h2>
                <p className="section-lead">Production portals, campus tools, AI workflows, and research systems built with VasTLabs and student teams.</p>
              </div>

              <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
                ${PORTFOLIO_DATA.projects.map((proj) => html`
                  <div className="col reveal" key=${proj.id}>
                    <article className="clean-card clean-card-hover h-100 d-flex flex-column justify-content-between">
                      <div>
                        <span className="project-category">${proj.category}</span>
                        <h3 className="project-title">${proj.title}</h3>
                        <p className="project-desc">${proj.desc}</p>
                      </div>

                      <div>
                        <div className="d-flex flex-wrap gap-1 mb-3">
                          ${proj.tech.map((t) => html`<span className="tech-tag" key=${t}>${t}</span>`)}
                        </div>
                        <div className="d-flex align-items-center gap-3 pt-2 border-top" style=${{ borderColor: "var(--border-subtle)" }}>
                          <button
                            type="button"
                            className="btn btn-link p-0 project-link text-decoration-none"
                            onClick=${() => setSelectedProject(proj)}
                          >
                            Details
                          </button>
                          <a
                            href=${proj.codeUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="project-link"
                          >
                            GitHub ↗
                          </a>
                        </div>
                      </div>
                    </article>
                  </div>
                `)}
              </div>
            </div>
          </section>

          <!-- Recognition -->
          <section id="recognition" className="section-block">
            <div className="container">
              <div className="reveal">
                <span className="eyebrow">Recognition</span>
                <h2 className="section-heading">Milestones, awards &amp; research.</h2>
              </div>

              <div className="row row-cols-2 row-cols-md-4 g-3 mb-4 reveal">
                ${PORTFOLIO_DATA.highlights.map((h) => html`
                  <div className="col" key=${h.label}>
                    <div className="clean-card text-center h-100">
                      <div className="stat-number">${h.value}</div>
                      <div className="stat-label">${h.label}</div>
                    </div>
                  </div>
                `)}
              </div>

              <div className="row g-4 reveal">
                <div className="col-lg-7">
                  <div className="clean-card h-100">
                    <span className="meta-label mb-3">Honors &amp; Certifications</span>
                    <div className="d-flex flex-column gap-3">
                      ${PORTFOLIO_DATA.awards.map((a) => html`
                        <div key=${a.title}>
                          <div className="fw-semibold">${a.title} <span className="text-muted-custom fw-normal">(${a.year})</span></div>
                          <div className="small text-muted-custom">${a.detail}</div>
                        </div>
                      `)}
                    </div>
                  </div>
                </div>

                <div className="col-lg-5">
                  <div className="clean-card h-100 d-flex flex-column justify-content-center">
                    <span className="project-category mb-2">Research Publication · 2023</span>
                    <h3 className="h5 fw-bold mb-2">${PORTFOLIO_DATA.publication.title}</h3>
                    <p className="small text-muted-custom mb-0">${PORTFOLIO_DATA.publication.venue}</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <!-- Writing / Scripts -->
          <section id="writing" className="section-block">
            <div className="container">
              <div className="reveal">
                <span className="eyebrow">Writing · <span className="handwritten-signature fs-5 text-capitalize">Vasu neninthe</span></span>
                <h2 className="section-heading">Screenplays &amp; upcoming stories.</h2>
                <p className="section-lead">Short narrative excerpt and projects currently in development.</p>
              </div>

              <div className="row g-4 align-items-stretch reveal">
                <div className="col-lg-7">
                  <pre className="script-excerpt h-100">${PORTFOLIO_DATA.screenplayExcerpt}</pre>
                </div>

                <div className="col-lg-5 d-flex flex-column gap-3">
                  ${PORTFOLIO_DATA.upcomingScripts.map((s) => html`
                    <article className="clean-card" key=${s.title}>
                      <span className="project-category">${s.genre}</span>
                      <h3 className="h6 fw-bold mt-1 mb-1">${s.title}</h3>
                      <p className="small text-muted-custom mb-0">${s.logline}</p>
                    </article>
                  `)}
                </div>
              </div>
            </div>
          </section>

          <!-- Contact -->
          <section id="contact" className="section-block border-bottom-0">
            <div className="container">
              <div className="reveal">
                <span className="eyebrow">Contact</span>
                <h2 className="section-heading">Let's work together.</h2>
                <p className="section-lead">Open to software collaborations, AI workshops, academic talks, and filmmaking conversations.</p>
              </div>

              <div className="row g-4 reveal">
                <div className="col-lg-7">
                  <form className="clean-card" onSubmit=${handleFormSubmit}>
                    <div className="row g-3">
                      <div className="col-sm-6">
                        <label htmlFor="name" className="form-label small fw-semibold">Name</label>
                        <input id="name" name="name" type="text" required className="form-control form-control-clean" placeholder="Your name" />
                      </div>
                      <div className="col-sm-6">
                        <label htmlFor="email" className="form-label small fw-semibold">Email</label>
                        <input id="email" name="email" type="email" required className="form-control form-control-clean" placeholder="you@example.com" />
                      </div>
                      <div className="col-12">
                        <label htmlFor="message" className="form-label small fw-semibold">Message</label>
                        <textarea id="message" name="message" rows="4" required className="form-control form-control-clean" placeholder="How can we collaborate?"></textarea>
                      </div>
                      <div className="col-12 d-flex flex-wrap align-items-center gap-3 pt-1">
                        <button type="submit" className="btn-accent">Send Message</button>
                        <a href=${`mailto:${PORTFOLIO_DATA.identity.email}`} className="btn-outline-clean">
                          Email Directly
                        </a>
                      </div>
                      ${formStatus && html`<div className="col-12 small text-muted-custom">${formStatus}</div>`}
                    </div>
                  </form>
                </div>

                <div className="col-lg-5">
                  <div className="clean-card h-100">
                    <span className="meta-label mb-3">Direct Links</span>
                    <div className="d-flex flex-column gap-2">
                      ${PORTFOLIO_DATA.socials.map((s) => html`
                        <a
                          key=${s.name}
                          href=${s.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="social-row"
                        >
                          <span className="fw-semibold">${s.name}</span>
                          <span className="small text-muted-custom">${s.handle} ↗</span>
                        </a>
                      `)}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>

        <!-- Minimal Footer -->
        <footer className="site-footer border-top" style=${{ borderColor: "var(--border-subtle)" }}>
          <div className="container d-flex flex-wrap justify-content-between align-items-center gap-2">
            <span>© ${new Date().getFullYear()} <span className="name-small-caps">${PORTFOLIO_DATA.identity.name}</span> · <span className="handwritten-signature fs-5">Vasu neninthe</span> · ${PORTFOLIO_DATA.identity.brand}</span>
            <a href="#top" className="fw-semibold">Back to top ↑</a>
          </div>
        </footer>

        <!-- Project Detail Modal -->
        ${selectedProject && html`
          <div className="modal d-block" style=${{ backgroundColor: "rgba(0,0,0,0.55)" }} role="dialog" aria-modal="true" onClick=${() => setSelectedProject(null)}>
            <div className="modal-dialog modal-dialog-centered" onClick=${(e) => e.stopPropagation()}>
              <div className="modal-content modal-content-clean">
                <div className="modal-header modal-header-clean">
                  <h3 className="modal-title h5 fw-bold">${selectedProject.title}</h3>
                  <button type="button" className="btn-close" aria-label="Close" onClick=${() => setSelectedProject(null)}></button>
                </div>
                <div className="modal-body">
                  <span className="project-category d-block mb-2">${selectedProject.category}</span>
                  <p className="text-muted-custom">${selectedProject.desc}</p>
                  <div className="d-flex flex-wrap gap-1 mb-3">
                    ${selectedProject.tech.map((t) => html`<span className="tech-tag" key=${t}>${t}</span>`)}
                  </div>
                  <a href=${selectedProject.codeUrl} target="_blank" rel="noopener noreferrer" className="btn-accent">
                    View Repository ↗
                  </a>
                </div>
              </div>
            </div>
          </div>
        `}

        <!-- Showreel Modal -->
        ${showreelOpen && html`
          <div className="modal d-block" style=${{ backgroundColor: "rgba(0,0,0,0.65)" }} role="dialog" aria-modal="true" onClick=${() => setShowreelOpen(false)}>
            <div className="modal-dialog modal-lg modal-dialog-centered" onClick=${(e) => e.stopPropagation()}>
              <div className="modal-content modal-content-clean">
                <div className="modal-header modal-header-clean">
                  <h3 className="modal-title h5 fw-bold">Showreel — Vasu neninthe</h3>
                  <button type="button" className="btn-close" aria-label="Close" onClick=${() => setShowreelOpen(false)}></button>
                </div>
                <div className="modal-body">
                  <div className="ratio ratio-16x9 rounded overflow-hidden bg-dark">
                    <iframe
                      src=${PORTFOLIO_DATA.identity.showreelUrl}
                      title="Vasu neninthe Showreel"
                      allowFullScreen
                    ></iframe>
                  </div>
                  <p className="small text-muted-custom mt-2 mb-0">
                    Replace <code>showreelUrl</code> in <code>script.js</code> with your YouTube embed link.
                  </p>
                </div>
              </div>
            </div>
          </div>
        `}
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
