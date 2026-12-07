// ---------- Sample data (companies are real; postings are fictional) ----------
const JOBS = [
  { id: 1, title: "Audit Associate", company: "Deloitte", location: "Washington, DC", category: "Accounting & Audit", type: "Full-time", salary: "$72,000 – $85,000", posted: "2 days ago",
    desc: "Join an engagement team performing financial statement audits for large public clients.",
    reqs: ["Bachelor's in Accounting or related field", "Eligible for CPA licensure", "Strong Excel skills"] },
  { id: 2, title: "Tax Intern – Summer", company: "PwC", location: "McLean, VA", category: "Accounting & Audit", type: "Internship", salary: "$30/hr", posted: "1 week ago",
    desc: "Support tax professionals with research, compliance work and client deliverables.",
    reqs: ["Rising junior or senior", "Coursework in taxation", "GPA 3.3+"] },
  { id: 3, title: "Investment Banking Analyst", company: "Goldman Sachs", location: "New York, NY", category: "Finance", type: "Full-time", salary: "$110,000 – $125,000", posted: "3 days ago",
    desc: "Build financial models and pitch materials for M&A and capital markets transactions.",
    reqs: ["Bachelor's in Finance, Business or Economics", "Advanced modeling skills", "Willingness to work long hours"] },
  { id: 4, title: "Corporate Finance Associate", company: "JPMorgan Chase", location: "Chicago, IL", category: "Finance", type: "Full-time", salary: "$95,000 – $115,000", posted: "5 days ago",
    desc: "Partner with business leaders on budgeting, forecasting and capital allocation decisions.",
    reqs: ["2+ years in finance", "Proficiency in Excel and PowerPoint", "Strong communication"] },
  { id: 5, title: "Wealth Management Intern", company: "Morgan Stanley", location: "Baltimore, MD", category: "Finance", type: "Internship", salary: "$28/hr", posted: "4 days ago",
    desc: "Assist financial advisors with client portfolio reviews and market research.",
    reqs: ["Pursuing a business degree", "Interest in financial markets", "Detail oriented"] },
  { id: 6, title: "Business Analyst", company: "McKinsey & Company", location: "Washington, DC", category: "Consulting", type: "Full-time", salary: "$100,000 – $120,000", posted: "1 day ago",
    desc: "Solve complex problems for clients through data analysis and structured problem solving.",
    reqs: ["Exceptional academic record", "Quantitative and analytical skills", "Team leadership experience"] },
  { id: 7, title: "Technology Consulting Analyst", company: "Accenture", location: "Arlington, VA", category: "Consulting", type: "Full-time", salary: "$80,000 – $95,000", posted: "6 days ago",
    desc: "Help clients modernize their operations through technology strategy and implementation.",
    reqs: ["Bachelor's degree", "Interest in IT and information systems", "Problem-solving mindset"] },
  { id: 8, title: "Advisory Intern", company: "EY", location: "Tysons, VA", category: "Consulting", type: "Internship", salary: "$29/hr", posted: "2 weeks ago",
    desc: "Rotate through risk and operations advisory projects with a mentor on every team.",
    reqs: ["Rising senior", "Business or analytics major", "Strong written communication"] },
  { id: 9, title: "Marketing Analyst", company: "Procter & Gamble", location: "Cincinnati, OH", category: "Marketing", type: "Full-time", salary: "$78,000 – $92,000", posted: "3 days ago",
    desc: "Analyze consumer data and campaign performance to guide brand strategy.",
    reqs: ["Bachelor's in Marketing or Business", "Familiarity with SQL or Tableau", "Curiosity about consumer behavior"] },
  { id: 10, title: "Brand Management Intern", company: "Nike", location: "Beaverton, OR", category: "Marketing", type: "Internship", salary: "$32/hr", posted: "1 week ago",
    desc: "Support product launch planning and go-to-market campaigns for a global footwear line.",
    reqs: ["Rising senior or recent graduate", "Passion for sport and brand", "Creative thinker"] },
  { id: 11, title: "Operations Program Manager", company: "Amazon", location: "Arlington, VA", category: "Operations & Supply Chain", type: "Full-time", salary: "$98,000 – $118,000", posted: "2 days ago",
    desc: "Drive process improvement across fulfillment operations and manage cross-functional projects.",
    reqs: ["Bachelor's in Business, Operations or Engineering", "Experience with data-driven decisions", "Project management skills"] },
  { id: 12, title: "Supply Chain Analyst", company: "Walmart", location: "Bentonville, AR", category: "Operations & Supply Chain", type: "Full-time", salary: "$74,000 – $88,000", posted: "1 week ago",
    desc: "Optimize inventory flow and supplier performance for a national category.",
    reqs: ["Bachelor's in Supply Chain or related field", "Advanced Excel", "Analytical mindset"] },
  { id: 13, title: "Data Analyst – Credit Risk", company: "Capital One", location: "McLean, VA", category: "Analytics & Data", type: "Full-time", salary: "$85,000 – $102,000", posted: "4 days ago",
    desc: "Use SQL and Python to evaluate credit models and inform lending policy.",
    reqs: ["Bachelor's in a quantitative field", "SQL and Python experience", "Statistics knowledge"] },
  { id: 14, title: "Business Intelligence Analyst", company: "Google", location: "Remote (US)", category: "Analytics & Data", type: "Contract", salary: "$55/hr", posted: "5 days ago",
    desc: "Build dashboards and reports that help sales teams track performance.",
    reqs: ["2+ years in analytics", "Experience with BI tools", "Clear communicator"] },
  { id: 15, title: "HR Coordinator", company: "Marriott International", location: "Bethesda, MD", category: "Human Resources", type: "Full-time", salary: "$58,000 – $68,000", posted: "3 days ago",
    desc: "Support recruiting, onboarding and employee engagement for corporate offices.",
    reqs: ["Bachelor's in HR or Business", "Strong organizational skills", "Discretion with confidential data"] },
  { id: 16, title: "Financial Analyst", company: "Lockheed Martin", location: "Bethesda, MD", category: "Finance", type: "Full-time", salary: "$76,000 – $90,000", posted: "6 days ago",
    desc: "Support program budgeting, cost tracking and financial reporting for defense contracts.",
    reqs: ["Bachelor's in Finance or Accounting", "Ability to obtain security clearance", "Strong Excel skills"] },
  { id: 17, title: "Management Trainee", company: "Enterprise Mobility", location: "Baltimore, MD", category: "Operations & Supply Chain", type: "Full-time", salary: "$56,000 – $64,000", posted: "1 day ago",
    desc: "Learn every part of running a branch: sales, customer service, finance and operations.",
    reqs: ["Bachelor's degree", "Customer-focused attitude", "Valid driver's license"] },
  { id: 18, title: "Forensic Accounting Intern", company: "KPMG", location: "Washington, DC", category: "Accounting & Audit", type: "Internship", salary: "$30/hr", posted: "1 week ago",
    desc: "Assist investigators on fraud and dispute advisory engagements.",
    reqs: ["Accounting major", "Rising senior", "Analytical and skeptical mindset"] },
  { id: 19, title: "Marketing Associate", company: "Northstar Creative", location: "Washington, DC (Hybrid)", category: "Marketing", type: "Full-time", salary: "Salary not listed", posted: "2 weeks ago",
    desc: "Northstar Creative is a growing marketing agency helping brands connect with audiences through creative campaigns, digital strategy and data-driven marketing. Support the planning, execution and evaluation of campaigns: build and manage social and email content, track performance and recommend improvements, run market research, and present ideas and results to internal teams and clients.",
    reqs: ["Bachelor's degree in Marketing, Business, Communications or a related field", "Marketing experience through internships, coursework or student organizations", "Strong written and verbal communication skills", "Familiarity with social media platforms and marketing analytics", "Strong organizational skills and ability to collaborate", "Preferred: paid digital advertising, Google Analytics, Excel or dashboard experience", "Preferred: email marketing, presenting recommendations and cross-functional campaign experience"] }
];

