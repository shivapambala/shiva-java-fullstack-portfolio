import React from "react";
import { createRoot } from "react-dom/client";
import { Github, Linkedin, Mail, Phone, ArrowUpRight, Download, Code2, Database, BrainCircuit, Layers3, Menu, X, ExternalLink } from "lucide-react";
import "./style.css";

const skills = [
  { title: "Programming", icon: Code2, items: ["Core Java", "Java 21 / 17", "OOP", "JavaScript ES6", "SQL"] },
  { title: "Backend & APIs", icon: Layers3, items: ["Spring Boot 3", "Spring MVC", "Spring Security", "JWT & RBAC", "Spring Data JPA", "Hibernate", "REST APIs", "Microservices"] },
  { title: "Frontend", icon: Code2, items: ["React.js", "HTML5", "CSS3", "JavaScript", "Fetch API"] },
  { title: "Data & Cloud", icon: Database, items: ["MySQL", "Spring Cloud OpenFeign", "Netflix Eureka", "Maven", "Git"] },
  { title: "AI & Integration", icon: BrainCircuit, items: ["Spring AI", "OpenAI GPT-4o", "Spring Mail"] }
];

const projects = [
  {
    number: "01", name: "MedSync", type: "AI-POWERED HOSPITAL MANAGEMENT",
    description: "A full-stack hospital management platform for patient, doctor, staff and appointment workflows, enhanced with AI-generated personalized diet plans.",
    highlights: ["Integrated Spring AI with OpenAI GPT-4o for personalized diet plans", "Built REST APIs for registration, scheduling, diagnosis and medical records", "Implemented JWT authentication and role-based access control", "Connected microservices using OpenFeign and Netflix Eureka", "Added Markdown rendering, PDF export and appointment email notifications"],
    stack: ["Java 21", "Spring Boot", "Spring AI", "OpenAI GPT-4o", "React", "MySQL", "JWT", "Microservices"],
    github: "https://github.com/shivapambala"
  },
  {
    number: "02", name: "ShopEase", type: "FULL-STACK E-COMMERCE WEB APPLICATION",
    description: "An e-commerce application with product discovery, shopping cart, checkout, order tracking and an administration dashboard.",
    highlights: ["Designed REST APIs for users, products, categories, carts and orders", "Implemented CRUD operations with Spring Data JPA, Hibernate and MySQL", "Built product search, filtering, cart and checkout using JavaScript and Fetch API", "Created admin tools for products, customers, order statuses and statistics", "Integrated Spring Mail, centralized exception handling and input validation"],
    stack: ["Java 17", "Spring Boot 3", "Spring Data JPA", "Hibernate", "MySQL", "HTML", "CSS", "JavaScript"],
    github: "https://github.com/shivapambala"
  },
  {
    number: "03", name: "TaskFlow", type: "PROJECT & TEAM MANAGEMENT — INTERNSHIP",
    description: "A project management application built to support project planning, task collaboration and Agile/Scrum workflows.",
    highlights: ["Developed a full-stack application using Java, Spring Boot, React and MySQL", "Implemented Spring Security and JWT-based role authorization", "Built Kanban boards with drag-and-drop, task assignment and priority management", "Added filtering, sprint tracking and dashboards for workload and sprint velocity"],
    stack: ["Java", "Spring Boot", "React", "MySQL", "Spring Security", "JWT", "REST APIs"],
    github: "https://github.com/shivapambala"
  }
];

