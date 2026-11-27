/* ==========================================================================
   Koteswararao Kanaparthi — Portfolio Script
   Edit CONFIG and projects below to update links / content.
   ========================================================================== */

/** Contact & social — update these once and the whole site follows. */
const CONFIG = {
  email: "koteswararaokanaparthi11@gmail.com",
  whatsapp: "15512207828", // digits only for wa.me
  phoneDisplay: "+1 551 220 7828",
  github: "https://github.com/Nani123547",
  linkedin: "https://www.linkedin.com/in/Nani123547",
  location: "New Jersey, USA",
  name: "Koteswararao Kanaparthi",
};

/**
 * Projects data — edit github / live links when repos are ready.
 * category: "ml-data" | "cloud-devops" | "full-stack"
 */
const projects = [
  {
    id: 1,
    title: "EV Service Manual Copilot",
    description:
      "RAG assistant that answers EV maintenance and fault questions from public documents, with page-level citations and a safe fallback when the answer isn't found.",
    tags: ["RAG", "FastAPI", "Hybrid Search", "Groq", "Hugging Face"],
    category: "ml-data",
    github: "https://github.com/Nani123547/ev-service-manual-copilot",
    live: "https://huggingface.co/spaces/Nani123547/ev-service-manual-copilot",
    githubReady: false,
    liveReady: false,
    gradient: ["#312e81", "#6366f1", "#22d3ee"],
  },
  {
    id: 2,
    title: "ML Inference API with Async Job Queue",
    description:
      "FastAPI service where you submit a prediction job, get a job ID, and poll for the result. Includes Swagger docs, Docker, and CI/CD that tests and deploys on every push.",
    tags: ["FastAPI", "Async Queue", "Docker", "GitHub Actions", "pytest"],
    category: "cloud-devops",
    github: "https://github.com/Nani123547/ml-inference-async-api",
    live: "https://ml-inference-async-api.onrender.com/docs",
    githubReady: false,
    liveReady: false,
    gradient: ["#164e63", "#06b6d4", "#6366f1"],
  },
  {
    id: 3,
    title: "Predictive Maintenance Anomaly Detector",
    description:
      "Upload or generate equipment sensor data and an ML model flags likely failures, charted with a 0-100 risk score and a sensitivity slider.",
    tags: ["Python", "scikit-learn", "Anomaly Detection", "Gradio"],
    category: "ml-data",
    github: "https://github.com/Nani123547/predictive-maintenance-anomaly-detector",
    live: "https://huggingface.co/spaces/Nani123547/predictive-maintenance-anomaly-detector",
    githubReady: false,
    liveReady: false,
    gradient: ["#4c1d95", "#8b5cf6", "#f472b6"],
  },
  {
    id: 4,
    title: "Live Telemetry Dashboard",
    description:
      "Real-time dashboard streaming simulated sensor data over WebSocket, with a data-validation step, a devices-online counter, and a replay mode.",
    tags: ["FastAPI", "WebSocket", "Pandas", "Chart.js"],
    category: "full-stack",
    github: "https://github.com/Nani123547/live-telemetry-dashboard",
    live: "https://huggingface.co/spaces/Nani123547/live-telemetry-dashboard",
    githubReady: false,
    liveReady: false,
    gradient: ["#1e3a8a", "#3b82f6", "#a78bfa"],
  },
  {
    id: 5,
    title: "Banking Compliance Q&A Assistant",
    description:
      "RAG assistant for public regulatory documents that cites its sources, refuses when the answer isn't supported, and ships with a published evaluation pass rate.",
    tags: ["RAG", "Streamlit", "Sentence-Transformers", "Evaluation"],
    category: "ml-data",
    github: "https://github.com/Nani123547/banking-compliance-qa-assistant",
    live: "https://banking-compliance-qa-assistant.streamlit.app",
    githubReady: false,
    liveReady: false,
    gradient: ["#0f766e", "#14b8a6", "#6366f1"],
  },
];

