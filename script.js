const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const root = document.documentElement;
root.classList.add("js"); // enables reveal animations only once this script is running
const store = {
  get: (k, d) => { try { return localStorage.getItem(k) || d; } catch { return d; } },
  set: (k, v) => { try { localStorage.setItem(k, v); } catch { } },
};

/* ---------- Edit your projects here ---------- */
const projects = [
  {
    title: "RentEase", featured: true, img: "./images/renteasehp.png",
    desc: "A full-stack product renting platform with JWT authentication, role-based access and a smooth listing-to-rental workflow.",
    highlights: ["JWT authentication", "Role-based access control", "Listing-to-rental workflow"],
    tech: ["React", "TypeScript", "Node.js", "JWT Auth"], tags: "react node javascript",
    github: "https://github.com/sujalsubediXX/RentEase", live: "https://www.sujalsubedi100.com.np/",
  },
  {
    title: "HAMS", featured: true, img: "./images/hams.png",
    desc: "Healthcare Appointment Management System for booking visits, viewing medical history and matching patients with doctors.",
    highlights: ["Book appointments online", "View medical history", "Match patients with doctors"],
    tech: ["React", "Node.js", "MongoDB", "Express"], tags: "react node javascript mongodb",
    github: "https://github.com/sujalsubediXX/HAMS",live: "https://hams-mu.vercel.app/",
  },
  {
  title: "Job Tracker",  featured: true, img: "./images/jobtracker.png",
  desc: "A cross-platform mobile app for tracking job applications through every stage, with search, status filters and offline storage.",
  highlights: [
    "Track applications from Wishlist to Offer",
    "Search, status filters and summary stats",
    "Offline storage with safe recovery from bad data",
    "Dark mode, validation and Jest unit tests",
  ],
  tech: ["React Native", "Expo", "JavaScript", "AsyncStorage"], tags: "reactnative javascript",
  github: "https://github.com/sujalsubediXX/Job-Tracker",
},
{
  title: "Kapada- Online Clothing Store", featured: true, img: "./images/kapada.png",
  desc: "A full-stack clothing store mobile app with a REST API, covering product discovery, cart and checkout, and order tracking, built for reliable stock and pricing.",
  highlights: [
    "Product search with filters, sorting and pagination",
    "Wishlist, cart, reviews and order tracking",
    "JWT authentication and rate limiting",
    "Admin API for products, orders and coupons",
    "Server-side price calculation and atomic stock reservation to prevent overselling",
  ],
  tech: ["React Native", "TypeScript", "Node.js", "Express", "MongoDB"], tags: "reactnative react typescript node mongodb",
  github: "https://github.com/sujalsubediXX/Kapda-Online-Clothing-Shop",
},

  {
    title: "BookHub", img: "./images/bookhub.png",
    desc: "A book borrowing platform that helps users browse, borrow and manage books through a responsive interface and admin dashboard.",
    highlights: ["Browse, borrow and manage books", "Responsive interface", "Admin dashboard"],
    tech: ["React", "Node.js", "MongoDB"], tags: "react node javascript mongodb",
    github: "https://github.com/sujalsubediXX/BookHub",
  },
  {
    title: "Online Electronic Shop", img: "./images/electronic-ecommerce.png",
    desc: "A responsive e-commerce experience where users can explore products, add them to a cart and place orders.",
    highlights: ["Product browsing", "Shopping cart", "Order placement"],
    tech: ["PHP", "JavaScript", "HTML", "CSS"], tags: "php javascript",
    github: "https://github.com/sujalsubediXX/Online-Electronic-Shop/tree/main/design%26secure",
  },
];
const filters = [["all", "All"], ["react", "React"], ["node", "Node.js"], ["javascript", "JavaScript"], ["php", "PHP"], ["mongodb", "MongoDB"]];
const roles = ["Full-Stack Developer", "MERN Stack Builder", "React & React Native Developer"];

/* ---------- Footer year ---------- */
$("#datenow").textContent = new Date().getFullYear();

