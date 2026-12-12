/* ============================================================
   ALL SITE CONTENT LIVES HERE. Edit values; never touch the design.
   Replace every "Your ..." / example.com placeholder.
   ============================================================ */
window.SITE = {
  person: {
    name: "ANGEL MIA VILLANUEVA",
    initials: "", // for use in the nav bar 
    title: "Network & Systems Support", // e.g. "Software engineer, writer, musician"
    roles: ["Infrastructure support", "Network & Systems Support", "Ai automation"], // typing effect
    tagline: "One step at a time, with faith and purpose",
    location: "Bacoor, Cavite, Philippines",
    availability: "Open to full-time and freelance roles",
    focus: "Infrastructure support, networking and automation",
    interests: "Cloud, cybersecurity, DevOps",
    bio: [
      "I am a BSIT student who is eager to learn and explore more about technology. I am still developing my skills and knowledge in the IT field, and I am willing to learn new things, improve myself, and gain experience as I pursue my studies.",
    ],
    photo: "images/me.jpg",            // e.g. "images/me.jpg" (leave empty for a placeholder)
    photoAlt: "Portrait of ANGEL MIA"
  },
  links: {
    email: "angelmiavillanueva08@gmail.com",
    github: "https://github.com/angelmiavillanueva08-cmd",
    linkedin: "https://www.linkedin.com/in/angel-mia-villanueva",
    resume: "images/resume.jpg"
  },
  contact: {
    heading: "Let’s work together",
    text: "I’m open to new roles and projects. Send a message and I’ll reply within two business days.",
    formEndpoint: "" // paste your Formspree/Netlify endpoint to enable the form
  },

  /* Add or remove a group freely: { category, items[] } */
  skills: [
    { category: "Programming", items: ["Python", "JavaScript", "Java"] },
    { category: "Web development", items: ["HTML", "CSS", "React", "Node.js"] },
    { category: "Databases", items: ["MySQL", "PostgreSQL", "PHPMYADMIN"] },
    { category: "Cloud & DevOps", items: ["AWS", "Docker", "GitHub Actions",] },
    { category: "Tools & platforms", items: ["Git", "VS Code", "Jira", "Microsoft 365"] }
  ],

  /* One object per project. Copy a block to add one. featured:false hides it. */
  projects: [
    {
      title: "COFFEEPROJECT ORDERING SYSTEM",
      description: "A simple ordering system for a coffee shop.",
      technologies: ["JAVA", "PHPMYADMIN", "MYSQL"],
      image: "images/coffee.png", imageAlt: "Monitoring dashboard preview",
      liveUrl: "", githubUrl: "https://github.com/Ryuu200522/COFFEEPROJECT-ORDERING-SYSTEM",
      featured: true,
      details: {
        problem: "No visibility into failures on self-hosted services.",
        role: "Designed and built helper ideas.",
        approach: "Containerized collectors push metrics to Grafana with alert rules.",
        features: ["POS", "Inventory Management", "Sales Reporting"],
        challenges: "Noisy alerts. Fixed with thresholds and retry windows.",
        results: "Replace with outcome.", screenshots: [{src:"images/coffee.png", alt: "Monitoring dashboard preview"}]
      }
    },
    {
      title: "NOIRWEAR Inventory System",
      description: "A web-based inventory management system for a fashion retailer.",
      technologies: ["React + Tailwind ", "FastAPI", "Database"],
      image: "images/noirwear.png", imageAlt: "Monitoring dashboard preview",
      liveUrl: "", githubUrl: "https://github.com/lev-ackerman-com/noirwear-sample",
      featured: true,
      details: {
        problem: "Input validation happens on both ends: HTML form constraints + Pydantic schema validation server-side.",
        role: "Designed and brainstorms.",
        approach: "Containerized collectors push metrics to Grafana with alert rules.",
        features: ["Inventory Tracking", "Sales Analytics", "Supplier Management"],
        challenges: "CORS is restricted to http://localhost:5173 in backend/main.py",
        results: "Replace with outcome.", screenshots: [{src:"images/noirwear.png", alt: "Dashboard preview"}]
      }
    }
  ],

  /* One object per certification. Newest first. */
  certifications: [
    { name: "Cybersecurity and Digital Security in the Internet of Things", issuer: "Cybersecurity Essentials", date: "September 26, 2026", credentialId: "", url: "images/certifications.jpg", badge: "images/certifications.jpg" },
    { name: "Hand Smart Defend Smarter - AI in Cybersecurity", issuer: "Hack Defend", date: "September 30, 2026", credentialId: "", url: "images/certifications1.jpg", badge: "images/certifications1.jpg" },
  ],

  /* type: Work | Education | Internship | Freelance | Volunteer */
  experience: [
    {
      type: "Education", role: "BS in Information Technology", org: "Cavite State University - Imus Campus",
      start: "2024", end: "Present",
      summary: "Full-time student pursuing a degree in Information Technology.",
      bullets: [],
      tech: []
    },
    {
      type: "Volunteer", role: "Cashier", org: "678 Supermarket ",
      start: "2025", end: "2025",
      summary: "Working student want to gain experience and money for my education.",
      bullets: [], tech: []
    },
    {
      type: "Education", role: "Technical Vocation Livelihood", org: "South East-Asia Institute Trade and Technology- LP Branch",
      start: "2022", end: "2024",
      summary: "With the course of Home Economics",
      bullets: [], tech: []
    },
    {
      type: "Education", role: "", org: "Eastern Bacoor National High School",
      start: "2023", end: "2024",
      summary: "",
      bullets: [], tech: []
    }
  ]
};