/** Skill categories rendered into #skillsGrid */
const skillCategories = [
  {
    icon: "{ }",
    title: "Languages",
    skills: ["Python", "Java", "JavaScript ES6+", "TypeScript", "SQL", "C++", "Bash"],
  },
  {
    icon: "🌐",
    title: "Web & APIs",
    skills: ["FastAPI", "Flask", "Spring Boot", "React.js", "Angular", "Next.js", "Node.js", "Redux"],
  },
  {
    icon: "⚙️",
    title: "Backend & Middleware",
    skills: ["REST", "GraphQL", "gRPC", "WebSocket", "Microservices", "API Gateway"],
  },
  {
    icon: "☁️",
    title: "Cloud & DevOps",
    skills: [
      "AWS EC2/S3/Lambda/EKS/ECS/SageMaker/SQS",
      "Docker",
      "Kubernetes",
      "Terraform",
      "Jenkins",
      "GitHub Actions",
      "ArgoCD",
      "GitLab CI",
    ],
  },
  {
    icon: "🗄️",
    title: "Databases & Caching",
    skills: ["PostgreSQL", "MySQL", "MongoDB", "Oracle", "DynamoDB", "Redis", "TimescaleDB"],
  },
  {
    icon: "📡",
    title: "Data Engineering",
    skills: ["Apache Kafka", "RabbitMQ", "Airflow", "ETL Pipelines", "Real-Time Processing"],
  },
  {
    icon: "🤖",
    title: "Machine Learning & AI",
    skills: [
      "PyTorch",
      "TensorFlow",
      "Keras",
      "XGBoost",
      "scikit-learn",
      "OpenAI APIs",
      "MLOps",
      "Anomaly Detection",
    ],
  },
  {
    icon: "🧪",
    title: "Testing & Quality",
    skills: ["pytest", "Jest", "Selenium", "Postman", "TestContainers", "REST Assured"],
  },
  {
    icon: "🔒",
    title: "Monitoring & Security",
    skills: ["Prometheus", "Grafana", "ELK", "Splunk", "Sentry", "OAuth2", "JWT", "RBAC"],
  },
];

const TYPING_LINES = [
  "I build scalable ML systems.",
  "I design real-time data pipelines.",
  "I ship cloud-native software.",
];

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* --------------------------------------------------------------------------
   Boot
   -------------------------------------------------------------------------- */
document.addEventListener("DOMContentLoaded", () => {
  applyConfigLinks();
  renderSkills();
  renderProjects("all");
  initMobileNav();
  initScrollUI();
  initActiveNav();
  initReveal();
  initCountUp();
  initExperienceToggle();
  initProjectFilters();
  initContactForm();
  initBackToTop();
  if (!prefersReducedMotion) initTyping();
});

/* --------------------------------------------------------------------------
   CONFIG → DOM links
   -------------------------------------------------------------------------- */
function applyConfigLinks() {
  const pairs = [
    ["socialGithub", CONFIG.github],
    ["footerGithub", CONFIG.github],
    ["socialLinkedin", CONFIG.linkedin],
    ["footerLinkedin", CONFIG.linkedin],
    ["socialEmail", `mailto:${CONFIG.email}`],
    ["contactEmail", `mailto:${CONFIG.email}`],
    ["socialWhatsapp", `https://wa.me/${CONFIG.whatsapp}`],
    ["contactPhone", `tel:+${CONFIG.whatsapp}`],
  ];

  pairs.forEach(([id, href]) => {
    const el = document.getElementById(id);
    if (el) el.setAttribute("href", href);
  });

  const emailText = document.getElementById("contactEmail");
  if (emailText) emailText.textContent = CONFIG.email;

  const phoneText = document.getElementById("contactPhone");
  if (phoneText) phoneText.textContent = CONFIG.phoneDisplay;
}

/* --------------------------------------------------------------------------
   Skills
   -------------------------------------------------------------------------- */
function renderSkills() {
  const grid = document.getElementById("skillsGrid");
  if (!grid) return;
  const symbols = ["{ }", "</>", "↔", "☁", "▤", "≋", "✳", "✓", "⌘"];

  grid.innerHTML = skillCategories
    .map(
      (cat, i) => `
      <article class="skill-card glass" style="transition-delay: ${i * 60}ms">
        <span class="skill-card__number" aria-hidden="true">${String(i + 1).padStart(2, "0")}</span>
        <div class="skill-card__icon" aria-hidden="true">${escapeHtml(symbols[i])}</div>
        <h3 class="skill-card__title">${escapeHtml(cat.title)}</h3>
        <div class="skill-pills">
          ${cat.skills.map((s) => `<span class="skill-pill">${escapeHtml(s)}</span>`).join("")}
        </div>
      </article>`
    )
    .join("");
}

