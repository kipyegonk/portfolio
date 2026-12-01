import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { 
  FaGithub, FaLinkedin, FaEnvelope, FaPhone, FaMapMarkerAlt,
  FaCode, FaNetworkWired, FaDatabase, FaShieldAlt, FaCloud,
  FaReact, FaPython, FaPhp, FaJsSquare, FaDocker, FaExternalLinkAlt,
  FaClipboardList, FaHeadset
} from 'react-icons/fa';
import { 
  SiMysql, SiMongodb, SiCisco, SiMicrosoftazure, SiGit
} from 'react-icons/si';
import './App.css';

function App() {
  const [activeSection, setActiveSection] = useState('home');
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const currentYear = new Date().getFullYear(); 

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'skills', 'experience', 'projects', 'education', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="App">
      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-container">
          <motion.div 
            className="logo"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            KKL
          </motion.div>
          <ul className="nav-menu">
            {['Home', 'About', 'Skills', 'Experience', 'Projects', 'Education', 'Contact'].map((item, index) => (
              <motion.li 
                key={item}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <a 
                  href={`#${item.toLowerCase()}`}
                  className={activeSection === item.toLowerCase() ? 'active' : ''}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(item.toLowerCase());
                  }}
                >
                  {item}
                </a>
              </motion.li>
            ))}
          </ul>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="hero-background">
          <div className="grid-pattern"></div>
          <div className="gradient-orb orb-1"></div>
          <div className="gradient-orb orb-2"></div>
        </div>
        <div className="hero-content">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="hero-text"
          >
            <motion.p 
              className="hero-greeting"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              Hello, I'm
            </motion.p>
            <motion.h1 
              className="hero-name"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              Kevin Kipyegon Langat
            </motion.h1>
            <motion.h2 
              className="hero-title"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              Software Developer
            </motion.h2>
            <motion.p 
              className="hero-description"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              Building innovative, scalable software solutions 
              <br />that drive digital transformation, efficiency, and exceptional user experiences.

            </motion.p>
            <motion.div 
              className="hero-cta"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
            >
              <button onClick={() => scrollToSection('contact')} className="btn btn-primary">
                Get In Touch
              </button>
              <button onClick={() => scrollToSection('projects')} className="btn btn-secondary">
                View My Work
              </button>
            </motion.div>
            <motion.div 
              className="hero-socials"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
            >
              <a href="https://github.com/kipyegonk" target="_blank" rel="noopener noreferrer">
                <FaGithub />
              </a>
              <a href="https://www.linkedin.com/in/kevin-kipyegon/" target="_blank" rel="noopener noreferrer">
                <FaLinkedin />
              </a>
              <a href="mailto:kevinlangat008@gmail.com">
                <FaEnvelope />
              </a>
            </motion.div>
          </motion.div>
        </div>
        <aside className="hero-gallery" aria-label="Photos of Kevin">
          <figure className="hero-main-photo">
            <img
              src={`${process.env.PUBLIC_URL}/images/hero-dsc-0306-cropped.jpeg`}
              alt="Kevin at a professional gathering"
              loading="eager"
            />
          </figure>
        </aside>
        <motion.div 
          className="scroll-indicator"
          style={{ opacity }}
        >
          <div className="mouse"></div>
          <p>Scroll Down</p>
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="about">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="section-title">About Me</h2>
            <div className="about-content">
              <div className="about-text">
                <p>
                  I'm a dynamic and results-driven Software Developer and Network Administrator with hands-on 
                  experience in building innovative software solutions and managing robust network infrastructures.
                </p>
                <p>
                  With comprehensive expertise spanning both software development and networking administration, 
                  I have contributed to and built projects like disease surveillance software and
                  management systems while simultaneously optimizing network performance and security protocols.
                </p>
                <p>
                  My dual specialization enables me to deliver integrated technology solutions that enhance 
                  operational efficiency and streamline business processes across multiple organizational levels.
                </p>
                <div className="about-stats">
                  <div className="stat">
                    <h3>4+</h3>
                    <p>Years Experience</p>
                  </div>
                  <div className="stat">
                    <h3>12</h3>
                    <p>Certifications</p>
                  </div>
                  <div className="stat">
                    <h3>6</h3>
                    <p>Featured Projects</p>
                  </div>
                </div>
              </div>
              <figure className="about-portrait">
                <img
                  src={`${process.env.PUBLIC_URL}/images/portrait-hardhat.jpeg`}
                  alt="Kevin wearing a hard hat and high-visibility vest"
                  loading="lazy"
                />
              </figure>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="skills">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="section-title">Skills & Expertise</h2>
            <div className="skills-grid">
              <SkillCategory 
                icon={<FaCode />}
                title="Software Development"
                skills={[
                  { name: 'PHP', icon: <FaPhp /> },
                  { name: 'JavaScript', icon: <FaJsSquare /> },
                  { name: 'React JS', icon: <FaReact /> },
                  { name: 'Python', icon: <FaPython /> },
                  { name: 'HTML5/CSS3', level: 95 }
                ]}
              />
              <SkillCategory 
                icon={<FaNetworkWired />}
                title="Network & Infrastructure"
                skills={[
                  { name: 'Cisco CCNA', icon: <SiCisco /> },
                  { name: 'SD-WAN Solutions', level: 90 },
                  { name: 'VoIP (3CX)', level: 88 },
                  { name: 'Network Security', icon: <FaShieldAlt /> },
                  { name: 'Virtualization', level: 85 }
                ]}
              />
              <SkillCategory 
                icon={<FaDatabase />}
                title="Database Management"
                skills={[
                  { name: 'MySQL', icon: <SiMysql /> },
                  { name: 'MongoDB', icon: <SiMongodb /> },
                  { name: 'Database Design', level: 92 },
                  { name: 'Data Modeling', level: 88 }
                ]}
              />
              <SkillCategory 
                icon={<FaCloud />}
                title="Cloud & DevOps"
                skills={[
                  { name: 'Microsoft Azure', icon: <SiMicrosoftazure /> },
                  { name: 'Docker', icon: <FaDocker /> },
                  { name: 'Git', icon: <SiGit /> },
                  { name: 'CI/CD', level: 85 }
                ]}
              />
                            <SkillCategory 
                icon={<FaHeadset />}
                title="IT Support & Systems Admin"
                skills={[
                  { name: 'Hardware & Software Troubleshooting' },
                  { name: 'End-User Support & Training' },
                  { name: 'Onsite & Remote Support' },
                  { name: 'Windows Server & Active Directory' },
                  { name: 'Microsoft 365 Administration' },
                  { name: 'ICT Asset Management' }
                ]}
              />
              <SkillCategory 
                icon={<FaClipboardList />}
                title="Business Analysis & Testing"
                skills={[
                  { name: 'Requirements Analysis' },
                  { name: 'Workflow & Data Flow Analysis' },
                  { name: 'API Integration Analysis' },
                  { name: 'Smoke Testing & UAT' },
                  { name: 'Defect Identification & Reporting' },
                  { name: 'Technical Documentation' }
                ]}
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="experience">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="section-title">Work Experience</h2>
            <div className="timeline">
              <ExperienceItem 
                period="Jan 2026 - Present"
                title="Graduate, Business Transformation"
                company="Kenya Revenue Authority"
                description="Supporting enterprise technology transformation: requirements analysis, testing and validation, and coordination across business, QA and technical teams."
                achievements={[
                  "Smoke testing and UAT to validate functionality against requirements",
                  "Analysis of system workflows, data flows and third-party API integrations",
                  "Defect clarification and follow-up with technical teams"
                ]}
              />
              <ExperienceItem 
                period="Nov 2024 - Feb 2025"
                title="Software Developer"
                company="Learnsoft Limited"
                description="Developed and maintained web applications for client and business requirements across frontend and backend."
                achievements={[
                  "Built and consumed REST APIs integrated with relational databases",
                  "Debugged defects and investigated performance issues",
                  "Used Git, Docker and Azure in development and deployment workflows"
                ]}
              />
              <ExperienceItem 
                period="Aug 2023 - Dec 2024"
                title="Systems Engineer"
                company="Crystal Limited"
                description="Provided managed service (MSP) support to client organizations across network infrastructure, systems and security solutions."
                achievements={[
                  "Deployed and supported SD-WAN across client locations",
                  "Deployed and maintained 3CX VoIP and IP telephony systems",
                  "Installed and supported CCTV and biometric access control"
                ]}
              />
              <ExperienceItem 
                period="Mar 2022 - Aug 2023"
                title="Software Developer"
                company="Brink Limited"
                description="Contributed to a digital Disease Surveillance System supporting community health data collection and reporting."
                achievements={[
                  "Progressed from Junior Software Developer to Software Developer",
                  "Designed data collection forms and linked reporting workflows",
                  "Obtained CHT Apps Engineer certification"
                ]}
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="projects">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="section-title">Featured Projects</h2>
            <div className="projects-grid">
              <ProjectCard 
                title="Church Website"
                description="Responsive church website with six sections: Home, About, Sermons, Events, Give and Contact. Built without a heavy framework."
                tech={['Vite', 'TypeScript', 'SPA Router', 'SVG', 'CSS']}
                achievements={[
                  "Hash-based SPA router with modular page components",
                  "Typed data modules driving sermon and event filters",
                  "Keyboard focus states and reduced-motion support"
                ]}
                demo="https://simotwet-eight.vercel.app/"
              />
              <ProjectCard 
                title="Quote Management System"
                description="Full-stack quote management platform for Cayan Events Ke covering quotes, clients, catalog, dashboard statistics and user permissions."
                tech={['Laravel 11', 'PHP 8.2', 'PostgreSQL', 'Sanctum', 'JavaScript']}
                achievements={[
                  "Token-authenticated REST API with role/module permissions",
                  "Quote line items, pricing, VAT and status workflows",
                  "CSV/Excel import and export, print-ready quotes"
                ]}
                demo="https://cayan-l.vercel.app/"
              />
              <ProjectCard 
                title="Management System"
                description="Governance and membership system for the F.G.C.K. Kericho County Region, modelled on real organisational workflows."
                tech={['Laravel 12', 'PHP 8.2', 'SQLite', 'Bootstrap 5']}
                achievements={[
                  "Hierarchical roles from General Overseer to Secretary",
                  "Attendance, leadership approvals and staff transfers",
                  "Printable ID cards, CSV exports and hierarchy charts"
                ]}
                link="https://github.com/kipyegonk/church"
              />
              <ProjectCard 
                title="Dairy Management App"
                description="Mobile app for managing dairy farm operations including cows, milk, feeds, income, expenses, treatments and breeding."
                tech={['Flutter', 'Firebase', 'Firestore', 'Hive']}
                achievements={[
                  "Firebase Auth with per-farmer data isolation",
                  "Local storage with connectivity-aware workflows",
                  "Responsive dashboard for phones and tablets"
                ]}
                link="https://github.com/kipyegonk/Soy-Dairy-App"
              />
              <ProjectCard 
                title="Disease Surveillance System"
                description="Digital disease surveillance application supporting community health data collection and reporting."
                tech={['JavaScript', 'Node.js', 'CHT', 'XLS Forms', 'Docker']}
                achievements={[
                  "Data collection forms with linked reporting workflows",
                  "Testing, troubleshooting and optimization"
                ]}
                link="https://github.com/kipyegonk/disease-surveillance"
              />
              <ProjectCard 
                title="Enterprise Network Support"
                description="Routing, switching and security infrastructure for client organizations."
                tech={['SD-WAN', 'VLANs', '3CX VoIP', 'Azure', 'CCTV']}
                achievements={[
                  "VLAN segmentation and LAN/WAN support",
                  "Structured cabling and IP telephony",
                  "CCTV and biometric access control"
                ]}
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="education">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="section-title">Education & Certifications</h2>
            <div className="education-grid">
              <div className="education-card">
                <h3>Education</h3>
                <div className="education-item">
                  <h4>Bachelor's Degree in Information Technology</h4>
                  <p className="institution">Kabarak University</p>
                  <p className="year">2023</p>
                </div>
                <div className="education-item">
                  <h4>Kenya Certificate of Secondary Education</h4>
                  <p className="institution">Mlimani School</p>
                  <p className="year">2018</p>
                </div>
              </div>
              <div className="certifications-card">
                <h3>Professional Certifications</h3>
                <div className="cert-list">
                  <div className="cert-item">
                    <span className="cert-dot"></span>
                    <div>
                      <p>Certified 3CX Engineer</p>
                      <small>3CX • 2026</small>
                    </div>
                  </div>
                  <div className="cert-item">
                    <span className="cert-dot"></span>
                    <div>
                      <p>CISCO CCNA 1-3 Certifications</p>
                      <small>Cisco • 2023</small>
                    </div>
                  </div>
                  <div className="cert-item">
                    <span className="cert-dot"></span>
                    <div>
                      <p>Network Defense & Security</p>
                      <small>Cisco Networking Academy • 2026</small>
                    </div>
                  </div>
                  <div className="cert-item">
                    <span className="cert-dot"></span>
                    <div>
                      <p>Data Analytics</p>
                      <small>ICT Authority • 2025</small>
                    </div>
                  </div>
                  <div className="cert-item">
                    <span className="cert-dot"></span>
                    <div>
                      <p>Foundational AI Training</p>
                      <small>ICT Authority • 2025</small>
                    </div>
                  </div>
                  <div className="cert-item">
                    <span className="cert-dot"></span>
                    <div>
                      <p>Building CHT Applications</p>
                      <small>Medic (CHT Academy) • 2023</small>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="section-title">Get In Touch</h2>
            <div className="contact-content">
              <div className="contact-info">
                <p className="contact-intro">
                  I'm always interested in hearing about new projects and opportunities. 
                  Whether you have a question or just want to say hi, feel free to reach out!
                </p>
                <div className="contact-details">
                  <div className="contact-item">
                    <FaEnvelope className="contact-icon" />
                    <div>
                      <h4>Email</h4>
                      <a href="mailto:kevinlangat008@gmail.com">kevinlangat008@gmail.com</a>
                    </div>
                  </div>
                  <div className="contact-item">
                    <FaPhone className="contact-icon" />
                    <div>
                      <h4>Phone</h4>
                      <a href="tel:+254707622457">+254 111 790 013</a>
                    </div>
                  </div>
                  <div className="contact-item">
                    <FaMapMarkerAlt className="contact-icon" />
                    <div>
                      <h4>Location</h4>
                      <p>Nairobi, Kenya</p>
                    </div>
                  </div>
                </div>
                <div className="contact-socials">
                  <a href="https://github.com/kipyegonk" target="_blank" rel="noopener noreferrer">
                    <FaGithub />
                  </a>
                  <a href="https://www.linkedin.com/in/kevin-kipyegon/" target="_blank" rel="noopener noreferrer">
                    <FaLinkedin />
                  </a>
                </div>
              </div>
              <div className="contact-form">
  <div className="form-disabled-notice">
    <p>📧 Contact form is currently in display mode</p>
    <p>Please use the email or phone details to reach out directly</p>
  </div>
  <form onSubmit={(e) => e.preventDefault()}>
    <div className="form-group">
      <input type="text" placeholder="Your Name" disabled />
    </div>
    <div className="form-group">
      <input type="email" placeholder="Your Email" disabled />
    </div>
    <div className="form-group">
      <input type="text" placeholder="Subject" disabled />
    </div>
    <div className="form-group">
      <textarea rows="6" placeholder="Your Message" disabled></textarea>
    </div>
    <button type="submit" className="btn btn-primary" disabled>
      Send Message
    </button>
  </form>
