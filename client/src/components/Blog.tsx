import { Calendar, ArrowRight } from "lucide-react";

/**
 * Blog Section Component
 * Design: Cyberpunk Minimalism
 * - Minimal card list with left-aligned titles
 * - Neon green underlines and hover effects
 * - Technical articles with metadata
 * - Monospace typography
 */

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  tags: string[];
  slug: string;
  url: string;
}

const blogPosts: BlogPost[] = [
  {
    id: "1",
    title: "From Legacy Chaos to Snowflake Simplicity: Understanding the Data Landscape Evolution",
    excerpt:
      "Explore how modern data platforms like Snowflake are revolutionizing the way organizations handle data, moving away from legacy systems to cloud-native solutions.",
    date: "July 2025",
    readTime: "8 min read",
    tags: ["Snowflake", "Data Engineering", "Cloud"],
    slug: "legacy-chaos-snowflake-simplicity",
    url: "https://medium.com/@shreyasmahajan93/from-legacy-chaos-to-snowflake-simplicity-understanding-the-data-landscape-evolution-fb3bb5b43342",
  },
  {
    id: "2",
    title: "Snowflake's Three-Layer Architecture: Breaking Down the Components",
    excerpt:
      "Deep dive into Snowflake's architecture, understanding the storage, compute, and cloud services layers that make it a powerful data platform.",
    date: "July 2025",
    readTime: "10 min read",
    tags: ["Snowflake", "Architecture", "Data Warehouse"],
    slug: "snowflake-three-layer-architecture",
    url: "https://medium.com/@shreyasmahajan93/snowflakes-three-layer-architecture-breaking-down-the-components-64017c7334ae",
  },
  {
    id: "3",
    title: "Snowflake Data Loading Approaches: Bulk vs Continuous - The Theory Behind the Choice",
    excerpt:
      "Understand the differences between bulk and continuous data loading strategies in Snowflake, and learn how to choose the right approach for your use case.",
    date: "July 2025",
    readTime: "12 min read",
    tags: ["Snowflake", "Data Loading", "ETL"],
    slug: "snowflake-data-loading-approaches",
    url: "https://medium.com/@shreyasmahajan93/snowflake-data-loading-approaches-bulk-vs-continuous-the-theory-behind-the-choice-362c8f15a951",
  },
  {
    id: "4",
    title: "Snowpipe Architecture: How Snowflake's Serverless Ingestion Really Works",
    excerpt:
      "Learn about Snowpipe, Snowflake's serverless data ingestion service, and how it enables continuous, automated data loading with minimal overhead.",
    date: "July 2025",
    readTime: "11 min read",
    tags: ["Snowflake", "Snowpipe", "Data Ingestion"],
    slug: "snowpipe-architecture-serverless-ingestion",
    url: "https://medium.com/@shreyasmahajan93/snowpipe-architecture-how-snowflakes-serverless-ingestion-really-works-498f12cc0f44",
  },
  {
    id: "5",
    title: "Why You Should Choose n8n Over Zapier for Workflow Automation",
    excerpt:
      "Compare n8n and Zapier for workflow automation, exploring the advantages of open-source solutions and self-hosted flexibility for enterprise automation needs.",
    date: "July 2025",
    readTime: "9 min read",
    tags: ["Automation", "n8n", "Workflow"],
    slug: "n8n-vs-zapier-workflow-automation",
    url: "https://medium.com/@shreyasmahajan93/why-you-should-choose-n8n-over-zapier-for-workflow-automation-4069fb2d6f12",
  },
];

export default function Blog() {
  return (
    <section className="py-20 px-6 md:px-12 lg:px-20 bg-black">
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-mono font-bold mb-4">
            <span className="neon-text">Technical</span> Writing
          </h2>
          <div className="h-1 w-20 bg-neon-green" style={{ boxShadow: "0 0 10px rgba(59, 130, 246, 0.5)" }} />
        </div>

        {/* Blog Posts List */}
        <div className="space-y-8">
          {blogPosts.map((post, index) => (
            <article
              key={post.id}
              className="group animate-fade-in-up cursor-pointer"
              style={{
                animationDelay: `${index * 100}ms`,
                animation: "fadeInUp 0.6s ease-out forwards",
              }}
            >
              {/* Post Card */}
              <div className="pb-8 border-b border-slate-700 hover:border-neon-green transition-all duration-300 group-hover:pl-4">
                {/* Title with Underline */}
                <h3 className="text-2xl md:text-3xl font-mono font-bold text-slate-100 mb-3 group-hover:text-neon-green transition-colors duration-300">
                  <a
                    href={post.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative inline-block"
                  >
                    {post.title}
                    <span className="absolute bottom-0 left-0 w-0 h-1 bg-neon-green group-hover:w-full transition-all duration-300"
                      style={{ boxShadow: "0 0 8px rgba(59, 130, 246, 0.6)" }}
                    />
                  </a>
                </h3>

                {/* Excerpt */}
                <p className="text-slate-400 font-mono text-base leading-relaxed mb-4">
                  {post.excerpt}
                </p>

                {/* Metadata */}
                <div className="flex flex-wrap items-center gap-4 mb-4 text-sm font-mono text-slate-500">
                  <div className="flex items-center gap-2">
                    <Calendar size={16} className="text-neon-green" />
                    {post.date}
                  </div>
                  <div className="text-neon-green">•</div>
                  <div>{post.readTime}</div>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 text-xs font-mono text-slate-400 border border-slate-700 rounded hover:border-neon-green hover:text-neon-green transition-all duration-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Read More Link */}
                <a
                  href={post.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-neon-green font-mono font-semibold group-hover/link:gap-3 transition-all duration-300"
                >
                  Read on Medium
                  <ArrowRight
                    size={16}
                    className="group-hover/link:translate-x-1 transition-transform duration-300"
                  />
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* View All Posts Link */}
        <div className="mt-12 text-center">
          <a
            href="https://medium.com/@shreyasmahajan93"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 border-2 border-neon-green text-neon-green font-mono font-semibold rounded hover:bg-neon-green hover:text-black transition-all duration-300"
          >
            View All Articles
            <ArrowRight size={20} />
          </a>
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
