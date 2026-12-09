import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { SKILLS } from '../data/portfolioData';

function SkillBadge({ skill }) {
  if (skill.badgeType === 'figma') {
    return (
      <div
        className={`w-12 h-12 rounded-xl ${skill.badgeBg} flex items-center justify-center shadow-sm`}
      >
        <svg viewBox="0 0 38 57" className="w-5 h-7" aria-hidden="true">
          <path d="M19 28.5A9.5 9.5 0 1 1 28.5 19 9.5 9.5 0 0 1 19 28.5z" fill="#1ABCFE" />
          <path d="M9.5 47.5A9.5 9.5 0 0 1 19 38v9.5a9.5 9.5 0 0 1-9.5 0z" fill="#0ACF83" />
          <path d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19z" fill="#FF7262" />
          <path d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5z" fill="#F24E1E" />
          <path d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5z" fill="#A259FF" />
        </svg>
      </div>
    );
  }

  return (
    <div
      className={`w-12 h-12 rounded-xl ${skill.badgeBg} flex items-center justify-center shadow-sm`}
    >
      <span className={`font-extrabold text-lg tracking-tight ${skill.badgeTextColor}`}>
        {skill.badgeText}
      </span>
    </div>
  );
}

export default function SkillsSection() {
  return (
    <section id="skills" className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-4"
          >
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-red-600">
              MY SKILLS
            </span>
            <h2 className="mt-2.5 text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-[1.15]">
              Design Skills That Bring Ideas to Life
            </h2>
            <p className="mt-4 text-sm sm:text-base text-slate-500 leading-relaxed">
              I blend modern design tools, creative thinking, and performance strategy
              to craft user-friendly digital experiences that help brands stand out.
            </p>
            <a
              href="#portfolio"
              className="mt-7 inline-flex items-center gap-2 px-6 py-3 rounded-full border border-red-200 text-sm font-semibold text-red-600 hover:bg-red-600 hover:text-white hover:border-red-600 transition-all duration-200 group"
            >
              Explore Services
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>
          </motion.div>

          {/* Right Column: 4 Skill Cards */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
            {SKILLS.map((skill, idx) => (
              <motion.div
                key={skill.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                whileHover={{ y: -5 }}
                className="bg-white rounded-2xl border border-slate-100 p-5 shadow-[0_10px_35px_-12px_rgba(15,23,42,0.08)] hover:shadow-[0_18px_40px_-12px_rgba(220,38,38,0.14)] transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <SkillBadge skill={skill} />
                  <h3 className="mt-5 text-base font-bold text-slate-900">
                    {skill.name}
                  </h3>
                  <p className="mt-0.5 text-xs font-medium text-slate-500">
                    {skill.subtitle}
                  </p>
                </div>

                {/* Animated Progress Bar */}
                <div className="mt-6 flex items-center gap-3">
                  <div className="flex-1 h-1.5 rounded-full bg-slate-100 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.percent}%` }}
                      viewport={{ once: true, amount: 0.5 }}
                      transition={{ duration: 0.9, delay: 0.15 + idx * 0.08, ease: 'easeOut' }}
                      className="h-full rounded-full bg-red-600"
                    />
                  </div>
                  <span className="text-xs font-bold text-slate-500 tabular-nums">
                    {skill.percent}%
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