/* ---------- Mobile nav ---------- */
const hamburger = $("#hamburger"), navLinks = $("#navLinks");
hamburger.addEventListener("click", () => {
  hamburger.setAttribute("aria-expanded", String(navLinks.classList.toggle("active")));
});
$$("a", navLinks).forEach((a) => a.addEventListener("click", () => {
  navLinks.classList.remove("active");
  hamburger.setAttribute("aria-expanded", "false");
}));

/* ---------- Themes: mode (light/dark/system) + accent ---------- */
const accents = { rose: 5, ocean: 235, forest: 155, amber: 70, violet: 295, teal: 195 };
const mq = matchMedia("(prefers-color-scheme: light)");
// let mode = store.get("pf-mode", "system");
let mode = store.get("pf-mode", "dark");
let accent = store.get("pf-accent", "violet");
if (!(accent in accents)) accent = "violet";

function applyTheme() {
  root.dataset.mode = mode === "system" ? (mq.matches ? "light" : "dark") : mode;
  root.dataset.accent = accent;
  $$(".theme-option").forEach((b) => b.classList.toggle("active", b.dataset.mode === mode));
  $$(".swatch").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.accent === accent)));
}
mq.addEventListener("change", () => mode === "system" && applyTheme()); // "System" now follows the OS live

$(".swatches").innerHTML = Object.entries(accents)
  .map(([name, h]) => `<button class="swatch" style="--h:${h}" data-accent="${name}" aria-label="${name} theme" title="${name}"></button>`)
  .join("");
$$(".theme-option").forEach((b) => b.addEventListener("click", () => { mode = b.dataset.mode; store.set("pf-mode", mode); applyTheme(); }));
$$(".swatch").forEach((b) => b.addEventListener("click", () => { accent = b.dataset.accent; store.set("pf-accent", accent); applyTheme(); }));
applyTheme();

