# bmgt467-demo

An interactive demo for BMGT467 comparing a **traditional** job-posting site with an **improved** version from the company **Beyond the No**. The top menu toggles between the two.

## The two versions

### Traditional (JobHub)
A standard job board in the style of LinkedIn or Indeed.
- 18 sample business jobs at real companies (Deloitte, PwC, EY, KPMG, Goldman Sachs, JPMorgan Chase, McKinsey, Amazon, Google, Nike, and more). The postings themselves are fictional.
- Search by keyword and location, and filter by category and job type.
- Job detail panel with an **Apply Now** form (name, email, phone, resume, cover letter).
- **My Applications** page with six pre-loaded applications: two in progress, three rejected (each with a standard rejection message), and one expired. Sort by date, name or status.

### Improved (Beyond the No, purple and green theme)
Same layout and data, plus guidance that explains what happened and how to improve.
- **Fit score** (0–100) on every job, based on a sample applicant profile of skills.
- Per-job **areas where you are strong**, **areas to improve** with suggested actions, and a short tip on how to maximize your chance of a response or offer.
- Sort jobs by best fit.
- **My Applications** with **recruiter feedback** on each application (what went well and what to improve).
- **Summarize rejections** button that combines feedback from all rejected applications into recurring strengths and top areas to improve.

Applications you submit in either version appear in both and are saved in your browser (localStorage).

## Run it

It is a static site with no build step. Serve the folder and open it in a browser:

```bash
python3 -m http.server 8000
```

Then visit http://localhost:8000.

## Project structure

| File | Purpose |
| --- | --- |
| `index.html` | Page shell, top menu, traditional view markup, apply modal |
| `styles.css` | Traditional version styles |
| `app.js` | Job data, traditional view logic, seeded applications, apply flow |
| `improved.js` | Improved view: fit scoring, recruiter feedback, rejection summary |
| `improved.css` | Purple and green theme for the improved view |

## Notes
- All data (jobs, applicant profile, recruiter feedback) is sample data for demonstration only.
- Company names are real; the job postings, scores and feedback are fictional.

## Author

Saurav Patel
