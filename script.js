/* =========================================================
   EDIT YOUR PORTFOLIO DETAILS RIGHT HERE 👇
   Replace the placeholders with your own name, role,
   skills, projects, and email.
   ========================================================= */
const PORTFOLIO_DATA = {
  name: "Gurajala Madhu",
  role: "Aspiring Backend Developer",
  tagline:
    "B.Tech CSE student (2028 Batch) from Vijayawada, AP with foundational skills in Node.js, Express, REST APIs, MySQL, and MongoDB — eager to grow into a strong backend engineer.",
  availability: "Seeking Backend Developer Intern • Summer 2027",
  email: "gurajalamadhu525@gmail.com",
  phone: "8341609372",
  location: "Vijayawada, AP",
  aboutSummary:
    "B.Tech CSE student with Intermediate MPC (70%) background, building REST APIs and database connections while growing step-by-step as a backend developer.",
  aboutStory1:
    "I'm a B.Tech Computer Science & Engineering student at Vikas College of Engineering and Technology (3-1 currently, CGPA 7.0 / 10) with an analytical Intermediate MPC (70%) background and hands-on basics in Backend Development.",
  aboutStory2:
    "I'm actively seeking a Backend Developer Internship (Summer 2027) to apply my Node.js, Express, REST API, and MySQL/MongoDB fundamentals while improving JWT authentication, Async/Await, and database design.",
  strengths: [
    "Backend Basics",
    "Quick Learner (1–2 mos)",
    "Hardworking",
    "Team Player",
    "English (Basic)",
    "Telugu (Native)",
    "Hindi (Basic)",
  ],
  education: [
    {
      title: "B.Tech, Computer Science & Engineering",
      meta: "Vikas College of Engineering and Technology • 2024 – 2028 (Expected)",
      desc: "3-1 Currently • CGPA: 7.0 / 10 (2-1: 7.0, 2-2: 7.0).",
    },
    {
      title: "Intermediate MPC — 70%",
      meta: "Board of Intermediate Education, AP",
      desc: "Strong analytical & logical thinking foundation.",
    },
    {
      title: "10th SSC — 60%",
      meta: "SSC Board, AP • Completed in 2022",
      desc: "Built core mathematics and science fundamentals.",
    },
  ],
  experience: [
    {
      title: "Backend Development — Self Learning & Academic Practice",
      meta: "Basics Level • REST APIs & Databases",
      desc: "Builds basic REST APIs (GET, POST, PUT, DELETE) with Node.js + Express, connects MySQL/MongoDB for CRUD operations, tests routes with Postman, and is currently improving JWT auth, Async/Await & DB design.",
    },
    {
      title: "Event Volunteer — College Tech & Cultural Fests",
      meta: "Vikas College • 3+ Fests • 200+ Students",
      desc: "Volunteered in coordinating 3+ college tech fests serving 200+ students, strengthening teamwork, communication, and execution.",
    },
  ],
  stats: [
    { value: 7, decimals: 1, suffix: "/10", label: "B.Tech CGPA" },
    { value: 70, decimals: 0, suffix: "%", label: "Intermediate MPC" },
    { value: 3, decimals: 0, suffix: "+", label: "College Tech Fests" },
    { value: 200, decimals: 0, suffix: "+", label: "Students Coordinated" },
  ],
  skills: [
    { name: "Node.js (Basics)", category: "backend", level: 70, icon: "⬢", note: "Server & Runtime Basics" },
    { name: "Express.js (Basics)", category: "backend", level: 70, icon: "⚡", note: "Routing & Middleware" },
    { name: "REST API & CRUD", category: "backend", level: 72, icon: "⇄", note: "GET, POST, PUT, DELETE" },
    { name: "MySQL (Basics)", category: "backend", level: 70, icon: "🗄", note: "Queries & Connections" },
    { name: "MongoDB (Basics)", category: "backend", level: 65, icon: "◈", note: "Basic CRUD & Storage" },
    { name: "SQL", category: "languages", level: 72, icon: "◎", note: "Relational Queries" },
    { name: "Python (Basics)", category: "languages", level: 68, icon: "✦", note: "Core Syntax & Logic" },
    { name: "Java (Basics)", category: "languages", level: 66, icon: "◇", note: "OOPs Foundations" },
    { name: "C Language", category: "languages", level: 70, icon: "⌘", note: "Procedural Programming" },
    { name: "JavaScript (Basics)", category: "languages", level: 72, icon: "◐", note: "Async & API Handling" },
    { name: "HTML & CSS", category: "frontend", level: 76, icon: "▣", note: "Full-Stack Understanding" },
    { name: "Postman (Basics)", category: "frontend", level: 74, icon: "↻", note: "REST API Testing" },
    { name: "Git & GitHub (Basics)", category: "frontend", level: 68, icon: "⎇", note: "Version Control" },
    { name: "VS Code & MySQL WB", category: "frontend", level: 78, icon: "🛠", note: "Daily Dev Tools" },
    { name: "DSA, OOPs, DBMS & OS", category: "cs", level: 66, icon: "★", note: "CS Core Fundamentals" },
  ],
  projects: [
    {
      title: "Student Management Backend API",
      year: "Academic",
      category: "Backend API",
      description:
        "Built a basic REST backend API for managing student records with full Create, Read, Update, and Delete (CRUD) endpoints returning JSON responses.",
      tags: ["Node.js", "Express", "MySQL", "Postman"],
      gradient: "linear-gradient(135deg, #0ea5e9 0%, #6366f1 55%, #ec4899 100%)",
      metrics: [
        { k: "CRUD", v: "Full Operations" },
        { k: "JSON", v: "API Responses" },
        { k: "MySQL", v: "Database Layer" },
      ],
      highlights: [
        "Implemented REST routes: /students and /students/:id with JSON responses.",
        "Built GET, POST, PUT, and DELETE handlers using Node.js and Express basics.",
        "Connected MySQL database and tested every endpoint thoroughly with Postman.",
      ],
      art: "grid",
    },
    {
      title: "Portfolio + Contact Form Backend",
      year: "2026",
      category: "Full-Stack Basics",
      description:
        "Personal 3D animated frontend portfolio paired with a basic Node.js backend designed to store contact form submissions in a database.",
      tags: ["HTML", "CSS", "JavaScript", "Node.js"],
      gradient: "linear-gradient(135deg, #06b6d4 0%, #3b82f6 52%, #8b5cf6 100%)",
      metrics: [
        { k: "3D UI", v: "Animated Frontend" },
        { k: "API", v: "Contact Handler" },
        { k: "DB", v: "Data Flow" },
      ],
      highlights: [
        "Learned end-to-end full-stack flow: Frontend → Backend API → Database.",
        "Features responsive dark UI, scroll animations, 3D project cards, and colour highlight toggle.",
        "Includes direct resume preview, download button, email & phone copy tools.",
      ],
      art: "rings",
    },
    {
      title: "REST API & Middleware Practice",
      year: "Self-Learn",
      category: "Backend Basics",
      description:
        "Hands-on practice building clean Express routing, middleware pipelines, request/response handling, status codes, and basic error handling.",
      tags: ["Express.js", "Routing", "Status Codes", "Postman"],
      gradient: "linear-gradient(135deg, #8b5cf6 0%, #ec4899 55%, #f59e0b 100%)",
      metrics: [
        { k: "4", v: "HTTP Methods" },
        { k: "1–2 mo", v: "Self-Learned" },
        { k: "JWT", v: "Learning Next" },
      ],
      highlights: [
        "Understands Routing, Middleware, Request/Response cycle, and HTTP status codes.",
        "Practices debugging and testing JSON payloads via Postman.",
        "Actively improving JWT authentication basics and Async/Await patterns.",
      ],
      art: "waves",
    },
    {
      title: "MySQL & MongoDB CRUD Lab",
      year: "Practice",
      category: "Databases",
      description:
        "Practice exercises writing basic SQL queries in MySQL Workbench and exploring document connections and CRUD operations with MongoDB.",
      tags: ["MySQL", "MongoDB", "SQL", "Workbench"],
      gradient: "linear-gradient(135deg, #10b981 0%, #06b6d4 52%, #6366f1 100%)",
      metrics: [
        { k: "SQL", v: "Relational Queries" },
        { k: "NoSQL", v: "MongoDB Basics" },
        { k: "DBMS", v: "Core Theory" },
      ],
      highlights: [
        "Comfortable with basic SELECT, INSERT, UPDATE, DELETE queries and DB connections.",
        "Uses MySQL Workbench for inspecting tables and verifying stored records.",
        "Currently strengthening database schema design fundamentals.",
      ],
      art: "prism",
    },
    {
      title: "College Tech Fest Volunteering",
      year: "Vikas College",
      category: "Leadership",
      description:
        "Volunteered in 3+ college tech and cultural fests supporting 200+ students through event coordination, teamwork, and on-ground execution.",
      tags: ["3+ Fests", "200+ Students", "Teamwork"],
      gradient: "linear-gradient(135deg, #f59e0b 0%, #ef4444 50%, #ec4899 100%)",
      metrics: [
        { k: "3+", v: "Tech Fests" },
        { k: "200+", v: "Students" },
        { k: "Team", v: "Coordination" },
      ],
      highlights: [
        "Collaborated smoothly with peers and organizers across multiple campus events.",
        "Built dependable communication and fast problem-solving habits.",
        "Demonstrated willingness to step up, learn quickly, and support teams.",
      ],
      art: "orbit",
    },
  ],
  socials: [
    { label: "Email Me", url: "mailto:gurajalamadhu525@gmail.com" },
    { label: "Call: 8341609372", url: "tel:8341609372" },
    { label: "View Resume", url: "assets/resume.jpg" },
  ],
};

