"use client";

import { useState } from "react";
import {
  ArrowDown, ArrowRight, ArrowUpRight, BriefcaseBusiness, Check,
  ClipboardList, FileText, GraduationCap, Languages, Mail, MapPin,
  Menu, Phone, ShieldCheck, Sparkles, Users, X, Database, BookOpen, Linkedin, MessageCircle,
} from "lucide-react";

const skills = [
  {
    title: "Backend & Process Operations",
    icon: ClipboardList,
    items: ["Non-Voice Process", "Backend Operations", "Data Entry", "Data Processing", "Email Support", "Process Coordination"],
  },
  {
    title: "Data & Documentation",
    icon: Database,
    items: ["Data Verification", "Data Validation", "Record Management", "Documentation", "Report Preparation", "Tracker Updates"],
  },
  {
    title: "Office & Digital Tools",
    icon: FileText,
    items: ["MS Excel", "MS Word", "Google Sheets", "MS Office", "Salesforce Reports", "Email & Mails"],
  },
  {
    title: "Professional Skills",
    icon: Users,
    items: ["Written Communication", "Attention to Detail", "Problem Solving", "Critical Thinking", "Teamwork", "Time Management", "Multitasking", "Content Moderation"],
  },
];

const experiences = [
  {
    role: "Non-Voice Process Executive",
    company: "Flipkart (Innovsource)",
    period: "Dates not specified",
    category: "BACKEND OPERATIONS",
    icon: BriefcaseBusiness,
    details: [
      "Handle process-related documentation and operational reports.",
      "Verify operational information and maintain accurate records.",
      "Coordinate with internal teams through email communication.",
      "Identify discrepancies, report issues, and update trackers.",
      "Maintain daily work records and follow standard operating procedures (SOPs).",
    ],
  },
  {
    role: "Learning & Development",
    company: "Futurz Staffing Solutions",
    period: "August 28 – October 27, 2025",
    category: "LEARNING & DEVELOPMENT",
    icon: Users,
    details: [
      "Assisted in coordinating employee training and development programs.",
      "Supported new employee induction and onboarding sessions.",
      "Prepared training materials, presentations, and learning documents.",
      "Maintained attendance, feedback, and training-completion records.",
      "Coordinated training schedules with employees and trainers.",
    ],
  },
  {
    role: "HR Intern",
    company: "NSL Textiles",
    period: "June 15 – August 16, 2024",
    category: "HUMAN RESOURCES",
    icon: BriefcaseBusiness,
    details: [
      "Assisted with day-to-day HR operations and administrative activities.",
      "Supported recruitment by screening resumes and coordinating interviews.",
      "Maintained employee records and updated HR documentation.",
      "Assisted with onboarding, joining formalities, and attendance management.",
      "Coordinated with employees and the HR team to support smooth operations.",
    ],
  },
];

const education = [
  {
    degree: "Master of Business Administration",
    specialization: "Human Resources Management",
    institution: "Acharya Nagarjuna University",
    year: "2025",
    score: "7.50",
  },
  {
    degree: "Bachelor of Arts",
    specialization: "English Literature",
    institution: "Andhra Christian College (ACC)",
    year: "2020 – 2023",
    score: "7.00",
  },
];

