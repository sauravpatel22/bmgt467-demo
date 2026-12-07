// ---------- Applicants (from the Beyond the No classroom packet) ----------
// Only the Northstar Creative application (job 19) differs between applicants:
// their resume, rejection feedback letter and recruiter feedback summary.
const NORTHSTAR_JOB_ID = 19;
const GENERIC_REJECTION_PDF = "assets/rejection-generic.pdf";

const CANDIDATES = [
  { id: "olivia", name: "Olivia Bennett", school: "University of Maryland", focus: "Organic social & creative",
    feedback: {
      good: ["Creative content development and storytelling", "Strong engagement results and social strategy", "Leadership and collaboration"],
      improve: [{ tag: "Paid advertising optimization", text: "Your interview provided less evidence of experience optimizing paid advertising campaigns. You had difficulty describing how you would allocate an ad budget or improve paid campaign results.",
        action: "Explore Meta Ads Manager or Google Ads, then create a sample paid campaign with an audience strategy, budget, and performance goals. Include the results or projected metrics in your portfolio." }] } },
  { id: "ethan", name: "Ethan Williams", school: "Virginia Tech", focus: "Analytics & paid media",
    feedback: {
      good: ["Marketing analytics and dashboard reporting", "Paid advertising and optimization", "Data-driven problem-solving"],
      improve: [{ tag: "Connecting analytics to creative", text: "You clearly explained campaign performance metrics, but gave less detail about how those insights would shape creative messaging or content direction.",
        action: "Take a past analytics project and show how the results would influence audience targeting, copy, and creative choices. Build a short portfolio example connecting insights to campaign recommendations." }] } },
  { id: "sophia", name: "Sophia Martinez", school: "George Washington University", focus: "Brand strategy & insights",
    feedback: {
      good: ["Brand positioning and messaging", "Consumer insights and research", "Clear communication and leadership"],
      improve: [{ tag: "Measuring campaign effectiveness", text: "You explained brand awareness and messaging goals very well but provided fewer examples of how you would measure campaign effectiveness.",
        action: "For a recent brand project, define key performance indicators such as web traffic, conversions, and audience engagement. Add measurable outcomes and a sample performance report to your portfolio." }] } },
  { id: "noah", name: "Noah Thompson", school: "James Madison University", focus: "Campaign coordination",
    feedback: {
      good: ["Project coordination and deadline management", "Campaign execution", "Team leadership"],
      improve: [{ tag: "Client-friendly communication", text: "When asked to present a recommendation to a client unfamiliar with marketing, your explanation relied on industry terminology and did not clearly connect the proposal to the client's goals.",
        action: "Practice presenting a campaign recommendation to a non-marketing audience. Explain the goal, rationale, expected outcome, and next step in plain language; record a short presentation for your portfolio." }] } },
  { id: "ava", name: "Ava Chen", school: "University of Maryland", focus: "Consumer research",
    feedback: {
      good: ["Consumer research and segmentation", "Analytical thinking", "Research communication"],
      improve: [{ tag: "Research-to-launch execution", text: "You gave a thoughtful explanation of how to identify the target audience, but less detail about how you would move from research to a launch plan and concrete campaign deliverables.",
        action: "Turn one research project into a complete campaign proposal with sample assets, a launch timeline, channel choices, and success metrics." }] } },
  { id: "liam", name: "Liam Carter", school: "American University", focus: "Email marketing",
    feedback: {
      good: ["Email marketing and segmentation", "A/B testing and optimization", "Strong written communication"],
      improve: [{ tag: "Multichannel campaign experience", text: "You shared detailed examples of successful email campaigns, but fewer examples of coordinating an integrated campaign involving paid social, content marketing, and other digital channels.",
        action: "Create an integrated campaign case study that connects email, paid social, and content under one goal. Show how each channel would support the others and how you would measure the results." }] } },
  { id: "maya", name: "Maya Patel", school: "George Mason University", focus: "Cross-functional campaigns",
    feedback: {
      good: ["Cross-functional campaign experience", "Collaboration and leadership", "Campaign coordination"],
      improve: [{ tag: "Strategic prioritization", text: "When discussing competing client deadlines and limited resources, you focused on completing all tasks but gave less detail about how you would determine priorities or negotiate trade-offs.",
        action: "Practice situational interview questions about competing priorities. Use a real example to explain how you assessed urgency, chose trade-offs, communicated constraints, and made a decision." }] } }
];
CANDIDATES.forEach((c) => {
  c.initials = c.name.split(" ").map((p) => p[0]).join("");
  c.resumePdf = `assets/resume-${c.id}.pdf`;
  c.feedbackPdf = `assets/feedback-${c.id}.pdf`;
  c.feedback.good = c.feedback.good.map((tag) => ({ tag, text: "" }));
});

