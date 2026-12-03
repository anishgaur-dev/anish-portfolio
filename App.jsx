
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "./App.css";

const RESUME_URL = "/Anish_Gaur_Resume.pdf";

const skills = [
  "HTML5", "CSS3", "JavaScript", "React", "Node.js",
  "Python", "Java", "MongoDB", "Pandas", "SQL",
  "REST APIs", "Streamlit", "Git", "GitHub"
];

const internships = [
  {
    number: "01",
    role: "IT Support & Web Developer Intern",
    company: "Startup (Member)",
    location: "Pune, India",
    duration: "Dec 2025 – Apr 2026",
    points: [
      "Managed and updated website content, reducing resolution time by 30% through streamlined issue tracking.",
      "Coordinated cross-functional website improvements, increasing site uptime and performance consistency.",
      "Supported social media and digital platform management, contributing to a 20% improvement in online engagement.",
      "Collaborated with business teams to optimize digital workflows and enhance operational efficiency.",
      "Maintained the organization's online presence across 3+ digital platforms."
    ]
  },
  {
    number: "02",
    role: "Web Developer Intern",
    company: "LOTL Infra",
    location: "Pune, India",
    duration: "Apr 2025 – Oct 2025",
    points: [
      "Designed and maintained 5+ business websites using HTML5, CSS3 and JavaScript, improving page performance by 25%.",
      "Developed responsive, mobile-first web pages that increased user engagement by 35%.",
      "Participated in the full SDLC: requirement gathering, development, testing, debugging and deployment.",
      "Contributed to website functionality improvements, reducing navigation errors by 40%.",
      "Worked as a core team member on multiple concurrent web development projects."
    ]
  }
];

const projects = [
  {
    number: "01",
    title: "FinancePilot",
    type: "FULL-STACK FINANCE PLATFORM",
    description:
      "A full-stack personal finance management application built with React and Django. Track income and expenses, manage budgets and savings goals, explore financial analytics, export transactions to CSV, and generate monthly PDF reports.",
    tech: [
      "React",
      "Django",
      "Python",
      "PostgreSQL",
      "JWT",
      "Recharts"
    ],
    link: "https://github.com/anishgaur-dev/FinancePilot",
    demoLink: "https://finance-pilot-gules.vercel.app/",
    label: "VIEW ON GITHUB",
    demoLabel: "LIVE DEMO",
    featured: true
  },
  {
    number: "02",
    title: "AI Job Hunter",
    type: "AI / JOB AUTOMATION",
    description:
      "An intelligent job-search platform that discovers fresher opportunities, matches resumes with job descriptions, checks eligibility, ranks jobs, generates alerts and tracks applications.",
    tech: ["Python", "Streamlit", "Pandas", "AI"],
    link: "https://github.com/anishgaur-dev/AI-Job-Hunter",
    label: "VIEW ON GITHUB",
    featured: true
  },
  {
    number: "03",
    title: "CareX AI",
    type: "AI HEALTHCARE PLATFORM",
    description:
      "A full-stack healthcare platform using Node.js, MongoDB and Python backend services, with REST APIs for patient data management and intelligent symptom checking.",
    tech: ["Node.js", "MongoDB", "Python", "REST API"]
  },
  {
    number: "04",
    title: "TraveVault",
    type: "SECURE DOCUMENT PLATFORM",
    description:
      "A secure document-sharing platform with authentication, access control and scalable MongoDB storage. Database optimization reduced document retrieval time by 40%.",
    tech: ["Node.js", "MongoDB", "Authentication", "Security"]
  },
  {
    number: "05",
    title: "Car Buying & Selling Website",
    type: "WEB DEVELOPMENT",
    description:
      "A web-based project focused on simplifying the process of buying and selling cars through a digital platform.",
    tech: ["Web Development", "Frontend", "Backend"]
  },
  {
    number: "06",
    title: "Traceable Document Management System",
    type: "SOFTWARE DEVELOPMENT",
    description:
      "A document management system project focused on organizing, managing and tracking documents.",
    tech: ["Web Development", "Database", "Management"]
  },
  {
    number: "07",
    title: "Business Website Development",
    type: "CLIENT PROJECTS",
    description:
      "Delivered 3+ responsive business websites from concept to deployment, implementing SEO best practices and performance optimization.",
    tech: ["HTML5", "CSS3", "JavaScript", "SEO"]
  }
];

const websites = [
  {
    name: "Who Is Madari",
    url: "https://whoismadari.com",
    description: "Business website"
  },
  {
    name: "Atelier Noua",
    url: "https://ateliernoua.com/",
    description: "Client website"
  },
  {
    name: "LOTL Infra",
    url: "https://lotlinfra.com",
    description: "Business website"
  }
];

