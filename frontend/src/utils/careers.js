const careers = [
  {
    name: "UI/UX Designer",
    category: "Creative",
    skills: ["Figma", "Adobe XD", "Design Thinking"],
    roadmap: [
      "Learn Design Basics",
      "Master Figma & Adobe XD",
      "Build Portfolio",
      "Internship / Freelance"
    ],
    salary: "₹4–7 LPA",
    futureScope: "High demand in startups & tech companies"
  },
  {
    name: "Graphic Designer",
    category: "Creative",
    skills: ["Photoshop", "Illustrator", "Creativity"],
    roadmap: [
      "Learn Design Tools",
      "Build Projects & Portfolio",
      "Freelance or Intern",
      "Apply to Agencies"
    ],
    salary: "₹3–6 LPA",
    futureScope: "Good demand in marketing & media"
  },
  {
    name: "Content Writer",
    category: "Creative",
    skills: ["Writing", "SEO", "Storytelling"],
    roadmap: [
      "Practice Writing",
      "Learn SEO & Blogging",
      "Build Portfolio",
      "Freelance / Job in Media"
    ],
    salary: "₹2–5 LPA",
    futureScope: "Growing demand online & startups"
  },
  {
    name: "Data Analyst",
    category: "Analytical",
    skills: ["Python", "Excel", "SQL", "Statistics"],
    roadmap: [
      "Learn Excel & Statistics",
      "Python & Pandas",
      "SQL & Database",
      "Projects / Internship"
    ],
    salary: "₹5–9 LPA",
    futureScope: "High demand in IT, Finance & E-commerce"
  },
  {
    name: "Data Scientist",
    category: "Analytical",
    skills: ["Python", "Machine Learning", "Statistics"],
    roadmap: [
      "Learn Python & ML Basics",
      "Explore Data Analysis Projects",
      "Kaggle Competitions",
      "Work in IT / Analytics Firms"
    ],
    salary: "₹7–15 LPA",
    futureScope: "Very high demand in AI & Data"
  },
  {
    name: "Business Analyst",
    category: "Analytical",
    skills: ["Analytics", "Excel", "Communication"],
    roadmap: [
      "Learn Business Analytics",
      "SQL & Excel",
      "Case Studies & Projects",
      "Join as BA"
    ],
    salary: "₹6–12 LPA",
    futureScope: "High demand in IT, Consulting, BFSI"
  },
  {
    name: "Software Developer",
    category: "Technical",
    skills: ["Java", "C++", "Problem Solving"],
    roadmap: [
      "Learn Programming Basics",
      "Build Projects",
      "Internship / Freelance",
      "Join IT Companies"
    ],
    salary: "₹4–10 LPA",
    futureScope: "High demand across all tech sectors"
  },
  {
    name: "Web Developer",
    category: "Technical",
    skills: ["HTML", "CSS", "JavaScript", "React"],
    roadmap: [
      "Learn Frontend Basics",
      "Learn Backend (Node.js, DB)",
      "Build Portfolio",
      "Apply to Companies"
    ],
    salary: "₹3–8 LPA",
    futureScope: "High demand for startups & IT companies"
  },
  {
    name: "AI/ML Engineer",
    category: "Technical",
    skills: ["Python", "TensorFlow", "Machine Learning"],
    roadmap: [
      "Learn Python & ML Basics",
      "Projects & Competitions",
      "Internship / Research",
      "Join AI Teams"
    ],
    salary: "₹8–20 LPA",
    futureScope: "Very high demand in AI startups & MNCs"
  },
  {
    name: "Cybersecurity Specialist",
    category: "Technical",
    skills: ["Networking", "Security Tools", "Python"],
    roadmap: [
      "Learn Networking & Security",
      "Ethical Hacking Courses",
      "Certifications (CEH, CISSP)",
      "Join Security Teams"
    ],
    salary: "₹6–15 LPA",
    futureScope: "High demand in IT & finance"
  },
  {
    name: "Social Worker",
    category: "Social",
    skills: ["Communication", "Empathy", "Project Management"],
    roadmap: [
      "Learn Social Work Basics",
      "Volunteer / Intern",
      "MSW / Courses",
      "Community Projects"
    ],
    salary: "₹3–6 LPA",
    futureScope: "Medium demand in NGOs & Social Organizations"
  },
  {
    name: "Teacher / Educator",
    category: "Social",
    skills: ["Communication", "Subject Knowledge", "Patience"],
    roadmap: [
      "Complete Degree / B.Ed.",
      "Intern / Volunteer Teaching",
      "Build Classroom Skills",
      "Join School / Online Teaching"
    ],
    salary: "₹3–7 LPA",
    futureScope: "Stable demand in schools & e-learning"
  },
  {
    name: "Psychologist / Counselor",
    category: "Social",
    skills: ["Empathy", "Active Listening", "Therapy Techniques"],
    roadmap: [
      "Complete Psychology Degree",
      "Internship / Volunteer",
      "Licensing / Certification",
      "Private Practice or Counseling Jobs"
    ],
    salary: "₹4–8 LPA",
    futureScope: "Growing demand in mental health & corporate"
  },
  {
    name: "HR Manager",
    category: "Leadership",
    skills: ["Communication", "Recruitment", "Employee Management"],
    roadmap: [
      "Learn HR Basics",
      "Internship / Projects",
      "Certifications (SHRM, HRCI)",
      "Join HR Teams / Manage HR"
    ],
    salary: "₹6–12 LPA",
    futureScope: "High demand in corporate & startups"
  },
  {
    name: "Project Manager",
    category: "Leadership",
    skills: ["Planning", "Team Management", "Risk Management"],
    roadmap: [
      "Learn Project Management",
      "Internship / Small Projects",
      "Certifications (PMP, Agile)",
      "Lead Projects / Teams"
    ],
    salary: "₹8–18 LPA",
    futureScope: "High demand in IT & construction"
  },
  {
    name: "Product Manager",
    category: "Leadership",
    skills: ["Roadmap Planning", "Analytics", "Team Management"],
    roadmap: [
      "Understand Product Lifecycle",
      "Learn Analytics Tools",
      "Lead Small Projects",
      "Work as Associate PM"
    ],
    salary: "₹8–15 LPA",
    futureScope: "High demand in IT & Startups"
  },
  {
    name: "Entrepreneur / Startup Founder",
    category: "Leadership",
    skills: ["Leadership", "Risk Taking", "Business Strategy"],
    roadmap: [
      "Identify Market Problem",
      "Learn Business Basics",
      "Build MVP / Product",
      "Launch Startup"
    ],
    salary: "Varies widely",
    futureScope: "High risk, high reward, innovation-driven"
  },
  {
    name: "Digital Marketer",
    category: "Creative",
    skills: ["SEO", "Content Marketing", "Analytics"],
    roadmap: [
      "Learn SEO & Social Media",
      "Build Campaigns / Portfolio",
      "Internship / Freelance",
      "Join Digital Marketing Teams"
    ],
    salary: "₹3–7 LPA",
    futureScope: "High demand for online businesses"
  },
  {
    name: "Financial Analyst",
    category: "Analytical",
    skills: ["Excel", "Finance", "Analytics"],
    roadmap: [
      "Learn Finance & Accounting",
      "Excel & Financial Modelling",
      "Internship / Projects",
      "Join Banking / Finance Teams"
    ],
    salary: "₹5–10 LPA",
    futureScope: "High demand in finance & consulting"
  },
  {
    name: "Chartered Accountant",
    category: "Analytical",
    skills: ["Accounting", "Taxation", "Finance"],
    roadmap: [
      "Complete CA Foundation / IPCC",
      "Practical Training / Articleship",
      "Pass Final Exams",
      "Join Firms or Own Practice"
    ],
    salary: "₹6–20 LPA",
    futureScope: "High demand, stable career"
  },
  {
    name: "Civil Engineer",
    category: "Technical",
    skills: ["AutoCAD", "Construction", "Project Planning"],
    roadmap: [
      "Complete B.Tech / Diploma",
      "Internship in Construction",
      "Projects & Certifications",
      "Join Engineering Firms"
    ],
    salary: "₹4–8 LPA",
    futureScope: "Medium to high demand in infrastructure"
  },
  {
    name: "Mechanical Engineer",
    category: "Technical",
    skills: ["CAD", "Manufacturing", "Problem Solving"],
    roadmap: [
      "Complete B.Tech / Diploma",
      "Internship / Projects",
      "Learn Software Tools",
      "Join Engineering Companies"
    ],
    salary: "₹4–9 LPA",
    futureScope: "Medium demand in manufacturing & automotive"
  },
  {
    name: "Civil Services / IAS Officer",
    category: "Leadership",
    skills: ["Decision Making", "Administration", "Analytical Thinking"],
    roadmap: [
      "Prepare for UPSC / State Exams",
      "Clear Prelims & Mains",
      "Training at LBSNAA",
      "Join Administrative Services"
    ],
    salary: "₹7–15 LPA",
    futureScope: "High stability & respect, limited openings"
  },
  {
    name: "Lawyer / Legal Counsel",
    category: "Leadership",
    skills: ["Law Knowledge", "Research", "Communication"],
    roadmap: [
      "Complete LLB / Law Degree",
      "Internships in Law Firms",
      "Bar Council Registration",
      "Join Law Firms / Independent Practice"
    ],
    salary: "₹5–15 LPA",
    futureScope: "Medium demand, growing corporate need"
  },
  {
    name: "Event Manager",
    category: "Leadership",
    skills: ["Planning", "Communication", "Creativity"],
    roadmap: [
      "Learn Event Planning Basics",
      "Intern / Freelance Events",
      "Build Portfolio",
      "Join Event Management Companies"
    ],
    salary: "₹3–8 LPA",
    futureScope: "Good demand in corporate & weddings"
  },
  {
    name: "Animator / Motion Designer",
    category: "Creative",
    skills: ["After Effects", "Blender", "Creativity"],
    roadmap: [
      "Learn Animation Tools",
      "Create Demo Reel",
      "Freelance / Internship",
      "Join Studios or Media Companies"
    ],
    salary: "₹3–7 LPA",
    futureScope: "Growing demand in digital media & games"
  },
  {
    name: "UX Researcher",
    category: "Analytical",
    skills: ["User Research", "Interviews", "Analytics"],
    roadmap: [
      "Learn UX Research Methods",
      "Conduct Mock Research",
      "Internship / Projects",
      "Work in Product Teams"
    ],
    salary: "₹4–9 LPA",
    futureScope: "Growing demand in tech & startups"
  },
  {
    name: "Blockchain Developer",
    category: "Technical",
    skills: ["Solidity", "Smart Contracts", "Cryptography"],
    roadmap: [
      "Learn Blockchain Basics",
      "Build Projects",
      "Contribute to Open Source",
      "Join Blockchain Companies"
    ],
    salary: "₹8–20 LPA",
    futureScope: "High demand in fintech & crypto"
  }
];

export default careers;