function App() {
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [active, setActive] = React.useState("home");
  React.useEffect(() => {
    const sections = ["home", "about", "skills", "experience", "projects", "education", "contact"];
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => { if (entry.isIntersecting) setActive(entry.target.id); });
    }, { rootMargin: "-35% 0px -55% 0px" });
    sections.forEach(id => { const el = document.getElementById(id); if (el) observer.observe(el); });
    return () => observer.disconnect();
  }, []);

  const nav = ["Home", "About", "Skills", "Experience", "Projects", "Education", "Contact"];
  const closeMenu = () => setMenuOpen(false);

  return <div className="app-shell">
    <div className="ambient ambient-one" /><div className="ambient ambient-two" />
    <header className="topbar">
      <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">SP</span><span>PAMBALA SHIVA<span className="brand-sub">JAVA FULL STACK DEVELOPER</span></span></a>
      <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X/> : <Menu/>}</button>
      <nav className={menuOpen ? "nav-links open" : "nav-links"}>
        {nav.map(item => <a key={item} className={active === item.toLowerCase() ? "active" : ""} href={`#${item.toLowerCase()}`} onClick={closeMenu}>{item}</a>)}
      </nav>
      <a className="top-cta" href="#contact">Let's connect <ArrowUpRight size={15}/></a>
    </header>

    <main>
      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <div className="availability"><span className="pulse-dot"/> OPEN TO ENTRY-LEVEL OPPORTUNITIES</div>
          <p className="eyebrow">HELLO, I'M</p>
          <h1>Pambala <span>Shiva.</span></h1>
          <h2>Java Full Stack <em>Developer</em></h2>
          <p className="hero-text">I build reliable, user-focused web applications — from responsive React interfaces to secure Java and Spring Boot backends, including AI-powered features.</p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#projects">Explore my work <ArrowUpRight size={17}/></a>
            <a className="btn btn-ghost" href="/Pambala_Shiva_Java_Full_Stack_Developer.pdf" download><Download size={16}/> Download resume</a>
          </div>
          <div className="social-row">
            <a href="https://github.com/shivapambala" target="_blank" rel="noreferrer"><Github size={17}/> GitHub</a>
            <a href="https://www.linkedin.com/in/shivapambala3" target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn</a>
            <a href="mailto:shivapambala3@gmail.com"><Mail size={17}/> Email</a>
          </div>
        </div>
        <div className="hero-visual" aria-label="Decorative interactive developer illustration">
          <div className="orbit orbit-a"/><div className="orbit orbit-b"/><div className="orbit orbit-c"/>
          <div className="core-card">
            <div className="window-dots"><i/><i/><i/><span>developer.java</span></div>
            <div className="code-lines">
              <p><b>public class</b> <strong>Developer</strong> {"{"}</p>
              <p className="indent"><b>String</b> role = <em>"Full Stack"</em>;</p>
              <p className="indent"><b>String</b> backend = <em>"Spring Boot"</em>;</p>
              <p className="indent"><b>String</b> frontend = <em>"React.js"</em>;</p>
              <p className="indent"><b>boolean</b> learning = <strong>true</strong>;</p>
              <p>{"}"}</p>
            </div>
            <div className="core-footer"><span className="live-dot"/> Building ideas into applications</div>
          </div>
          <div className="float-chip chip-java"><span>☕</span> Java</div>
          <div className="float-chip chip-react"><span>⚛</span> React</div>
          <div className="float-chip chip-ai"><BrainCircuit size={15}/> AI Integration</div>
          <div className="float-chip chip-sql"><Database size={15}/> MySQL</div>
        </div>
        <a className="scroll-cue" href="#about"><span/> SCROLL TO EXPLORE</a>
      </section>

      <section className="section-wrap section-block" id="about">
        <div className="section-heading"><p className="eyebrow">01 / ABOUT ME</p><h2>Turning ideas into <span>working software.</span></h2></div>
        <div className="about-grid">
          <div className="about-copy"><p>I'm an entry-level Java Full Stack Developer and 2025 Electronics and Communication Engineering graduate. I enjoy solving problems and building complete web experiences with clean APIs, thoughtful interfaces and dependable data handling.</p><p>My hands-on experience includes full-stack development during my internship at Amdox Technologies, along with projects in healthcare, e-commerce and team collaboration. I've also explored integrating generative AI into practical application workflows.</p><div className="about-tags"><span>Problem solving</span><span>Team collaboration</span><span>Continuous learning</span></div></div>
          <div className="stats-grid"><div className="stat-card"><strong>03</strong><span>Featured projects</span></div><div className="stat-card"><strong>2026</strong><span>Internship experience</span></div><div className="stat-card"><strong>Full Stack</strong><span>Development focus</span></div><div className="stat-card"><strong>AI + Web</strong><span>Areas explored</span></div></div>
        </div>
      </section>

      <section className="section-wrap section-block" id="skills">
        <div className="section-heading"><p className="eyebrow">02 / TECHNICAL TOOLKIT</p><h2>Tools I use to <span>build and ship.</span></h2><p className="section-intro">A practical mix of backend, frontend, database and integration technologies.</p></div>
        <div className="skills-grid">{skills.map(({title, icon: Icon, items}) => <article className="skill-card tilt-card" key={title}><div className="skill-icon"><Icon size={21}/></div><h3>{title}</h3><div className="skill-tags">{items.map(item => <span key={item}>{item}</span>)}</div></article>)}</div>
      </section>

      <section className="section-wrap section-block" id="experience">
        <div className="section-heading"><p className="eyebrow">03 / EXPERIENCE</p><h2>Learning by <span>building with a team.</span></h2></div>
        <article className="experience-card">
          <div className="experience-top"><div><p className="eyebrow">INTERNSHIP</p><h3>Full Stack Developer Intern</h3><p className="company">Amdox Technologies <span>· TaskFlow Project</span></p></div><div className="date-pill">FEB 2026 — JUN 2026</div></div>
          <p className="experience-desc">Contributed to a full-stack project management application supporting projects, tasks and team collaboration.</p>
          <ul className="clean-list"><li>Developed application features using Java, Spring Boot, React.js and MySQL.</li><li>Implemented secure authentication and role-based authorization using Spring Security and JWT.</li><li>Built interactive Kanban boards with drag-and-drop, task assignment, priority management, filtering and sprint tracking.</li><li>Created dashboards and reporting modules for project progress, task completion, team workload and sprint velocity.</li></ul>
          <div className="skill-tags">{["Java","Spring Boot","React.js","MySQL","Spring Data JPA","Spring Security","JWT","REST APIs"].map(x=><span key={x}>{x}</span>)}</div>
        </article>
      </section>

      <section className="section-wrap section-block" id="projects">
        <div className="section-heading"><p className="eyebrow">04 / SELECTED WORK</p><h2>Projects with <span>real-world purpose.</span></h2><p className="section-intro">A closer look at applications I've developed and the engineering behind them.</p></div>
        <div className="projects-list">{projects.map(project => <article className="project-card tilt-card" key={project.number}><div className="project-number">{project.number}</div><div className="project-main"><div className="project-title-row"><div><p className="eyebrow">{project.type}</p><h3>{project.name}</h3></div><a className="round-link" href={project.github} target="_blank" rel="noreferrer" aria-label={`GitHub for ${project.name}`}><Github size={19}/></a></div><p className="project-description">{project.description}</p><div className="project-details"><div><h4>WHAT I BUILT</h4><ul className="clean-list">{project.highlights.map(item=><li key={item}>{item}</li>)}</ul></div><div><h4>TECH STACK</h4><div className="skill-tags">{project.stack.map(x=><span key={x}>{x}</span>)}</div></div></div><a className="text-link" href={project.github} target="_blank" rel="noreferrer">View GitHub profile <ExternalLink size={14}/></a></div></article>)}</div>
        <p className="small-note">Project links currently point to your GitHub profile. Replace each with its exact repository URL when ready.</p>
      </section>

      <section className="section-wrap section-block" id="education">
        <div className="section-heading"><p className="eyebrow">05 / EDUCATION & CERTIFICATIONS</p><h2>The foundation behind <span>my work.</span></h2></div>
        <div className="education-grid"><article className="education-card"><p className="eyebrow">2021 — 2025</p><h3>B.Tech — Electronics and Communication Engineering</h3><p>Malla Reddy College of Engineering and Technology</p><span className="result-pill">CGPA: 7.06 / 10</span></article><article className="education-card"><p className="eyebrow">2019 — 2021</p><h3>Intermediate (10+2)</h3><p>TSWREIS JC Rajapet</p><span className="result-pill">Marks: 780 / 1000</span></article></div>
        <div className="cert-row"><div><p className="eyebrow">CERTIFICATIONS</p><h3>Learning beyond the classroom</h3></div><div className="cert-items"><span>Java Backend Developer Internship Certificate — Amdox Technologies (June 2026)</span><span>Infosys Springboard — Java Programming</span></div></div>
      </section>

      <section className="section-wrap contact-section" id="contact"><div className="contact-glow"/><p className="eyebrow">06 / CONTACT</p><h2>Have an opportunity<br/>or an idea? <span>Let's talk.</span></h2><p className="contact-text">I'm interested in entry-level Java Full Stack Developer opportunities where I can contribute, learn and grow with a team.</p><div className="contact-actions"><a className="btn btn-ghost" href="https://mail.google.com/mail/?view=cm&fs=1&to=shivapambala3@gmail.com" target="_blank" rel="noopener noreferrer"><Mail size={17} />Send me an email</a><a className="btn btn-ghost" href="tel:+919908225977"><Phone size={16}/> +91 99082 25977</a></div><div className="contact-social"><a href="https://github.com/shivapambala" target="_blank" rel="noreferrer"><Github/> GitHub</a><a href="https://www.linkedin.com/in/shivapambala3" target="_blank" rel="noreferrer"><Linkedin/> LinkedIn</a></div></section>
    </main>
    <footer className="footer"><a className="brand" href="#home"><span className="brand-mark">SP</span><span>PAMBALA SHIVA<span className="brand-sub">JAVA FULL STACK DEVELOPER</span></span></a><p>Designed & built with care · © {new Date().getFullYear()} Pambala Shiva</p><a href="#home" className="back-top">Back to top ↑</a></footer>
  </div>;
}

createRoot(document.getElementById("root")).render(<App/>);
