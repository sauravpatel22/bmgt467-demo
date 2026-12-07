// ===== Beyond the No: improved version =====
// Relies on globals from app.js: JOBS, SEED_APPS, userApps, allApps, hasApplied, save, openApply, $

// ---------- Applicant profile (mock) ----------
const PROFILE = {
  "Excel": 3, "Communication": 3, "Customer Service": 3,
  "Accounting": 2, "Attention to Detail": 2, "Leadership": 2, "Financial Modeling": 2, "Data Analysis": 2,
  "Presentation": 2, "Marketing Analytics": 2, "Project Management": 2,
  "Case Interviewing": 1, "SQL": 1, "Python": 1, "BI Tools": 1, "Supply Chain": 1, "HR Knowledge": 1
};
const LEVELS = ["None", "Basic", "Intermediate", "Advanced"];

// Skills each job needs (skill, required level 1-3)
const JOB_SKILLS = {
  1: [["Accounting", 3], ["Excel", 3], ["Communication", 2], ["Attention to Detail", 3]],
  2: [["Accounting", 3], ["Excel", 2], ["Communication", 2], ["Attention to Detail", 2]],
  3: [["Financial Modeling", 3], ["Excel", 3], ["Presentation", 3], ["Communication", 3]],
  4: [["Financial Modeling", 3], ["Excel", 3], ["Data Analysis", 2], ["Communication", 3]],
  5: [["Financial Modeling", 1], ["Communication", 3], ["Customer Service", 2], ["Data Analysis", 2]],
  6: [["Case Interviewing", 3], ["Data Analysis", 3], ["Leadership", 3], ["Presentation", 3]],
  7: [["Project Management", 2], ["Communication", 3], ["Data Analysis", 2], ["Case Interviewing", 2]],
  8: [["Communication", 3], ["Data Analysis", 2], ["Excel", 2], ["Presentation", 2]],
  9: [["Marketing Analytics", 3], ["SQL", 2], ["BI Tools", 2], ["Data Analysis", 3]],
  10: [["Marketing Analytics", 2], ["Presentation", 3], ["Communication", 3], ["Leadership", 2]],
  11: [["Project Management", 3], ["Data Analysis", 3], ["Supply Chain", 2], ["Leadership", 3]],
  12: [["Supply Chain", 3], ["Excel", 3], ["Data Analysis", 3]],
  13: [["SQL", 3], ["Python", 2], ["Data Analysis", 3], ["Excel", 2]],
  14: [["BI Tools", 3], ["SQL", 3], ["Data Analysis", 3], ["Communication", 2]],
  15: [["HR Knowledge", 2], ["Communication", 3], ["Attention to Detail", 2], ["Project Management", 1]],
  16: [["Accounting", 3], ["Excel", 3], ["Financial Modeling", 2], ["Attention to Detail", 3]],
  17: [["Customer Service", 3], ["Leadership", 2], ["Communication", 3], ["Project Management", 1]],
  18: [["Accounting", 3], ["Data Analysis", 2], ["Attention to Detail", 3], ["Excel", 2]],
  19: [["Marketing Analytics", 2], ["Communication", 3], ["Presentation", 2], ["Project Management", 2]]
};

const ADVICE = {
  "Excel": "Earn a Microsoft Excel Expert certification and practice pivot tables and lookups.",
  "Accounting": "Take intermediate accounting coursework or begin CPA exam prep.",
  "Attention to Detail": "Showcase error-free work, such as a reconciliation project, on your resume.",
  "Communication": "Join a speaking or writing-intensive activity and add a concrete example.",
  "Leadership": "Take on an officer role in a student organization and quantify the team's results.",
  "Financial Modeling": "Complete a DCF and LBO modeling course and add a sample model to your portfolio.",
  "Data Analysis": "Complete a project that turns raw data into a recommendation and describe it on your resume.",
  "Presentation": "Practice delivering a 5-minute pitch and get feedback from a mentor.",
  "Marketing Analytics": "Earn a Google Analytics certificate and analyze a campaign dataset.",
  "Project Management": "Lead a team project end to end, or study for the CAPM certification.",
  "Case Interviewing": "Do 10 or more practice cases with a partner and learn market-sizing frameworks.",
  "Customer Service": "Add a customer-facing role or volunteer experience to your resume.",
  "SQL": "Finish a SQL course and publish two or three query projects.",
  "Python": "Complete an intro Python for data analysis course and put a project on GitHub.",
  "BI Tools": "Build a public Tableau or Power BI dashboard from a real dataset.",
  "Supply Chain": "Take an operations or supply chain course and cite a relevant project.",
  "HR Knowledge": "Pursue an HR fundamentals certificate or join an HR student association."
};