</div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
  <div className="container">
    <p>&copy; {currentYear} Kevin Kipyegon Langat. All rights reserved.</p>
    <p>Designed & Built with React</p>
  </div>
</footer>
    </div>
  );
}

// Skill Category Component
const SkillCategory = ({ icon, title, skills }) => (
  <motion.div 
    className="skill-category"
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5 }}
    whileHover={{ y: -5 }}
  >
    <div className="skill-header">
      <span className="skill-icon">{icon}</span>
      <h3>{title}</h3>
    </div>
    <div className="skill-list">
      {skills.map((skill, index) => (
        <div key={index} className="skill-item">
          {skill.icon && <span className="skill-item-icon">{skill.icon}</span>}
          <span className="skill-name">{skill.name}</span>
        </div>
      ))}
    </div>
  </motion.div>
);

// Experience Item Component
const ExperienceItem = ({ period, title, company, description, achievements }) => (
  <motion.div 
    className="timeline-item"
    initial={{ opacity: 0, x: -50 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6 }}
  >
    <div className="timeline-marker"></div>
    <div className="timeline-content">
      <span className="timeline-period">{period}</span>
      <h3>{title}</h3>
      <h4>{company}</h4>
      <p>{description}</p>
      <ul className="achievements">
        {achievements.map((achievement, index) => (
          <li key={index}>{achievement}</li>
        ))}
      </ul>
    </div>
  </motion.div>
);

// Project Card Component
const ProjectCard = ({ title, description, tech, achievements, link, demo }) => (
  <motion.div 
    className="project-card"
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5 }}
    whileHover={{ y: -10 }}
  >
    <h3>{title}</h3>
    <p className="project-description">{description}</p>
    <div className="project-tech">
      {tech.map((t, index) => (
        <span key={index} className="tech-tag">{t}</span>
      ))}
    </div>
    {achievements && (
      <div className="project-achievements">
        {achievements.map((achievement, index) => (
          <div key={index} className="achievement-item">
            <span className="check-icon">✓</span>
            <span>{achievement}</span>
          </div>
        ))}
      </div>
    )}
    {(demo || link) && (
      <div className="project-links">
        {demo && (
          <a href={demo} target="_blank" rel="noopener noreferrer" className="project-link">
            <FaExternalLinkAlt /> Live Demo
          </a>
        )}
        {link && (
          <a href={link} target="_blank" rel="noopener noreferrer" className="project-link">
            <FaGithub /> GitHub
          </a>
        )}
      </div>
    )}
  </motion.div>
);

export default App;