// ---------- State ----------
const $ = (id) => document.getElementById(id);
// Pre-seeded demo applications (2 in progress, 3 rejected, 1 expired)
const SEED_APPS = [
  { jobId: 6,  date: "11/10/2026", status: "Interview Scheduled", detail: "Interview with the hiring team on 12/9/2026 at 2:00 PM (virtual)." },
  { jobId: 13, date: "11/18/2026", status: "Under Review", detail: "Your application is being reviewed by the recruiting team." },
  { jobId: 3,  date: "10/22/2026", status: "Rejected" },
  { jobId: 9,  date: "10/29/2026", status: "Rejected" },
  { jobId: 1,  date: "11/2/2026",  status: "Rejected" },
  { jobId: 19, date: "10/6/2026",  status: "Rejected" },
  { jobId: 15, date: "2/6/2025",   status: "Expired", detail: "This application expired after 12 months with no activity. Applications are only kept active for one year. You are welcome to submit a new application if the role is still open." }
];
let userApps = JSON.parse(localStorage.getItem("applications") || "[]").filter((a) => !SEED_APPS.some((s) => s.jobId === a.jobId));
const allApps = () => SEED_APPS.concat(userApps);
let selectedId = null;
let filtered = JOBS.slice();

const save = () => localStorage.setItem("applications", JSON.stringify(userApps));
const hasApplied = (id) => allApps().some((a) => a.jobId === id);