/* =========================================================
   Theme Palettes (synced across CSS, 3D Hero, Stars & FX)
   ========================================================= */
const THEMES = {
  aurora: { rgb1: [34, 211, 238], rgb2: [139, 92, 246], rgb3: [236, 72, 153], rgb4: [251, 191, 36], hues: [188, 265, 326] },
  cyber:  { rgb1: [0, 245, 212],  rgb2: [0, 187, 249],  rgb3: [155, 93, 229], rgb4: [241, 91, 181], hues: [168, 198, 274] },
  solar:  { rgb1: [251, 191, 36], rgb2: [249, 115, 22], rgb3: [239, 68, 68],  rgb4: [253, 224, 71], hues: [42, 24, 4] },
  plasma: { rgb1: [168, 85, 247], rgb2: [236, 72, 153], rgb3: [56, 189, 248], rgb4: [192, 132, 252], hues: [275, 330, 198] },
};

let currentThemeKey = "aurora";
let highlightEnabled = false;
let heroEnergyBoost = 0;

function currentTheme() {
  return THEMES[currentThemeKey] || THEMES.aurora;
}

function rgba([r, g, b], a) {
  return `rgba(${r}, ${g}, ${b}, ${a})`;
}

/* =========================================================
   1. Hydrate Content from PORTFOLIO_DATA
   ========================================================= */
function populatePortfolio() {
  document.title = `${PORTFOLIO_DATA.name} — ${PORTFOLIO_DATA.role}`;
  const setText = (id, text) => {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  };

  setText("brandName", PORTFOLIO_DATA.name);
  setText("heroName", PORTFOLIO_DATA.name);
  setText("heroRole", PORTFOLIO_DATA.role);
  setText("heroTagline", PORTFOLIO_DATA.tagline);
  setText("availabilityText", PORTFOLIO_DATA.availability);
  setText("aboutSummary", PORTFOLIO_DATA.aboutSummary);
  setText("aboutStory1", PORTFOLIO_DATA.aboutStory1);
  setText("aboutStory2", PORTFOLIO_DATA.aboutStory2);
  setText("footerName", PORTFOLIO_DATA.name);
  setText("footerYear", String(new Date().getFullYear()));

  const emailEl = document.getElementById("contactEmail");
  if (emailEl) {
    emailEl.textContent = PORTFOLIO_DATA.email;
    emailEl.href = `mailto:${PORTFOLIO_DATA.email}`;
  }

  const phoneEl = document.getElementById("contactPhone");
  if (phoneEl && PORTFOLIO_DATA.phone) {
    phoneEl.textContent = PORTFOLIO_DATA.phone;
    phoneEl.href = `tel:${PORTFOLIO_DATA.phone}`;
  }

  const strengthChips = document.getElementById("strengthChips");
  if (strengthChips && PORTFOLIO_DATA.strengths) {
    strengthChips.innerHTML = PORTFOLIO_DATA.strengths
      .map((s) => `<span class="tag">${s}</span>`)
      .join("");
  }

  const eduExpGrid = document.getElementById("eduExpGrid");
  if (eduExpGrid && PORTFOLIO_DATA.education && PORTFOLIO_DATA.experience) {
    eduExpGrid.innerHTML = `
      <div class="glass-card timeline-card">
        <h3>🎓 Education</h3>
        <div class="timeline-list">
          ${PORTFOLIO_DATA.education
            .map(
              (item) => `
              <div class="timeline-item">
                <p class="timeline-title">${item.title}</p>
                <p class="timeline-meta">${item.meta}</p>
                <p class="timeline-desc">${item.desc}</p>
              </div>`
            )
            .join("")}
        </div>
      </div>
      <div class="glass-card timeline-card">
        <h3>⚙ Backend Practice &amp; Leadership</h3>
        <div class="timeline-list">
          ${PORTFOLIO_DATA.experience
            .map(
              (item) => `
              <div class="timeline-item">
                <p class="timeline-title">${item.title}</p>
                <p class="timeline-meta">${item.meta}</p>
                <p class="timeline-desc">${item.desc}</p>
              </div>`
            )
            .join("")}
        </div>
      </div>`;
  }

  const statsGrid = document.getElementById("statsGrid");
  if (statsGrid) {
    statsGrid.innerHTML = PORTFOLIO_DATA.stats
      .map(
        (stat) => `
        <div class="stat-card">
          <div class="stat-value" data-target="${stat.value}" data-decimals="${stat.decimals || 0}" data-suffix="${stat.suffix}">0${stat.suffix}</div>
          <div class="stat-label">${stat.label}</div>
        </div>`
      )
      .join("");
  }

  const skillsGrid = document.getElementById("skillsGrid");
  if (skillsGrid) {
    skillsGrid.innerHTML = PORTFOLIO_DATA.skills
      .map(
        (skill, i) => `
        <article class="skill-card" data-category="${skill.category}" style="transition-delay: ${Math.min(i * 50, 360)}ms">
          <div class="skill-top">
            <span class="skill-icon" aria-hidden="true">${skill.icon}</span>
            <span class="skill-pct">${skill.level}%</span>
          </div>
          <h3 class="skill-name">${skill.name}</h3>
          <p class="skill-tag">${skill.note}</p>
          <div class="skill-bar" aria-label="${skill.name} proficiency ${skill.level} percent">
            <div class="skill-fill" data-level="${skill.level}"></div>
          </div>
        </article>`
      )
      .join("");
  }

  const socialLinks = document.getElementById("socialLinks");
  if (socialLinks) {
    socialLinks.innerHTML = PORTFOLIO_DATA.socials
      .map(
        (s) =>
          `<a class="social-pill" href="${s.url}" target="_blank" rel="noopener noreferrer">${s.label} ↗</a>`
      )
      .join("");
  }
}