function fitFor(job) {
  const needs = JOB_SKILLS[job.id];
  let got = 0, total = 0;
  const strong = [], gaps = [];
  needs.forEach(([skill, need]) => {
    const have = PROFILE[skill] || 0;
    got += Math.min(have, need);
    total += need;
    if (have >= need) strong.push({ skill, have, need });
    else gaps.push({ skill, have, need });
  });
  const score = Math.round((got / total) * 100);
  const names = (arr) => arr.map((x) => x.skill);
  let tip;
  if (score >= 85) {
    tip = `You are a top-tier match. Apply within the first week and lead your cover letter with ${names(strong).slice(0, 2).join(" and ")}.`;
  } else if (score >= 70) {
    tip = `Tailor your resume to emphasize ${names(strong).slice(0, 2).join(" and ")}, and address your ${names(gaps)[0]} gap with a recent project or course before you apply.`;
  } else {
    tip = `This is a stretch role. Close your ${names(gaps).slice(0, 2).join(" and ")} gaps first, and seek an internal referral to get your resume noticed.`;
  }
  return { score, strong, gaps, tip };
}
const fitClass = (s) => (s >= 85 ? "high" : s >= 70 ? "mid" : "low");
const fitLabel = (s) => (s >= 85 ? "Strong fit" : s >= 70 ? "Good fit" : "Stretch");

// ---------- Recruiter feedback (seeded) ----------
const FEEDBACK = {
  6: { good: [{ tag: "Structured problem solving", text: "Excellent structured thinking in the first-round case." }],
       improve: [{ tag: "Market sizing speed", text: "To prepare for the next round: practice market-sizing math under time pressure." }] },
  13: { good: [{ tag: "Analytical skills", text: "Your assessment results placed you in the top quartile." }],
        improve: [{ tag: "Python experience", text: "Adding a Python project to your resume would strengthen your profile." }] },
  3: { good: [{ tag: "Academic record", text: "Strong GPA and relevant corporate finance coursework." },
              { tag: "Leadership", text: "Leading the finance club showed initiative and ownership." }],
       improve: [{ tag: "Financial modeling depth", text: "The modeling case lacked a full three-statement build. Practice DCF and LBO walkthroughs." },
                 { tag: "Quantified resume results", text: "Resume bullets described duties instead of measurable impact." },
                 { tag: "Networking and referrals", text: "There was no internal referral or prior contact with the team before applying." }] },
  9: { good: [{ tag: "Analytical skills", text: "Clear, logical thinking in the case interview." },
              { tag: "Leadership", text: "Strong examples of leading teams and driving results." }],
       improve: [{ tag: "Quantified resume results", text: "Add numbers to show the impact of your past work." },
                 { tag: "Industry experience", text: "Limited consumer goods or brand-related experience." },
                 { tag: "Tailored cover letter", text: "The cover letter was generic and did not mention P&G brands." }] },
  1: { good: [{ tag: "Academic record", text: "Strong accounting coursework and GPA." },
              { tag: "Excel skills", text: "Scored highly on the Excel assessment." }],
       improve: [{ tag: "Technical interview prep", text: "Struggled with the audit risk scenario question. Review audit fundamentals." },
                 { tag: "Tailored cover letter", text: "Explain why Deloitte specifically, not just why audit." },
                 { tag: "Professional certifications", text: "Show progress toward CPA eligibility, such as exam registration." }] },
  15: { good: [], improve: [{ tag: "Application timing", text: "This application received no recruiter review before it expired. Applying within the first week of a posting greatly improves response rates." }] }
};

