// Edit this single file to personalize your portfolio website.
window.PORTFOLIO_CONFIG = {
  name: "Saurabh",
  role: "Software Developer",
  location: "Delhi ,India",
  status: "Open to Opportunities",
  summary:
    "I am a Software Development Engineer specializing in building responsive web applications and scalable data-processing pipelines using Java, Python, JavaScript, and React.js. Backed by a strong foundation in Data Structures and Algorithms, I solve complex real-world problems—from engineering anomaly detection systems across millions of smart-grid records to developing predictive machine learning models.",
  avatarUrl: "assets/avatar-placeholder.svg",
  resumeUrl: "assets/Saurabh_Tech.pdf", // Replace with a link to your PDF resume (e.g., "assets/resume.pdf")
  email: "saurabh24choudhary@gmail.com",
  // Optional: Add a Formspree endpoint (e.g., "https://formspree.io/f/your-id")
  // Leave empty to automatically open the visitor's email client via mailto:.
  formspreeEndpoint: "",

  socials: [
    { label: "GitHub", url: "https://github.com/saurabh-24" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/saurabh-59137336a/" },
    { label: "X / Twitter", url: "https://x.com/your-username" }
  ],

  about: {
    paragraphs: [
      "I am a Software Development Engineer at NSUT who loves turning complex logic and large datasets into intuitive, scalable web applications. I enjoy building high-impact products with collaborative engineering teams that care deeply about clean code and performance.",
      "Currently, I am focused on backend architecture, scalable data pipelines, and integrating practical AI tools into web applications. Next, I am looking for a full-time SDE role where I can build reliable software and grow with a collaborative engineering team."
    ],
    highlights: [
      {
        title: "Backend Systems & APIs",
        description: "Backend Systems & APIs Designing scalable, high-throughput server architectures, REST APIs, and modular business logic using Java, Node.js, and Python."
      },
      {
        title: "Algorithmic Problem-Solving & Performance",
        description: "Applying strong Data Structures and Algorithms fundamentals to optimize execution speed, memory usage, and backend system throughput"
      },
      {
        title: "",
        description: "Breaking down complex technical specifications into maintainable milestones"
      }
    ]
  },

  projects: [
    {
      title: "DocMind-RAG",
      category: "RAG",
      year: "2026",
      description:
        "A small, deployable PDF RAG app built with Streamlit. Upload one or more PDFs, ask questions in a chat interface, and get answers based on relevant passages from those documents.",
      tags: ["HTML", "CSS", "JavaScript","Python", "Streamlit", "scikit-learn", "Groq API","RAG"],
      liveUrl: "https://docmind-rag-gle9j6iz7rdum8wxxw5i44.streamlit.app/",
      repoUrl: "https://github.com/saurabh-24/DocMind-RAG"
    },
    {
      title: "MatchWise",
      category: "NLP",
      year: "2026",
      description:
        "A small, deployable NLP project built with Python + Streamlit. It compares a resume with a job description using classical, explainable NLP techniques.",
      tags: ["UI/UX", "Design System", "Accessibility"],
      liveUrl: "https://matchwise-9mewcopvtafs8arwyefueg.streamlit.app/",
      repoUrl: "https://github.com/saurabh-24/MatchWise"
    },
  ],

  experience: [
    {
      role: "[Current or Most Recent Role]",
      organization: "[Company or Organization]",
      period: "[Start Date] – [Present / End Date]",
      points: [
        "[Key responsibility or project you led and the outcome it achieved.]",
        "[Technical or cross-functional contribution you want to highlight.]"
      ]
    },
    {
      role: "[Previous Role]",
      organization: "[Company or Organization]",
      period: "[Start Date] – [End Date]",
      points: [
        "[Key deliverable, feature, or improvement you shipped.]",
        "[Tools, workflows, or collaboration milestones from this role.]"
      ]
    }
  ],

  skills: [
    {
      group: "Core Technologies",
      items: ["HTML5", "CSS3", "JavaScript", "TypeScript", "React.js","Node.js","Express.js","SQl","JAVA"]
    },
    ,
    {
      group: "Tools & Deployment",
      items: ["Git & GitHub", "REST APIs", "Netlify / Vercel", "CI/CD"]
    }
  ],

  contactIntro:
    "[Add a brief note inviting visitors to reach out for collaborations, roles, or inquiries.]"
};