/* =========================================================
   2. Toast Helper & Spark Burst FX Canvas
   ========================================================= */
let toastTimer = null;
function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}

const fxParticles = [];
let fxLoopRunning = false;
function initFxCanvas() {
  const canvas = document.getElementById("fxCanvas");
  if (!canvas) return () => {};
  const ctx = canvas.getContext("2d");
  if (!ctx) return () => {};

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(window.innerWidth * dpr);
    canvas.height = Math.round(window.innerHeight * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  window.addEventListener("resize", resize);

  function tick() {
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    ctx.globalCompositeOperation = "lighter";
    for (let i = fxParticles.length - 1; i >= 0; i--) {
      const p = fxParticles[i];
      p.life -= 0.024;
      if (p.life <= 0) {
        fxParticles.splice(i, 1);
        continue;
      }
      p.x += p.vx;
      p.y += p.vy;
      p.vx *= 0.96;
      p.vy *= 0.96;
      p.vy += 0.06;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
      ctx.fillStyle = rgba(p.color, p.life);
      ctx.fill();
    }
    ctx.globalCompositeOperation = "source-over";
    if (fxParticles.length > 0) {
      requestAnimationFrame(tick);
    } else {
      fxLoopRunning = false;
    }
  }

  return (x, y, count = 28) => {
    const th = currentTheme();
    const palette = [th.rgb1, th.rgb2, th.rgb3, th.rgb4];
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
      const speed = 2.2 + Math.random() * 5.8;
      fxParticles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 0.8,
        size: 2.2 + Math.random() * 3.4,
        life: 0.75 + Math.random() * 0.4,
        color: palette[i % palette.length],
      });
    }
    if (!fxLoopRunning) {
      fxLoopRunning = true;
      requestAnimationFrame(tick);
    }
  };
}

let spawnBurst = () => {};

/* =========================================================
   3. Full-Viewport 3D Starfield & Constellation Background
   ========================================================= */
function initBackgroundStars() {
  const canvas = document.getElementById("bgCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let w = window.innerWidth;
  let h = window.innerHeight;
  let mouseX = 0;
  let mouseY = 0;
  let scrollShift = 0;

  function resize() {
    w = window.innerWidth;
    h = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.8);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  window.addEventListener("resize", resize);

  window.addEventListener(
    "pointermove",
    (e) => {
      mouseX = (e.clientX / w - 0.5) * 2;
      mouseY = (e.clientY / h - 0.5) * 2;
    },
    { passive: true }
  );

  window.addEventListener(
    "scroll",
    () => {
      scrollShift = window.scrollY;
    },
    { passive: true }
  );

  const count = window.innerWidth < 760 ? 52 : 95;
  const stars = Array.from({ length: count }, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    z: 0.35 + Math.random() * 1.15,
    vx: (Math.random() - 0.5) * 0.32,
    vy: (Math.random() - 0.5) * 0.28,
    size: 0.9 + Math.random() * 1.9,
  }));

  function render() {
    ctx.clearRect(0, 0, w, h);
    const th = currentTheme();
    const speedMult = highlightEnabled ? 1.8 : 1;
    const linkDist = w < 760 ? 95 : 135;

    const coords = [];
    for (const s of stars) {
      s.x += s.vx * s.z * speedMult;
      s.y += s.vy * s.z * speedMult;
      if (s.x < -20) s.x = w + 20;
      if (s.x > w + 20) s.x = -20;
      if (s.y < -20) s.y = h + 20;
      if (s.y > h + 20) s.y = -20;

      const px = s.x - mouseX * 26 * s.z;
      const py = ((s.y - scrollShift * 0.08 * s.z - mouseY * 22 * s.z) % h + h) % h;
      coords.push({ x: px, y: py, z: s.z, size: s.size });
    }

    // Subtle constellation links
    ctx.lineWidth = 0.8;
    for (let i = 0; i < coords.length; i++) {
      for (let j = i + 1; j < coords.length; j++) {
        const dx = coords[i].x - coords[j].x;
        const dy = coords[i].y - coords[j].y;
        const dist = Math.hypot(dx, dy);
        if (dist < linkDist) {
          const alpha = (1 - dist / linkDist) * (highlightEnabled ? 0.24 : 0.12);
          ctx.strokeStyle = rgba(i % 2 === 0 ? th.rgb1 : th.rgb2, alpha);
          ctx.beginPath();
          ctx.moveTo(coords[i].x, coords[i].y);
          ctx.lineTo(coords[j].x, coords[j].y);
          ctx.stroke();
        }
      }
    }

    // Stars
    for (let i = 0; i < coords.length; i++) {
      const c = coords[i];
      ctx.beginPath();
      ctx.arc(c.x, c.y, c.size, 0, Math.PI * 2);
      const col = i % 3 === 0 ? th.rgb1 : i % 3 === 1 ? th.rgb2 : th.rgb3;
      ctx.fillStyle = rgba(col, highlightEnabled ? 0.72 : 0.48);
      ctx.fill();
    }

    requestAnimationFrame(render);
  }
  requestAnimationFrame(render);
}

/* =========================================================
   4. Heading Highlight Controls & Live Theme Switcher
   ========================================================= */
function fireShockwave() {
  const wave = document.getElementById("shockwave");
  if (!wave) return;
  wave.classList.remove("fire");
  void wave.offsetWidth;
  wave.classList.add("fire");
}

function triggerHeadingPulse() {
  document.querySelectorAll("[data-heading]").forEach((heading, idx) => {
    heading.classList.remove("pulse-burst");
    void heading.offsetWidth;
    setTimeout(() => heading.classList.add("pulse-burst"), idx * 70);
  });
}

