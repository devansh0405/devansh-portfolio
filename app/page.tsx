'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Github, Linkedin, Mail, ArrowRight, ExternalLink } from 'lucide-react';

const Navbar = ({ activeSection }: { activeSection: string }) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-background/80 backdrop-blur-md border-b border-border shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        <button
          onClick={() => scrollToSection('hero')}
          className="text-xl font-bold text-foreground hover:text-accent transition-colors"
        >
          DS
        </button>

        <div className="hidden sm:flex gap-8">
          {['Home', 'About', 'Skills', 'Projects', 'Achievements', 'Contact'].map(
            (item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item.toLowerCase())}
                className={`text-sm font-medium transition-colors ${
                  activeSection === item.toLowerCase()
                    ? 'text-accent'
                    : 'text-foreground/70 hover:text-foreground'
                }`}
              >
                {item}
              </button>
            )
          )}
        </div>

        <a
          href="https://github.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-foreground/70 hover:text-accent transition-colors"
        >
          <Github size={20} />
        </a>
      </div>
    </nav>
  );
};

const HeroSection = () => {
  return (
    <section
      id="hero"
      className="min-h-screen pt-32 pb-20 px-4 sm:px-6 lg:px-8 flex items-center justify-center"
    >
      <div className="max-w-4xl mx-auto text-center space-y-8 animate-fade-in">
        <div>
          <h1 className="text-5xl sm:text-7xl font-bold text-foreground mb-4 tracking-tight">
            Devansh Sarda
          </h1>
          <p className="text-xl sm:text-2xl text-foreground/70 font-light">
            Computer Science Student <span className="text-accent">|</span> UI/UX Enthusiast{' '}
            <span className="text-accent">|</span> Full-Stack Developer
          </p>
        </div>

        <p className="text-lg text-foreground/60 max-w-2xl mx-auto leading-relaxed">
          Computer Science student at Sardar Patel Institute of Technology passionate about
          building user-centric digital products and full-stack applications.
        </p>

        <div className="flex gap-4 justify-center pt-8">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-accent-foreground rounded-lg font-medium hover:opacity-90 transition-opacity"
          >
            View Projects
            <ArrowRight size={18} />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-6 py-3 border border-accent text-accent rounded-lg font-medium hover:bg-accent/5 transition-colors"
          >
            Download Resume
          </a>
        </div>

        <div className="flex gap-6 justify-center pt-8">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-foreground/60 hover:text-accent transition-colors"
            aria-label="GitHub"
          >
            <Github size={24} />
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-foreground/60 hover:text-accent transition-colors"
            aria-label="LinkedIn"
          >
            <Linkedin size={24} />
          </a>
          <a
            href="mailto:sardadevansh05@gmail.com"
            className="text-foreground/60 hover:text-accent transition-colors"
            aria-label="Email"
          >
            <Mail size={24} />
          </a>
        </div>
      </div>
    </section>
  );
};

const AboutSection = () => {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-card">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold text-foreground mb-12">About Me</h2>
        <div className="space-y-6 text-lg text-foreground/70 leading-relaxed">
          <p>
            I'm a B.Tech Computer Science student with a minor in UI/UX design at Sardar Patel
            Institute of Technology. My passion lies in creating elegant solutions to real-world
            problems through technology.
          </p>
          <p>
            I'm deeply interested in full-stack development, UI/UX design, and AI-powered
            products. I believe in building user-centric digital experiences that are both
            beautiful and functional.
          </p>
          <p>
            Beyond code, I'm a FIDE Rated Chess Player and a Black Belt in Karate—disciplines
            that have taught me patience, strategy, and discipline. These experiences have shaped
            my approach to problem-solving and perseverance in my professional endeavors.
          </p>
        </div>
      </div>
    </section>
  );
};