const themeBtn = $("#themeBtn"), themePanel = $("#themePanel");
const toggleTheme = (open) => { themePanel.hidden = !open; themeBtn.setAttribute("aria-expanded", String(open)); };
themeBtn.addEventListener("click", () => toggleTheme(themePanel.hidden));
document.addEventListener("click", (e) => { if (!e.target.closest(".theme-menu")) toggleTheme(false); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") toggleTheme(false); });

/* ---------- Typing effect ---------- */
const typed = $("#typed");
if (matchMedia("(prefers-reduced-motion: no-preference)").matches) {
  let r = 0, c = 0, del = false;
  (function tick() {
    const word = roles[r];
    typed.textContent = word.slice(0, c);
    let wait = del ? 35 : 80;
    if (!del && c === word.length) { del = true; wait = 1600; }
    else if (del && c === 0) { del = false; r = (r + 1) % roles.length; wait = 350; }
    else c += del ? -1 : 1;
    setTimeout(tick, wait);
  })();
}

/* ---------- Projects: render, filter, search, details modal ---------- */
const grid = $("#projectsGrid"), search = $("#projectSearch"), empty = $("#emptyState");
let activeFilter = "all";

grid.innerHTML = projects.map((p, i) => `
  <article class="project-card reveal" data-i="${i}">
    <button class="project-visual" data-open="${i}" aria-label="View details for ${p.title}">
      <img src="${p.img}" alt="${p.title} preview" loading="lazy" onerror="this.remove()" />
      ${p.featured ? '<span class="project-badge">Featured</span>' : ""}
      <span class="view">View details</span>
    </button>
    <div class="project-body">
      <h3>${p.title}</h3>
      <p>${p.desc}</p>
      <ul class="tech-list">${p.tech.map((t) => `<li>${t}</li>`).join("")}</ul>
      <div class="project-links">
        <button data-open="${i}">Details</button>
        <a href="${p.github}" target="_blank" rel="noopener">GitHub ↗</a>
        ${p.live ? `<a href="${p.live}" target="_blank" rel="noopener">Live demo ↗</a>` : ""}
      </div>
    </div>
  </article>`).join("");

const cards = $$(".project-card", grid);
$("#filters").innerHTML = filters
  .map(([k, l]) => `<button class="filter-button${k === "all" ? " active" : ""}" data-filter="${k}">${l}<em>${k === "all" ? projects.length : projects.filter((p) => p.tags.includes(k)).length}</em></button>`)
  .join("");

function applyFilters() {
  const q = search.value.trim().toLowerCase();
  let shown = 0;
  cards.forEach((card, i) => {
    const p = projects[i];
    const okFilter = activeFilter === "all" || p.tags.includes(activeFilter);
    const okSearch = !q || [p.title, p.desc, ...p.tech].join(" ").toLowerCase().includes(q);
    const show = okFilter && okSearch;
    card.classList.toggle("is-hidden", !show);
    shown += show;
  });
  empty.hidden = shown > 0;
}
$("#filters").addEventListener("click", (e) => {
  const b = e.target.closest(".filter-button");
  if (!b) return;
  activeFilter = b.dataset.filter;
  $$(".filter-button").forEach((x) => x.classList.toggle("active", x === b));
  applyFilters();
});
search.addEventListener("input", applyFilters);

const modal = $("#projectModal");
let current = 0;
function openProject(i) {
  current = (i + projects.length) % projects.length;
  const p = projects[current], img = $("#mImg");
  img.style.display = ""; img.src = p.img; img.alt = `${p.title} preview`;
  img.onerror = () => (img.style.display = "none");
  $("#mTitle").textContent = p.title;
  $("#mDesc").textContent = p.desc;
  $("#mList").innerHTML = p.highlights.map((h) => `<li>${h}</li>`).join("");
  $("#mTech").innerHTML = p.tech.map((x) => `<li>${x}</li>`).join("");
  $("#mLinks").innerHTML = `<a href="${p.github}" target="_blank" rel="noopener">GitHub ↗</a>` + (p.live ? `<a href="${p.live}" target="_blank" rel="noopener">Live demo ↗</a>` : "");
  if (!modal.open) modal.showModal();
}
grid.addEventListener("click", (e) => { const t = e.target.closest("[data-open]"); if (t) openProject(+t.dataset.open); });
$("#mPrev").addEventListener("click", () => openProject(current - 1));
$("#mNext").addEventListener("click", () => openProject(current + 1));
modal.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft") openProject(current - 1);
  if (e.key === "ArrowRight") openProject(current + 1);
});
$("#modalClose").addEventListener("click", () => modal.close());
modal.addEventListener("click", (e) => { if (e.target === modal) modal.close(); });

/* ---------- Stats ---------- */
$("#stats").innerHTML = [[projects.length, "Projects built"], ["MERN", "Main stack"], ["3", "Months interning"]]
  .map(([n, l]) => `<div><strong>${n}</strong>${l}</div>`).join("");

/* ---------- Copy email ---------- */
const toast = $("#toast");
$("#copyEmail").addEventListener("click", async (e) => {
  try { await navigator.clipboard.writeText(e.currentTarget.dataset.email); toast.textContent = "Email copied"; }
  catch { toast.textContent = e.currentTarget.dataset.email; }
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2200);
});

/* ---------- Tech marquee ---------- */
const tech = ["React","React Native", "TypeScript", "Node.js", "Express", "MongoDB", "JavaScript", "Java", "PHP", "MySQL", "PostgreSQL", "Tailwind CSS", "Git"];
const lane = `<span>${tech.join("</span><span>")}</span>`;
$("#marquee").innerHTML = lane + lane;

/* ---------- Cursor spotlight on cards ---------- */
document.addEventListener("pointermove", (e) => {
  const t = e.target.closest(".project-card, .repo, .toolkit-grid > div");
  if (!t) return;
  const r = t.getBoundingClientRect();
  t.style.setProperty("--mx", e.clientX - r.left + "px");
  t.style.setProperty("--my", e.clientY - r.top + "px");
});