// Builds the rejection message as a natural-language letter that weaves in the recruiter feedback
function rejectionLetter(j, fb) {
  const paras = [
    `Dear Applicant,`,
    `Thank you for your interest in the ${j.title} role at ${j.company}. This year, we had many qualified and talented applicants, and after careful consideration we have made the difficult decision to move forward with other candidates.`
  ];
  if (fb && fb.good.length) paras.push(`We want you to know what stood out to us. ${fb.good.map((g) => g.text).join(" ")}`);
  if (fb && fb.improve.length) paras.push(`Looking ahead, here is what we would encourage you to work on. ${fb.improve.map((g) => g.text).join(" ")}`);
  paras.push(`We appreciate the time you invested in applying and encourage you to apply again in the future.`);
  paras.push(`Sincerely,<br>The ${j.company} Recruiting Team`);
  return paras.map((t) => `<p>${t}</p>`).join("");
}

const TAG_ACTIONS = {
  "Financial modeling depth": "Build a full three-statement, DCF and LBO model and be ready to walk through it.",
  "Quantified resume results": "Rewrite every resume bullet as action + metric + outcome.",
  "Networking and referrals": "Reach out to two or three employees at each target firm before you apply.",
  "Industry experience": "Seek a relevant internship, club or project in your target industry.",
  "Tailored cover letter": "Write a short, company-specific cover letter naming a team, product or value.",
  "Technical interview prep": "Schedule weekly mock technical interviews and review core fundamentals.",
  "Professional certifications": "Register for the CPA exam or another relevant certification."
};

// ---------- State ----------
let iSelected = null;
let iFiltered = [];
const IMPROVED_ROOT = $("view-improved");

IMPROVED_ROOT.innerHTML = `
  <header class="jb-header">
    <div class="jb-header-inner">
      <div class="jb-logo">Beyond the <span>No</span></div>
      <div class="jb-links">
        <a href="#" id="i-link-home">Find Jobs</a>
        <a href="#" id="i-link-apps">My Applications (<span id="i-app-count">0</span>)</a>
      </div>
    </div>
  </header>

  <section class="jb-search" id="i-search-band">
    <form id="i-search-form" class="jb-search-inner">
      <input id="i-q" type="text" placeholder="Job title, keywords, or company">
      <input id="i-loc" type="text" placeholder="City or state">
      <select id="i-category"><option value="">All categories</option></select>
      <select id="i-type"><option value="">All job types</option><option>Full-time</option><option>Internship</option><option>Contract</option></select>
      <select id="i-sort"><option value="fit">Sort: Best fit</option><option value="recent">Sort: Most recent</option></select>
      <button type="submit" class="btn primary">Find Jobs</button>
    </form>
  </section>

  <div class="profile-strip" id="i-profile-strip"></div>

  <main id="i-board" class="jb-main">
    <div class="jb-list-col">
      <div id="i-results-count" class="results-count"></div>
      <ul id="i-job-list" class="job-list"></ul>
    </div>
    <aside id="i-job-detail" class="jb-detail"></aside>
  </main>

  <main id="i-applications" class="jb-main single hidden">
    <div class="app-header">
      <h2>My Applications</h2>
      <div class="app-tools">
        <button class="btn primary" id="i-summary-btn">Summarize rejections</button>
        <label class="sort-label">Sort by
          <select id="i-app-sort">
            <option value="date-desc">Application date (newest)</option>
            <option value="date-asc">Application date (oldest)</option>
            <option value="name-asc">Name (A–Z)</option>
            <option value="name-desc">Name (Z–A)</option>
            <option value="status">Status</option>
          </select>
        </label>
      </div>
    </div>
    <div id="i-summary" class="summary hidden"></div>
    <div id="i-app-list"></div>
  </main>

  <footer class="jb-footer">Sample listings for demonstration only. Company names are real; the job postings are fictional.</footer>`;

[...new Set(JOBS.map((j) => j.category))].sort().forEach((c) => {
  const o = document.createElement("option");
  o.textContent = c;
  $("i-category").appendChild(o);
});