const SkillsSection = () => {
  const skillCategories = [
    {
      name: 'Languages',
      skills: ['Java', 'Python', 'C/C++', 'SQL', 'JavaScript', 'HTML', 'CSS'],
    },
    {
      name: 'Frameworks & Technologies',
      skills: ['Node.js', 'Express.js', 'Next.js', 'MongoDB', 'REST APIs', 'Material UI'],
    },
    {
      name: 'Libraries',
      skills: ['React.js', 'Pandas', 'NumPy', 'Matplotlib'],
    },
    {
      name: 'Tools',
      skills: ['Git', 'GitHub', 'Vercel', 'VS Code', 'PyCharm', 'Wireshark'],
    },
  ];

  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold text-foreground mb-12">Skills</h2>
        <div className="grid sm:grid-cols-2 gap-8">
          {skillCategories.map((category) => (
            <div key={category.name} className="space-y-4">
              <h3 className="text-lg font-semibold text-foreground">{category.name}</h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 bg-muted text-foreground rounded-full text-sm font-medium hover:bg-accent hover:text-accent-foreground transition-colors cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ProjectCard = ({
  title,
  description,
  tech,
  slug,
}: {
  title: string;
  description: string;
  tech: string[];
  slug: string;
}) => {
  return (
    <Link href={`/projects/${slug}`}>
      <div className="group bg-card border border-border rounded-lg p-6 hover:border-accent transition-all hover:shadow-lg hover:-translate-y-1 duration-300 cursor-pointer">
        <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-accent transition-colors">
          {title}
        </h3>
        <p className="text-foreground/60 mb-4">{description}</p>
        <div className="flex flex-wrap gap-2 mb-4">
          {tech.map((t) => (
            <span key={t} className="px-2 py-1 bg-muted text-foreground/70 text-xs rounded">
              {t}
            </span>
          ))}
        </div>
        <div className="flex items-center gap-2 text-accent text-sm font-medium">
          View Details <ArrowRight size={16} />
        </div>
      </div>
    </Link>
  );
};

const ProjectsSection = () => {
  const projects = [
    {
      title: 'SP-GPT – AI Academic Assistant',
      description:
        'AI-powered academic platform helping students with study materials, YouTube recommendations, quizzes, and chatbot support.',
      tech: ['React', 'Node.js', 'Gemini API'],
      slug: 'sp-gpt',
    },
    {
      title: 'KeepMeFit Fitness Web App',
      description:
        'Designed and developed a fitness web app with activity tracking, workouts, challenges, and a functional community system.',
      tech: ['Figma', 'UI/UX'],
      slug: 'keepmefit-app',
    },
    {
      title: 'Food Delivery System (MERN)',
      description:
        'Full-stack food delivery platform with authentication, Stripe payments, and real-time order tracking.',
      tech: ['MongoDB', 'Express', 'React', 'Node.js'],
      slug: 'food-delivery-system',
    },
  ];

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 bg-card">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold text-foreground mb-12">Projects</h2>
        <div className="grid gap-6">
          {projects.map((project) => (
            <ProjectCard key={project.title} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
};

const AchievementsSection = () => {
  const achievements = [
    {
      title: 'Finance Head – IEEE AESS',
      description: 'Managed budgeting and financial operations for technical events.',
    },
    {
      title: 'FIDE Rated Chess Player',
      description: 'Competitive chess player with international rating.',
    },
    {
      title: 'Black Belt in Karate',
      description: 'Achieved black belt certification demonstrating discipline and dedication.',
    },
  ];

  return (
    <section id="achievements" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold text-foreground mb-12">Experience & Achievements</h2>
        <div className="space-y-6">
          {achievements.map((achievement) => (
            <div
              key={achievement.title}
              className="flex gap-4 p-4 border-l-2 border-accent pl-6 hover:bg-muted/50 transition-colors rounded"
            >
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-foreground mb-1">
                  {achievement.title}
                </h3>
                <p className="text-foreground/60">{achievement.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ContactSection = () => {
  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-card">
      <div className="max-w-4xl mx-auto text-center space-y-8">
        <div>
          <h2 className="text-4xl font-bold text-foreground mb-4">Get In Touch</h2>
          <p className="text-lg text-foreground/60">
            I'm always open to new opportunities and collaborations.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-8 py-8">
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-foreground">Email</h3>
            <a
              href="mailto:sardadevansh05@gmail.com"
              className="text-accent hover:underline text-lg font-medium"
            >
              sardadevansh05@gmail.com
            </a>
          </div>
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-foreground">Phone</h3>
            <a
              href="tel:+18169287770"
              className="text-accent hover:underline text-lg font-medium"
            >
              816-928-7770
            </a>
          </div>
        </div>

        <div className="flex gap-6 justify-center pt-8">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-foreground/60 hover:text-accent transition-colors"
          >
            <Github size={20} />
            GitHub
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-foreground/60 hover:text-accent transition-colors"
          >
            <Linkedin size={20} />
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="border-t border-border py-8 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-foreground/50 text-sm">© 2026 Devansh Sarda. All rights reserved.</p>
        <div className="flex gap-6">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-foreground/50 hover:text-accent transition-colors text-sm font-medium"
          >
            GitHub
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-foreground/50 hover:text-accent transition-colors text-sm font-medium"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
};

export default function Home() {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'about', 'skills', 'projects', 'achievements', 'contact'];
      const currentSection = sections.find((section) => {
        const element = document.getElementById(section);
        if (!element) return false;
        const rect = element.getBoundingClientRect();
        return rect.top <= 100 && rect.bottom >= 100;
      });

      if (currentSection) {
        setActiveSection(currentSection);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <main className="min-h-screen bg-background">
      <Navbar activeSection={activeSection} />
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <AchievementsSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