let currentCandidateId = localStorage.getItem("candidate") || CANDIDATES[0].id;
const currentCandidate = () => CANDIDATES.find((c) => c.id === currentCandidateId) || CANDIDATES[0];

// Recruiter feedback for an application: per applicant for Northstar, shared seed data otherwise
const feedbackFor = (jobId, fallback) => (jobId === NORTHSTAR_JOB_ID ? currentCandidate().feedback : fallback);

// ---------- PDF viewer (reuses the page modal) ----------
function openPdf(title, src) {
  const modal = document.getElementById("modal");
  modal.querySelector(".modal-box").classList.add("wide");
  document.getElementById("modal-content").innerHTML = `
    <div class="pdf-head"><h3>${title}</h3><a class="btn" href="${src}" download>Download PDF</a></div>
    <iframe class="pdf-frame" src="${src}#toolbar=0&navpanes=0" title="${title}"></iframe>`;
  modal.classList.remove("hidden");
}
function bindPdfButtons(root) {
  root.querySelectorAll("[data-pdf]").forEach((b) =>
    b.addEventListener("click", () => openPdf(b.dataset.title, b.dataset.pdf)));
}
const viewResume = () => { const c = currentCandidate(); openPdf(`Resume: ${c.name}`, c.resumePdf); };

// ---------- Profile menu in the main nav ----------
const profileEl = document.getElementById("profile-menu");
function renderProfileMenu() {
  const cur = currentCandidate();
  profileEl.innerHTML = `
    <button class="profile-btn" id="profile-toggle" aria-haspopup="true" aria-label="Switch applicant">
      <span class="avatar">${cur.initials}</span><span class="profile-name">${cur.name.split(" ")[0]}</span><span class="caret">&#9662;</span>
    </button>
    <div class="profile-panel hidden" id="profile-panel">
      <div class="profile-panel-head">Signed in as</div>
      <ul>${CANDIDATES.map((c) => `
        <li><button class="profile-opt${c.id === cur.id ? " active" : ""}" data-id="${c.id}">
          <span class="avatar sm">${c.initials}</span>
          <span><strong>${c.name}</strong><small>${c.school} &middot; ${c.focus}</small></span>
          ${c.id === cur.id ? '<span class="tick">&#10003;</span>' : ""}
        </button></li>`).join("")}</ul>
      <button class="btn primary profile-resume" id="profile-resume">View resume</button>
    </div>`;
  const panel = document.getElementById("profile-panel");
  document.getElementById("profile-toggle").addEventListener("click", (e) => { e.stopPropagation(); panel.classList.toggle("hidden"); });
  document.getElementById("profile-resume").addEventListener("click", () => { panel.classList.add("hidden"); viewResume(); });
  panel.querySelectorAll(".profile-opt").forEach((b) => b.addEventListener("click", () => {
    currentCandidateId = b.dataset.id;
    localStorage.setItem("candidate", currentCandidateId);
    renderProfileMenu();
    if (window.refreshAll) refreshAll();
  }));
}
document.addEventListener("click", (e) => {
  const panel = document.getElementById("profile-panel");
  if (panel && !profileEl.contains(e.target)) panel.classList.add("hidden");
});
renderProfileMenu();