function iRenderProfile() {
$("i-profile-strip").innerHTML =
  `<div class="profile-inner"><strong>${currentCandidate().name}'s profile:</strong> <button class="btn resume-btn" id="i-view-resume">View resume</button> ` +
  Object.entries(PROFILE).sort((a, b) => b[1] - a[1])
    .map(([s, l]) => `<span class="chip l${l}">${s} &middot; ${LEVELS[l]}</span>`).join("") +
  `<span class="profile-note">Fit scores compare these skills to each job's requirements.</span></div>`;
$("i-view-resume").addEventListener("click", viewResume);
}
iRenderProfile();

// ---------- Job board ----------
function iSearch() {
  const q = $("i-q").value.trim().toLowerCase();
  const loc = $("i-loc").value.trim().toLowerCase();
  const cat = $("i-category").value;
  const type = $("i-type").value;
  iFiltered = JOBS.filter((j) =>
    (!q || (j.title + " " + j.company + " " + j.desc).toLowerCase().includes(q)) &&
    (!loc || j.location.toLowerCase().includes(loc)) &&
    (!cat || j.category === cat) &&
    (!type || j.type === type));
  if ($("i-sort").value === "fit") iFiltered.sort((a, b) => fitFor(b).score - fitFor(a).score);
  if (!iFiltered.some((j) => j.id === iSelected)) iSelected = iFiltered.length ? iFiltered[0].id : null;
  iRenderList();
  iRenderDetail();
}
$("i-search-form").addEventListener("submit", (e) => { e.preventDefault(); iSearch(); });
["i-category", "i-type", "i-sort"].forEach((id) => $(id).addEventListener("change", iSearch));

function iRenderList() {
  $("i-results-count").textContent = iFiltered.length + " job" + (iFiltered.length === 1 ? "" : "s") + " found";
  const ul = $("i-job-list");
  ul.innerHTML = "";
  if (!iFiltered.length) { ul.innerHTML = '<li class="empty">No jobs match your search. Try different keywords.</li>'; return; }
  iFiltered.forEach((j) => {
    const f = fitFor(j);
    const li = document.createElement("li");
    li.className = "job-card" + (j.id === iSelected ? " selected" : "");
    li.innerHTML = `
      <div class="card-row">
        <div>
          <h3>${j.title}</h3>
          <div class="company">${j.company}</div>
          <div class="meta">${j.location} &middot; ${j.salary}</div>
        </div>
        <div class="fit-badge ${fitClass(f.score)}"><span>${f.score}</span><small>fit</small></div>
      </div>
      <span class="badge">${j.type}</span><span class="badge">${j.category}</span>
      ${hasApplied(j.id) ? '<span class="badge applied">Applied</span>' : ""}
      <div class="meta">Posted ${j.posted}</div>`;
    li.addEventListener("click", () => { iSelected = j.id; iRenderList(); iRenderDetail(); });
    ul.appendChild(li);
  });
}

function iRenderDetail() {
  const j = JOBS.find((x) => x.id === iSelected);
  const el = $("i-job-detail");
  if (!j) { el.innerHTML = '<div class="meta">Select a job to see details.</div>'; return; }
  const f = fitFor(j);
  const applied = hasApplied(j.id);
  el.innerHTML = `
    <h2>${j.title}</h2>
    <div class="company">${j.company}</div>
    <div class="meta">${j.location} &middot; ${j.type}</div>
    <div class="meta">${j.salary} &middot; Posted ${j.posted}</div>
    <button class="btn primary" id="i-apply-btn" ${applied ? "disabled" : ""}>${applied ? "Applied ✓" : "Apply Now"}</button>

    <div class="fit-panel">
      <div class="fit-head">
        <div class="fit-badge big ${fitClass(f.score)}"><span>${f.score}</span><small>/ 100</small></div>
        <div><div class="fit-title">${fitLabel(f.score)}</div><div class="meta">Your fit score for this role</div></div>
      </div>
      <div class="fit-bar"><div class="fit-fill ${fitClass(f.score)}" style="width:${f.score}%"></div></div>

      <div class="fit-cols">
        <div class="fit-col strong">
          <h4>Where you're strong</h4>
          ${f.strong.length ? `<ul>${f.strong.map((s) => `<li><strong>${s.skill}</strong> &mdash; ${LEVELS[s.have]} level meets the ${LEVELS[s.need]} requirement</li>`).join("")}</ul>` : "<p class='meta'>No requirements fully met yet.</p>"}
        </div>
        <div class="fit-col improve">
          <h4>Areas to improve</h4>
          ${f.gaps.length ? `<ul>${f.gaps.map((g) => `<li><strong>${g.skill}</strong> &mdash; you are ${LEVELS[g.have]}, role needs ${LEVELS[g.need]}. ${ADVICE[g.skill]}</li>`).join("")}</ul>` : "<p class='meta'>You meet every requirement. Nice work!</p>"}
        </div>
      </div>

      <div class="maximize"><strong>How to maximize your response</strong><p>${f.tip}</p></div>
    </div>

    <h4>About the role</h4>
    <p>${j.desc}</p>
    <h4>Requirements</h4>
    <ul>${j.reqs.map((r) => `<li>${r}</li>`).join("")}</ul>`;
  if (!applied) $("i-apply-btn").addEventListener("click", () => openApply(j));
}

