import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Blog from "@/components/Blog";
import Footer from "@/components/Footer";

/**
 * Home Page
 * Design: Cyberpunk Minimalism
 * - Full-page portfolio with all sections
 * - Dark theme with neon green accents
 * - Smooth scrolling and animations
 */
export default function Home() {
  return (
    <div className="min-h-screen bg-black text-slate-100 font-mono">
      <Hero />
      <Projects />
      <Skills />
      <Blog />
      <Footer />
    </div>
  );
}
