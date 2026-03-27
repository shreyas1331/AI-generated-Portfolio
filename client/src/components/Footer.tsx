import { useState } from "react";
import { Mail, Github, Linkedin, Twitter, Download, Send } from "lucide-react";
import { toast } from "sonner";

/**
 * Footer Section Component
 * Design: Cyberpunk Minimalism
 * - Contact form with neon green input focus states
 * - Resume download button
 * - Social links with hover effects
 * - Monospace typography
 */

export default function Footer() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.message) {
      toast.error("Please fill in all fields");
      return;
    }

    setIsSubmitting(true);

    // Simulate form submission
    setTimeout(() => {
      toast.success("Message sent! I'll get back to you soon.");
      setFormData({ name: "", email: "", message: "" });
      setIsSubmitting(false);
    }, 1000);
  };

  const socialLinks = [
    {
      name: "GitHub",
      icon: Github,
      url: "https://github.com/shreyas1331",
      label: "github",
    },
    {
      name: "LinkedIn",
      icon: Linkedin,
      url: "https://www.linkedin.com/in/shreyas-mahajann/",
      label: "linkedin",
    },
    {
      name: "Email",
      icon: Mail,
      url: "mailto:shreyasmahajan93@gmail.com",
      label: "email",
    },
  ];

  return (
    <footer className="py-20 px-6 md:px-12 lg:px-20 bg-black border-t border-slate-700">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-mono font-bold mb-4">
            <span className="neon-text">Let's</span> Connect
          </h2>
          <div className="h-1 w-20 bg-neon-green" style={{ boxShadow: "0 0 10px rgba(0, 255, 20, 0.5)" }} />
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
          {/* Contact Form */}
          <div className="animate-fade-in-up" style={{ animation: "fadeInUp 0.6s ease-out" }}>
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Name Input */}
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-mono text-slate-300 mb-2"
                >
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-slate-900 border border-slate-700 text-slate-100 font-mono rounded focus:outline-none focus:border-neon-green focus:ring-2 focus:ring-neon-green/50 transition-all duration-300"
                  placeholder="Your name"
                />
              </div>

              {/* Email Input */}
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-mono text-slate-300 mb-2"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-slate-900 border border-slate-700 text-slate-100 font-mono rounded focus:outline-none focus:border-neon-green focus:ring-2 focus:ring-neon-green/50 transition-all duration-300"
                  placeholder="your.email@example.com"
                />
              </div>

              {/* Message Input */}
              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-mono text-slate-300 mb-2"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  className="w-full px-4 py-3 bg-slate-900 border border-slate-700 text-slate-100 font-mono rounded focus:outline-none focus:border-neon-green focus:ring-2 focus:ring-neon-green/50 transition-all duration-300 resize-none"
                  placeholder="Your message..."
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full px-6 py-3 bg-neon-green text-black font-mono font-semibold rounded hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 flex items-center justify-center gap-2"
                style={{
                  boxShadow: "0 0 20px rgba(0, 255, 20, 0.3)",
                }}
              >
                <Send size={18} />
                {isSubmitting ? "Sending..." : "Send Message"}
              </button>
            </form>
          </div>

          {/* Resume & Social */}
          <div className="flex flex-col justify-between animate-fade-in-up" style={{ animation: "fadeInUp 0.6s ease-out 0.1s both" }}>
            {/* Resume Download */}
            <div className="mb-8">
              <h3 className="text-lg font-mono font-bold text-slate-100 mb-4">
                Download Resume
              </h3>
              <a
                href="/resume.pdf"
                download
                className="inline-flex items-center gap-3 px-6 py-3 bg-transparent border-2 border-neon-green text-neon-green font-mono font-semibold rounded hover:bg-neon-green hover:text-black transition-all duration-300 group"
              >
                <Download
                  size={20}
                  className="group-hover:translate-y-1 transition-transform duration-300"
                />
                Resume (PDF)
              </a>
              <p className="text-sm text-slate-400 font-mono mt-3">
                Latest version: March 2026
              </p>
            </div>

            {/* Social Links */}
            <div>
              <h3 className="text-lg font-mono font-bold text-slate-100 mb-4">
                Follow
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {socialLinks.map((link) => {
                  const Icon = link.icon;
                  return (
                    <a
                      key={link.name}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-3 bg-slate-900 border border-slate-700 text-slate-300 font-mono text-sm rounded hover:border-neon-green hover:text-neon-green hover:bg-slate-900/50 transition-all duration-300 group"
                    >
                      <Icon
                        size={18}
                        className="group-hover:scale-110 transition-transform duration-300"
                      />
                      {link.name}
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-700 my-12" />

        {/* Bottom Info */}
        <div className="flex flex-col md:flex-row justify-between items-center text-sm font-mono text-slate-500">
          <p>© 2026 Shreyas Mahajan. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a
              href="/privacy"
              className="hover:text-neon-green transition-colors duration-300"
            >
              Privacy
            </a>
            <a
              href="/terms"
              className="hover:text-neon-green transition-colors duration-300"
            >
              Terms
            </a>
            <a
              href="/sitemap"
              className="hover:text-neon-green transition-colors duration-300"
            >
              Sitemap
            </a>
          </div>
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
    </footer>
  );
}
