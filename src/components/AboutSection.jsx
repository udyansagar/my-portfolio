import { motion } from 'framer-motion';
import { ArrowRight, Award } from 'lucide-react';
import { ABOUT_STATS } from '../data/portfolioData';

export default function AboutSection() {
  return (
    <section id="about" className="py-16 sm:py-24 bg-slate-50/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-12 items-center">
          {/* Left Column: Studio Portrait + Floating Badges */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5 relative flex justify-center"
          >
            <div className="relative w-full max-w-[390px] pt-16 pb-6 px-4">
              {/* "Creative Thinker" Callout & Curved Red Arrow */}
              <div className="absolute top-0 -left-1 sm:-left-6 z-20 flex flex-col items-start pointer-events-none select-none">
                <span
                  style={{ fontFamily: 'var(--font-script)' }}
                  className="text-2xl sm:text-[30px] font-bold text-slate-900 leading-[0.95] -rotate-6"
                >
                  Creative
                  <br />
                  Thinker
                </span>
                <svg
                  viewBox="0 0 60 44"
                  fill="none"
                  className="w-12 h-9 mt-1 ml-6 text-red-600"
                  aria-hidden="true"
                >
                  <path
                    d="M8 4C6 22 22 34 48 34"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M41 28L50 34L42 40"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              {/* Red Tilted Backdrop Accent */}
              <div
                className="absolute right-2 bottom-4 w-64 h-64 sm:w-72 sm:h-72 rounded-[36px] bg-red-600 rotate-12 -z-0 shadow-xl shadow-red-600/20"
                aria-hidden="true"
              />

              {/* Rounded Portrait Frame */}
              <div className="relative z-10 rounded-[28px] overflow-hidden bg-slate-900 shadow-[0_24px_50px_-14px_rgba(15,23,42,0.28)] border-4 border-white aspect-[4/4.6]">
                <img
                  src="/images/sagar-about.jpg"
                  alt="Sagar Sarkar in creative studio"
                  className="w-full h-full object-cover object-top"
                />
                {/* Subtle red rim accent overlay */}
                <div className="absolute inset-0 bg-gradient-to-tr from-red-600/15 via-transparent to-transparent pointer-events-none" />
              </div>

              {/* Floating "3+ Years of Experience" Card */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: 0.25 }}
                className="absolute left-0 sm:-left-4 bottom-8 z-20 bg-white rounded-2xl px-4 py-3.5 shadow-[0_18px_40px_-10px_rgba(15,23,42,0.22)] border border-slate-100 flex items-center gap-3.5"
              >
                <div className="w-11 h-11 rounded-xl bg-red-600 text-white flex items-center justify-center shrink-0 shadow-md shadow-red-600/25">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-xl font-extrabold text-slate-900 leading-none">
                    3+
                  </span>
                  <span className="block text-xs font-medium text-slate-500 mt-1">
                    Years of Experience
                  </span>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Right Column: Bio, Stat Counters & CTA */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7 relative"
          >
            {/* Subtle 4x4 Red Dot Matrix */}
            <div
              className="hidden sm:block absolute top-0 right-0 w-16 h-16 dot-matrix-red opacity-25 pointer-events-none"
              aria-hidden="true"
            />

            <span className="text-xs font-bold uppercase tracking-[0.2em] text-red-600">
              ABOUT ME
            </span>
            <h2 className="mt-2.5 text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-slate-900 tracking-tight leading-[1.12]">
              I&apos;m Sagar Sarkar
              <span className="block font-semibold text-slate-700 text-2xl sm:text-3xl mt-1">
                Digital Marketer &amp; Web Designer
              </span>
            </h2>

            <p className="mt-5 text-sm sm:text-base text-slate-500 leading-relaxed max-w-2xl">
              I&apos;m a passionate digital strategist and web designer with 3+ years
              of experience helping ambitious businesses grow online. From high-converting
              websites and memorable brand identities to full-funnel ad strategies and SEO,
              I turn complex growth challenges into clean, measurable results.
            </p>

            {/* 3 Stat Counters */}
            <div className="mt-8 grid grid-cols-3 gap-4 sm:gap-8 max-w-lg border-y border-slate-200/80 py-6">
              {ABOUT_STATS.map((stat) => (
                <div key={stat.label}>
                  <span className="block text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                    {stat.value}
                  </span>
                  <span className="block text-xs sm:text-sm font-medium text-slate-500 mt-1">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>

            {/* Red CTA Button */}
            <div className="mt-8">
              <a
                href="#contact"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-red-600 text-white text-sm font-semibold shadow-lg shadow-red-600/25 hover:bg-red-700 hover:shadow-xl hover:shadow-red-600/30 transition-all duration-200 group"
              >
                Let&apos;s Work Together
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