/* --------------------------------------------------------------------------
   Projects
   -------------------------------------------------------------------------- */
function thumbSvg(p) {
  const accents = ["#9ce9c2", "#c7b6fa", "#8dd9ef", "#f3ce99", "#9abefb", "#edb4d6"];
  const accent = accents[p.id - 1];
  const illustrations = {
    1: `
      <text x="62" y="73" fill="#92aaa1" font-size="8">SENSOR TELEMETRY</text>
      <text x="62" y="98" fill="#e6f5ed" font-size="20">3,000+</text>
      <text x="148" y="97" fill="#82978e" font-size="8">connected devices</text>
      <path d="M62 148H340M62 128H340M62 108H340" stroke="#ffffff0d"/>
      <path d="M62 143L87 135L104 140L128 116L148 124L169 107L191 122L215 96L238 110L260 90L282 106L308 87L340 95" fill="none" stroke="${accent}" stroke-width="2"/>
      <circle cx="308" cy="87" r="4" fill="${accent}"/>`,
    2: `
      <circle cx="124" cy="116" r="43" fill="none" stroke="#ffffff0c" stroke-width="9"/>
      <circle cx="124" cy="116" r="43" fill="none" stroke="${accent}" stroke-width="9" stroke-dasharray="215 270" transform="rotate(-90 124 116)" stroke-linecap="round"/>
      <text x="124" y="121" text-anchor="middle" fill="#edf3f4" font-size="24">98</text>
      <text x="124" y="137" text-anchor="middle" fill="#9ea7ba" font-size="7">HEALTH SCORE</text>
      <text x="201" y="86" fill="#dfe3ee" font-size="10">Equipment health</text>
      <rect x="201" y="104" width="117" height="5" rx="2" fill="#ffffff10"/><rect x="201" y="104" width="106" height="5" rx="2" fill="${accent}"/>
      <rect x="201" y="123" width="117" height="5" rx="2" fill="#ffffff10"/><rect x="201" y="123" width="83" height="5" rx="2" fill="${accent}" opacity=".5"/>
      <text x="201" y="150" fill="${accent}" font-size="8">●  No anomalies detected</text>`,
    3: `
      <path d="M100 115H155V85H212M155 115V145H212M248 85H278V115H314M248 145H278V115" fill="none" stroke="${accent}" stroke-opacity=".45" stroke-width="2"/>
      ${[[65, 98, "INGEST"], [212, 68, "CLEAN"], [212, 128, "TRAIN"], [300, 98, "SHIP"]].map(([x, y, label]) => `<rect x="${x}" y="${y}" width="52" height="34" rx="6" fill="#14262d" stroke="${accent}" stroke-opacity=".6"/><text x="${x + 26}" y="${y + 21}" text-anchor="middle" fill="${accent}" font-size="7">${label}</text>`).join("")}
      <text x="64" y="64" fill="#92a9ad" font-size="8">PIPELINE / DAG VIEW</text>`,
    4: `
      <text x="63" y="74" fill="#d9dedc" font-size="10">Transaction overview</text>
      <rect x="64" y="88" width="110" height="71" rx="6" fill="#ffffff05"/>
      ${[20, 31, 26, 42, 36, 51, 45].map((h, i) => `<rect x="${75 + i * 13}" y="${150 - h}" width="7" height="${h}" rx="2" fill="${accent}" opacity="${0.3 + i * 0.1}"/>`).join("")}
      ${[92, 116, 140].map((y, i) => `<circle cx="198" cy="${y + 3}" r="4" fill="${accent}" opacity=".7"/><rect x="211" y="${y}" width="${69 - i * 9}" height="5" rx="2" fill="#ffffff25"/><rect x="303" y="${y - 2}" width="30" height="10" rx="3" fill="${accent}" opacity=".18"/>`).join("")}`,
    5: `
      <text x="62" y="74" fill="#a1b2c9" font-size="8">DEPLOYMENT WORKFLOW</text>
      <path d="M88 111H310" stroke="${accent}" stroke-width="2" stroke-opacity=".5"/>
      ${["BUILD", "TEST", "PUSH", "DEPLOY"].map((s, i) => `<circle cx="${88 + i * 74}" cy="111" r="15" fill="#17252f" stroke="${accent}"/><text x="${88 + i * 74}" y="116" text-anchor="middle" font-size="13" fill="${accent}">✓</text><text x="${88 + i * 74}" y="145" text-anchor="middle" font-size="7" fill="#b5c4d1">${s}</text>`).join("")}
      <text x="200" y="172" text-anchor="middle" fill="${accent}" font-size="8">ALL CHECKS PASSED</text>`,
    6: `
      <rect x="63" y="66" width="114" height="97" rx="7" fill="#ffffff05"/>
      <text x="74" y="84" fill="${accent}" font-size="8">PROMPT</text>
      <rect x="74" y="97" width="85" height="4" rx="2" fill="#ffffff30"/><rect x="74" y="108" width="70" height="4" rx="2" fill="#ffffff18"/><rect x="74" y="119" width="79" height="4" rx="2" fill="#ffffff18"/>
      <rect x="74" y="139" width="51" height="13" rx="3" fill="${accent}" opacity=".7"/>
      <text x="194" y="120" fill="${accent}" font-size="17">→</text>
      <rect x="224" y="66" width="114" height="97" rx="7" fill="${accent}" fill-opacity=".06" stroke="${accent}" stroke-opacity=".25"/>
      <text x="235" y="84" fill="${accent}" font-size="8">RESPONSE</text>
      ${[98, 110, 122, 134, 146].map((y, i) => `<rect x="235" y="${y}" width="${[85, 71, 79, 60, 38][i]}" height="4" rx="2" fill="${accent}" opacity=".3"/>`).join("")}`,
  };
  return `
    <svg class="thumb-art" viewBox="0 0 400 205" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <radialGradient id="g${p.id}"><stop stop-color="${accent}" stop-opacity=".14"/><stop offset="1" stop-color="${accent}" stop-opacity="0"/></radialGradient>
      </defs>
      <rect width="400" height="205" fill="#101b20"/>
      <rect width="400" height="205" fill="url(#g${p.id})"/>
      <rect x="46" y="30" width="308" height="153" rx="10" fill="#0b1319" stroke="${accent}" stroke-opacity=".22"/>
      <path d="M46 51H354" stroke="${accent}" stroke-opacity=".12"/>
      <circle cx="60" cy="41" r="2" fill="#ed9d95"/><circle cx="68" cy="41" r="2" fill="#e7cd8a"/><circle cx="76" cy="41" r="2" fill="#9ce9c2"/>
      <text x="200" y="44" text-anchor="middle" fill="#8b9fa5" font-family="monospace" font-size="6">CONCEPT PREVIEW / ${String(p.id).padStart(2, "0")}</text>
      <g font-family="monospace">${illustrations[p.id]}</g>
    </svg>`;
}

