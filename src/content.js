// Single source of truth for the portfolio's words, links and facts.
// Every claim here is backed by the résumé (resume/Shiva-Yadav-Resume.md),
// a public repository, or the live project. Keep it that way.

export const profile = {
  name: "Shiva Yadav",
  email: "yaduvanshishubha678@gmail.com",
  github: "https://github.com/shiva-yadav-ds",
  linkedin: "https://www.linkedin.com/in/shiva-yadav-4043912b9/",
  instagram: "https://www.instagram.com/shiva.datascience/",
  youtube: "https://www.youtube.com/@noisedecoded",
  location: "Prayagraj, India",
  site: "https://shiva-yadav-ds.vercel.app/",
  source: "https://github.com/shiva-yadav-ds/ShivaPortfolio",
};

export const nav = [
  ["work", "Work"],
  ["skills", "Skills"],
  ["about", "About"],
  ["contact", "Contact"],
];

// Columns of the skills matrix. Keys are referenced by `skills[].used`.
export const evidence = [
  { key: "emp", label: "Exam Portal", href: "#emp" },
  { key: "hub", label: "Scholar Hub", href: "#scholar-hub" },
  { key: "clinical", label: "Clinical Suite", href: "#clinical-suite" },
  { key: "pdsa", label: "PDSA Lab", href: "#also-built" },
  { key: "study", label: "IITM coursework", href: "#about" },
];

export const skills = [
  {
    group: "Data science and machine learning",
    items: [
      ["Python", ["emp", "clinical", "study"]],
      ["Pandas and NumPy", ["clinical"]],
      ["scikit-learn", ["clinical"]],
      ["Linear SVMs, scaling and model evaluation", ["clinical"]],
      ["Matplotlib and Seaborn", ["clinical"]],
      ["Statistics and mathematics", ["study"]],
    ],
  },
  {
    group: "Backend",
    items: [
      ["Flask and Jinja", ["emp"]],
      ["REST and JSON endpoints", ["emp"]],
      ["Authentication and role-based access", ["emp"]],
      ["SQLAlchemy ORM", ["emp"]],
    ],
  },
  {
    group: "Databases",
    items: [
      ["SQL", ["emp", "study"]],
      ["Schema design and transactions (DBMS)", ["emp", "study"]],
      ["SQLite", ["emp"]],
    ],
  },
  {
    group: "Frontend",
    items: [
      ["React", ["hub", "pdsa"]],
      ["TypeScript and JavaScript", ["hub", "pdsa"]],
      ["HTML and CSS", ["emp", "hub", "pdsa"]],
      ["Streamlit", ["clinical"]],
    ],
  },
  {
    group: "Tools",
    items: [
      ["Git and GitHub", ["emp", "hub", "clinical", "pdsa"]],
      ["Vercel", ["hub", "pdsa"]],
      ["Streamlit Community Cloud", ["clinical"]],
    ],
  },
];

export const timeline = [
  {
    when: "Jan 2025 – present",
    title: "BS in Data Science and Applications",
    org: "Indian Institute of Technology Madras",
    kind: "Education",
    text: "Coursework in mathematics, statistics, computational thinking and Python.",
  },
  {
    when: "Jan – Mar 2025",
    title: "AI Intern",
    org: "Edunet Foundation, remote",
    kind: "Internship",
    text: "Built a Python machine learning application that predicts heart disease, diabetes and Parkinson's risk, with Streamlit interfaces and Matplotlib/Seaborn visualisations. Deployed on Streamlit Community Cloud. This became the AI Clinical Suite.",
    link: "#clinical-suite",
  },
  {
    when: "2024",
    title: "Full Stack Web Development",
    org: "PW Skills",
    kind: "Training, completed",
    text: "Building and deploying web applications with JavaScript, React and Node.js.",
  },
  {
    when: "",
    title: "AI and Machine Learning",
    org: "ISRO",
    kind: "Training, participation",
    text: "",
  },
];

export const alsoBuilt = [
  {
    name: "PDSA OPPE Lab",
    text: "A practice bank of 54 data-structures problems across eight topics, with an in-browser editor and an automated judge for Python solutions.",
    stack: "Next.js, React, TypeScript",
    live: "https://iitm-pdsa-oppe.vercel.app",
    source: "https://github.com/shiva-yadav-ds/iitm-pdsa-oppe",
  },
  {
    name: "MLT week-wise notes",
    text: "Twelve weeks of Machine Learning Techniques notes, starting from PCA, generated from Markdown by a small Python build with light and dark themes.",
    stack: "Python, Markdown, static HTML",
    live: "https://mlt-week-wise-notes.vercel.app",
    source: "https://github.com/shiva-yadav-ds/mlt-week-wise-notes",
  },
  {
    name: "Week-wise question banks",
    text: "Previous-year questions organised by week for six IITM courses: MLT, Java, MAD I, MAD II, Business Analytics and Deep Learning & GenAI. Linked from Scholar Hub.",
    stack: "HTML",
    live: "https://iitm-scholar-hub.vercel.app/",
    source: "https://github.com/shiva-yadav-ds?tab=repositories&q=weekwise",
  },
];