// ---------- View toggle ----------
document.querySelectorAll(".toggle-btn").forEach((btn) =>
  btn.addEventListener("click", () => {
    document.querySelectorAll(".toggle-btn").forEach((b) => b.classList.toggle("active", b === btn));
    $("view-traditional").classList.toggle("hidden", btn.dataset.view !== "traditional");
    $("view-improved").classList.toggle("hidden", btn.dataset.view !== "improved");
    document.body.classList.toggle("improved", btn.dataset.view === "improved");
  })
);

// ---------- Search ----------
[...new Set(JOBS.map((j) => j.category))].sort().forEach((c) => {
  const o = document.createElement("option");
  o.textContent = c;
  $("category").appendChild(o);
});

function runSearch() {
  const q = $("q").value.trim().toLowerCase();
  const loc = $("loc").value.trim().toLowerCase();
  const cat = $("category").value;
  const type = $("type").value;
  filtered = JOBS.filter((j) =>
    (!q || (j.title + " " + j.company + " " + j.desc).toLowerCase().includes(q)) &&
    (!loc || j.location.toLowerCase().includes(loc)) &&
    (!cat || j.category === cat) &&
    (!type || j.type === type)
  );
  if (!filtered.some((j) => j.id === selectedId)) selectedId = filtered.length ? filtered[0].id : null;
  renderList();
  renderDetail();
}
$("search-form").addEventListener("submit", (e) => { e.preventDefault(); runSearch(); });
["category", "type"].forEach((id) => $(id).addEventListener("change", runSearch));

// ---------- Rendering ----------
function renderList() {
  $("results-count").textContent = filtered.length + " job" + (filtered.length === 1 ? "" : "s") + " found";
  const ul = $("job-list");
  ul.innerHTML = "";
  if (!filtered.length) {
    ul.innerHTML = '<li class="empty">No jobs match your search. Try different keywords.</li>';
    return;
  }
  filtered.forEach((j) => {
    const li = document.createElement("li");
    li.className = "job-card" + (j.id === selectedId ? " selected" : "");
    li.innerHTML = `
      <h3>${j.title}</h3>
      <div class="company">${j.company}</div>
      <div class="meta">${j.location} &middot; ${j.salary}</div>
      <span class="badge">${j.type}</span><span class="badge">${j.category}</span>
      ${hasApplied(j.id) ? '<span class="badge applied">Applied</span>' : ""}
      <div class="meta">Posted ${j.posted}</div>`;
    li.addEventListener("click", () => { selectedId = j.id; renderList(); renderDetail(); });
    ul.appendChild(li);
  });
}

function renderDetail() {
  const j = JOBS.find((x) => x.id === selectedId);
  const el = $("job-detail");
  if (!j) { el.innerHTML = '<div class="meta">Select a job to see details.</div>'; return; }
  const applied = hasApplied(j.id);
  el.innerHTML = `
    <h2>${j.title}</h2>
    <div class="company">${j.company}</div>
    <div class="meta">${j.location} &middot; ${j.type}</div>
    <div class="meta">${j.salary} &middot; Posted ${j.posted}</div>
    <button class="btn primary" id="apply-btn" ${applied ? "disabled" : ""}>${applied ? "Applied ✓" : "Apply Now"}</button>
    <h4>About the role</h4>
    <p>${j.desc}</p>
    <h4>Requirements</h4>
    <ul>${j.reqs.map((r) => `<li>${r}</li>`).join("")}</ul>`;
  if (!applied) $("apply-btn").addEventListener("click", () => openApply(j));
}

const STATUS_ORDER = ["Interview Scheduled", "Under Review", "Submitted", "Rejected", "Expired"];
function sortedApps() {
  const jobOf = (a) => JOBS.find((x) => x.id === a.jobId);
  const time = (a) => new Date(a.date).getTime();
  const rank = (a) => STATUS_ORDER.indexOf(a.status || "Submitted");
  const byName = (a, b) => jobOf(a).company.localeCompare(jobOf(b).company) || jobOf(a).title.localeCompare(jobOf(b).title);
  const sorts = {
    "date-desc": (a, b) => time(b) - time(a),
    "date-asc": (a, b) => time(a) - time(b),
    "name-asc": byName,
    "name-desc": (a, b) => byName(b, a),
    "status": (a, b) => rank(a) - rank(b) || time(b) - time(a)
  };
  // Demo: the Northstar Creative application is always pinned to the top
  const pin = (a) => (a.jobId === NORTHSTAR_JOB_ID ? 0 : 1);
  return allApps().sort((a, b) => pin(a) - pin(b) || sorts[$("app-sort").value](a, b));
}
$("app-sort").addEventListener("change", () => renderApplications());