function renderProjects(filter) {
  const grid = document.getElementById("projectsGrid");
  if (!grid) return;

  const list =
    filter === "all" ? projects : projects.filter((p) => p.category === filter);

  grid.innerHTML = list
    .map(
      (p) => `
      <article class="project-card glass" data-category="${p.category}">
        <div class="project-card__thumb">
          <span class="project-card__badge">${String(p.id).padStart(2, "0")}</span>
          ${thumbSvg(p)}
        </div>
        <div class="project-card__body">
          <h3 class="project-card__title">${escapeHtml(p.title)}</h3>
          <p class="project-card__desc">${escapeHtml(p.description)}</p>
          <div class="tag-row">
            ${p.tags.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("")}
          </div>
          <div class="project-card__actions">
            ${p.github.includes("Nani123547")
              ? '<span class="project-card__pending">Repository coming soon</span>'
              : `<a class="btn btn--outline" href="${escapeHtml(p.github)}" target="_blank" rel="noopener noreferrer" aria-label="View ${escapeHtml(p.title)} on GitHub">GitHub ↗</a>`}
            ${p.live.includes("Nani123547")
              ? '<span class="project-card__pending">Demo in progress ↗</span>'
              : `<a class="btn btn--gradient" href="${escapeHtml(p.live)}" target="_blank" rel="noopener noreferrer" aria-label="Open ${escapeHtml(p.title)} demo">Live Demo ↗</a>`}
          </div>
        </div>
      </article>`
    )
    .join("");

  // Stagger reveal
  requestAnimationFrame(() => {
    grid.querySelectorAll(".project-card").forEach((card, i) => {
      setTimeout(() => card.classList.add("is-visible"), prefersReducedMotion ? 0 : i * 70);
    });
  });
}

