/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight, Github, Linkedin, Mail, FileText, Moon, Sun } from "lucide-react";

const PROJECTS = [
  {
    id: "gotphoto",
    company: "GotPhoto",
    title: "New Online Shop",
    description: "Modernized a legacy platform, shipped a new shop experience, and significantly improved merchant adoption through guided workflows.",
    tags: ["B2B", "E-commerce", "Complex Flows"],
    link: "#"
  },
  {
    id: "mastr",
    company: "MaStR System",
    title: "UX Redesign",
    description: "Clarified complex regulatory statuses, reduced 'false completion' errors, and created a guided journey for energy market data entry.",
    tags: ["GovTech", "Systems Design", "Information Architecture"],
    link: "#"
  },
  {
    id: "marketplace",
    company: "Marketplace",
    title: "Growth & Retention",
    description: "Optimized the seller onboarding experience and introduced new discovery patterns to drive higher engagement in a niche marketplace.",
    tags: ["Growth", "UX Strategy", "Interaction Design"],
    link: "#"
  },
  {
    id: "foundations",
    company: "Design System",
    title: "Foundations & Scalability",
    description: "Established a robust component library and documentation site to bridge the gap between design and engineering teams.",
    tags: ["Systems", "Collaboration", "Documentation"],
    link: "#"
  }
];

