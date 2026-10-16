"use client";

import { useState } from "react";
import Image from "next/image";
import {
  ArrowDown, ArrowRight, ArrowUpRight, BriefcaseBusiness, Check,
  Code2, Database, Github, Linkedin, Mail, Menu, Monitor, Send,
  Sparkles, X, Layers3, Network, ChartNoAxesCombined, FileText,
} from "lucide-react";

const skills = [
  { title: "Frontend", items: ["React.js", "Next.js", "JavaScript (ES6+)", "TypeScript", "HTML5", "CSS3", "Redux", "Responsive UI"] },
  { title: "Backend", items: ["Node.js", "Express.js", "RESTful APIs", "API Integration"] },
  { title: "Databases", items: ["MongoDB", "PostgreSQL", "Oracle SQL", "PL/SQL", "Neo4j"] },
  { title: "Cloud, tools & delivery", items: ["Azure", "AWS Console", "Docker", "Databricks", "Git", "GitHub", "Bitbucket", "Postman", "Swagger", "JIRA", "Asana", "Testing"] },
];

const projects = [
  {
    number: "01",
    icon: Network,
    title: "APSCSCL",
    type: "PUBLIC SECTOR · SUPPLY CHAIN",
    description: "Andhra Pradesh State Civil Supplies Corporation Limited — application development spanning responsive frontend components, backend APIs, relational data, and Knowledge Graph functionality.",
    impact: "Worked across frontend, backend, and database layers; used Docker, Azure, and Git/GitHub for development and collaboration.",
    stack: ["Next.js", "React.js", "TypeScript", "Node.js", "PostgreSQL", "Neo4j", "Docker", "Azure"],
    color: "blue",
  },
  {
    number: "02",
    icon: ChartNoAxesCombined,
    title: "Tenetic",
    type: "SALES ENABLEMENT · DATA PLATFORM",
    description: "A sales-enablement and marketing platform using client data to support analytics, data rationalization, and targeted advertising use cases.",
    impact: "Developer on a 9-person team; worked with large datasets and client-specific reporting.",
    stack: ["React.js", "Node.js", "Express.js", "MongoDB"],
    color: "mint",
  },
  {
    number: "03",
    icon: Layers3,
    title: "Maybank Securities",
    type: "FINANCIAL SERVICES · TRADING",
    description: "Financial and trading application features spanning user-facing workflows, E-PIN modules, limit-change workflows, and REST API integration.",
    impact: "Developer on a 5-person team; supported UAT and production release activities.",
    stack: ["React.js", "Node.js", "Express.js", "MongoDB"],
    color: "violet",
  },
  {
    number: "04",
    icon: Database,
    title: "Lim & Tan Securities",
    type: "FINANCIAL SERVICES · DATABASE",
    description: "Trading application maintenance and enhancements, including order-cancellation functionality, batch jobs, and UI updates.",
    impact: "Worked across React UI features and Oracle SQL / PL/SQL requirements.",
    stack: ["React.js", "JavaScript", "Oracle SQL", "PL/SQL", "HTML", "CSS"],
    color: "blue",
  },
  {
    number: "05",
    icon: Network,
    title: "United Overseas Bank — uTrade SG",
    type: "BANKING · TRADING PLATFORM",
    description: "Application pages and workflows including Login, Logout, E-PIN, Notifications, Announcements, and Portfolio.",
    impact: "Developer on a 6-person team, contributing to frontend and backend functionality.",
    stack: ["React.js", "Node.js", "Express.js", "Oracle", "PL/SQL"],
    color: "mint",
  },
];