function initProjectFilters() {
  const buttons = document.querySelectorAll(".filter-btn");
  buttons.forEach((btn) => {
    btn.setAttribute("aria-pressed", String(btn.classList.contains("is-active")));
    btn.addEventListener("click", () => {
      buttons.forEach((b) => {
        b.classList.remove("is-active");
        b.setAttribute("aria-pressed", "false");
      });
      btn.classList.add("is-active");
      btn.setAttribute("aria-pressed", "true");
      renderProjects(btn.dataset.filter || "all");
    });
  });
}

/* --------------------------------------------------------------------------
   Mobile nav
   -------------------------------------------------------------------------- */
function initMobileNav() {
  const toggle = document.getElementById("navToggle");
  const menu = document.getElementById("navMenu");
  if (!toggle || !menu) return;

  const close = () => {
    menu.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open menu");
  };

  toggle.addEventListener("click", () => {
    const open = menu.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });

  menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", close));

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") close();
  });
}

/* --------------------------------------------------------------------------
   Scroll progress + header state
   -------------------------------------------------------------------------- */
function initScrollUI() {
  const bar = document.getElementById("scrollProgress");
  const header = document.getElementById("header");

  const onScroll = () => {
    const doc = document.documentElement;
    const scrollTop = doc.scrollTop || document.body.scrollTop;
    const height = doc.scrollHeight - doc.clientHeight;
    const pct = height > 0 ? (scrollTop / height) * 100 : 0;
    if (bar) bar.style.width = `${pct}%`;
    if (header) header.classList.toggle("is-scrolled", scrollTop > 12);
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

/* --------------------------------------------------------------------------
   Active nav via IntersectionObserver
   -------------------------------------------------------------------------- */
function initActiveNav() {
  const links = document.querySelectorAll(".nav__link[data-section]");
  const sections = [...links]
    .map((l) => document.getElementById(l.dataset.section))
    .filter(Boolean);

  if (!sections.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;
        links.forEach((link) => {
          link.classList.toggle("active", link.dataset.section === id);
        });
      });
    },
    { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
  );

  sections.forEach((s) => observer.observe(s));
}

/* --------------------------------------------------------------------------
   Scroll reveal
   -------------------------------------------------------------------------- */
function initReveal() {
  const els = document.querySelectorAll(".reveal, .skill-card");

  if (prefersReducedMotion) {
    els.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        obs.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  els.forEach((el) => observer.observe(el));
}

/* --------------------------------------------------------------------------
   Count-up stats
   -------------------------------------------------------------------------- */
function initCountUp() {
  const nodes = document.querySelectorAll(".count-up");
  if (!nodes.length) return;

  const animate = (el) => {
    const target = parseFloat(el.dataset.target || "0");
    const decimals = parseInt(el.dataset.decimals || "0", 10);
    const suffix = el.dataset.suffix || "";
    const duration = prefersReducedMotion ? 0 : 1400;
    const start = performance.now();

    if (duration === 0) {
      el.textContent = formatNum(target, decimals) + suffix;
      return;
    }

    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const value = target * eased;
      el.textContent = formatNum(value, decimals) + suffix;
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        animate(entry.target);
        obs.unobserve(entry.target);
      });
    },
    { threshold: 0.4 }
  );

  nodes.forEach((n) => observer.observe(n));
}

function formatNum(n, decimals) {
  if (decimals > 0) return n.toFixed(decimals);
  return Math.round(n).toLocaleString("en-US");
}

/* --------------------------------------------------------------------------
   Experience show more / less
   -------------------------------------------------------------------------- */
