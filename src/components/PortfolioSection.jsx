import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, X, Sparkles } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';

export default function PortfolioSection({ onSelectService }) {
  const [activeProject, setActiveProject] = useState(null);

  return (
    <section id="portfolio" className="pt-16 pb-12 sm:pt-20 sm:pb-14 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Row */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-red-600">
              MY PORTFOLIO
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Featured Projects
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-500 max-w-xl">
              A curated selection of recent work across social media growth, conversion
              web design, performance ads, and brand identity systems.
            </p>
          </div>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 text-sm font-semibold text-red-600 hover:text-red-700 transition-colors shrink-0 group"
          >
            Start a Project
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </a>
        </div>

        {/* 4-Column Responsive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PROJECTS.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              whileHover={{ y: -6 }}
              onClick={() => setActiveProject(project)}
              className="group cursor-pointer bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-[0_12px_36px_-14px_rgba(15,23,42,0.1)] hover:shadow-[0_22px_45px_-14px_rgba(220,38,38,0.18)] transition-all duration-300 flex flex-col"
            >
              {/* Thumbnail */}
              <div className="relative aspect-[16/10] bg-slate-100 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-slate-950/75 backdrop-blur-sm text-[11px] font-semibold text-white">
                  {project.metrics}
                </span>
              </div>

              {/* Card Body */}
              <div className="p-5 flex items-center justify-between gap-3 flex-1">
                <div>
                  <h3 className="text-base font-bold text-slate-900 group-hover:text-red-600 transition-colors">
                    {project.title}
                  </h3>
                  <p className="mt-0.5 text-xs font-medium text-slate-500">
                    {project.category}
                  </p>
                </div>
                <span
                  className="w-8 h-8 rounded-full bg-red-50 text-red-600 flex items-center justify-center shrink-0 group-hover:bg-red-600 group-hover:text-white transition-all duration-200"
                  aria-hidden="true"
                >
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Project Quick-View Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProject(null)}
            className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-slate-100"
            >
              <div className="relative aspect-[16/10] bg-slate-100">
                <img
                  src={activeProject.image}
                  alt={activeProject.title}
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 text-slate-800 hover:bg-red-600 hover:text-white flex items-center justify-center shadow transition-colors"
                  aria-label="Close project preview"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="p-6 sm:p-7">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-50 text-red-600 text-xs font-bold">
                  <Sparkles className="w-3.5 h-3.5" />
                  {activeProject.metrics}
                </div>
                <h3 className="mt-3 text-2xl font-extrabold text-slate-900">
                  {activeProject.title}
                </h3>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mt-1">
                  {activeProject.category} • {activeProject.service}
                </p>
                <p className="mt-4 text-sm text-slate-600 leading-relaxed">
                  {activeProject.summary}
                </p>
                <div className="mt-6 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setActiveProject(null)}
                    className="px-4 py-2.5 rounded-full text-xs font-semibold text-slate-600 hover:bg-slate-100 transition-colors"
                  >
                    Close
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const serviceName = activeProject.service;
                      setActiveProject(null);
                      onSelectService?.(serviceName);
                    }}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-red-600 text-white text-xs font-semibold hover:bg-red-700 transition-colors"
                  >
                    Request Similar Project
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
