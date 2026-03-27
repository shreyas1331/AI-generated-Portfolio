import { Github, ExternalLink } from "lucide-react";

/**
 * Projects Section Component
 * Design: Cyberpunk Minimalism
 * - Staggered grid layout with alternating left/right alignment
 * - Neon green borders and hover effects
 * - Live demo and repo links for each project
 * - Monospace typography
 */

interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  demoUrl: string;
  repoUrl: string;
  featured?: boolean;
}

const projects: Project[] = [
  {
    id: "1",
    title: "DevFlow Platform",
    description:
      "A collaborative development environment with real-time code synchronization, integrated terminal, and AI-powered code suggestions. Built with WebSockets for instant updates.",
    tags: ["React", "Node.js", "WebSocket", "PostgreSQL", "Redis"],
    demoUrl: "https://devflow.example.com",
    repoUrl: "https://github.com/marcuschen/devflow",
    featured: true,
  },
  {
    id: "2",
    title: "CloudSync",
    description:
      "End-to-end encrypted file synchronization service with automatic versioning and conflict resolution. Supports 100+ file formats with preview capabilities.",
    tags: ["TypeScript", "AWS S3", "Encryption", "React Native"],
    demoUrl: "https://cloudsync.example.com",
    repoUrl: "https://github.com/marcuschen/cloudsync",
  },
  {
    id: "3",
    title: "Analytics Dashboard",
    description:
      "Real-time analytics dashboard processing 1M+ events per day. Features custom visualizations, drill-down capabilities, and automated reporting.",
    tags: ["React", "D3.js", "Node.js", "TimescaleDB"],
    demoUrl: "https://analytics.example.com",
    repoUrl: "https://github.com/marcuschen/analytics-dashboard",
  },
  {
    id: "4",
    title: "Open Source CLI Tool",
    description:
      "A powerful command-line tool for managing microservices deployments. 2K+ GitHub stars with active community contributions.",
    tags: ["Go", "Docker", "Kubernetes", "CLI"],
    demoUrl: "https://github.com/marcuschen/deploy-cli",
    repoUrl: "https://github.com/marcuschen/deploy-cli",
  },
];

export default function Projects() {
  return (
    <section className="py-20 px-6 md:px-12 lg:px-20 bg-black">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-mono font-bold mb-4">
            <span className="neon-text">Featured</span> Projects
          </h2>
          <div className="h-1 w-20 bg-neon-green" style={{ boxShadow: "0 0 10px rgba(0, 255, 20, 0.5)" }} />
        </div>

        {/* Projects Grid */}
        <div className="space-y-12">
          {projects.map((project, index) => (
            <div
              key={project.id}
              className={`group relative animate-fade-in-up`}
              style={{
                animationDelay: `${index * 100}ms`,
                animation: "fadeInUp 0.6s ease-out forwards",
              }}
            >
              {/* Staggered Layout */}
              <div
                className={`flex flex-col ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                } gap-8 items-center`}
              >
                {/* Project Content */}
                <div className="flex-1">
                  <div className="border-l-2 border-neon-green pl-6 group-hover:pl-8 transition-all duration-300">
                    <h3 className="text-2xl md:text-3xl font-mono font-bold text-slate-100 mb-3 group-hover:text-neon-green transition-colors duration-300">
                      {project.title}
                    </h3>

                    <p className="text-slate-400 font-mono text-base leading-relaxed mb-4">
                      {project.description}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 bg-slate-900 text-neon-green text-xs font-mono border border-slate-700 rounded hover:border-neon-green transition-colors duration-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Links */}
                    <div className="flex gap-4">
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-neon-green font-mono font-semibold hover:text-white transition-colors duration-300 group/link"
                      >
                        Live Demo
                        <ExternalLink
                          size={16}
                          className="group-hover/link:translate-x-1 transition-transform duration-300"
                        />
                      </a>
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-slate-400 font-mono font-semibold hover:text-neon-green transition-colors duration-300 group/link"
                      >
                        Repository
                        <Github
                          size={16}
                          className="group-hover/link:translate-x-1 transition-transform duration-300"
                        />
                      </a>
                    </div>
                  </div>
                </div>

                {/* Project Visual Accent */}
                <div className="flex-1 relative h-64 md:h-72 rounded overflow-hidden border border-slate-700 group-hover:border-neon-green transition-all duration-300">
                  <div
                    className="absolute inset-0 bg-gradient-to-br from-neon-green/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{
                      backgroundImage: `url('https://d2xsxph8kpxj0f.cloudfront.net/310519663483397410/KYz3xeqr88wgQtep5REnJn/abstract-neon-accent-Xtp2oQCT9LDk9SLBUehF2R.webp')`,
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                    }}
                  />
                  <div className="absolute inset-0 bg-slate-900/80 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-6xl mb-4 group-hover:scale-110 transition-transform duration-300">
                        {["💻", "🚀", "📊", "⚙️"][index % 4]}
                      </div>
                      <p className="text-slate-400 font-mono text-sm">
                        {project.featured ? "Featured Project" : "Open Source"}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in-up {
          animation: fadeInUp 0.6s ease-out forwards;
        }
      `}</style>
    </section>
  );
}