/* ---------- GitHub activity (live from the public API, cached 10 min) ---------- */
const GH = "sujalsubediXX";
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
async function loadGitHub() {
  const box = $("#repos");
  try {
    let data = null;
    try { data = JSON.parse(sessionStorage.getItem("pf-gh")); } catch { }
    if (!data || Date.now() - data.t > 6e5) {
      const [u, r] = await Promise.all([fetch(`https://api.github.com/users/${GH}`), fetch(`https://api.github.com/users/${GH}/repos?sort=updated&per_page=30`)]);
      if (!u.ok || !r.ok) throw new Error("GitHub API");
      data = { t: Date.now(), u: await u.json(), r: await r.json() };
      try { sessionStorage.setItem("pf-gh", JSON.stringify(data)); } catch { }
    }
    $("#ghStats").innerHTML = `<div><strong>${data.u.public_repos}</strong>Repositories</div><div><strong>${data.u.followers}</strong>Followers</div>`;
    const repos = data.r.filter((x) => !x.fork).slice(0, 6);
    box.innerHTML = repos.map((x) => `
      <a class="repo reveal is-visible" href="${esc(x.html_url)}" target="_blank" rel="noopener">
        <h3>${esc(x.name)}</h3>
        <p>${esc(x.description || "No description yet.")}</p>
        <footer>${x.language ? `<span>${esc(x.language)}</span>` : ""}<span>★ ${x.stargazers_count}</span><span>Updated ${new Date(x.pushed_at).toLocaleDateString("en", { month: "short", year: "numeric" })}</span></footer>
      </a>`).join("") || '<p class="empty">No public repositories yet.</p>';
  } catch {
    box.innerHTML = `<p class="empty">Couldn’t load GitHub right now. <a class="text-link" href="https://github.com/${GH}" target="_blank" rel="noopener">Open my profile ↗</a></p>`;
  }
}
if ($("#github")) new IntersectionObserver((en, o) => { if (en[0].isIntersecting) { loadGitHub(); o.disconnect(); } }, { rootMargin: "300px" }).observe($("#github"));

/* ---------- Contact form → opens the visitor's email app ---------- */
$("#contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const f = new FormData(e.currentTarget);
  const body = `${f.get("message")}\n\n— ${f.get("name")} (${f.get("email")})`;
  location.href = `mailto:sujalsubedi541@gmail.com?subject=${encodeURIComponent("Portfolio message from " + f.get("name"))}&body=${encodeURIComponent(body)}`;
  toast.textContent = "Opening your email app…";
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2500);
});

/* ---------- Scroll: progress bar, back-to-top, active nav link ---------- */
const bar = $("#progress"), toTop = $("#toTop");
function onScroll() {
  const max = root.scrollHeight - innerHeight;
  bar.style.width = (max > 0 ? (scrollY / max) * 100 : 0) + "%";
  toTop.hidden = scrollY < 600;
}
addEventListener("scroll", onScroll, { passive: true });
onScroll();
toTop.addEventListener("click", () => scrollTo({ top: 0 }));

const links = $$(".nav-links > a");
const spy = new IntersectionObserver((entries) => {
  entries.forEach((en) => {
    if (en.isIntersecting) links.forEach((a) => a.classList.toggle("current", a.getAttribute("href") === "#" + en.target.id));
  });
}, { rootMargin: "-45% 0px -50% 0px" });
$$("main section[id]").forEach((s) => spy.observe(s));

/* ---------- Reveal on scroll ---------- */
const reveal = new IntersectionObserver((entries) => {
  entries.forEach((en) => {
    if (en.isIntersecting) { en.target.classList.add("is-visible"); reveal.unobserve(en.target); }
  });
}, { threshold: 0.12 });
$$(".reveal").forEach((el) => reveal.observe(el));

window.__pf = true;


/* ---------- Motion ---------- */
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

// Name rises in letter by letter
const h1 = $(".hero h1");
if (!calm) {
  h1.setAttribute("aria-label", "Sujal Subedi");
  let n = 0;
  const split = (word) => `<span aria-hidden="true">${[...word].map((ch) => `<b style="--n:${n++}">${ch}</b>`).join("")}</span>`;
  h1.innerHTML = `${split("Sujal")}<br><em>${split("Subedi")}</em>`;
}