// ---------- My Applications ----------
const I_STATUS_ORDER = ["Interview Scheduled", "Under Review", "Submitted", "Rejected", "Expired"];
function iSortedApps() {
  const jobOf = (a) => JOBS.find((x) => x.id === a.jobId);
  const time = (a) => new Date(a.date).getTime();
  const rank = (a) => I_STATUS_ORDER.indexOf(a.status || "Submitted");
  const byName = (a, b) => jobOf(a).company.localeCompare(jobOf(b).company) || jobOf(a).title.localeCompare(jobOf(b).title);
  const sorts = {
    "date-desc": (a, b) => time(b) - time(a), "date-asc": (a, b) => time(a) - time(b),
    "name-asc": byName, "name-desc": (a, b) => byName(b, a),
    "status": (a, b) => rank(a) - rank(b) || time(b) - time(a)
  };
  // Demo: the Northstar Creative application is always pinned to the top
  const pin = (a) => (a.jobId === NORTHSTAR_JOB_ID ? 0 : 1);
  return allApps().sort((a, b) => pin(a) - pin(b) || sorts[$("i-app-sort").value](a, b));
}
$("i-app-sort").addEventListener("change", () => iRenderApps());

function iRenderApps() {
  const apps = iSortedApps();
  $("i-app-count").textContent = apps.length;
  const box = $("i-app-list");
  box.innerHTML = "";
  apps.forEach((a) => {
    const j = JOBS.find((x) => x.id === a.jobId);
    const status = a.status || "Submitted";
    const rejected = status === "Rejected";
    const isUser = userApps.includes(a);
    const cls = rejected ? "rejected" : status === "Expired" ? "expired" : status === "Submitted" ? "submitted" : "progress";
    const northstar = a.jobId === NORTHSTAR_JOB_ID;
    const fb = rejected ? feedbackFor(a.jobId, FEEDBACK[a.jobId]) : null;
    const row = document.createElement("div");
    row.className = "app-row";
    row.innerHTML = `
      <div class="app-top">
        <div><strong>${j.title}</strong><div class="meta">${j.company} &middot; ${j.location} &middot; Applied ${a.date}</div></div>
        <div class="app-side"><span class="status ${cls}">${status}</span>${isUser ? '<button class="btn">Withdraw</button>' : ""}</div>
      </div>
      ${rejected ? `<div class="msg-box"><div class="msg-head">Message from ${j.company}</div>${northstar
        ? `<p>Dear ${currentCandidate().name.split(" ")[0]}, thank you for interviewing with us. We have written up personal feedback on your application.</p>
        <button class="btn primary pdf-btn" data-pdf="${currentCandidate().feedbackPdf}" data-title="Personalized feedback: ${j.company}">View feedback letter (PDF)</button>`
        : rejectionLetter(j, FEEDBACK[a.jobId])}</div>` : ""}
      ${a.detail ? `<div class="msg-box ${status === "Expired" ? "expired" : "info"}"><p>${a.detail}</p></div>` : ""}
      ${fb ? `<div class="feedback">
        <div class="msg-head">Recruiter feedback summary</div>
        <div class="fb-cols">
          ${fb.good.length ? `<div class="fb-col good"><h4>What went well</h4><ul>${fb.good.map((g) => `<li><strong>${g.tag}${g.text ? "." : ""}</strong> ${g.text}</li>`).join("")}</ul></div>` : ""}
          ${fb.improve.length ? `<div class="fb-col bad"><h4>${status === "Expired" ? "What happened" : "What to improve"}</h4><ul>${fb.improve.map((g) => `<li><strong>${g.tag}.</strong> ${g.text}${g.action ? `<div class="next-step"><strong>Next step:</strong> ${g.action}</div>` : ""}</li>`).join("")}</ul></div>` : ""}
        </div></div>` : ""}`;
    bindPdfButtons(row);
    if (isUser) row.querySelector(".app-side button").addEventListener("click", () => {
      const i = userApps.indexOf(a);
      if (i > -1) userApps.splice(i, 1);
      save(); refreshAll();
    });
    box.appendChild(row);
  });
  if ($("i-summary").classList.contains("hidden") === false) iRenderSummary();
}