function renderApplications() {
  const apps = sortedApps();
  $("app-count").textContent = apps.length;
  const box = $("app-list");
  box.innerHTML = "";
  apps.forEach((a) => {
    const j = JOBS.find((x) => x.id === a.jobId);
    const status = a.status || "Submitted";
    const rejected = status === "Rejected";
    const isUser = userApps.includes(a);
    const cls = rejected ? "rejected" : status === "Expired" ? "expired" : status === "Submitted" ? "submitted" : "progress";
    const row = document.createElement("div");
    row.className = "app-row";
    row.innerHTML = `
      <div class="app-top">
        <div><strong>${j.title}</strong><div class="meta">${j.company} &middot; ${j.location} &middot; Applied ${a.date}</div></div>
        <div class="app-side"><span class="status ${cls}">${status}</span>${isUser ? '<button class="btn">Withdraw</button>' : ""}</div>
      </div>
      ${rejected ? (a.jobId === NORTHSTAR_JOB_ID
        ? `<div class="msg-box"><div class="msg-head">Message from ${j.company}</div>
        <p>We have an update on your application for the ${j.title} position.</p>
        <button class="btn pdf-btn" data-pdf="${GENERIC_REJECTION_PDF}" data-title="Application update: ${j.company}">View rejection letter (PDF)</button></div>`
        : `<div class="msg-box"><div class="msg-head">Message from ${j.company}</div>
        <p>Thank you for your interest in ${j.company}. This year, we had many qualified and talented applicants. While we appreciate your interest in ${j.company}, we have unfortunately made the tough decision to move forward in this process with other candidates. Thank you for your time.</p></div>`) : ""}
      ${a.detail ? `<div class="msg-box ${status === "Expired" ? "expired" : "info"}"><p>${a.detail}</p></div>` : ""}`;
    bindPdfButtons(row);
    if (isUser) row.querySelector(".app-side button").addEventListener("click", () => {
      userApps = userApps.filter((x) => x !== a);
      save(); renderApplications(); renderList(); renderDetail();
      if (window.refreshImproved) refreshImproved();
    });
    box.appendChild(row);
  });
}

// ---------- Navigation within traditional view ----------
function showPage(page) {
  $("board").classList.toggle("hidden", page !== "board");
  $("applications").classList.toggle("hidden", page !== "apps");
  document.querySelector(".jb-search").classList.toggle("hidden", page !== "board");
  if (page === "apps") renderApplications();
}
$("link-home").addEventListener("click", (e) => { e.preventDefault(); showPage("board"); });
$("link-apps").addEventListener("click", (e) => { e.preventDefault(); showPage("apps"); });

// ---------- Apply modal ----------
function openApply(j) {
  $("modal-content").innerHTML = `
    <h3>Apply to ${j.title}</h3>
    <div class="meta">${j.company} &middot; ${j.location}</div>
    <form id="apply-form">
      <label for="a-name">Full name</label><input id="a-name" required>
      <label for="a-email">Email</label><input id="a-email" type="email" required>
      <label for="a-phone">Phone</label><input id="a-phone" type="tel">
      <label for="a-resume">Resume</label><input id="a-resume" type="file">
      <label for="a-cover">Cover letter</label><textarea id="a-cover" rows="4"></textarea>
      <div class="modal-actions">
        <button type="button" class="btn" id="a-cancel">Cancel</button>
        <button type="submit" class="btn primary">Submit Application</button>
      </div>
    </form>`;
  $("modal").classList.remove("hidden");
  $("a-cancel").addEventListener("click", closeModal);
  $("apply-form").addEventListener("submit", (e) => {
    e.preventDefault();
    userApps.push({ jobId: j.id, status: "Submitted", name: $("a-name").value, email: $("a-email").value, date: new Date().toLocaleDateString() });
    save();
    $("modal-content").innerHTML = `<div class="success"><div class="check">✓</div>
      <h3>Application submitted!</h3><p>Your application to ${j.company} for ${j.title} has been sent.</p>
      <button class="btn primary" id="a-done">Done</button></div>`;
    $("a-done").addEventListener("click", closeModal);
    renderList(); renderDetail(); renderApplications();
    if (window.refreshImproved) refreshImproved();
  });
}
function closeModal() { $("modal").classList.add("hidden"); $("modal").querySelector(".modal-box").classList.remove("wide"); }
$("modal-close").addEventListener("click", closeModal);
$("modal").addEventListener("click", (e) => { if (e.target === $("modal")) closeModal(); });

// ---------- Init ----------
runSearch();
renderApplications();
