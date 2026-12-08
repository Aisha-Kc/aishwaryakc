document.documentElement.classList.add("js");
// Roles shown in the Experience section (newest first)
const roles = [
  {
    badge: "AIC", title: "Application & GS Officer – Australia & New Zealand", company: "AIC International Consultancy",
    short: "AIC International", start: "2026-01-02", end: null, focus: "Student visa, GS & SOP · Australia & New Zealand",
    summary: "Handling student visa applications for Australia and New Zealand from initial preparation through to lodgement, including GS statements and SOPs.",
    impact: [
      "Handle student visa applications from initial preparation through visa lodgement for both Australia and New Zealand.",
      "Prepare Genuine Student (GS) statements for Australia and Statements of Purpose (SOPs) for New Zealand.",
      "Review academic, financial and supporting documentation for accuracy and completeness.",
      "Support senior team members in visa processing and lodgement.",
      "Assist students with admissions enquiries, application requirements and progress updates.",
      "Coordinate with students and partner institutions, track deadlines and maintain accurate records."
    ]
  },
  {
    badge: "ICS", title: "Application Officer – Australia", company: "Innovative Creation Services Pvt. Ltd.",
    short: "Innovative Creation Services", start: "2023-12-01", end: "2025-11-28", focus: "Australia",
    summary: "Managed student applications and document preparation for the Australian visa process.",
    impact: [
      "Supported the preparation and finalisation of student documents for the Australian visa application process.",
      "Coordinated with students and partner institutions to ensure smooth application processing.",
      "Communicated documentation requirements, application updates and deadlines to students.",
      "Maintained accurate records, prepared reports and resolved documentation issues.",
      "Conducted mock interviews and provided feedback to improve student preparedness."
    ]
  },
  {
    badge: "SE", title: "Documentation Officer – Australia", company: "Sydney Express Education Consultancy",
    short: "Sydney Express Education", start: "2022-04-10", end: "2023-11-03", focus: "Australia",
    summary: "Handled documentation for Australian student visa applications and liaised with universities and colleges.",
    impact: [
      "Managed Australian student visa applications, collecting and checking academic and financial documents.",
      "Liaised with universities and colleges to verify enrolment and application details.",
      "Guided students on application requirements, documentation and interview procedures.",
      "Tracked application progress, maintained student records and resolved processing issues.",
      "Prepared application status reports for students and management."
    ]
  },
  {
    badge: "KT", title: "Tour Officer", company: "Koshi Tour And Travel Pvt. Ltd.",
    short: "Koshi Tour And Travel", start: "2019-05-05", end: "2020-05-27", focus: "Travel & client service",
    summary: "Delivered client service and managed tour bookings and itineraries.",
    impact: [
      "Assisted clients in person, by phone and by email with tour packages and enquiries.",
      "Managed bookings and client itineraries, confirming reservations and travel arrangements.",
      "Resolved client concerns and complaints promptly and professionally.",
      "Mentored new team members on office procedures and client service standards.",
      "Kept client information up to date and followed through on assigned tasks."
    ]
  },
  {
    badge: "MC", title: "Data Entry Officer", company: "MC Studios & Network Pvt. Ltd.",
    short: "MC Studios & Network", start: "2018-09-07", end: "2019-04-20", focus: "Data management",
    summary: "Maintained accurate records across the company's digital systems.",
    impact: [
      "Entered, updated and maintained data in digital systems.",
      "Reviewed and corrected records to ensure accuracy and completeness."
    ]
  }
];