function initExperienceToggle() {
  const btn = document.getElementById("toggleExperience");
  const more = document.getElementById("moreExperience");
  if (!btn || !more) return;

  more.hidden = true;
  more.classList.remove("is-open");

  btn.addEventListener("click", () => {
    const expanded = btn.getAttribute("aria-expanded") === "true";
    const next = !expanded;
    btn.setAttribute("aria-expanded", String(next));
    btn.textContent = next ? "Show Less Experience" : "Show More Experience";

    if (next) {
      more.hidden = false;
      requestAnimationFrame(() => {
        more.classList.add("is-open");
        more.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-visible"));
      });
    } else {
      more.classList.remove("is-open");
      window.setTimeout(() => {
        if (btn.getAttribute("aria-expanded") !== "true") {
          more.hidden = true;
        }
      }, 550);
    }
  });
}

/* --------------------------------------------------------------------------
   Typing effect
   -------------------------------------------------------------------------- */
function initTyping() {
  const el = document.getElementById("typedText");
  if (!el) return;

  let lineIndex = 0;
  let charIndex = 0;
  let deleting = false;

  const type = () => {
    const line = TYPING_LINES[lineIndex];
    if (!deleting) {
      charIndex += 1;
      el.textContent = line.slice(0, charIndex);
      if (charIndex === line.length) {
        deleting = true;
        setTimeout(type, 1800);
        return;
      }
      setTimeout(type, 55);
    } else {
      charIndex -= 1;
      el.textContent = line.slice(0, charIndex);
      if (charIndex === 0) {
        deleting = false;
        lineIndex = (lineIndex + 1) % TYPING_LINES.length;
        setTimeout(type, 400);
        return;
      }
      setTimeout(type, 28);
    }
  };

  type();
}

/* --------------------------------------------------------------------------
   Contact form — mailto + WhatsApp
   -------------------------------------------------------------------------- */
function initContactForm() {
  const form = document.getElementById("contactForm");
  const waBtn = document.getElementById("whatsappBtn");
  if (!form) return;

  const fields = {
    name: form.querySelector("#name"),
    email: form.querySelector("#email"),
    subject: form.querySelector("#subject"),
    message: form.querySelector("#message"),
  };

  const validate = () => {
    let ok = true;
    clearErrors();

    if (!fields.name.value.trim()) {
      setError("name", "Please enter your name.");
      ok = false;
    }
    if (!fields.email.value.trim()) {
      setError("email", "Please enter your email.");
      ok = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.value.trim())) {
      setError("email", "Please enter a valid email address.");
      ok = false;
    }
    if (!fields.subject.value.trim()) {
      setError("subject", "Please enter a subject.");
      ok = false;
    }
    if (!fields.message.value.trim()) {
      setError("message", "Please enter a message.");
      ok = false;
    }
    return ok;
  };

  const setError = (key, msg) => {
    const input = fields[key];
    const err = document.getElementById(`${key}Error`);
    if (input) input.classList.add("is-invalid");
    if (err) err.textContent = msg;
  };

  const clearErrors = () => {
    Object.keys(fields).forEach((key) => {
      fields[key]?.classList.remove("is-invalid");
      const err = document.getElementById(`${key}Error`);
      if (err) err.textContent = "";
    });
  };

  const buildBody = () => {
    const name = fields.name.value.trim();
    const email = fields.email.value.trim();
    const subject = fields.subject.value.trim();
    const message = fields.message.value.trim();
    return { name, email, subject, message };
  };

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!validate()) return;
    const { name, email, subject, message } = buildBody();
    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      "",
      message,
    ].join("\n");
    const mailto = `mailto:${CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
  });

  waBtn?.addEventListener("click", () => {
    if (!validate()) return;
    const { name, email, subject, message } = buildBody();
    const text = [
      `Hi Koteswararao,`,
      ``,
      `Name: ${name}`,
      `Email: ${email}`,
      `Subject: ${subject}`,
      ``,
      message,
    ].join("\n");
    const url = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  });

  // Live clear on input
  Object.values(fields).forEach((input) => {
    input?.addEventListener("input", () => {
      input.classList.remove("is-invalid");
      const err = document.getElementById(`${input.id}Error`);
      if (err) err.textContent = "";
    });
  });
}

/* --------------------------------------------------------------------------
   Back to top
   -------------------------------------------------------------------------- */
function initBackToTop() {
  const btn = document.getElementById("backToTop");
  if (!btn) return;

  const onScroll = () => {
    btn.classList.toggle("is-visible", window.scrollY > 500);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
  });
}

/* --------------------------------------------------------------------------
   Utils
   -------------------------------------------------------------------------- */
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
