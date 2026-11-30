'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { ArrowDownRight, ArrowRight, ExternalLink, Github, Linkedin, Mail, Menu, X } from 'lucide-react'

const originalProjects = [
  {
    title: 'SP-GPT – AI Academic Assistant',
    description: 'AI-powered academic platform helping students with study materials, YouTube recommendations, quizzes, and chatbot support.',
    tech: ['React', 'Node.js', 'Gemini API'],
    slug: 'sp-gpt',
  },
  {
    title: 'KeepMeFit Fitness Web App',
    description: 'Designed and developed a fitness web app with activity tracking, workouts, challenges, and a functional community system.',
    tech: ['Figma', 'UI/UX'],
    slug: 'keepmefit-app',
  },
  {
    title: 'Food Delivery System (MERN)',
    description: 'Full-stack food delivery platform with authentication, Stripe payments, and real-time order tracking.',
    tech: ['MongoDB', 'Express', 'React', 'Node.js'],
    slug: 'food-delivery-system',
  },
]

const skillCategories = [
  { name: 'Languages', skills: ['Java', 'Python', 'C/C++', 'SQL', 'JavaScript', 'HTML', 'CSS'] },
  { name: 'Frameworks & Technologies', skills: ['Node.js', 'Express.js', 'Next.js', 'MongoDB', 'REST APIs', 'Material UI'] },
  { name: 'Libraries', skills: ['React.js', 'Pandas', 'NumPy', 'Matplotlib'] },
  { name: 'Tools', skills: ['Git', 'GitHub', 'Vercel', 'VS Code', 'PyCharm', 'Wireshark'] },
]

const achievements = [
  { title: 'Finance Head – IEEE AESS', description: 'Managed budgeting and financial operations for technical events.' },
  { title: 'FIDE Rated Chess Player', description: 'Competitive chess player with international rating.' },
  { title: 'Black Belt in Karate', description: 'Achieved black belt certification demonstrating discipline and dedication.' },
]

const navItems = ['Home', 'About', 'Skills', 'Projects', 'Achievements', 'Contact']

function Navigation({ activeSection }: { activeSection: string }) {
  const [isScrolled, setIsScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 32)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const goTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <header className={`site-header ${isScrolled ? 'is-scrolled' : ''}`}>
      <nav className="nav-shell" aria-label="Main navigation">
        <button className="wordmark" onClick={() => goTo('hero')} aria-label="Devansh Sarda, home">DS<span>.</span></button>
        <div className="desktop-nav">
          {navItems.map((item) => {
            const id = item === 'Home' ? 'hero' : item.toLowerCase()
            return <button key={item} onClick={() => goTo(id)} className={activeSection === id ? 'nav-link active' : 'nav-link'}>{item}</button>
          })}
        </div>
        <a className="nav-contact" href="mailto:sardadevansh05@gmail.com">Let&apos;s talk <ArrowRight size={15} /></a>
        <button className="mobile-menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={menuOpen}>
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>
      {menuOpen && <div className="mobile-nav">
        {navItems.map((item) => <button key={item} onClick={() => goTo(item === 'Home' ? 'hero' : item.toLowerCase())}>{item}</button>)}
      </div>}
    </header>
  )
}

function Hero() {
  return <section id="hero" className="hero-section">
    <div className="hero-inner">
      <div className="hero-eyebrow"><span className="availability-dot" />Computer Science · UI/UX · Full-stack</div>
      <h1>Devansh<br /><span>Sarda</span></h1>
      <p className="hero-role">Computer Science Student | UI/UX Enthusiast | Full-Stack Developer</p>
      <div className="hero-bottom">
        <p className="hero-intro">Computer Science student at Sardar Patel Institute of Technology passionate about building user-centric digital products and full-stack applications.</p>
        <div className="hero-actions">
          <a href="#projects" className="button button-dark">View Projects <ArrowDownRight size={17} /></a>
          <a href="#contact" className="button button-outline">Download Resume</a>
        </div>
      </div>
      <div className="hero-socials" aria-label="Social links">
        <a href="https://github.com" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Github size={19} /></a>
        <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Linkedin size={19} /></a>
        <a href="mailto:sardadevansh05@gmail.com" aria-label="Email"><Mail size={19} /></a>
      </div>
      <span className="hero-index">01 — PORTFOLIO</span>
    </div>
  </section>
}

function SectionHeading({ index, title, note }: { index: string; title: string; note?: string }) {
  return <div className="section-heading"><span className="section-index">{index}</span><h2>{title}</h2>{note && <p>{note}</p>}</div>
}

function About() {
  return <section id="about" className="content-section about-section">
    <div className="section-wrap">
      <SectionHeading index="01" title="About Me" />
      <div className="about-grid">
        <p className="about-lead">I&apos;m a B.Tech Computer Science student with a minor in UI/UX design at Sardar Patel Institute of Technology.</p>
        <div className="about-copy">
          <p>My passion lies in creating elegant solutions to real-world problems through technology.</p>
          <p>I&apos;m deeply interested in full-stack development, UI/UX design, and AI-powered products. I believe in building user-centric digital experiences that are both beautiful and functional.</p>
          <p>Beyond code, I&apos;m a FIDE Rated Chess Player and a Black Belt in Karate—disciplines that have taught me patience, strategy, and discipline. These experiences have shaped my approach to problem-solving and perseverance in my professional endeavors.</p>
        </div>
      </div>
    </div>
  </section>
}