// ---- Dates: everything below is worked out from today's date ----
const TODAY = new Date();
const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const toDate = s => (s ? new Date(s + "T00:00:00") : TODAY);
const fmt = d => `${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
const plural = (n, w) => `${n} ${w}${n === 1 ? "" : "s"}`;
function monthsBetween(a, b) { return Math.max(0, Math.round((toDate(b) - toDate(a)) / (1000 * 60 * 60 * 24 * 30.44))); }
function fullYearsSince(a) {
  const d = toDate(a); let y = TODAY.getFullYear() - d.getFullYear();
  if (TODAY.getMonth() < d.getMonth() || (TODAY.getMonth() === d.getMonth() && TODAY.getDate() < d.getDate())) y--;
  return Math.max(0, y);
}
function duration(start, end) {
  const m = Math.max(1, monthsBetween(start, end)), y = Math.floor(m / 12), r = m % 12;
  return [y && plural(y, "year"), r && plural(r, "month")].filter(Boolean).join(" ");
}
roles.forEach(r => {
  r.current = !r.end;
  r.period = `${fmt(toDate(r.start))} – ${r.current ? "Present" : fmt(toDate(r.end))}`;
  r.years = `${toDate(r.start).getFullYear()} — ${r.current ? "Present" : toDate(r.end).getFullYear()}`;
  r.duration = r.current ? `${duration(r.start, null)} so far` : duration(r.start, r.end);
});

// Fill in [data-years-since] (e.g. "4+") and [data-years-since-words] (e.g. "four")
const WORDS = ["zero","one","two","three","four","five","six","seven","eight","nine","ten","eleven","twelve"];
document.querySelectorAll("[data-years-since]").forEach(el => { el.textContent = fullYearsSince(el.dataset.yearsSince) + "+"; });
document.querySelectorAll("[data-years-since-words]").forEach(el => { const n = fullYearsSince(el.dataset.yearsSinceWords); el.textContent = WORDS[n] || n; });
document.querySelectorAll("[data-current-year]").forEach(el => { el.textContent = TODAY.getFullYear(); });

const pad = n => String(n).padStart(2, "0");
const list = document.getElementById("roleList");
const detail = document.getElementById("roleDetail");

function showRole(i) {
  const r = roles[i], n = pad(roles.length - i);
  list.querySelectorAll(".role-btn").forEach((b, j) => b.classList.toggle("active", j === i));
  detail.innerHTML = `
    <div class="fade-in">
      <span class="bignum">${n}</span>
      <div class="exp-top">
        <div class="badge">${r.badge}</div>
        <div>
          <div class="meta">Role ${n}${r.current ? "<em>Current</em>" : ""}</div>
          <h3>${r.title}</h3>
          <div class="co">${r.company}</div>
        </div>
      </div>
      <p class="exp-summary">${r.summary}</p>
      <div class="facts">
        <div><small>Period</small><span>${r.period}</span></div>
        <div><small>Duration</small><span>${r.duration}</span></div>
        <div><small>Focus</small><span>${r.focus}</span></div>
      </div>
      <p class="impact-title">Key responsibilities</p>
      <ul class="impact">${r.impact.map((t, k) => `<li><b>${pad(k + 1)}</b><span>${t}</span></li>`).join("")}</ul>
    </div>`;
}

roles.forEach((r, i) => {
  const b = document.createElement("button");
  b.className = "role-btn";
  b.type = "button";
  b.innerHTML = `<span class="num">${pad(roles.length - i)}</span><span><strong>${r.short}</strong><small>${r.years}</small></span>`;
  b.addEventListener("click", () => { showRole(i); b.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" }); });
  list.appendChild(b);
});
showRole(0);

// Theme toggle
document.getElementById("themeToggle").addEventListener("click", () => {
  const root = document.documentElement;
  const next = root.classList.contains("dark") ? "light" : "dark";
  root.classList.remove("dark", "light");
  root.classList.add(next);
  try { localStorage.setItem("theme", next); } catch (e) {}
});

// Mobile menu
const nav = document.querySelector(".nav");
document.getElementById("menuBtn").addEventListener("click", () => nav.classList.toggle("open"));
document.querySelectorAll(".nav-links a").forEach(a => a.addEventListener("click", () => nav.classList.remove("open")));

// Reveal on scroll
const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(el => io.observe(el));

// Active nav link
const links = [...document.querySelectorAll(".nav-links a")];
const spy = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) links.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
  });
}, { rootMargin: "-45% 0px -50% 0px" });
document.querySelectorAll("main section[id]").forEach(s => spy.observe(s));

document.getElementById("yr").textContent = TODAY.getFullYear();