// ---------- Rejection summary ----------
function iRenderSummary() {
  const rejected = allApps().filter((a) => a.status === "Rejected");
  const tally = (key) => {
    const m = {};
    rejected.forEach((a) => {
      const company = JOBS.find((x) => x.id === a.jobId).company;
      (((feedbackFor(a.jobId, FEEDBACK[a.jobId])) || {})[key] || []).forEach((it) => {
        const e = (m[it.tag] = m[it.tag] || { tag: it.tag, companies: [], action: it.action });
        e.companies.push(company);
      });
    });
    return Object.values(m).sort((x, y) => y.companies.length - x.companies.length || x.tag.localeCompare(y.tag));
  };
  const strengths = tally("good");
  const improvements = tally("improve");
  const item = (x, action) => `<li><strong>${x.tag}</strong> <span class="count">${x.companies.length}&times;</span>
    <div class="meta">${x.companies.join(", ")}</div>${action ? `<div class="action">${action}</div>` : ""}</li>`;
  $("i-summary").innerHTML = `
    <div class="summary-head">
      <h3>Rejection summary</h3>
      <button class="btn" id="i-summary-close">Close</button>
    </div>
    <p class="meta">Patterns across your ${rejected.length} rejected applications (${rejected.map((a) => JOBS.find((x) => x.id === a.jobId).company).join(", ")}).</p>
    <div class="fb-cols">
      <div class="fb-col good"><h4>Consistent strengths</h4><ul>${strengths.map((x) => item(x)).join("")}</ul></div>
      <div class="fb-col bad"><h4>Top areas to improve</h4><ul>${improvements.map((x) => item(x, x.action || TAG_ACTIONS[x.tag])).join("")}</ul></div>
    </div>
    <div class="maximize"><strong>Your next step</strong><p>Recruiters keep praising your ${strengths.slice(0, 2).map((x) => x.tag.toLowerCase()).join(" and ")}. The fastest way to turn rejections into offers is to fix ${improvements.slice(0, 2).map((x) => x.tag.toLowerCase()).join(" and ")} before your next application.</p></div>`;
  $("i-summary-close").addEventListener("click", () => $("i-summary").classList.add("hidden"));
}
$("i-summary-btn").addEventListener("click", () => {
  const s = $("i-summary");
  if (s.classList.contains("hidden")) { s.classList.remove("hidden"); iRenderSummary(); s.scrollIntoView({ behavior: "smooth", block: "nearest" }); }
  else s.classList.add("hidden");
});

// ---------- Navigation ----------
function iShowPage(page) {
  $("i-board").classList.toggle("hidden", page !== "board");
  $("i-profile-strip").classList.toggle("hidden", page !== "board");
  $("i-search-band").classList.toggle("hidden", page !== "board");
  $("i-applications").classList.toggle("hidden", page !== "apps");
  if (page === "apps") iRenderApps();
}
$("i-link-home").addEventListener("click", (e) => { e.preventDefault(); iShowPage("board"); });
$("i-link-apps").addEventListener("click", (e) => { e.preventDefault(); iShowPage("apps"); });

// Called by app.js after any application change
function refreshImproved() { iRenderProfile(); iRenderList(); iRenderDetail(); iRenderApps(); }
function refreshAll() { refreshImproved(); renderList(); renderDetail(); renderApplications(); }

iSearch();
iRenderApps();