function setHighlightMode(enabled, originEvent = null) {
  highlightEnabled = enabled;
  document.body.classList.toggle("highlight-active", enabled);

  const navBtn = document.getElementById("navHighlightBtn");
  const heroBtn = document.getElementById("heroHighlightBtn");

  if (navBtn) {
    navBtn.setAttribute("aria-pressed", String(enabled));
    const label = navBtn.querySelector(".btn-label");
    if (label) label.textContent = enabled ? "Highlight On" : "Show Highlight";
  }

  if (heroBtn) {
    heroBtn.setAttribute("aria-pressed", String(enabled));
    const span = heroBtn.querySelector("span:last-child");
    if (span) span.textContent = enabled ? "Highlight Active (Hide)" : "Highlight Headings";
  }

  const hudMode = document.getElementById("hudMode");
  if (hudMode) hudMode.textContent = enabled ? "OVERDRIVE • 3D" : "BLOOM • 3D";

  if (enabled) {
    heroEnergyBoost = 1;
    triggerHeadingPulse();
    fireShockwave();
    if (originEvent && typeof originEvent.clientX === "number") {
      spawnBurst(originEvent.clientX, originEvent.clientY, 32);
    } else {
      spawnBurst(window.innerWidth / 2, 140, 28);
    }
    showToast("✦ Heading colour highlights activated!");
  } else {
    showToast("Heading highlights turned off");
  }
}

function setTheme(key) {
  if (!THEMES[key]) return;
  currentThemeKey = key;
  document.documentElement.setAttribute("data-theme", key);

  const codeTheme = document.getElementById("codeTheme");
  if (codeTheme) codeTheme.textContent = `"${key}"`;

  document.querySelectorAll("[data-theme-pick]").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.themePick === key);
  });

  heroEnergyBoost = Math.max(heroEnergyBoost, 0.8);
  fireShockwave();
  showToast(`Switched accent theme to ${key[0].toUpperCase() + key.slice(1)}`);
}

function initHighlightAndTheme() {
  document.getElementById("navHighlightBtn")?.addEventListener("click", (e) => setHighlightMode(!highlightEnabled, e));
  document.getElementById("heroHighlightBtn")?.addEventListener("click", (e) => setHighlightMode(!highlightEnabled, e));

  document.querySelectorAll("[data-trigger-highlight]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      if (!highlightEnabled) {
        setHighlightMode(true, e);
      } else {
        heroEnergyBoost = 1;
        triggerHeadingPulse();
        fireShockwave();
        spawnBurst(e.clientX || window.innerWidth / 2, e.clientY || 240, 28);
        showToast("✦ Highlight wave replayed!");
      }
    });
  });

  document.querySelectorAll("[data-theme-pick]").forEach((btn) => {
    btn.addEventListener("click", () => setTheme(btn.dataset.themePick));
  });

  document.querySelectorAll("[data-heading]").forEach((heading) => {
    heading.setAttribute("title", "Click to toggle colour highlight");
    heading.addEventListener("click", (e) => {
      heading.classList.toggle("is-highlighted");
      heading.classList.remove("pulse-burst");
      void heading.offsetWidth;
      heading.classList.add("pulse-burst");
      spawnBurst(e.clientX, e.clientY, 18);
    });
  });
}

/* =========================================================
   5. Advanced Real-Time 3D Sculpture Engine (Hero Canvas)
      Shaded Facets + Additive Bloom + 4 Morphable Shapes
   ========================================================= */