const activities = [
  {
    number: "01",
    role: "President – TechVentures Club",
    organization: "Entrepreneurship & Startup Cell",
    description:
      "Led innovation initiatives, startup awareness programs and student development activities for 200+ students."
  },
  {
    number: "02",
    role: "Student Council Member",
    organization: "University Activities",
    description:
      "Contributed to university-level event planning and student engagement for 1,000+ participants."
  },
  {
    number: "03",
    role: "Academic Coordinator",
    organization: "Academic Coordination",
    description:
      "Bridged communication between students and faculty, improving academic coordination and transparency."
  }
];

const education = [
  {
    degree: "Master of Computer Applications (MCA)",
    specialization: "Software Development",
    university: "Sri Balaji University Pune (SBUP)",
    duration: "Expected May 2027",
    details:
      "Full Stack Development · AI & Emerging Technologies · Database Management",
    status: "POSTGRADUATION"
  },
  {
    degree: "Bachelor of Computer Applications (BCA)",
    specialization: "",
    university: "Sri Balaji University Pune (SBUP)",
    duration: "May 2025",
    details: "",
    status: "UNDERGRADUATION"
  }
];

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: "easeOut" }
  }
};

function SectionHeading({ number, eyebrow, title, highlight, description }) {
  return (
    <motion.div
      className="section-heading"
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      <p className="eyebrow">{number} / {eyebrow}</p>
      <h2>
        {title} <span>{highlight}</span>
      </h2>
      {description && <p className="section-description">{description}</p>}
    </motion.div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    ["Home", "home"],
    ["About", "about"],
    ["Skills", "skills"],
    ["Experience", "experience"],
    ["Projects", "projects"],
    ["Education", "education"],
    ["Contact", "contact"]
  ];

  return (
    <div className="portfolio">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <div className="ambient ambient-three" />

      {/* NAVBAR */}
      <header className="navbar">
        <a href="#home" className="logo">
          AG<span>.</span>
        </a>

        <button
          className="mobile-menu"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              className="mobile-menu-panel"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
            >
              {navItems.map(([label, id]) => (
                <a
                  key={id}
                  href={`#${id}`}
                  onClick={() => setMenuOpen(false)}
                >
                  {label}
                </a>
              ))}

              <a
                href={RESUME_URL}
                download="Anish_Gaur_Resume.pdf"
                onClick={() => setMenuOpen(false)}
              >
                Download Resume ↓
              </a>
            </motion.div>
          )}
        </AnimatePresence>

        <nav className="desktop-nav">
          {navItems.map(([label, id]) => (
            <a key={id} href={`#${id}`}>
              {label}
            </a>
          ))}

          <a
            href={RESUME_URL}
            download="Anish_Gaur_Resume.pdf"
            className="nav-cta"
          >
            Resume ↓
          </a>

          <a href="#contact" className="nav-cta">
            Let's Talk ↗
          </a>
        </nav>
      </header>

      <main>
        {/* HERO */}
        <section className="hero section" id="home">
          <motion.div
            className="hero-content"
            initial={{ opacity: 0, y: 45 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
          >
            <div className="availability">
              <span className="status-dot" />
              OPEN TO OPPORTUNITIES
            </div>

            <p className="eyebrow">HELLO, I'M ANISH GAUR</p>

            <h1>
              Building the
              <br />
              <span>Digital Future.</span>
            </h1>

            <h2>Software Developer <span>·</span> MCA Student</h2>

            <p className="hero-description">
              I create modern websites, intelligent applications and
              technology-driven solutions. Passionate about full-stack
              development, AI and turning ideas into real-world products.
            </p>

            <div className="hero-buttons">
              <a href="#projects" className="primary-button">
                Explore My Work <span>↗</span>
              </a>

              <a href="#contact" className="secondary-button">
                Let's Connect
              </a>

              <a
                href={RESUME_URL}
                download="Anish_Gaur_Resume.pdf"
                className="secondary-button"
              >
                Download Resume <span>↓</span>
              </a>
            </div>

            <div className="social-links">
              <a
                href="https://github.com/anishgaur-dev"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                GH
              </a>

              <a
                href="https://linkedin.com/in/anishgaur-dev/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                in
              </a>

              <a href="mailto:anishghost50@gmail.com" aria-label="Email">
                @
              </a>
            </div>
          </motion.div>

          <motion.div
            className="hero-art"
            initial={{ opacity: 0, scale: 0.75, rotate: -8 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1.1, delay: 0.2 }}
          >
            <div className="hero-orbit orbit-a" />
            <div className="hero-orbit orbit-b" />
            <div className="hero-orbit orbit-c" />

            <div className="hero-core">
              <span className="hero-code">&lt;/&gt;</span>
              <span className="hero-core-label">CREATE SOMETHING GREAT</span>
            </div>

            <div className="floating-chip chip-one">✦ Full Stack</div>
            <div className="floating-chip chip-two">⌘ Developer</div>
            <div className="floating-chip chip-three">AI / Web</div>
          </motion.div>

          <a href="#about" className="scroll-cue">
            <span className="scroll-line" />
            SCROLL TO EXPLORE
          </a>
        </section>

        {/* ABOUT */}
        <section className="section content-section" id="about">
          <SectionHeading
            number="01"
            eyebrow="ABOUT ME"
            title="Turning ideas into"
            highlight="digital reality."
          />

          <div className="about-grid">
            <motion.div
              className="about-copy"
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <p>
                I'm Anish Gaur, an MCA student at Sri Balaji University,
                Pune, passionate about software development, full-stack
                engineering and artificial intelligence.
              </p>

              <p>
                I have hands-on experience in IT support and web development
                through internships, along with experience building websites,
                healthcare platforms, document management systems and
                automation tools.
              </p>

              <p>
                I enjoy solving real-world problems, exploring emerging
                technologies and collaborating with teams to build useful
                digital products.
              </p>

              <a href="#contact" className="text-link">
                Let's work together ↗
              </a>
            </motion.div>

            <div className="stats-grid">
              {[
                ["02", "Internships"],
                ["07+", "Projects"],
                ["03+", "Client Websites"],
                ["200+", "Students Led"]
              ].map(([value, label], index) => (
                <motion.div
                  className="stat-card"
                  key={label}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08 }}
                  whileHover={{ y: -7, scale: 1.02 }}
                >
                  <span className="stat-index">0{index + 1}</span>
                  <h3>{value}</h3>
                  <p>{label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section className="section content-section" id="skills">
          <SectionHeading
            number="02"
            eyebrow="MY TOOLKIT"
            title="Tools of my"
            highlight="trade."
            description="Technologies and tools I use to bring ideas to life."
          />

          <div className="skills-grid">
            {skills.map((skill, index) => (
              <motion.div
                className="skill-card"
                key={skill}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: index * 0.04 }}
                whileHover={{ y: -6, scale: 1.04 }}
              >
                <span className="skill-icon">&lt;/&gt;</span>
                <span>{skill}</span>
              </motion.div>
            ))}
          </div>
        </section>

        {/* EXPERIENCE */}
        <section className="section content-section" id="experience">
          <SectionHeading
            number="03"
            eyebrow="PROFESSIONAL EXPERIENCE"
            title="Experience that"
            highlight="builds expertise."
          />

          <div className="experience-list">
            {internships.map((item) => (
              <motion.article
                className="experience-card"
                key={item.number}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.12 }}
              >
                <div className="experience-top">
                  <div>
                    <p className="eyebrow">INTERNSHIP {item.number}</p>
                    <h3>{item.role}</h3>
                    <h4>{item.company}</h4>
                  </div>

                  <span className="experience-date">{item.duration}</span>
                </div>

                <p className="experience-location">⌖ {item.location}</p>

                <ul className="experience-points">
                  {item.points.map((point, pointIndex) => (
                    <li key={pointIndex}>{point}</li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>
        </section>

        {/* PROJECTS */}
        <section className="section content-section" id="projects">
          <SectionHeading
            number="04"
            eyebrow="SELECTED WORK"
            title="Ideas transformed"
            highlight="into products."
            description="A collection of applications, platforms and development projects."
          />

          <div className="projects-grid">
            {projects.map((project, index) => (
              <motion.article
                className={`project-card ${project.featured ? "featured-project" : ""}`}
                key={project.number}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.1 }}
                transition={{ delay: (index % 3) * 0.08 }}
                whileHover={{ y: -9 }}
              >
                <div className="project-top">
                  <span className="project-number">{project.number}</span>
                  <span className="project-arrow">↗</span>
                </div>

                <p className="project-type">{project.type}</p>
                <h3>{project.title}</h3>
                <p className="project-description">{project.description}</p>

                <div className="project-tags">
                  {project.tech.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>

                {project.link && (
                  <div className="project-actions">
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noreferrer"
                      className="project-link"
                    >
                      {project.label || "VIEW ON GITHUB"} ↗
                    </a>

                    {project.demoLink && (
                      <a
                        href={project.demoLink}
                        target="_blank"
                        rel="noreferrer"
                        className="project-link"
                      >
                        {project.demoLabel || "LIVE DEMO"} ↗
                      </a>
                    )}
                  </div>
                )}

                {!project.link && (
                  <span className="project-link project-private">
                    PROJECT DETAILS AVAILABLE ON REQUEST
                  </span>
                )}
              </motion.article>
            ))}
          </div>
        </section>

        {/* CLIENT WEBSITES */}
        <section className="section content-section" id="websites">
          <SectionHeading
            number="05"
            eyebrow="LIVE CLIENT WEBSITES"
            title="Real websites."
            highlight="Real impact."
            description="Explore business websites I have worked on."
          />

          <div className="websites-grid">
            {websites.map((website, index) => (
              <motion.a
                className="website-card"
                key={website.name}
                href={website.url}
                target="_blank"
                rel="noreferrer"
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8 }}
              >
                <span className="website-number">0{index + 1}</span>
                <span className="website-icon">↗</span>
                <h3>{website.name}</h3>
                <p>{website.description}</p>
                <span className="website-url">
                  {website.url.replace("https://", "")}
                </span>
              </motion.a>
            ))}
          </div>
        </section>

        {/* LEADERSHIP */}
        <section className="section content-section" id="leadership">
          <SectionHeading
            number="06"
            eyebrow="LEADERSHIP & ACTIVITIES"
            title="Beyond"
            highlight="the code."
            description="Leadership, collaboration and contributions to student communities."
          />

          <div className="leadership-grid">
            {activities.map((item) => (
              <motion.article
                className="leadership-card"
                key={item.number}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                whileHover={{ y: -7 }}
              >
                <span className="leadership-number">{item.number}</span>
                <h3>{item.role}</h3>
                <p className="leadership-org">{item.organization}</p>
                <p>{item.description}</p>
              </motion.article>
            ))}
          </div>
        </section>

        {/* EDUCATION */}
        <section className="section content-section" id="education">
          <SectionHeading
            number="07"
            eyebrow="EDUCATION"
            title="The foundation"
            highlight="of my journey."
          />

          <div className="education-list">
            {education.map((item, index) => (
              <motion.article
                className="education-card"
                key={item.degree}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                <div className="education-number">0{index + 1}</div>

                <div className="education-details">
                  <p className="eyebrow">{item.status}</p>
                  <h3>{item.degree}</h3>
                  {item.specialization && <h4>{item.specialization}</h4>}
                  <p className="education-university">{item.university}</p>
                  {item.details && (
                    <p className="education-specialization">{item.details}</p>
                  )}
                </div>

                <span className="education-date">{item.duration}</span>
              </motion.article>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section className="section contact-section" id="contact">
          <motion.div
            className="contact-inner"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <p className="eyebrow">08 / LET'S CONNECT</p>

            <h2>
              Have an idea?
              <br />
              <span>Let's build it.</span>
            </h2>

            <p className="contact-description">
              I'm open to software development, web development and
              full-stack opportunities. Let's connect and create something
              meaningful.
            </p>

            <a
              href="mailto:anishghost50@gmail.com"
              className="primary-button contact-button"
            >
              Get In Touch ↗
            </a>

            <div className="contact-grid">
              <a href="mailto:anishghost50@gmail.com" className="contact-item">
                <span className="contact-label">EMAIL</span>
                <span>anishghost50@gmail.com</span>
              </a>

              <a href="tel:+919923414562" className="contact-item">
                <span className="contact-label">PHONE</span>
                <span>+91 9923414562</span>
              </a>

              <div className="contact-item">
                <span className="contact-label">LOCATION</span>
                <span>Pune, Maharashtra, India</span>
              </div>

              <a
                href="https://linkedin.com/in/anishgaur-dev/"
                target="_blank"
                rel="noreferrer"
                className="contact-item"
              >
                <span className="contact-label">LINKEDIN</span>
                <span>linkedin.com/in/anishgaur-dev ↗</span>
              </a>

              <a
                href="https://github.com/anishgaur-dev"
                target="_blank"
                rel="noreferrer"
                className="contact-item"
              >
                <span className="contact-label">GITHUB</span>
                <span>github.com/anishgaur-dev ↗</span>
              </a>
            </div>
          </motion.div>
        </section>
      </main>

      <footer className="footer">
        <a href="#home" className="logo">
          AG<span>.</span>
        </a>

        <p>Designed & built by Anish Gaur.</p>

        <a href={RESUME_URL} download="Anish_Gaur_Resume.pdf">
          DOWNLOAD RESUME ↓
        </a>

        <a href="#home">BACK TO TOP ↑</a>
      </footer>
    </div>
  );
}

export default App;