// Stagger order and scroll-in groups
$$(".toolkit-grid > div").forEach((el) => el.style.setProperty("--d", [...el.parentNode.children].indexOf(el) % 4));
const grow = new IntersectionObserver((entries) => entries.forEach((e) => {
  if (e.isIntersecting) { e.target.classList.add("in"); grow.unobserve(e.target); }
}), { threshold: 0.2 });
$$(".toolkit-grid").forEach((el) => grow.observe(el));

// Timeline line follows the scroll
const line = $(".timeline");
const drawLine = () => {
  const r = line.getBoundingClientRect();
  line.style.setProperty("--p", Math.min(1, Math.max(0, (innerHeight * 0.8 - r.top) / r.height)));
};
addEventListener("scroll", drawLine, { passive: true });
drawLine();

// Close the mobile menu with Escape or an outside tap
const closeMenu = () => { navLinks.classList.remove("active"); hamburger.setAttribute("aria-expanded", "false"); };
document.addEventListener("keydown", (e) => e.key === "Escape" && closeMenu());
document.addEventListener("click", (e) => { if (!e.target.closest(".nav-shell")) closeMenu(); });

// Pull buttons toward the mouse
if (!calm && matchMedia("(hover: hover)").matches) {
  const follow = (el, fn) => {
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      fn((e.clientX - r.left) / r.width - 0.5, (e.clientY - r.top) / r.height - 0.5);
    });
    el.addEventListener("pointerleave", () => fn(0, 0));
  };
  $$(".button").forEach((b) => follow(b, (x, y) => (b.style.translate = `${x * 12}px ${y * 10}px`)));
}

// Connected-dots network behind the hero, in the chosen accent colour
if (!calm) {
  const hero = $(".hero"), cv = document.createElement("canvas"), ctx = cv.getContext("2d");
  cv.className = "net";
  cv.setAttribute("aria-hidden", "true");
  hero.prepend(cv);
  let w, h, dots = [], frame = 0, mouse = { x: -999, y: -999 };
  const size = () => {
    const k = Math.min(devicePixelRatio || 1, 2);
    w = hero.clientWidth; h = hero.clientHeight;
    cv.width = w * k; cv.height = h * k;
    ctx.setTransform(k, 0, 0, k, 0, 0);
    dots = Array.from({ length: Math.min(70, Math.floor(w / 16)) }, () => ({ x: Math.random() * w, y: Math.random() * h, vx: Math.random() * 0.4 - 0.2, vy: Math.random() * 0.4 - 0.2 }));
  };
  const link = (a, b, max) => {
    const d = Math.hypot(a.x - b.x, a.y - b.y);
    if (d > max) return;
    ctx.globalAlpha = (1 - d / max) * 0.4;
    ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
  };
  const draw = () => {
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = ctx.strokeStyle = getComputedStyle(root).getPropertyValue("--accent");
    dots.forEach((p, i) => {
      p.x = (p.x + p.vx + w) % w; p.y = (p.y + p.vy + h) % h;
      ctx.globalAlpha = 0.6;
      ctx.beginPath(); ctx.arc(p.x, p.y, 1.6, 0, 7); ctx.fill();
      for (let j = i + 1; j < dots.length; j++) link(p, dots[j], 110);
      link(p, mouse, 170);
    });
    frame = requestAnimationFrame(draw);
  };
  hero.addEventListener("pointermove", (e) => { const r = hero.getBoundingClientRect(); mouse = { x: e.clientX - r.left, y: e.clientY - r.top }; });
  hero.addEventListener("pointerleave", () => (mouse = { x: -999, y: -999 }));
  new ResizeObserver(size).observe(hero);
  new IntersectionObserver(([e]) => { cancelAnimationFrame(frame); if (e.isIntersecting) frame = requestAnimationFrame(draw); }).observe(hero);
}