function initHero3D() {
  const canvas = document.getElementById("heroCanvas");
  const shapeLabel = document.getElementById("shapeLabel");
  const hudEnergy = document.getElementById("hudEnergy");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let width = 480;
  let height = 480;

  function resize() {
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    width = rect.width;
    height = rect.height;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  window.addEventListener("resize", resize);

  // Geometry builders
  function buildTorusKnot() {
    const points = [];
    const edges = [];
    const steps = 180;
    for (let i = 0; i < steps; i++) {
      const t = (i / steps) * Math.PI * 2;
      const r = 1.02 + 0.44 * Math.cos(3 * t);
      points.push([r * Math.cos(2 * t), r * Math.sin(2 * t), 0.56 * Math.sin(3 * t)]);
      edges.push([i, (i + 1) % steps]);
      if (i % 2 === 0) edges.push([i, (i + 30) % steps]);
      if (i % 6 === 0) edges.push([i, (i + 60) % steps]);
    }
    return { points, edges, faces: [], label: "Torus Knot • 60 FPS" };
  }

  function buildCrystal() {
    const phi = (1 + Math.sqrt(5)) / 2;
    const raw = [
      [-1, phi, 0], [1, phi, 0], [-1, -phi, 0], [1, -phi, 0],
      [0, -1, phi], [0, 1, phi], [0, -1, -phi], [0, 1, -phi],
      [phi, 0, -1], [phi, 0, 1], [-phi, 0, -1], [-phi, 0, 1],
    ];
    const points = raw.map(([x, y, z]) => {
      const len = Math.hypot(x, y, z) || 1;
      return [(x / len) * 1.4, (y / len) * 1.4, (z / len) * 1.4];
    });
    const faces = [
      [0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11],
      [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8],
      [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9],
      [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1],
    ];
    const edges = [];
    const seen = new Set();
    for (const [a, b, c] of faces) {
      for (const [u, v] of [[a, b], [b, c], [c, a]]) {
        const key = u < v ? `${u}-${v}` : `${v}-${u}`;
        if (!seen.has(key)) {
          seen.add(key);
          edges.push([u, v]);
        }
      }
    }
    // Inner glowing octahedron core
    const offset = points.length;
    const inner = [[0.64, 0, 0], [-0.64, 0, 0], [0, 0.64, 0], [0, -0.64, 0], [0, 0, 0.64], [0, 0, -0.64]];
    points.push(...inner);
    for (let i = 0; i < inner.length; i++) {
      for (let j = i + 1; j < inner.length; j++) {
        if (Math.hypot(inner[i][0] - inner[j][0], inner[i][1] - inner[j][1], inner[i][2] - inner[j][2]) < 0.96) {
          edges.push([offset + i, offset + j]);
        }
      }
    }
    return { points, edges, faces, label: "Geodesic Crystal • 60 FPS" };
  }

  function buildHyperSphere() {
    const points = [];
    const edges = [];
    const rings = 9;
    const segs = 24;
    for (let r = 0; r < rings; r++) {
      const lat = ((r + 1) / (rings + 1) - 0.5) * Math.PI;
      const y = Math.sin(lat) * 1.32;
      const rad = Math.cos(lat) * 1.32;
      const base = points.length;
      for (let s = 0; s < segs; s++) {
        const lon = (s / segs) * Math.PI * 2;
        points.push([Math.cos(lon) * rad, y, Math.sin(lon) * rad]);
        edges.push([base + s, base + ((s + 1) % segs)]);
        if (r > 0 && s % 2 === 0) edges.push([base + s, base - segs + s]);
      }
    }
    // Inclined satellite ring
    const ringBase = points.length;
    const rs = 36;
    for (let i = 0; i < rs; i++) {
      const a = (i / rs) * Math.PI * 2;
      points.push([Math.cos(a) * 1.72, Math.sin(a) * 0.52, Math.sin(a) * 1.62]);
      edges.push([ringBase + i, ringBase + ((i + 1) % rs)]);
    }
    return { points, edges, faces: [], label: "Hyper Sphere • 60 FPS" };
  }

  function buildQuantumHelix() {
    const points = [];
    const edges = [];
    const pairs = 28;
    for (let i = 0; i < pairs; i++) {
      const t = (i / (pairs - 1)) * 2 - 1;
      const angle = t * Math.PI * 2.7;
      const y = t * 1.55;
      const r = 0.86;
      const i1 = points.length;
      points.push([Math.cos(angle) * r, y, Math.sin(angle) * r]);
      const i2 = points.length;
      points.push([Math.cos(angle + Math.PI) * r, y, Math.sin(angle + Math.PI) * r]);
      edges.push([i1, i2]); // glowing rung
      if (i > 0) {
        edges.push([i1 - 2, i1]);
        edges.push([i2 - 2, i2]);
      }
    }
    return { points, edges, faces: [], label: "Quantum Helix • 60 FPS" };
  }

  const shapes = {
    torus: buildTorusKnot(),
    crystal: buildCrystal(),
    sphere: buildHyperSphere(),
    helix: buildQuantumHelix(),
  };

  let activeShape = shapes.torus;

  // Orbiting stardust particles
  const particles = Array.from({ length: 84 }, (_, i) => ({
    angle: (i / 84) * Math.PI * 2,
    radius: 1.5 + (i % 8) * 0.14,
    y: Math.sin(i * 1.9) * 1.05,
    speed: 0.0022 + (i % 5) * 0.0009,
    size: 1.2 + (i % 3) * 0.9,
  }));

  let rotX = 0.42;
  let rotY = 0.6;
  let velX = 0;
  let velY = 0;
  let dragging = false;
  let lastX = 0;
  let lastY = 0;
  let targetTiltX = 0;
  let targetTiltY = 0;
  let scrollBoost = 0;

  canvas.addEventListener("pointerdown", (e) => {
    dragging = true;
    lastX = e.clientX;
    lastY = e.clientY;
    canvas.setPointerCapture?.(e.pointerId);
  });

  canvas.addEventListener("pointermove", (e) => {
    const rect = canvas.getBoundingClientRect();
    targetTiltY = ((e.clientX - rect.left) / rect.width - 0.5) * 0.5;
    targetTiltX = ((e.clientY - rect.top) / rect.height - 0.5) * 0.38;

    if (!dragging) return;
    const dx = e.clientX - lastX;
    const dy = e.clientY - lastY;
    lastX = e.clientX;
    lastY = e.clientY;
    velY = dx * 0.012;
    velX = dy * 0.012;
    rotY += velY;
    rotX += velX;
  });

  const endDrag = () => { dragging = false; };
  canvas.addEventListener("pointerup", endDrag);
  canvas.addEventListener("pointercancel", endDrag);
  canvas.addEventListener("pointerleave", () => {
    targetTiltX = 0;
    targetTiltY = 0;
    dragging = false;
  });

  document.querySelectorAll(".shape-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.shape;
      if (!shapes[key]) return;
      activeShape = shapes[key];
      if (shapeLabel) shapeLabel.textContent = activeShape.label;
      document.querySelectorAll(".shape-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      velY += 0.065;
      heroEnergyBoost = 0.85;
      fireShockwave();
    });
  });

  window.addEventListener(
    "scroll",
    () => { scrollBoost = Math.min(window.scrollY / 900, 1.5); },
    { passive: true }
  );

  function rotate([x, y, z], ax, ay) {
    const cy = Math.cos(ay), sy = Math.sin(ay);
    const x1 = x * cy - z * sy;
    const z1 = x * sy + z * cy;
    const cx = Math.cos(ax), sx = Math.sin(ax);
    return [x1, y * cx - z1 * sx, y * sx + z1 * cx];
  }

  function project([x, y, z], scale, fov) {
    const d = fov / (fov + z + 3.4);
    return { x: width / 2 + x * scale * d, y: height / 2 + y * scale * d, z, d, rx: x, ry: y, rz: z };
  }

  let time = 0;
  function render() {
    time += 0.016;
    heroEnergyBoost *= 0.96;

    if (!dragging) {
      rotY += 0.0085 + velY + heroEnergyBoost * 0.025;
      rotX += 0.0036 + velX;
      velX *= 0.94;
      velY *= 0.94;
    }

    if (hudEnergy && Math.floor(time * 10) % 2 === 0) {
      const pct = Math.round(100 + heroEnergyBoost * 45 + (highlightEnabled ? 20 : 0));
      hudEnergy.textContent = `ENERGY ${pct}%`;
    }

    const th = currentTheme();
    const ax = rotX + targetTiltX + scrollBoost * 0.65;
    const ay = rotY + targetTiltY + scrollBoost * 1.15;
    const pulse = 1 + Math.sin(time * 2.2) * 0.036 + heroEnergyBoost * 0.075;
    const scale = Math.min(width, height) * 0.34 * pulse;
    const fov = 3.8;

    ctx.clearRect(0, 0, width, height);

    // Core bloom gradient
    const glow = ctx.createRadialGradient(
      width / 2, height / 2, 6,
      width / 2, height / 2, Math.min(width, height) * (0.44 + heroEnergyBoost * 0.06)
    );
    glow.addColorStop(0, rgba(highlightEnabled ? th.rgb3 : th.rgb1, highlightEnabled ? 0.36 : 0.24));
    glow.addColorStop(0.5, rgba(th.rgb2, highlightEnabled ? 0.2 : 0.12));
    glow.addColorStop(1, "rgba(5, 6, 12, 0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, width, height);

    // Transform points
    const transformed = activeShape.points.map((pt) => project(rotate(pt, ax, ay), scale, fov));

    // Orbiting particles behind/around shape
    ctx.globalCompositeOperation = "lighter";
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.angle += p.speed * (highlightEnabled ? 2.1 : 1 + heroEnergyBoost);
      const px = Math.cos(p.angle) * p.radius;
      const pz = Math.sin(p.angle) * p.radius;
      const py = p.y + Math.sin(time * 1.5 + p.angle * 2) * 0.08;
      const proj = project(rotate([px, py, pz], ax * 0.52, ay * 0.35), scale, fov);
      const alpha = Math.max(0.18, Math.min(0.95, (proj.z + 2) / 3.6));
      const c = i % 3 === 0 ? th.rgb1 : i % 3 === 1 ? th.rgb3 : th.rgb4;
      ctx.beginPath();
      ctx.arc(proj.x, proj.y, p.size * proj.d, 0, Math.PI * 2);
      ctx.fillStyle = rgba(c, alpha * 0.85);
      ctx.fill();
    }

    // Shaded translucent facets (Crystal)
    if (activeShape.faces.length > 0) {
      ctx.globalCompositeOperation = "source-over";
      const sortedFaces = activeShape.faces
        .map(([a, b, c]) => {
          const p1 = transformed[a], p2 = transformed[b], p3 = transformed[c];
          const ux = p2.rx - p1.rx, uy = p2.ry - p1.ry, uz = p2.rz - p1.rz;
          const vx = p3.rx - p1.rx, vy = p3.ry - p1.ry, vz = p3.rz - p1.rz;
          const nx = uy * vz - uz * vy;
          const ny = uz * vx - ux * vz;
          const nz = ux * vy - uy * vx;
          const len = Math.hypot(nx, ny, nz) || 1;
          const light = Math.max(0, (nx * -0.35 + ny * -0.45 + nz * 0.82) / len);
          return { p1, p2, p3, z: (p1.z + p2.z + p3.z) / 3, light };
        })
        .sort((f1, f2) => f1.z - f2.z);

      for (const f of sortedFaces) {
        const col = f.light > 0.55 ? th.rgb1 : f.light > 0.25 ? th.rgb2 : th.rgb3;
        ctx.beginPath();
        ctx.moveTo(f.p1.x, f.p1.y);
        ctx.lineTo(f.p2.x, f.p2.y);
        ctx.lineTo(f.p3.x, f.p3.y);
        ctx.closePath();
        ctx.fillStyle = rgba(col, 0.08 + f.light * (highlightEnabled ? 0.34 : 0.24));
        ctx.fill();
      }
    }

    // Bloom wireframe edges
    ctx.globalCompositeOperation = "lighter";
    ctx.lineCap = "round";
    const sortedEdges = activeShape.edges
      .map(([a, b]) => ({ a: transformed[a], b: transformed[b], z: (transformed[a].z + transformed[b].z) / 2, idx: a }))
      .sort((e1, e2) => e1.z - e2.z);

    for (const e of sortedEdges) {
      const t = Math.max(0, Math.min(1, (e.z + 1.6) / 3.2));
      const hue = highlightEnabled
        ? (time * 68 + e.idx * 2.8) % 360
        : th.hues[0] + (1 - t) * (th.hues[2] - th.hues[0]);
      const alpha = 0.2 + t * 0.72;
      ctx.lineWidth = 1 + t * 2;
      ctx.strokeStyle = `hsla(${hue}, 94%, ${highlightEnabled ? 68 : 62}%, ${alpha})`;
      ctx.beginPath();
      ctx.moveTo(e.a.x, e.a.y);
      ctx.lineTo(e.b.x, e.b.y);
      ctx.stroke();
    }

    // Specular vertex nodes
    const step = activeShape === shapes.torus ? 4 : 1;
    for (let i = 0; i < transformed.length; i += step) {
      const pt = transformed[i];
      const t = Math.max(0, Math.min(1, (pt.z + 1.6) / 3.2));
      if (t < 0.28) continue;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, 1.5 + t * 2.6, 0, Math.PI * 2);
      ctx.fillStyle = rgba(t > 0.72 ? [255, 255, 255] : th.rgb1, 0.35 + t * 0.65);
      ctx.fill();
    }

    ctx.globalCompositeOperation = "source-over";
    requestAnimationFrame(render);
  }
  requestAnimationFrame(render);
}

