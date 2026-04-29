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
          <p className="text-foreground/60">
            The project you&apos;re looking for doesn&apos;t exist.
          </p>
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
      
      {/* Navigation */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-background/80 backdrop-blur-md border-b border-border shadow-sm'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link
            href="/#projects"
            className="flex items-center gap-2 text-foreground hover:text-accent transition-colors"
          >
            <ArrowLeft size={20} />
            <span className="text-sm font-medium">Back to Projects</span>
          </Link>

          <Link href="/" className="text-xl font-bold text-foreground hover:text-accent">
            DS
          </Link>
        </div>
      </nav>

      {/* Main */}
      <main className="pt-24 pb-20">

        {/* Hero */}
        <section className="px-4 py-12 border-b border-border">
          <div className="max-w-4xl mx-auto space-y-8">

            <div>
              <h1 className="text-5xl font-bold text-foreground">
                {project.title}
              </h1>
              <p className="text-xl text-foreground/70 mt-2">
                {project.subtitle}
              </p>
            </div>

            {/* Tech */}
            <div className="flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="px-3 py-1 bg-accent/10 text-accent text-sm rounded-full"
                >
                  {t}
                </span>
              ))}
            </div>

            {/* Hero Image (single main image) */}
            <div className="rounded-lg overflow-hidden border h-96">
              <img
                src={project.imageUrl || project.screenshots?.[0]}
                alt={project.title}
                className="w-full h-full object-cover"
              />
            </div>

          </div>
        </section>

        {/* Overview */}
        <section className="px-4 py-16 bg-card border-b border-border">
          <div className="max-w-4xl mx-auto space-y-6">
            <h2 className="text-3xl font-bold">Overview</h2>

            {project.overview.map((p, i) => (
              <p key={i} className="text-foreground/70 text-lg leading-relaxed">
                {p}
              </p>
            ))}
          </div>
        </section>

        {/* Features */}
        <section className="px-4 py-16 border-b border-border">
          <div className="max-w-4xl mx-auto space-y-8">
            <h2 className="text-3xl font-bold">Key Features</h2>

            <div className="grid sm:grid-cols-2 gap-4">
              {project.features.map((f, i) => (
                <div key={i} className="p-4 border rounded-lg">
                  {f}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Tech Stack */}
        <section className="px-4 py-16 bg-card border-b border-border">
          <div className="max-w-4xl mx-auto space-y-8">
            <h2 className="text-3xl font-bold">Technologies Used</h2>

            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
              {project.tech.map((tech) => (
                <div key={tech} className="p-4 border rounded-lg text-center">
                  {tech}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Screenshots (remaining 4) */}
        <section className="px-4 py-16 border-b border-border">
          <div className="max-w-4xl mx-auto space-y-8">
            <h2 className="text-3xl font-bold">Screenshots & Preview</h2>

            {project.screenshots && project.screenshots.length > 1 && (
              <div className="grid grid-cols-2 gap-6">
                {project.screenshots.slice(1).map((img, index) => (
                  <div
                    key={index}
                    className="rounded-lg overflow-hidden border h-56"
                  >
                    <img
                      src={img}
                      alt={`Screenshot ${index + 2}`}
                      className="w-full h-full object-cover hover:scale-105 transition"
                    />
                  </div>
                ))}
              </div>
            )}

            {!project.screenshots && (
              <div className="text-foreground/40">No screenshots available</div>
            )}
          </div>
        </section>

        {/* Challenges & Learnings */}
        <section className="px-4 py-16 bg-card border-b border-border">
          <div className="max-w-4xl mx-auto space-y-10">

            <div>
              <h2 className="text-3xl font-bold mb-4">Challenges</h2>
              {project.challenges.map((c, i) => (
                <div key={i} className="p-4 border rounded-lg mb-2">
                  {c}
                </div>
              ))}
            </div>

            <div>
              <h2 className="text-3xl font-bold mb-4">Learnings</h2>
              {project.learnings.map((l, i) => (
                <div key={i} className="p-4 border rounded-lg mb-2">
                  {l}
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* CTA */}
        <section className="px-4 py-16 border-b border-border">
          <div className="max-w-4xl mx-auto grid sm:grid-cols-2 gap-6">

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                className="flex items-center justify-center gap-2 px-6 py-4 bg-accent text-white rounded-lg"
              >
                <ExternalLink size={18} />
                Live Project
              </a>
            )}

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                className="flex items-center justify-center gap-2 px-6 py-4 border rounded-lg"
              >
                <Github size={18} />
                GitHub
              </a>
            )}

          </div>
        </section>

      </main>
    </div>
  );
};

export default ProjectDetailPage;