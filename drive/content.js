// Portfolio content for the driving world. Each zone becomes a landmark on the island.

const gh = (repo) => `https://github.com/rohithrajbaskaran/${repo}`;
const chips = (list) => `<div class="chips">${list.map((c) => `<span class="chip">${c}</span>`).join("")}</div>`;
const links = (list) =>
  `<div class="p-links">${list
    .map(([label, href, primary]) => `<a class="p-btn${primary ? " primary" : ""}" href="${href}" target="_blank" rel="noopener">${label}</a>`)
    .join("")}</div>`;

export const ZONES = [
  {
    id: "about",
    title: "About",
    sub: "Who I am",
    color: "#0a84ff",
    building: "house",
    html: `
      <p class="p-kicker">About</p>
      <h2>Engineer by training.<br><span class="dim">Risk-minded by choice.</span></h2>
      <p class="p-lead">I'm a computer science graduate in Toronto working in technical support and studying for CompTIA Security+. I'm looking for a SOC analyst role.</p>
      <p>My work so far has been in consulting, data, and software. Lately I've been aiming that at security: analyzing logs, automating IT controls testing, and writing about what I find.</p>
      <div class="p-grid">
        <div class="p-card"><b>B.Sc. Computer Science</b><span>Toronto Metropolitan University · 2023–2025</span></div>
        <div class="p-card"><b>CompTIA Security+ (in progress)</b><span>Exam January 2027</span></div>
        <div class="p-card"><b>AWS Certified Cloud Practitioner</b><span>2025</span></div>
      </div>
      <h3>How I work</h3>
      <ul>
        <li><b>Measure the outcome, not the output.</b> "Reports in 3 hours instead of 2 days" beats "wrote a script".</li>
        <li><b>Trust, but verify, then automate.</b> From 92% test coverage to audit trails on AI findings.</li>
        <li><b>Keep humans in the loop.</b> AI should speed up judgment, not replace it.</li>
      </ul>
      <h3>Coursework</h3>
      ${chips(["Data Structures & Algorithms", "Software Engineering", "Operating Systems", "Machine Learning", "Networks & Security", "Database Design", "Systems Programming", "Web Development", "UX Design"])}
    `,
  },
  {
    id: "plutus",
    title: "Plutus Consultancy",
    sub: "Data Analyst Intern · 2025",
    color: "#5e5ce6",
    building: "tower",
    html: `
      <p class="p-kicker">Experience · Sep 2025 – Dec 2025</p>
      <h2>Data Analyst Intern</h2>
      <p class="p-lead">Plutus Consultancy</p>
      <div class="p-stats"><div><b>150K+</b><span>sales records analyzed</span></div><div><b>3 hours</b><span>per report, down from 2 days</span></div><div><b>4</b><span>Power BI dashboards</span></div></div>
      <ul>
        <li>Wrote SQL queries to clean and analyze <b>150K+ sales records</b> and troubleshoot data quality issues.</li>
        <li>Built Python (Pandas) and SQL scripts to automate data extraction, validation, and reporting.</li>
        <li>Developed dashboards for revenue, margin, and retention, saving 6 hours of manual reporting a week.</li>
      </ul>
      ${chips(["SQL", "Python", "Pandas", "Excel (Power Query)", "Power BI"])}
    `,
  },
  {
    id: "virtusa",
    title: "Virtusa",
    sub: "Associate Consultant Intern · 2025",
    color: "#00a7a0",
    building: "tower",
    html: `
      <p class="p-kicker">Experience · Jul 2025 – Sep 2025</p>
      <h2>Associate Consultant Intern</h2>
      <p class="p-lead">Virtusa</p>
      <div class="p-stats"><div><b>1,000+</b><span>data mismatches caught</span></div><div><b>10 days</b><span>of manual checks saved</span></div><div><b>30 of 85</b><span>Jira stories written</span></div></div>
      <ul>
        <li>Built a <b>Python/SQL data validation tool</b> that reconciled source and target systems during integration testing.</li>
        <li>Supported a loan-servicing implementation at a Canadian bank, co-facilitating 8 requirements sessions.</li>
        <li>Turned 20+ current-state processes into future-state BPMN workflows.</li>
        <li>Assessed 3 legacy applications for cloud readiness and presented a phased AWS migration roadmap, earning a <b>Spot Award</b>.</li>
      </ul>
      ${chips(["Pega", "Python", "SQL", "Jira", "BPMN", "AWS"])}
    `,
  },
  {
    id: "dinetap",
    title: "Dinetap",
    sub: "Software Engineering Intern · 2024",
    color: "#ff9f0a",
    building: "shop",
    html: `
      <p class="p-kicker">Experience · Jun 2024 – Sep 2024</p>
      <h2>Software Engineering Intern</h2>
      <p class="p-lead">Dinetap</p>
      <div class="p-stats"><div><b>92%</b><span>code coverage</span></div><div><b>25%</b><span>fewer post-release defects</span></div><div><b>5+</b><span>features shipped</span></div></div>
      <ul>
        <li>Debugged and validated Redis caching, JWT authentication, and REST/GraphQL API integrations.</li>
        <li>Performed <b>root cause analysis</b> on defects with engineering leads.</li>
        <li>Wrote unit, integration, and regression test suites (JUnit, Cypress, Enzyme) running in GitHub Actions.</li>
        <li>Developed and shipped REST/GraphQL endpoints and React components in an Agile team.</li>
      </ul>
      ${chips(["Java", "JavaScript", "JUnit", "Cypress", "Enzyme", "React", "Node.js", "GraphQL", "PostgreSQL", "Redis"])}
    `,
  },
  {
    id: "itgc",
    title: "ITGC Audit Agent",
    sub: "AI × GRC · 2026",
    color: "#30d158",
    building: "servers",
    html: `
      <p class="p-kicker">Featured project · 2026</p>
      <h2>AI-Powered ITGC Audit Assistant</h2>
      <p class="p-lead">A multi-agent system that automates IT general controls testing for access management, change management, and MFA.</p>
      <div class="p-mock">
        <div class="f"><span class="sev hi">HIGH</span>Orphaned account: terminated user still active<em>COBIT DSS05.04 · NIST PR.AA</em></div>
        <div class="f"><span class="sev hi">HIGH</span>MFA not enforced on privileged account<em>COBIT DSS05.04 · NIST PR.AA</em></div>
        <div class="f"><span class="sev md">MED</span>Production change without approval record<em>COBIT BAI06.01 · NIST PR.PS</em></div>
        <div class="ok">✓ Auditor sign-off required before findings are final</div>
      </div>
      <ul>
        <li>Maps every finding to <b>COBIT 2019</b> and <b>NIST CSF 2.0</b>.</li>
        <li>Detects orphaned accounts, MFA gaps, and unapproved changes, cutting review time.</li>
        <li>AI governance built in: human-in-the-loop review and audit trails aligned with the <b>NIST AI RMF</b>.</li>
      </ul>
      ${chips(["Python", "LangGraph", "Claude API", "Pandas", "Streamlit", "GRC frameworks"])}
      ${links([["View on GitHub", gh("itgc-audit-agent"), true]])}
    `,
  },
  {
    id: "rag",
    title: "Incident RAG",
    sub: "Retrieval · 2025",
    color: "#64d2ff",
    building: "database",
    html: `
      <p class="p-kicker">Featured project · Nov – Dec 2025</p>
      <h2>RAG Pipeline for IT Incident Resolution</h2>
      <p class="p-lead">Describe a problem and get the closest resolved incident back, with a confidence score.</p>
      <div class="p-mock light">
        <div class="q">🔍 VPN drops every few minutes after login</div>
        <div class="m"><span>VPN client disconnects intermittently</span><b>0.91</b><i style="--w:91%"></i></div>
        <div class="m"><span>Remote access session timeout</span><b>0.78</b><i style="--w:78%"></i></div>
      </div>
      <ul>
        <li>Embeds incident descriptions as vectors with <b>all-MiniLM-L6-v2</b>, then runs cosine similarity search to return the best match.</li>
        <li>Imports ServiceNow Excel exports with automatic column detection.</li>
        <li>Full-stack app with RESTful endpoints for incident creation, tracking, and lifecycle management.</li>
      </ul>
      ${chips(["RAG", "React", "Node.js", "Express", "MongoDB", "Flask", "pgvector", "Sentence Transformers"])}
      ${links([["View on GitHub", gh("incident-resolution"), true]])}
    `,
  },
  {
    id: "autofill",
    title: "Job Autofill",
    sub: "Chrome extension · 2026",
    color: "#ff375f",
    building: "monitor",
    html: `
      <p class="p-kicker">Featured project · Jul – Aug 2026</p>
      <h2>Automated Job Application Engine</h2>
      <p class="p-lead">A Manifest V3 Chrome extension that fills job applications, including repeated employment history, in seconds.</p>
      <ul>
        <li>Heuristic field-matching engine with <b>25+ regex classifiers</b> across labels, ARIA attributes, and placeholders.</li>
        <li>DOM parsing with container containment and positional pairing to fill repeated sections like work history.</li>
        <li>Popup UI, content script, and service worker, with native-setter injection and fuzzy matching for React/Vue compatibility.</li>
      </ul>
      ${chips(["JavaScript", "Manifest V3", "DOM APIs", "HTML5/CSS3", "JSON"])}
      ${links([["View on GitHub", gh("job_application_autofiller"), true]])}
    `,
  },
  {
    id: "finbud",
    title: "FinBud",
    sub: "Full-stack · Live",
    color: "#bf5af2",
    building: "chart",
    html: `
      <p class="p-kicker">Featured project · Full-stack</p>
      <h2>FinBud</h2>
      <p class="p-lead">A money management app for university students to log daily spending, see where it goes, and plan monthly budgets.</p>
      <ul>
        <li>Expense tracking with category summaries and trends.</li>
        <li>Monthly budget targets per category with instant feedback.</li>
        <li>Authentication, responsive design, deployed on Vercel.</li>
      </ul>
      ${chips(["React", "Node.js", "Express", "MySQL", "Vercel"])}
      ${links([["Live demo", "https://fin-bud-eight.vercel.app/signin", true]])}
    `,
  },
  {
    id: "archive",
    title: "Repo Garage",
    sub: "More on GitHub",
    color: "#8e8e93",
    building: "garage",
    html: `
      <p class="p-kicker">More on GitHub</p>
      <h2>Everything else I've built.</h2>
      <div class="repos">
        <a href="${gh("logAnalyzer")}" target="_blank" rel="noopener"><b>logAnalyzer</b><span>Pure-Bash Apache/Nginx log analyzer: top IPs, status codes, 404s, hourly traffic, ASCII charts.</span><em>Shell</em></a>
        <a href="https://rohithrajbaskaran.github.io/clusterAnalysis/" target="_blank" rel="noopener"><b>clusterAnalysis</b><span>E-commerce segmentation with K-Means and elbow optimization, written up as an executive report.</span><em>Python · Report</em></a>
      </div>
      ${links([["All repositories", "https://github.com/rohithrajbaskaran?tab=repositories", true]])}
    `,
  },
  {
    id: "writing",
    title: "The Library",
    sub: "Writing",
    color: "#ffd60a",
    building: "book",
    html: `
      <p class="p-kicker">Writing · Oct 9, 2026 · 9 min read</p>
      <h2>What GRC Actually Is <span class="dim">(and Why It's More Than Checkbox Compliance)</span></h2>
      <p class="p-lead">Target was certified PCI compliant two months before attackers took data on 40 million payment cards.</p>
      <p>A plain-English explainer on governance, risk, and compliance: what each part means, what checkbox compliance looks like, the lessons from the Target and Equifax breaches, and what mature GRC looks like in practice.</p>
      <blockquote>A compliance check is a snapshot of one day. Security depends on whether controls work every day, and on someone owning them.</blockquote>
      ${links([["Read the article", "../blog/grc-beyond-checkbox-compliance.html", true]])}
      <p class="dim small">Up next: how to build a simple risk register from scratch.</p>
    `,
  },
  {
    id: "skills",
    title: "Skill Crates",
    sub: "Drive through them",
    color: "#ff9f0a",
    building: "crates",
    html: `
      <p class="p-kicker">Toolkit</p>
      <h2>Smash the crates.<br><span class="dim">Keep the skills.</span></h2>
      <h3>Languages</h3>
      ${chips(["Python", "Java", "JavaScript", "TypeScript", "C#", "C++", "SQL", "Bash", "HTML5", "CSS3"])}
      <h3>Frameworks & libraries</h3>
      ${chips(["React", "Node.js", "Express.js", "Flask", "TailwindCSS", "REST APIs", "GraphQL", "JUnit", "Cypress"])}
      <h3>Data & AI</h3>
      ${chips(["PostgreSQL", "pgvector", "MySQL", "MongoDB", "Oracle", "Redis", "Schema design", "Query optimization", "LangGraph", "Claude API"])}
      <h3>Cloud & DevOps</h3>
      ${chips(["AWS", "Docker", "Git & GitHub", "GitHub Actions", "CI/CD", "Linux/Unix", "Vercel", "Postman", "JIRA", "Azure DevOps"])}
      <h3>Security & GRC</h3>
      ${chips(["NIST CSF 2.0", "COBIT 2019", "NIST AI RMF", "ISO/IEC 27001", "SOC 2", "PCI DSS", "ITGC testing"])}
    `,
  },
  {
    id: "contact",
    title: "Contact",
    sub: "Let's talk",
    color: "#ff453a",
    building: "mailbox",
    html: `
      <p class="p-kicker">Contact</p>
      <h2>Let's build something <span class="grad">smart and secure.</span></h2>
      <p class="p-lead">I'm looking for a SOC analyst role. Email is the fastest way to reach me.</p>
      <div class="contact">
        <a href="../index.html#contact"><span>Email</span><b>On the main site</b></a>
        <a href="https://www.linkedin.com/in/rohithraj-baskaran-89029820b/" target="_blank" rel="noopener"><span>LinkedIn</span><b>rohithraj-baskaran</b></a>
        <a href="https://github.com/rohithrajbaskaran" target="_blank" rel="noopener"><span>GitHub</span><b>rohithrajbaskaran</b></a>
      </div>
      ${links([["Email me", "../index.html#contact", true], ["Download resume", "../assets/Rohithraj_Baskaran_Resume.pdf"]])}
    `,
  },
];

// Impact numbers are collectibles scattered on the ring road.
export const TOKENS = [
  { value: "1,000+", label: "data mismatches caught", color: "#0a84ff" },
  { value: "150K+", label: "sales records analyzed", color: "#bf5af2" },
  { value: "92%", label: "test coverage", color: "#30d158" },
  { value: "25%", label: "fewer post-release defects", color: "#ff9f0a" },
];

export const SKILL_CRATES = [
  "Python", "Java", "JavaScript", "TypeScript", "SQL", "React",
  "Node.js", "Flask", "PostgreSQL", "pgvector", "MongoDB",
  "AWS", "Docker", "Linux", "Redis",
  "LangGraph", "Claude API", "Cypress",
  "GraphQL", "Git",
];
