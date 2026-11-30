const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const root = document.documentElement;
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
    title: "HAMS", img: "./images/hams.png",
    desc: "Healthcare Appointment Management System for booking visits, viewing medical history and matching patients with doctors.",
    highlights: ["Book appointments online", "View medical history", "Match patients with doctors"],
    tech: ["React", "Node.js", "MongoDB", "Express"], tags: "react node javascript mongodb",
    github: "https://github.com/sujalsubediXX/HAMS",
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
const roles = ["Full-Stack Web Developer", "MERN Stack Builder", "React & TypeScript Developer", "Java & Spring Boot Developer"];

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
let mode = store.get("pf-mode", "system");
let accent = store.get("pf-accent", "rose");
if (!(accent in accents)) accent = "rose";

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
  <article class="project-card${p.featured ? " project-card-featured" : ""} reveal" data-i="${i}">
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
grid.addEventListener("click", (e) => {
  const t = e.target.closest("[data-open]");
  if (!t) return;
  const p = projects[+t.dataset.open];
  $("#mImg").src = p.img; $("#mImg").alt = `${p.title} preview`;
  $("#mImg").onerror = (ev) => (ev.target.style.display = "none");
  $("#mImg").style.display = "";
  $("#mTitle").textContent = p.title;
  $("#mDesc").textContent = p.desc;
  $("#mList").innerHTML = p.highlights.map((h) => `<li>${h}</li>`).join("");
  $("#mTech").innerHTML = p.tech.map((x) => `<li>${x}</li>`).join("");
  $("#mLinks").innerHTML = `<a href="${p.github}" target="_blank" rel="noopener">GitHub ↗</a>` + (p.live ? `<a href="${p.live}" target="_blank" rel="noopener">Live demo ↗</a>` : "");
  modal.showModal();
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