/* =========================================================
   6. Procedural SVG Art Generator for Project Banners
   ========================================================= */
function bannerArt(type) {
  switch (type) {
    case "rings":
      return `<svg class="project-banner-art" viewBox="0 0 360 160" preserveAspectRatio="xMidYMid slice">
        <circle cx="265" cy="70" r="68" fill="none" stroke="rgba(255,255,255,0.28)" stroke-width="1.5"/>
        <circle cx="265" cy="70" r="46" fill="none" stroke="rgba(255,255,255,0.45)" stroke-dasharray="6 5" stroke-width="2"/>
        <circle cx="265" cy="70" r="22" fill="rgba(255,255,255,0.22)"/>
      </svg>`;
    case "grid":
      return `<svg class="project-banner-art" viewBox="0 0 360 160" preserveAspectRatio="xMidYMid slice">
        <path d="M0 130 L360 130 M0 100 L360 100 M0 70 L360 70 M60 0 L60 160 M120 0 L120 160 M180 0 L180 160 M240 0 L240 160 M300 0 L300 160" stroke="rgba(255,255,255,0.18)" stroke-width="1"/>
        <polyline points="20,126 95,94 165,108 245,54 335,36" fill="none" stroke="rgba(255,255,255,0.82)" stroke-width="3" stroke-linecap="round"/>
      </svg>`;
    case "waves":
      return `<svg class="project-banner-art" viewBox="0 0 360 160" preserveAspectRatio="xMidYMid slice">
        <path d="M0 95 Q60 35 120 95 T240 95 T360 95" fill="none" stroke="rgba(255,255,255,0.5)" stroke-width="2.5"/>
        <path d="M0 108 Q60 65 120 108 T240 108 T360 108" fill="none" stroke="rgba(255,255,255,0.3)" stroke-width="2"/>
        <path d="M0 78 Q60 130 120 78 T240 78 T360 78" fill="none" stroke="rgba(255,255,255,0.35)" stroke-width="2"/>
      </svg>`;
    case "prism":
      return `<svg class="project-banner-art" viewBox="0 0 360 160" preserveAspectRatio="xMidYMid slice">
        <polygon points="240,18 320,132 160,132" fill="rgba(255,255,255,0.12)" stroke="rgba(255,255,255,0.5)" stroke-width="2"/>
        <polygon points="240,42 292,118 188,118" fill="rgba(255,255,255,0.14)" stroke="rgba(255,255,255,0.32)" stroke-width="1.5"/>
      </svg>`;
    default:
      return `<svg class="project-banner-art" viewBox="0 0 360 160" preserveAspectRatio="xMidYMid slice">
        <ellipse cx="245" cy="80" rx="95" ry="34" transform="rotate(-18 245 80)" fill="none" stroke="rgba(255,255,255,0.45)" stroke-width="1.8"/>
        <ellipse cx="245" cy="80" rx="68" ry="22" transform="rotate(24 245 80)" fill="none" stroke="rgba(255,255,255,0.32)" stroke-width="1.5"/>
        <circle cx="245" cy="80" r="14" fill="rgba(255,255,255,0.6)"/>
      </svg>`;
  }
}

/* =========================================================
   7. 3D Projects Coverflow Slider + Auto-Play + Case Modal
   ========================================================= */
