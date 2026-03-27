import { Github, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

/**
 * Hero Section Component
 * Design: Cyberpunk Minimalism
 * - Asymmetric layout with name on left, tech stack icons on right
 * - Neon green text with glow effect on dark background
 * - Monospace typography for technical aesthetic
 * - GitHub link with hover animation
 */
export default function Hero() {
  const githubLink = "https://github.com/shreyas1331";
  const techStack = [
    { name: "React", icon: "⚛️" },
    { name: "TypeScript", icon: "TS" },
    { name: "Node.js", icon: "⬢" },
    { name: "PostgreSQL", icon: "🐘" },
    { name: "Docker", icon: "🐳" },
    { name: "Backstage", icon: "🎭" },
  ];

  return (
    <section
      className="relative min-h-screen flex items-center justify-between px-6 md:px-12 lg:px-20 overflow-hidden"
      style={{
        backgroundImage:
          "url('https://d2xsxph8kpxj0f.cloudfront.net/310519663483397410/KYz3xeqr88wgQtep5REnJn/hero-neon-grid-MXSM3WzUSVBZoyUmw3HMxj.webp')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Overlay for better text contrast */}
      <div className="absolute inset-0 bg-black/70 pointer-events-none" />

      {/* Content Container */}
      <div className="relative z-10 max-w-6xl mx-auto w-full flex flex-col md:flex-row justify-between items-center gap-12">
        {/* Left: Name and Description */}
        <div className="flex-1 animate-fade-in">
          <h1 className="text-6xl md:text-7xl font-mono font-bold mb-6 leading-tight">
            <span className="neon-text">Shreyas</span>
            <br />
            <span className="text-slate-300">Mahajan</span>
          </h1>

          <p className="text-lg md:text-xl text-slate-300 font-mono mb-8 max-w-md leading-relaxed">
            Full-stack developer crafting elegant solutions to complex problems.
            Passionate about open-source, clean code, and building products that
            matter.
          </p>

          {/* CTA Buttons */}
          <div className="flex gap-4 flex-wrap">
            <a
              href={githubLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-transparent border-2 border-neon-green text-neon-green font-mono font-semibold rounded hover:bg-neon-green hover:text-black transition-all duration-200 neon-hover"
            >
              <Github size={20} />
              GitHub
            </a>
            <a
              href="mailto:shreyasmahajan93@gmail.com"
              className="inline-flex items-center gap-2 px-6 py-3 bg-neon-green text-black font-mono font-semibold rounded hover:shadow-lg transition-all duration-200"
              style={{ boxShadow: "0 0 20px rgba(0, 255, 20, 0.5)" }}
            >
              Get in Touch
              <ExternalLink size={20} />
            </a>
          </div>
        </div>

        {/* Right: Tech Stack Grid */}
        <div className="flex-1 animate-fade-in-delay">
          <div className="grid grid-cols-2 gap-4 md:gap-6">
            {techStack.map((tech, index) => (
              <div
                key={tech.name}
                className="group relative p-6 bg-slate-900/50 backdrop-blur border border-slate-700 rounded hover:border-neon-green transition-all duration-300 hover:shadow-lg"
                style={{
                  animationDelay: `${index * 50}ms`,
                  animation: "fadeInUp 0.6s ease-out forwards",
                }}
              >
                <div className="text-4xl mb-3 group-hover:scale-110 transition-transform duration-300">
                  {tech.icon}
                </div>
                <p className="text-sm font-mono text-slate-400 group-hover:text-neon-green transition-colors duration-300">
                  {tech.name}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="text-neon-green font-mono text-sm">↓ Scroll to explore</div>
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

        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        .animate-fade-in {
          animation: fadeIn 0.8s ease-out;
        }

        .animate-fade-in-delay {
          animation: fadeIn 0.8s ease-out 0.2s both;
        }
      `}</style>
    </section>
  );
}