export default function App() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  const toggleTheme = () => setIsDark(!isDark);

  return (
    <div className="min-h-screen font-sans">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 w-full z-50 px-6 py-8 md:px-12 flex justify-between items-center mix-blend-difference text-brand-bg">
        <a href="#" className="text-xl font-bold tracking-tighter">UA.</a>
        <div className="flex items-center gap-8">
          <div className="hidden md:flex gap-8 text-sm font-medium uppercase tracking-widest">
            <a href="#work" className="hover:opacity-50 transition-opacity">Work</a>
            <a href="#about" className="hover:opacity-50 transition-opacity">About</a>
            <a href="#contact" className="hover:opacity-50 transition-opacity">Contact</a>
          </div>
          <button 
            onClick={toggleTheme}
            className="p-2 hover:opacity-50 transition-opacity cursor-pointer"
            aria-label="Toggle theme"
          >
            <AnimatePresence mode="wait">
              {isDark ? (
                <motion.div
                  key="sun"
                  initial={{ opacity: 0, rotate: -90 }}
                  animate={{ opacity: 1, rotate: 0 }}
                  exit={{ opacity: 0, rotate: 90 }}
                  transition={{ duration: 0.2 }}
                >
                  <Sun size={20} />
                </motion.div>
              ) : (
                <motion.div
                  key="moon"
                  initial={{ opacity: 0, rotate: -90 }}
                  animate={{ opacity: 1, rotate: 0 }}
                  exit={{ opacity: 0, rotate: 90 }}
                  transition={{ duration: 0.2 }}
                >
                  <Moon size={20} />
                </motion.div>
              )}
            </AnimatePresence>
          </button>
        </div>
      </nav>

      <main className="px-6 md:px-12 pt-40 pb-24 max-w-7xl mx-auto">
        {/* Hero Section */}
        <section className="mb-40">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h1 className="text-6xl md:text-[10vw] font-bold tracking-tighter leading-[0.9] mb-12">
              Designing clarity in <br />
              <span className="italic font-serif font-normal">complex products.</span>
            </h1>
            <div className="max-w-2xl">
              <p className="text-xl md:text-2xl leading-relaxed text-brand-ink/80 mb-10">
                I’m Usama Azam, a Senior Product Designer at GotPhoto. I specialize in turning high-friction workflows into clear, guided user journeys that drive business impact.
              </p>
              <div className="flex flex-wrap gap-4">
                <a
                  href="#work"
                  className="px-8 py-4 bg-brand-ink text-brand-bg rounded-full font-medium hover:scale-105 transition-transform inline-flex items-center gap-2"
                >
                  View selected work
                </a>
                <a
                  href="#contact"
                  className="px-8 py-4 border border-brand-ink/20 rounded-full font-medium hover:bg-brand-ink/5 transition-colors inline-flex items-center gap-2"
                >
                  Contact
                </a>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Selected Work */}
        <section id="work" className="mb-40">
          <div className="flex justify-between items-end mb-16">
            <h2 className="text-sm uppercase tracking-[0.2em] font-bold text-brand-ink/40">Selected Work</h2>
            <span className="text-sm font-serif italic">2021 — 2024</span>
          </div>

          <div className="grid grid-cols-1 gap-0">
            {PROJECTS.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="case-study-card group cursor-pointer"
              >
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
                  <div className="md:col-span-4">
                    <span className="text-xs uppercase tracking-widest font-bold text-brand-ink/40 mb-2 block">
                      {project.company}
                    </span>
                    <h3 className="text-3xl md:text-4xl font-bold tracking-tight group-hover:translate-x-2 transition-transform duration-500 flex items-center gap-3">
                      {project.title}
                      <ArrowUpRight className="opacity-0 group-hover:opacity-100 transition-opacity" size={24} />
                    </h3>
                  </div>
                  <div className="md:col-span-5">
                    <p className="text-lg text-brand-ink/70 leading-relaxed">
                      {project.description}
                    </p>
                  </div>
                  <div className="md:col-span-3 flex flex-wrap gap-2 md:justify-end">
                    {project.tags.map(tag => (
                      <span key={tag} className="px-3 py-1 border border-brand-ink/10 rounded-full text-[10px] uppercase tracking-wider font-bold">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="mb-40 grid grid-cols-1 md:grid-cols-12 gap-12">
          <div className="md:col-span-4">
            <h2 className="text-sm uppercase tracking-[0.2em] font-bold text-brand-ink/40 mb-8">About</h2>
          </div>
          <div className="md:col-span-8">
            <p className="text-3xl md:text-4xl font-medium leading-tight mb-12 tracking-tight">
              I believe that complexity shouldn't be a barrier to usability. My approach combines deep product thinking with rigorous UX strategy to build systems that scale.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div>
                <h4 className="text-xs uppercase tracking-widest font-bold mb-6">Expertise</h4>
                <ul className="space-y-4 text-brand-ink/70">
                  <li className="flex items-center gap-3">
                    <div className="w-1.5 h-1.5 bg-brand-ink rounded-full" />
                    Simplifying complex flows
                  </li>
                  <li className="flex items-center gap-3">
                    <div className="w-1.5 h-1.5 bg-brand-ink rounded-full" />
                    Information architecture + interaction design
                  </li>
                  <li className="flex items-center gap-3">
                    <div className="w-1.5 h-1.5 bg-brand-ink rounded-full" />
                    Prototyping and testing
                  </li>
                  <li className="flex items-center gap-3">
                    <div className="w-1.5 h-1.5 bg-brand-ink rounded-full" />
                    Partnering with PM/Engineering
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="text-xs uppercase tracking-widest font-bold mb-6">Personal</h4>
                <p className="text-brand-ink/70 leading-relaxed">
                  When I'm not pushing pixels, you'll find me at the gym training for my next marathon, cycling through the city, or on the squash court. I'm a firm believer that physical discipline fuels creative focus.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="mb-24 py-24 border-t border-brand-ink/10 text-center">
          <h2 className="text-4xl md:text-6xl font-bold tracking-tighter mb-8">Let's build something <br />meaningful together.</h2>
          <p className="text-xl text-brand-ink/60 mb-12">Currently open to Senior/Lead Product Designer roles.</p>
          <div className="flex justify-center gap-8">
            <a href="mailto:hello@usamaazam.com" className="group flex flex-col items-center gap-2">
              <div className="w-14 h-14 rounded-full border border-brand-ink/10 flex items-center justify-center group-hover:bg-brand-ink group-hover:text-brand-bg transition-all">
                <Mail size={20} />
              </div>
              <span className="text-[10px] uppercase tracking-widest font-bold">Email</span>
            </a>
            <a href="#" className="group flex flex-col items-center gap-2">
              <div className="w-14 h-14 rounded-full border border-brand-ink/10 flex items-center justify-center group-hover:bg-brand-ink group-hover:text-brand-bg transition-all">
                <Linkedin size={20} />
              </div>
              <span className="text-[10px] uppercase tracking-widest font-bold">LinkedIn</span>
            </a>
            <a href="#" className="group flex flex-col items-center gap-2">
              <div className="w-14 h-14 rounded-full border border-brand-ink/10 flex items-center justify-center group-hover:bg-brand-ink group-hover:text-brand-bg transition-all">
                <FileText size={20} />
              </div>
              <span className="text-[10px] uppercase tracking-widest font-bold">Resume</span>
            </a>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="px-6 md:px-12 py-12 border-t border-brand-ink/5 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] uppercase tracking-[0.2em] font-bold text-brand-ink/40">
        <div>© 2024 Usama Azam — Made with focus</div>
        <div className="flex gap-8">
          <a href="#" className="hover:text-brand-ink transition-colors">Legal</a>
          <a href="#" className="hover:text-brand-ink transition-colors">Privacy</a>
        </div>
      </footer>
    </div>
  );
}