const experiences = [
  {
    role: "Application Developer — APSCSCL Project",
    company: "PeopleTech Technology Private Limited",
    period: "Jul 23, 2026 – Sep 4, 2026",
    details: "Developed responsive UI components and integrated frontend functionality using Next.js, React.js, TypeScript, and JavaScript. Developed Node.js backend services and REST APIs; worked with PostgreSQL and Neo4j for relational and graph-based data management, including Knowledge Graph functionality. Used Docker, Microsoft Azure, and Git/GitHub, and handled API integration, debugging, issue resolution, and end-to-end feature development across frontend, backend, and database layers."
  },
  {
    role: "Software Engineer II",
    company: "Photon",
    period: "Feb 2026 – Jun 2026",
    details: "Developed a marketing and sales-enabled web application using React.js, Next.js, Node.js, Express.js, MongoDB, Databricks, and AWS Console. Built responsive components, backend services, and REST APIs; worked with large client datasets and performed integration testing and debugging."
  },
  {
    role: "Junior Software Engineer",
    company: "Codetronix Software Solutions",
    period: "Mar 2022 – Nov 2024",
    details: "Developed stock-market trading web applications with React.js, Node.js, Express.js, MongoDB, and Oracle. Built responsive UI and APIs, implemented application modules, and supported testing, debugging, and production issue resolution."
  },
  {
    role: "System Engineer",
    company: "SKI Engineering Pvt. Ltd.",
    period: "Sep 2020 – Oct 2021",
    details: "Developed and maintained responsive web interfaces with HTML5, CSS3, and JavaScript; converted UI designs into cross-browser-compatible pages and improved usability, consistency, and frontend stability."
  },
];

const email = "vvprabhakars@gmail.com";
const github = "https://github.com/Prabhakar06021992";
const linkedin = "https://www.linkedin.com/in/veera-venkata-prabhakar-suvvari-71493b156/";


