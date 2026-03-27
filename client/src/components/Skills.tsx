/**
 * Skills Section Component
 * Design: Cyberpunk Minimalism
 * - Monospace table-like layout with proficiency indicators
 * - Neon green borders and hover effects
 * - Organized by category (Frontend, Backend, Tools, etc.)
 */

interface SkillCategory {
  name: string;
  skills: Array<{
    name: string;
    proficiency: number; // 1-5
  }>;
}

const skillCategories: SkillCategory[] = [
  {
    name: "Frontend",
    skills: [
      { name: "React", proficiency: 5 },
      { name: "Angular", proficiency: 4 },
      { name: "TypeScript", proficiency: 5 },
      { name: "Tailwind CSS", proficiency: 5 },
      { name: "Bootstrap", proficiency: 4 },
    ],
  },
  {
    name: "Backend",
    skills: [
      { name: "Node.js", proficiency: 5 },
      { name: "PostgreSQL", proficiency: 5 },
      { name: "MongoDB", proficiency: 4 },
      { name: "NestJS", proficiency: 4 },
      { name: "Express.js", proficiency: 5 },
    ],
  },
  {
    name: "DevOps & Tools",
    skills: [
      { name: "Docker", proficiency: 5 },
      { name: "Kubernetes", proficiency: 4 },
      { name: "GitHub Actions", proficiency: 5 },
      { name: "Git", proficiency: 5 },
      { name: "CI/CD Pipelines", proficiency: 4 },
    ],
  },
  {
    name: "Architecture",
    skills: [
      { name: "Microservices", proficiency: 4 },
      { name: "System Design", proficiency: 4 },
      { name: "REST APIs", proficiency: 5 },
      { name: "Real-time Systems", proficiency: 4 },
      { name: "Database Design", proficiency: 5 },
    ],
  },
];

export default function Skills() {
  const renderProficiency = (level: number) => {
    return (
      <div className="flex gap-1">
        {Array.from({ length: 5 }).map((_, i) => (
          <div
            key={i}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              i < level ? "bg-neon-green" : "bg-slate-700"
            }`}
            style={
              i < level
                ? { boxShadow: "0 0 8px rgba(0, 255, 20, 0.6)" }
                : {}
            }
          />
        ))}
      </div>
    );
  };

  return (
    <section className="py-20 px-6 md:px-12 lg:px-20 bg-black">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-mono font-bold mb-4">
            <span className="neon-text">Technical</span> Skills
          </h2>
          <div className="h-1 w-20 bg-neon-green" style={{ boxShadow: "0 0 10px rgba(0, 255, 20, 0.5)" }} />
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <div
              key={category.name}
              className="group animate-fade-in-up"
              style={{
                animationDelay: `${categoryIndex * 100}ms`,
                animation: "fadeInUp 0.6s ease-out forwards",
              }}
            >
              {/* Category Card */}
              <div className="border border-slate-700 rounded p-6 hover:border-neon-green transition-all duration-300 bg-slate-900/30 backdrop-blur">
                {/* Category Title */}
                <h3 className="text-xl font-mono font-bold text-neon-green mb-6 group-hover:text-white transition-colors duration-300">
                  {category.name}
                </h3>

                {/* Skills List */}
                <div className="space-y-4">
                  {category.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="flex items-center justify-between group/skill hover:translate-x-1 transition-transform duration-300"
                    >
                      <span className="text-slate-300 font-mono text-sm group-hover/skill:text-neon-green transition-colors duration-300">
                        {skill.name}
                      </span>
                      {renderProficiency(skill.proficiency)}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-16 p-6 border border-slate-700 rounded bg-slate-900/30 backdrop-blur hover:border-neon-green transition-all duration-300">
          <p className="text-slate-400 font-mono text-sm leading-relaxed">
            <span className="text-neon-green">→</span> Proficiency levels indicate depth of
            experience and practical expertise. I'm continuously learning and exploring new
            technologies to stay current with industry trends.
          </p>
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