function Skills() {
  return <section id="skills" className="content-section skills-section">
    <div className="section-wrap">
      <SectionHeading index="02" title="Skills" />
      <div className="skills-grid">{skillCategories.map((category, index) => <article className="skill-card" key={category.name}>
        <span className="skill-number">0{index + 1}</span><h3>{category.name}</h3>
        <div className="skill-list">{category.skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
      </article>)}</div>
    </div>
  </section>
}

function MoodleFeature() {
  return <article className="moodle-featured">
    <Link href="/projects/moodle-lms-redesign" className="moodle-visual-link" aria-label="Explore Moodle LMS UX/UI Redesign case study">
      <div className="moodle-visual"><img src="/projects/moodle-dashboard.png" alt="Screenshot of the deployed SPIT Moodle Autonomy 2.0 student dashboard" />
        <div className="visual-stamp"><span>FEATURED CASE STUDY</span><strong>Student life,<br />made clearer.</strong><ArrowDownRight size={22} /></div>
      </div>
    </Link>
    <div className="moodle-feature-copy">
      <div className="project-meta"><span>ACADEMIC GROUP PROJECT</span><span>GROUP 3</span></div>
      <div className="project-title-line"><h3>Moodle LMS <span>— UX/UI Redesign</span></h3><Link href="/projects/moodle-lms-redesign" aria-label="View Moodle case study"><ArrowRight size={22} /></Link></div>
      <p>From a cultural-probe study of students&apos; everyday Moodle experience to a high-fidelity design system and deployed frontend.</p>
      <div className="project-tags"><span>UI/UX Design</span><span>UX Research</span><span>Product Design</span></div>
      <div className="project-role">UI/UX Design and Research Contributor <span>·</span> Group 3</div>
      <div className="project-actions"><Link href="/projects/moodle-lms-redesign" className="text-action">View Case Study <ArrowRight size={15} /></Link><a href="https://moodle-lilac.vercel.app/" target="_blank" rel="noopener noreferrer" className="text-action">View Live Project <ExternalLink size={14} /></a></div>
    </div>
  </article>
}

function Projects() {
  return <section id="projects" className="content-section projects-section">
    <div className="section-wrap">
      <SectionHeading index="03" title="Projects" />
      <MoodleFeature />
      <div className="project-grid">{originalProjects.map((project, index) => <article className="project-card" key={project.slug}>
        <span className="project-card-index">0{index + 1} / 03</span>
        <h3>{project.title}</h3><p>{project.description}</p>
        <div className="project-tags">{project.tech.map((item) => <span key={item}>{item}</span>)}</div>
        <Link href={`/projects/${project.slug}`} className="text-action">View Details <ArrowRight size={15} /></Link>
      </article>)}</div>
    </div>
  </section>
}

function Achievements() {
  return <section id="achievements" className="content-section achievements-section">
    <div className="section-wrap">
      <SectionHeading index="04" title="Experience & Achievements" />
      <div className="achievement-list">{achievements.map((achievement, index) => <article className="achievement-row" key={achievement.title}>
        <span className="achievement-index">0{index + 1}</span><h3>{achievement.title}</h3><p>{achievement.description}</p><ArrowDownRight size={18} />
      </article>)}</div>
    </div>
  </section>
}

function Contact() {
  return <section id="contact" className="content-section contact-section">
    <div className="section-wrap">
      <SectionHeading index="05" title="Get In Touch" />
      <div className="contact-panel"><div><p className="contact-kicker">HAVE A PROJECT IN MIND?</p><h2>I&apos;m always open to new opportunities and collaborations.</h2></div>
        <div className="contact-details"><a href="mailto:sardadevansh05@gmail.com"><span>Email</span>sardadevansh05@gmail.com<ArrowRight size={16} /></a><a href="tel:+18169287770"><span>Phone</span>816-928-7770<ArrowRight size={16} /></a></div>
        <div className="contact-socials"><a href="https://github.com" target="_blank" rel="noopener noreferrer"><Github size={17} />GitHub</a><a href="https://linkedin.com" target="_blank" rel="noopener noreferrer"><Linkedin size={17} />LinkedIn</a></div>
      </div>
    </div>
  </section>
}

function Footer() {
  return <footer className="site-footer"><div className="section-wrap footer-inner"><p>© 2026 Devansh Sarda. All rights reserved.</p><div><a href="https://github.com" target="_blank" rel="noopener noreferrer">GitHub</a><a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">LinkedIn</a></div></div></footer>
}

export function PortfolioHome() {
  const [activeSection, setActiveSection] = useState('hero')

  useEffect(() => {
    const sections = ['hero', 'about', 'skills', 'projects', 'achievements', 'contact']
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
      if (visible) setActiveSection(visible.target.id)
    }, { rootMargin: '-15% 0px -70% 0px', threshold: [0, 0.25, 0.5, 0.75] })
    sections.forEach((id) => { const section = document.getElementById(id); if (section) observer.observe(section) })
    return () => observer.disconnect()
  }, [])

  return <main className="portfolio-shell"><Navigation activeSection={activeSection} /><Hero /><About /><Skills /><Projects /><Achievements /><Contact /><Footer /></main>
}