export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const closeMenu = () => setMenuOpen(false);
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };
  const submitContact = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio enquiry from ${form.name}`);
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`);
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
  };

  return (
    <main>
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <header className="site-header">
        <a href="#home" className="brand" onClick={closeMenu} aria-label="Prabhakar home">
          <span className="brand-mark">P<span>.</span></span>
          <span>PRABHAKAR <small>DEVELOPER PORTFOLIO</small></span>
        </a>
        <button className="menu-toggle" aria-label={menuOpen ? "Close menu" : "Open menu"} onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav className={menuOpen ? "nav-links nav-open" : "nav-links"}>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#skills" onClick={closeMenu}>Skills</a>
          <a href="#projects" onClick={closeMenu}>Projects</a>
          <a href="#experience" onClick={closeMenu}>Experience</a>
          <a className="nav-contact" href="#contact" onClick={closeMenu}>Let&apos;s talk <ArrowUpRight size={15} /></a>
        </nav>
      </header>

      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <div className="availability"><span className="status-dot" /> AVAILABLE FOR OPPORTUNITIES <span className="availability-divider">/</span> IMMEDIATE JOINER</div>
          <p className="eyebrow"><Sparkles size={15} /> HELLO, I&apos;M PRABHAKAR</p>
          <h1>I build digital<br />experiences that <span className="gradient-text">work.</span></h1>
          <p className="hero-description">Full-stack developer with <strong>4+ years of experience</strong>, building responsive web applications and data-driven platforms with React, Next.js, JavaScript, TypeScript, and Node.js.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">Explore my work <ArrowRight size={17} /></a>
            <a className="button button-quiet" href="#contact">Get in touch <ArrowUpRight size={17} /></a>
          </div>
          <div className="hero-socials">
            <a href={github} target="_blank" rel="noreferrer"><Github size={17} /> GitHub <ArrowUpRight size={12} /></a>
            <a href={linkedin} target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn <ArrowUpRight size={12} /></a>
            <a href="https://wa.me/918309245770?text=Hi%20Prabhakar%2C%20I%20saw%20your%20portfolio." target="_blank" rel="noreferrer"><Send size={18} /> WhatsApp <ArrowUpRight size={13} /></a>
            <button onClick={copyEmail}><Mail size={17} /> {copied ? "Email copied" : "Email"} {copied ? <Check size={12} /> : <ArrowUpRight size={12} />}</button>
          </div>
        </div>
        <div className="hero-visual" aria-label="Prabhakar profile photo and developer details">
          <div className="profile-photo-frame">
            <Image src="/prabhakar-profile.jpg" alt="Prabhakar Suvari" width={540} height={720} priority className="profile-photo" />
            <div className="profile-photo-caption"><span className="status-dot" /><span><strong>Prabhakar Suvari</strong><small>FULL-STACK DEVELOPER</small></span></div>
          </div>
          <div className="visual-orbit orbit-a" /><div className="visual-orbit orbit-b" />
          <div className="visual-card code-card">
            <div className="code-card-top"><span /><span /><span /><small>developer.tsx</small></div>
            <div className="code-lines">
              <p><span className="code-muted">01</span> <span className="code-purple">const</span> <span className="code-blue">developer</span> = {"{"}</p>
              <p><span className="code-muted">02</span> &nbsp; name: <span className="code-green">&quot;Prabhakar&quot;</span>,</p>
              <p><span className="code-muted">03</span> &nbsp; role: <span className="code-green">&quot;MERN Developer&quot;</span>,</p>
              <p><span className="code-muted">04</span> &nbsp; stack: [</p>
              <p><span className="code-muted">05</span> &nbsp;&nbsp; <span className="code-green">&quot;React&quot;</span>, <span className="code-green">&quot;Node.js&quot;</span></p>
              <p><span className="code-muted">06</span> &nbsp; ],</p>
              <p><span className="code-muted">07</span> &nbsp; status: <span className="code-green">&quot;Open to work&quot;</span></p>
              <p><span className="code-muted">08</span> {"}"};</p>
            </div>
            <div className="code-card-bottom"><span className="tiny-pulse" /> Ready to build something useful</div>
          </div>
          <div className="float-chip chip-react"><span className="react-symbol">✳</span> React.js</div>
          <div className="float-chip chip-ts"><Code2 size={17} /> TypeScript</div>
          <div className="float-chip chip-db"><Database size={17} /> Data-driven apps</div>
          <div className="hero-stat"><strong>4<span>+</span></strong><small>YEARS BUILDING</small></div>
        </div>
        <a className="scroll-cue" href="#about"><span /> SCROLL TO EXPLORE <ArrowDown size={13} /></a>
      </section>

      <section className="section-wrap about-section section-block" id="about">
        <div className="section-kicker"><span>01</span> / ABOUT ME</div>
        <div className="about-grid">
          <h2>Good software starts<br />with <span className="gradient-text">clear thinking.</span></h2>
          <div className="about-copy">
            <p>I&apos;m Prabhakar, a frontend and full-stack developer who enjoys turning requirements into practical, user-friendly web experiences.</p>
            <p>My core experience is in React.js and JavaScript, with hands-on work across Node.js, Express.js, MongoDB, SQL, PL/SQL, and Oracle. I also explore modern tools like Next.js, TypeScript, PostgreSQL, and Neo4j.</p>
            <div className="about-facts">
              <div><span className="fact-icon"><Monitor size={18} /></span><span><strong>Responsive by design</strong><small>Layouts for desktop, tablet & mobile</small></span></div>
              <div><span className="fact-icon"><BriefcaseBusiness size={18} /></span><span><strong>Job-ready mindset</strong><small>Open to suitable developer roles</small></span></div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-wrap section-block" id="skills">
        <div className="section-kicker"><span>02</span> / TOOLKIT</div>
        <div className="section-heading-row"><div><h2>Tools I work <span className="gradient-text">with.</span></h2><p>A practical toolkit for building, connecting, and shipping web applications.</p></div><Code2 className="heading-icon" size={34} /></div>
        <div className="skills-grid">
          {skills.map((group, i) => (
            <article className="skill-card" key={group.title}>
              <div className="skill-card-top"><span className="skill-index">0{i + 1}</span><span className="skill-line" /></div>
              <h3>{group.title}</h3>
              <div className="skill-tags">{group.items.map(item => <span key={item}>{item}</span>)}</div>
            </article>
          ))}
        </div>
      </section>

      <section className="section-wrap section-block projects-section" id="projects">
        <div className="section-kicker"><span>03</span> / SELECTED WORK</div>
        <div className="section-heading-row"><div><h2>Projects with a <span className="gradient-text">purpose.</span></h2><p>Selected public-sector, financial-services, and data-platform projects drawn from my professional experience.</p></div><span className="project-count">05 PROJECTS</span></div>
        <div className="projects-grid">
          {projects.map(project => {
            const Icon = project.icon;
            return <article className={`project-card ${project.color}`} key={project.number}>
              <div className="project-card-top"><span className="project-number">{project.number} / CASE STUDY</span><span className="project-icon"><Icon size={22} /></span></div>
              <p className="project-type">{project.type}</p>
              <h3>{project.title}</h3>
              <p className="project-description">{project.description}</p>
              <div className="project-impact"><span className="impact-dot" /> {project.impact}</div>
              <div className="project-stack">{project.stack.map(item => <span key={item}>{item}</span>)}</div>
            </article>;
          })}
        </div>
        <p className="project-note"><span>*</span> Project descriptions are based on my resume. Add only approved screenshots, public repository links, and verified outcomes before publishing.</p>
      </section>

      <section className="section-wrap section-block experience-section" id="experience">
        <div className="section-kicker"><span>04</span> / EXPERIENCE</div>
        <div className="section-heading-row"><div><h2>Experience & <span className="gradient-text">growth.</span></h2><p>Professional development, practical delivery, and continuous learning.</p></div></div>
        <div className="timeline">
          {experiences.map((item, i) => <article className="timeline-item" key={item.role}>
            <div className="timeline-marker">{i === 0 ? <BriefcaseBusiness size={17} /> : <Code2 size={17} />}</div>
            <div className="timeline-main"><div className="timeline-title-row"><div><h3>{item.role}</h3><p>{item.company}</p></div><span className="timeline-period">{item.period}</span></div><p className="timeline-details">{item.details}</p></div>
          </article>)}
        </div>
      </section>

      <section className="section-wrap section-block resume-section" id="resume">
        <div className="resume-panel">
          <div className="resume-icon"><FileText size={26} /></div>
          <div><p className="eyebrow">THE NEXT CHAPTER</p><h2>Let&apos;s make your next<br />hire a <span className="gradient-text">great one.</span></h2><p className="resume-copy">I&apos;m available for new opportunities. My experience includes financial/trading applications, sales enablement, responsive UI development, REST APIs, and database-driven systems.</p></div>
          <div className="resume-actions"><a className="button button-primary" href="/Prabhakar-Resume.pdf" download>Download resume <ArrowDown size={17} /></a><a className="resume-link" href={`mailto:${email}?subject=${encodeURIComponent("Developer opportunity")}`}>Discuss an opportunity <ArrowRight size={14} /></a></div>
        </div>
        <p className="resume-note">Resume PDF: download the attached resume from the project folder or add it to <code>public/Prabhakar-Resume.pdf</code> to enable a direct download link.</p>
      </section>

      <section className="section-wrap section-block contact-section" id="contact">
        <div className="section-kicker"><span>05</span> / CONTACT</div>
        <div className="contact-grid">
          <div className="contact-intro"><h2>Have a role in mind?<br /><span className="gradient-text">Let&apos;s talk.</span></h2><p>I&apos;m interested in frontend and full-stack developer opportunities. Send a note and let&apos;s start a conversation.</p>
            <a className="contact-email" href={`mailto:${email}`}><span className="contact-email-icon"><Mail size={19} /></span><span><small>EMAIL ME DIRECTLY</small><strong>{email}</strong></span><ArrowUpRight size={17} /></a>
            <div className="contact-socials"><a href="https://wa.me/918309245770?text=Hi%20Prabhakar%2C%20I%20saw%20your%20portfolio." target="_blank" rel="noreferrer"><Send size={18} /> WhatsApp <ArrowUpRight size={13} /></a><a href={github} target="_blank" rel="noreferrer"><Github size={18} /> GitHub <ArrowUpRight size={13} /></a><a href={linkedin} target="_blank" rel="noreferrer"><Linkedin size={18} /> LinkedIn <ArrowUpRight size={13} /></a></div>
          </div>
          <form className="contact-form" onSubmit={submitContact}>
            <label>Your name<input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Jane Smith" /></label>
            <label>Your email<input required type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="jane@company.com" /></label>
            <label>How can I help?<textarea required rows={4} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} placeholder="Tell me about the opportunity..." /></label>
            <button className="button button-primary form-submit" type="submit">Compose email <Send size={16} /></button>
            <p className="form-note">This opens your default email app with your message pre-filled.</p>
          </form>
        </div>
      </section>

      <footer className="site-footer section-wrap">
        <a href="#home" className="brand footer-brand"><span className="brand-mark">P<span>.</span></span><span>PRABHAKAR <small>BUILT WITH PURPOSE</small></span></a>
        <p>Designed & built with care · © {new Date().getFullYear()} Prabhakar Suvari</p>
        <a className="back-top" href="#home">BACK TO TOP ↑</a>
      </footer>
    </main>
  );
}