function initProjectsSlider() {
  const track = document.getElementById("sliderTrack");
  const stage = document.getElementById("sliderStage");
  const dotsWrap = document.getElementById("sliderDots");
  const counter = document.getElementById("sliderCounter");
  const prevBtn = document.getElementById("prevProject");
  const nextBtn = document.getElementById("nextProject");
  const autoBtn = document.getElementById("autoplayBtn");
  const autoIcon = document.getElementById("autoplayIcon");
  const autoLabel = document.getElementById("autoplayLabel");
  if (!track || !stage) return;

  const projects = PORTFOLIO_DATA.projects;
  let current = 0;
  let autoTimer = null;

  track.innerHTML = projects
    .map(
      (proj, i) => `
      <article class="project-card" data-index="${i}">
        <div>
          <div class="project-banner" style="background: ${proj.gradient}">
            ${bannerArt(proj.art)}
            <span class="project-index">0${i + 1}</span>
            <span class="project-year">${proj.year}</span>
          </div>
          <h3 class="project-title">${proj.title}</h3>
          <p class="project-desc">${proj.description}</p>
        </div>
        <div>
          <div class="project-tags">
            ${proj.tags.map((t) => `<span class="tag">${t}</span>`).join("")}
          </div>
          <div class="project-links">
            <button type="button" class="project-link primary" data-open-modal="${i}">Case Study</button>
            <a href="#contact" class="project-link">Ask Me</a>
          </div>
        </div>
      </article>`
    )
    .join("");

  if (dotsWrap) {
    dotsWrap.innerHTML = projects
      .map(
        (proj, i) =>
          `<button type="button" class="slider-dot" role="tab" aria-label="Show ${proj.title}" data-index="${i}"></button>`
      )
      .join("");
  }

  const cards = Array.from(track.querySelectorAll(".project-card"));
  const dots = dotsWrap ? Array.from(dotsWrap.querySelectorAll(".slider-dot")) : [];

  function getOffset(index) {
    let diff = index - current;
    const half = projects.length / 2;
    if (diff > half) diff -= projects.length;
    if (diff < -half) diff += projects.length;
    return diff;
  }

  function updateSlider() {
    const isNarrow = window.innerWidth < 680;
    const stepX = isNarrow ? 155 : 282;
    const stepZ = isNarrow ? 135 : 178;

    cards.forEach((card, i) => {
      const diff = getOffset(i);
      const abs = Math.abs(diff);
      card.classList.toggle("is-center", diff === 0);

      if (abs > 2) {
        card.style.opacity = "0";
        card.style.pointerEvents = "none";
        card.style.zIndex = "0";
        card.style.transform = `translate(-50%, -50%) translate3d(${diff * stepX}px, 0, -490px) rotateY(${diff > 0 ? -52 : 52}deg) scale(0.65)`;
        return;
      }

      const tx = diff * stepX;
      const tz = -abs * stepZ;
      const ry = diff === 0 ? 0 : diff > 0 ? -28 - (abs - 1) * 14 : 28 + (abs - 1) * 14;
      const sc = diff === 0 ? 1 : abs === 1 ? 0.85 : 0.72;
      const op = diff === 0 ? 1 : abs === 1 ? 0.74 : 0.36;

      card.style.transform = `translate(-50%, -50%) translate3d(${tx}px, 0, ${tz}px) rotateY(${ry}deg) scale(${sc})`;
      card.style.opacity = String(op);
      card.style.filter = diff === 0 ? "brightness(1)" : `brightness(${abs === 1 ? 0.72 : 0.5})`;
      card.style.zIndex = String(10 - abs);
      card.style.pointerEvents = "auto";
    });

    dots.forEach((dot, i) => {
      const active = i === current;
      dot.classList.toggle("active", active);
      dot.setAttribute("aria-selected", String(active));
    });

    if (counter) {
      counter.textContent = `${String(current + 1).padStart(2, "0")} / ${String(projects.length).padStart(2, "0")}`;
    }
  }

  function goTo(index) {
    current = (index + projects.length) % projects.length;
    updateSlider();
  }

  function stopAuto() {
    clearInterval(autoTimer);
    autoTimer = null;
    if (autoBtn) autoBtn.setAttribute("aria-pressed", "false");
    if (autoIcon) autoIcon.textContent = "▶";
    if (autoLabel) autoLabel.textContent = "Auto";
  }

  autoBtn?.addEventListener("click", () => {
    if (autoTimer) {
      stopAuto();
    } else {
      autoBtn.setAttribute("aria-pressed", "true");
      if (autoIcon) autoIcon.textContent = "❚❚";
      if (autoLabel) autoLabel.textContent = "Pause";
      autoTimer = setInterval(() => goTo(current + 1), 3200);
    }
  });

  prevBtn?.addEventListener("click", () => { stopAuto(); goTo(current - 1); });
  nextBtn?.addEventListener("click", () => { stopAuto(); goTo(current + 1); });

  cards.forEach((card, i) => {
    card.addEventListener("click", (e) => {
      if (e.target.closest("[data-open-modal]")) return;
      if (i !== current) {
        e.preventDefault();
        stopAuto();
        goTo(i);
      }
    });
  });

  dots.forEach((dot, i) => dot.addEventListener("click", () => { stopAuto(); goTo(i); }));

  stage.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") { stopAuto(); goTo(current - 1); }
    if (e.key === "ArrowRight") { stopAuto(); goTo(current + 1); }
  });

  let startX = null;
  stage.addEventListener("pointerdown", (e) => {
    if (e.target.closest("a, button")) return;
    startX = e.clientX;
  });
  stage.addEventListener("pointerup", (e) => {
    if (startX === null) return;
    const dx = e.clientX - startX;
    startX = null;
    if (Math.abs(dx) > 45) {
      stopAuto();
      goTo(dx < 0 ? current + 1 : current - 1);
    }
  });
  stage.addEventListener("pointercancel", () => { startX = null; });

  // Case study modal
  const modal = document.getElementById("projectModal");
  const modalClose = document.getElementById("modalClose");
  const modalDone = document.getElementById("modalDone");

  function openModal(idx) {
    const p = projects[idx];
    if (!modal || !p) return;
    document.getElementById("modalBanner").style.background = p.gradient;
    document.getElementById("modalIndex").textContent = `0${idx + 1}`;
    document.getElementById("modalCategory").textContent = `${p.category} • ${p.year}`;
    document.getElementById("modalTitle").textContent = p.title;
    document.getElementById("modalDesc").textContent = p.description;
    document.getElementById("modalMetrics").innerHTML = p.metrics
      .map((m) => `<div class="metric-box"><strong>${m.k}</strong><span>${m.v}</span></div>`)
      .join("");
    document.getElementById("modalHighlights").innerHTML = p.highlights.map((h) => `<li>${h}</li>`).join("");
    document.getElementById("modalTags").innerHTML = p.tags.map((t) => `<span class="tag">${t}</span>`).join("");
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    stopAuto();
  }

  function closeModal() {
    if (!modal) return;
    modal.hidden = true;
    document.body.style.overflow = "";
  }

  track.querySelectorAll("[data-open-modal]").forEach((btn) => {
    btn.addEventListener("click", () => openModal(Number(btn.dataset.openModal)));
  });

  modalClose?.addEventListener("click", closeModal);
  modalDone?.addEventListener("click", closeModal);
  document.getElementById("modalCta")?.addEventListener("click", closeModal);
  modal?.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
  window.addEventListener("keydown", (e) => { if (e.key === "Escape" && modal && !modal.hidden) closeModal(); });

  window.addEventListener("resize", updateSlider);
  updateSlider();
}

/* =========================================================
   8. Scroll Reveal, Animated Counters, Progress & Side Nav
   ========================================================= */