const email = "shaikamith888@gmail.com";
const phone = "7993263292";
const whatsapp = "https://wa.me/917993263292";
const linkedin = "https://www.linkedin.com/in/shaik-amith-460b42307/";

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);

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

  return (
    <main>
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <header className="site-header">
        <a href="#home" className="brand" onClick={closeMenu} aria-label="Shaik Amith home">
          <span className="brand-mark">SA<span>.</span></span>
          <span>SHAIK AMITH<small>PROFESSIONAL PORTFOLIO</small></span>
        </a>
        <button className="menu-toggle" aria-label={menuOpen ? "Close menu" : "Open menu"} onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav className={menuOpen ? "nav-links nav-open" : "nav-links"}>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#skills" onClick={closeMenu}>Skills</a>
          <a href="#experience" onClick={closeMenu}>Experience</a>
          <a href="#education" onClick={closeMenu}>Education</a>
          <a className="nav-contact" href="#contact" onClick={closeMenu}>Contact <ArrowUpRight size={15} /></a>
        </nav>
      </header>

      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <div className="availability"><span className="status-dot" /> OPEN TO SUITABLE OPPORTUNITIES</div>
          <p className="eyebrow"><Sparkles size={15} /> HELLO, I&apos;M SHAIK AMITH</p>
          <h1>Reliable work.<br />Accurate results.<br /><span className="gradient-text">Better operations.</span></h1>
          <p className="hero-description">
            MBA graduate focused on <strong>Non-Voice Process and Backend Operations</strong>, with skills in data entry, email communication, documentation, information verification, and report preparation.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#experience">Explore experience <ArrowRight size={17} /></a>
            <a className="button button-quiet" href="#contact">Get in touch <ArrowUpRight size={17} /></a>
          </div>
          <div className="hero-socials">
            <a href={`tel:${phone}`}><Phone size={16} /> {phone}</a>
            <a href={linkedin} target="_blank" rel="noreferrer"><Linkedin size={16} /> LinkedIn</a>
            <a href={whatsapp} target="_blank" rel="noreferrer"><MessageCircle size={16} /> WhatsApp</a>
            <a href="https://www.google.com/maps/search/?api=1&query=Hyderabad%2C%20India" target="_blank" rel="noreferrer"><MapPin size={16} /> Hyderabad, India</a>
            <button onClick={copyEmail}><Mail size={16} /> {copied ? "Email copied" : "Copy email"} {copied ? <Check size={12} /> : <ArrowUpRight size={12} />}</button>
          </div>
        </div>

        <div className="hero-visual" aria-label="Professional profile summary">
          <div className="profile-card">
            <div className="profile-card-top"><span className="profile-monogram">SA</span><span className="profile-status"><i /> OPEN TO WORK</span></div>
            <div className="profile-card-body">
              <p className="card-kicker">PROFESSIONAL PROFILE</p>
              <h2>Shaik Amith</h2>
              <p className="profile-role">Non-Voice Process Executive</p>
              <div className="profile-divider" />
              <div className="profile-detail"><span><GraduationCap size={16} /></span><div><small>QUALIFICATION</small><strong>MBA – Human Resources</strong></div></div>
              <div className="profile-detail"><span><MapPin size={16} /></span><div><small>LOCATION</small><strong>Hyderabad, India</strong></div></div>
              <div className="profile-detail"><span><ShieldCheck size={16} /></span><div><small>CORE STRENGTH</small><strong>Accuracy & process discipline</strong></div></div>
            </div>
            <div className="profile-card-bottom"><span className="tiny-pulse" /> Focused on quality, consistency & teamwork</div>
          </div>
          <div className="float-chip chip-one"><ClipboardList size={17} /> Process support</div>
          <div className="float-chip chip-two"><FileText size={17} /> Documentation</div>
          <div className="float-chip chip-three"><Check size={17} /> Data accuracy</div>
          <div className="hero-stat"><strong>MBA</strong><small>HUMAN RESOURCES</small></div>
        </div>
        <a className="scroll-cue" href="#about"><span /> SCROLL TO EXPLORE <ArrowDown size={13} /></a>
      </section>

      <section className="section-wrap section-block" id="about">
        <div className="section-kicker"><span>01</span> / ABOUT ME</div>
        <div className="about-grid">
          <h2>Focused on doing the details <span className="gradient-text">right.</span></h2>
          <div className="about-copy">
            <p>I am an MBA graduate in Human Resources Management with an academic background in English Literature. I am seeking opportunities in Non-Voice Process and Backend Operations.</p>
            <p>My experience includes HR administration, recruitment coordination, employee documentation, learning and development support, and operational process tasks. I value accuracy, clear written communication, teamwork, and following process guidelines.</p>
            <div className="about-facts">
              <div><span className="fact-icon"><ShieldCheck size={18} /></span><span><strong>Accuracy & attention to detail</strong><small>Careful data verification and record maintenance</small></span></div>
              <div><span className="fact-icon"><Users size={18} /></span><span><strong>Team-oriented approach</strong><small>Coordination, communication, and dependable support</small></span></div>
              <div><span className="fact-icon"><BookOpen size={18} /></span><span><strong>Quick learner</strong><small>Adaptable to new tools, tasks, and process guidelines</small></span></div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-wrap section-block" id="skills">
        <div className="section-kicker"><span>02</span> / CORE SKILLS</div>
        <div className="section-heading-row">
          <div><h2>Skills that support <span className="gradient-text">good operations.</span></h2><p>A practical mix of process support, data handling, office tools, and professional skills.</p></div>
          <ClipboardList className="heading-icon" size={34} />
        </div>
        <div className="skills-grid">
          {skills.map((group, i) => {
            const Icon = group.icon;
            return <article className="skill-card" key={group.title}>
              <div className="skill-card-top"><span className="skill-index">0{i + 1}</span><Icon size={20} className="skill-icon" /><span className="skill-line" /></div>
              <h3>{group.title}</h3>
              <div className="skill-tags">{group.items.map(item => <span key={item}>{item}</span>)}</div>
            </article>;
          })}
        </div>
      </section>

      <section className="section-wrap section-block experience-section" id="experience">
        <div className="section-kicker"><span>03</span> / WORK EXPERIENCE</div>
        <div className="section-heading-row"><div><h2>Experience & <span className="gradient-text">responsibilities.</span></h2><p>Professional experience across backend operations, learning and development, and HR support.</p></div></div>
        <div className="timeline">
          {experiences.map((item, i) => {
            const Icon = item.icon;
            return <article className="timeline-item" key={item.company}>
              <div className="timeline-marker"><Icon size={17} /></div>
              <div className="timeline-main">
                <div className="timeline-title-row">
                  <div><p className="timeline-category">{item.category}</p><h3>{item.role}</h3><p className="timeline-company">{item.company}</p></div>
                  <span className="timeline-period">{item.period}</span>
                </div>
                <ul className="timeline-details">{item.details.map(detail => <li key={detail}>{detail}</li>)}</ul>
              </div>
            </article>;
          })}
        </div>
      </section>

      <section className="section-wrap section-block education-section" id="education">
        <div className="section-kicker"><span>04</span> / EDUCATION & LANGUAGES</div>
        <div className="education-grid">
          <div>
            <div className="section-heading-row"><div><h2>Academic <span className="gradient-text">background.</span></h2><p>Education in human resources management and English literature.</p></div></div>
            <div className="education-list">
              {education.map(item => <article className="education-card" key={item.degree}>
                <div className="education-icon"><GraduationCap size={20} /></div>
                <div className="education-content"><span className="education-year">{item.year}</span><h3>{item.degree}</h3><p>{item.specialization}</p><small>{item.institution}</small></div>
                <span className="education-score">{item.score}</span>
              </article>)}
            </div>
          </div>
          <aside className="languages-card">
            <span className="language-icon"><Languages size={22} /></span>
            <p className="card-kicker">COMMUNICATION</p>
            <h3>Languages</h3>
            <div className="language-list"><span>English</span><span>Hindi</span><span>Urdu</span><span>Telugu</span></div>
            <div className="language-note">Able to communicate across multiple language contexts.</div>
          </aside>
        </div>
      </section>

      <section className="section-wrap resume-section" id="resume">
        <div className="resume-panel">
          <div className="resume-icon"><FileText size={26} /></div>
          <div><p className="eyebrow">MY RESUME</p><h2>Want the complete <span className="gradient-text">overview?</span></h2><p className="resume-copy">Download my resume for a concise overview of my education, experience, and skills.</p></div>
          <div className="resume-actions"><a className="button button-primary" href="/Shaik-Amith-Resume.pdf" download>Download resume <ArrowDown size={17} /></a></div>
        </div>
      </section>

      <section className="section-wrap section-block contact-section" id="contact">
        <div className="section-kicker"><span>05</span> / CONTACT</div>
        <div className="contact-grid">
          <div className="contact-intro"><h2>Let&apos;s connect about your <span className="gradient-text">next opportunity.</span></h2><p>I am interested in Non-Voice Process, Backend Operations, and related support roles. Feel free to reach out.</p>
            <a className="contact-method" href={`mailto:${email}`}><span className="contact-method-icon"><Mail size={19} /></span><span><small>EMAIL</small><strong>{email}</strong></span><ArrowUpRight size={17} /></a>
            <a className="contact-method" href={`tel:${phone}`}><span className="contact-method-icon"><Phone size={19} /></span><span><small>PHONE</small><strong>{phone}</strong></span><ArrowUpRight size={17} /></a>
            <a className="contact-method contact-whatsapp" href={whatsapp} target="_blank" rel="noreferrer"><span className="contact-method-icon"><MessageCircle size={19} /></span><span><small>WHATSAPP</small><strong>Chat with Shaik Amith</strong></span><ArrowUpRight size={17} /></a>
            <a className="contact-method contact-linkedin" href={linkedin} target="_blank" rel="noreferrer"><span className="contact-method-icon"><Linkedin size={19} /></span><span><small>LINKEDIN</small><strong>View LinkedIn profile</strong></span><ArrowUpRight size={17} /></a>
            <div className="location-line"><MapPin size={16} /> Hyderabad, India</div>
          </div>
          <div className="contact-note">
            <span className="contact-note-icon"><Mail size={22} /></span>
            <p className="card-kicker">GET IN TOUCH</p>
            <h3>Have a suitable role or an opportunity to discuss?</h3>
            <p>Send me an email and I&apos;ll be happy to connect.</p>
            <div className="contact-cta-row"><a className="button button-primary" href={`mailto:${email}?subject=${encodeURIComponent("Career opportunity")}`}>Email Shaik Amith <ArrowUpRight size={16} /></a><a className="button button-whatsapp" href={whatsapp} target="_blank" rel="noreferrer"><MessageCircle size={16} /> WhatsApp</a></div>
          </div>
        </div>
      </section>

      <footer className="site-footer section-wrap">
        <a href="#home" className="brand footer-brand"><span className="brand-mark">SA<span>.</span></span><span>SHAIK AMITH<small>PROFESSIONAL PORTFOLIO</small></span></a>
        <p>Designed with care · © {new Date().getFullYear()} Shaik Amith</p>
        <a className="back-top" href="#home">BACK TO TOP ↑</a>
      </footer>
    </main>
  );
}
