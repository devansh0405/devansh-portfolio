'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { Github, ExternalLink, ArrowLeft } from 'lucide-react';
import { getProjectBySlug } from '@/lib/projects';

const ProjectDetailPage = () => {
  const params = useParams();
  const slug = params.slug as string;
  const project = getProjectBySlug(slug);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold text-foreground">Project not found</h1>
          <p className="text-foreground/60">The project you&apos;re looking for doesn&apos;t exist.</p>
          <Link
            href="/#projects"
            className="inline-block px-6 py-2 bg-accent text-white rounded-lg hover:bg-accent/90 transition-colors"
          >
            Back to Projects
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation Bar */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-background/80 backdrop-blur-md border-b border-border shadow-sm'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <Link
            href="/#projects"
            className="flex items-center gap-2 text-foreground hover:text-accent transition-colors"
          >
            <ArrowLeft size={20} />
            <span className="text-sm font-medium">Back to Projects</span>
          </Link>
          <Link
            href="/"
            className="text-xl font-bold text-foreground hover:text-accent transition-colors"
          >
            DS
          </Link>
        </div>
      </nav>

      {/* Main Content */}
      <main className="pt-24 pb-20">
        {/* Hero Section */}
        <section className="px-4 sm:px-6 lg:px-8 py-12 border-b border-border">
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl sm:text-6xl font-bold text-foreground text-balance">
                {project.title}
              </h1>
              <p className="text-xl text-foreground/70 text-balance">{project.subtitle}</p>
            </div>

            {/* Tech Stack Pills */}
            <div className="flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="px-3 py-1 bg-accent/10 text-accent text-sm font-medium rounded-full border border-accent/20"
                >
                  {t}
                </span>
              ))}
            </div>

            {/* Project Preview Image */}
            {project.imageUrl && (
              <div className="rounded-lg overflow-hidden bg-muted border border-border h-96">
                <img
                  src={project.imageUrl}
                  alt={project.title}
                  className="w-full h-full object-cover"
                />
              </div>
            )}
            {!project.imageUrl && (
              <div className="rounded-lg overflow-hidden bg-muted border border-border h-96 flex items-center justify-center">
                <p className="text-foreground/40">Project Preview</p>
              </div>
            )}
          </div>
        </section>

        {/* Overview Section */}
        <section className="px-4 sm:px-6 lg:px-8 py-16 bg-card border-b border-border">
          <div className="max-w-4xl mx-auto space-y-6">
            <h2 className="text-3xl font-bold text-foreground">Overview</h2>
            <div className="space-y-4">
              {project.overview.map((paragraph, index) => (
                <p key={index} className="text-foreground/70 leading-relaxed text-lg">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="px-4 sm:px-6 lg:px-8 py-16 border-b border-border">
          <div className="max-w-4xl mx-auto space-y-8">
            <h2 className="text-3xl font-bold text-foreground">Key Features</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {project.features.map((feature, index) => (
                <div key={index} className="flex gap-4 p-4 bg-card rounded-lg border border-border hover:border-accent/50 transition-colors">
                  <div className="flex-shrink-0 w-2 h-2 bg-accent rounded-full mt-2" />
                  <p className="text-foreground/80">{feature}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Tech Stack Section */}
        <section className="px-4 sm:px-6 lg:px-8 py-16 bg-card border-b border-border">
          <div className="max-w-4xl mx-auto space-y-8">
            <h2 className="text-3xl font-bold text-foreground">Technologies Used</h2>
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
              {project.tech.map((technology) => (
                <div
                  key={technology}
                  className="p-4 bg-background rounded-lg border border-border text-center hover:border-accent/50 transition-colors"
                >
                  <p className="font-semibold text-foreground">{technology}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Screenshots Section */}
        <section className="px-4 sm:px-6 lg:px-8 py-16 border-b border-border">
          <div className="max-w-4xl mx-auto space-y-8">
            <h2 className="text-3xl font-bold text-foreground">Screenshots & Preview</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {[1, 2, 3, 4].map((num) => (
                <div
                  key={num}
                  className="rounded-lg overflow-hidden bg-muted border border-border h-64 flex items-center justify-center"
                >
                  <p className="text-foreground/40">Screenshot {num}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Challenges & Learnings Section */}
        <section className="px-4 sm:px-6 lg:px-8 py-16 bg-card border-b border-border">
          <div className="max-w-4xl mx-auto space-y-12">
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-foreground">Challenges & Solutions</h2>
              <div className="space-y-4">
                {project.challenges.map((challenge, index) => (
                  <div key={index} className="p-4 bg-background rounded-lg border border-border">
                    <p className="text-foreground/80">{challenge}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-foreground">Key Learnings</h2>
              <div className="space-y-4">
                {project.learnings.map((learning, index) => (
                  <div key={index} className="p-4 bg-background rounded-lg border border-border">
                    <p className="text-foreground/80">{learning}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Call to Action Section */}
        <section className="px-4 sm:px-6 lg:px-8 py-16 border-b border-border">
          <div className="max-w-4xl mx-auto space-y-8">
            <h2 className="text-3xl font-bold text-foreground">Explore the Project</h2>
            <div className="grid sm:grid-cols-2 gap-6">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-3 px-6 py-4 bg-accent text-white rounded-lg hover:bg-accent/90 transition-colors font-semibold"
                >
                  <ExternalLink size={20} />
                  View Live Project
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-3 px-6 py-4 border border-border bg-card hover:bg-muted rounded-lg transition-colors font-semibold text-foreground"
                >
                  <Github size={20} />
                  View GitHub
                </a>
              )}
            </div>
          </div>
        </section>

        {/* Back Button */}
        <section className="px-4 sm:px-6 lg:px-8 py-12">
          <div className="max-w-4xl mx-auto">
            <Link
              href="/#projects"
              className="inline-flex items-center gap-2 px-6 py-3 text-accent hover:text-accent/80 transition-colors font-medium"
            >
              <ArrowLeft size={20} />
              Back to All Projects
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
};

export default ProjectDetailPage;