function animateCounters(container) {
  container.querySelectorAll(".stat-value[data-target]").forEach((el) => {
    if (el.dataset.counted) return;
    el.dataset.counted = "1";
    const target = Number(el.dataset.target);
    const decimals = Number(el.dataset.decimals || 0);
    const suffix = el.dataset.suffix || "";
    const duration = 1100;
    const start = performance.now();

    function step(now) {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      const val = (target * eased).toFixed(decimals);
      el.textContent = `${val}${suffix}`;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  });
}

function initScrollChoreography() {
  const header = document.getElementById("siteHeader");
  const progress = document.getElementById("scrollProgress");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const sideDots = Array.from(document.querySelectorAll(".side-dot"));
  const sections = Array.from(document.querySelectorAll("main section[id]"));
  const canvasShell = document.getElementById("canvasShell");

  function onScroll() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    if (progress) progress.style.width = `${Math.min(100, Math.max(0, pct))}%`;
    header?.classList.toggle("scrolled", scrollTop > 24);

    // Subtle scroll parallax on hero 3D shell
    if (canvasShell && scrollTop < window.innerHeight * 1.2) {
      const shift = scrollTop * 0.06;
      canvasShell.style.transform = `translate3d(0, ${shift}px, 0) rotateX(${scrollTop * 0.008}deg)`;
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("revealed");
        entry.target.querySelectorAll(".skill-fill").forEach((bar) => {
          bar.style.width = `${bar.getAttribute("data-level") || "0"}%`;
        });
        if (entry.target.id === "statsGrid") animateCounters(entry.target);
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
  );

  document.querySelectorAll("[data-reveal]").forEach((el) => revealObserver.observe(el));

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;
        navLinks.forEach((l) => l.classList.toggle("active", l.dataset.section === id));
        sideDots.forEach((d) => d.classList.toggle("active", d.dataset.section === id));
      });
    },
    { rootMargin: "-40% 0px -45% 0px" }
  );

  sections.forEach((sec) => sectionObserver.observe(sec));
}

/* =========================================================
   9. Magnetic Cursor, Tilt Cards, Skills Filter & Contact
   ========================================================= */
function initInteractions() {
  // Mobile nav toggle
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  menuToggle?.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    menuToggle.classList.toggle("open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
  });
  navLinks?.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle?.classList.remove("open");
      menuToggle?.setAttribute("aria-expanded", "false");
    });
  });

  // Desktop magnetic spotlight & cursor ring
  if (window.matchMedia("(pointer: fine)").matches) {
    const glow = document.getElementById("cursorGlow");
    const ring = document.getElementById("cursorRing");
    let tx = -200, ty = -200, rx = -200, ry = -200;

    window.addEventListener("pointermove", (e) => {
      tx = e.clientX;
      ty = e.clientY;
      if (glow) {
        glow.style.opacity = "1";
        glow.style.transform = `translate3d(${tx}px, ${ty}px, 0) translate(-50%, -50%)`;
      }
      if (ring) ring.style.opacity = "1";
      const hoverInteractive = e.target.closest("a, button, [data-heading], .project-card.is-center");
      ring?.classList.toggle("active", Boolean(hoverInteractive));
    }, { passive: true });

    window.addEventListener("pointerleave", () => {
      if (glow) glow.style.opacity = "0";
      if (ring) ring.style.opacity = "0";
    });

    function smoothRing() {
      rx += (tx - rx) * 0.16;
      ry += (ty - ry) * 0.16;
      if (ring) ring.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`;
      requestAnimationFrame(smoothRing);
    }
    requestAnimationFrame(smoothRing);

    // 3D tilt hover on glass cards
    document.querySelectorAll(".tilt-card").forEach((card) => {
      card.addEventListener("pointermove", (e) => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width;
        const y = (e.clientY - r.top) / r.height;
        card.style.setProperty("--mx", `${x * 100}%`);
        card.style.setProperty("--my", `${y * 100}%`);
        card.style.transform = `perspective(900px) rotateX(${(0.5 - y) * 7}deg) rotateY(${(x - 0.5) * 9}deg)`;
      });
      card.addEventListener("pointerleave", () => { card.style.transform = ""; });
    });
  }

  // Skills filter tabs
  const filterBtns = document.querySelectorAll(".filter-btn");
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const cat = btn.dataset.filter;
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });
      document.querySelectorAll(".skill-card").forEach((card) => {
        card.classList.toggle("hidden-skill", !(cat === "all" || card.dataset.category === cat));
      });
    });
  });

  // Copy email & phone
  const copyBtn = document.getElementById("copyEmailBtn");
  copyBtn?.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_DATA.email);
      copyBtn.textContent = "Copied!";
      showToast(`Copied ${PORTFOLIO_DATA.email}`);
      setTimeout(() => (copyBtn.textContent = "Copy"), 1800);
    } catch {
      showToast(`Email: ${PORTFOLIO_DATA.email}`);
    }
  });

  const copyPhoneBtn = document.getElementById("copyPhoneBtn");
  copyPhoneBtn?.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_DATA.phone);
      copyPhoneBtn.textContent = "Copied!";
      showToast(`Copied ${PORTFOLIO_DATA.phone}`);
      setTimeout(() => (copyPhoneBtn.textContent = "Copy"), 1800);
    } catch {
      showToast(`Phone: ${PORTFOLIO_DATA.phone}`);
    }
  });

  // Resume Preview Modal
  const resumeModal = document.getElementById("resumeModal");
  const resumeClose = document.getElementById("resumeModalClose");
  function openResume() {
    if (!resumeModal) return;
    resumeModal.hidden = false;
    document.body.style.overflow = "hidden";
  }
  function closeResume() {
    if (!resumeModal) return;
    resumeModal.hidden = true;
    document.body.style.overflow = "";
  }
  document.querySelectorAll("[data-open-resume]").forEach((btn) => btn.addEventListener("click", openResume));
  resumeClose?.addEventListener("click", closeResume);
  resumeModal?.addEventListener("click", (e) => { if (e.target === resumeModal) closeResume(); });
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && resumeModal && !resumeModal.hidden) closeResume();
  });

  // Contact form
  const form = document.getElementById("contactForm");
  const feedback = document.getElementById("formFeedback");
  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("senderName")?.value.trim();
    const email = document.getElementById("senderEmail")?.value.trim();
    const msg = document.getElementById("senderMessage")?.value.trim();

    if (!name || !email || !msg || !email.includes("@")) {
      if (feedback) {
        feedback.textContent = "Please fill in your name, a valid email, and a short message.";
        feedback.classList.add("error");
      }
      return;
    }

    if (feedback) {
      feedback.classList.remove("error");
      feedback.textContent = `Thanks, ${name}! Your message is validated and ready — connect this form to a backend or email service to receive live emails.`;
    }
    spawnBurst(window.innerWidth / 2, window.innerHeight * 0.72, 24);
    showToast("Message validated & ready to send!");
    form.reset();
  });
}

/* =========================================================
   Boot
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  populatePortfolio();
  spawnBurst = initFxCanvas();
  initBackgroundStars();
  initHighlightAndTheme();
  initHero3D();
  initProjectsSlider();
  initScrollChoreography();
  initInteractions();
});
