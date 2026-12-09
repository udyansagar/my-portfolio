import { useState } from 'react';
import { motion } from 'framer-motion';
import { Download } from 'lucide-react';
import { HERO_SERVICES } from '../data/portfolioData';

/**
 * 6 radial wedge slices fanning out from the center-lower focal point behind Sagar.
 * Outer wedges extend down to y=44% on the sides so all 6 titles and monochrome
 * visuals fit comfortably without any white divider line cutting across text or icons.
 */
const DESKTOP_WEDGES = [
  {
    ...HERO_SERVICES[0], // SOCIAL MEDIA
    clipPath: 'polygon(0% 0%, 14.5% 0%, 46.8% 78%, 0% 44%)',
    labelBox: { left: '1.5%', top: '7%', width: '13.5%' },
    artBox: { left: '1%', top: '16%', width: '18.5%', height: '38%' },
    artScale: 'object-contain object-center scale-115',
  },
  {
    ...HERO_SERVICES[1], // DIGITAL MARKETING
    clipPath: 'polygon(15.3% 0%, 32.5% 0%, 48.2% 78%, 47.4% 78%)',
    labelBox: { left: '16.5%', top: '5%', width: '15.5%' },
    artBox: { left: '20.5%', top: '13.5%', width: '16%', height: '32%' },
    artScale: 'object-contain object-center scale-120',
  },
  {
    ...HERO_SERVICES[2], // SEO
    clipPath: 'polygon(33.3% 0%, 49.6% 0%, 49.7% 78%, 48.8% 78%)',
    labelBox: { left: '34%', top: '5.5%', width: '15%' },
    artBox: { left: '35%', top: '14%', width: '13.5%', height: '32%' },
    artScale: 'object-contain object-center scale-120',
  },
  {
    ...HERO_SERVICES[3], // BRANDING
    clipPath: 'polygon(50.4% 0%, 66.7% 0%, 51.2% 78%, 50.3% 78%)',
    labelBox: { left: '51%', top: '5.5%', width: '15%' },
    artBox: { left: '51.5%', top: '14%', width: '13.5%', height: '32%' },
    artScale: 'object-contain object-center scale-115',
  },
  {
    ...HERO_SERVICES[4], // AD STRATEGY
    clipPath: 'polygon(67.5% 0%, 84.7% 0%, 52.6% 78%, 51.8% 78%)',
    labelBox: { left: '68%', top: '5%', width: '15.5%' },
    artBox: { left: '63.5%', top: '13.5%', width: '16%', height: '32%' },
    artScale: 'object-contain object-center scale-110',
  },
  {
    ...HERO_SERVICES[5], // WEB DESIGNING
    clipPath: 'polygon(85.5% 0%, 100% 0%, 100% 44%, 53.2% 78%)',
    labelBox: { left: '85%', top: '7%', width: '13.5%' },
    artBox: { left: '80.5%', top: '16%', width: '18.5%', height: '38%' },
    artScale: 'object-contain object-center scale-110',
  },
];

function YellowBrushUnderline({ className = 'w-20', highlighted = false }) {
  return (
    <svg
      viewBox="0 0 140 16"
      fill="none"
      className={`h-3 transition-all duration-300 ${className} ${
        highlighted
          ? 'scale-110 brightness-125 drop-shadow-[0_0_10px_rgba(250,204,21,0.9)]'
          : ''
      }`}
      aria-hidden="true"
    >
      <path
        d="M4 11C38 4 94 3 136 8"
        stroke={highlighted ? '#FDE047' : '#F5B700'}
        strokeWidth={highlighted ? '6' : '5'}
        strokeLinecap="round"
      />
    </svg>
  );
}

function DownloadResumeButton({ className = '' }) {
  return (
    <motion.a
      href="/resume.pdf"
      download="Sagar_Sarkar_Resume.pdf"
      whileHover={{ y: -4, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`group inline-flex items-center gap-3.5 px-6 py-4 rounded-2xl bg-slate-950 text-white shadow-[0_20px_40px_-12px_rgba(15,23,42,0.4)] hover:bg-red-600 hover:shadow-[0_22px_44px_-10px_rgba(220,38,38,0.45)] transition-colors duration-300 ${className}`}
    >
      <span className="flex items-center justify-center w-11 h-11 rounded-xl bg-red-600 text-white group-hover:bg-white group-hover:text-red-600 transition-colors shrink-0">
        <Download className="w-5 h-5" />
      </span>
      <span className="text-left">
        <span className="block text-[10px] font-bold uppercase tracking-[0.18em] text-amber-400 group-hover:text-red-100">
          Curriculum Vitae
        </span>
        <span className="block text-base xl:text-lg font-extrabold tracking-tight leading-tight mt-0.5">
          Download Resume
        </span>
      </span>
    </motion.a>
  );
}

function BrandGrowLockup({ align = 'left' }) {
  return (
    <div className={align === 'center' ? 'text-center' : 'text-left'}>
      <p className="text-lg sm:text-xl xl:text-2xl font-extrabold uppercase tracking-tight leading-[1.08] text-[#0D2B6B]">
        WE HELP
        <br />
        YOUR BRAND
      </p>
      <div className="relative inline-block mt-0.5">
        <span className="block text-4xl sm:text-5xl xl:text-[58px] font-black uppercase tracking-tight leading-none text-[#F5B700]">
          GROW
        </span>
        <svg
          viewBox="0 0 180 18"
          fill="none"
          className="w-full h-3.5 mt-1"
          aria-hidden="true"
        >
          <path
            d="M4 13C46 5 118 3 176 9"
            stroke="#F5B700"
            strokeWidth="6"
            strokeLinecap="round"
          />
        </svg>
      </div>
    </div>
  );
}

export default function HeroSection({ onSelectService }) {
  const [hoveredId, setHoveredId] = useState(null);

  return (
    <section
      id="home"
      className="relative bg-white overflow-hidden pt-2 pb-10 lg:pt-0 lg:pb-12"
    >
      {/* ===================== DESKTOP FANNED RADIAL HERO (lg+) ===================== */}
      <div className="hidden lg:block max-w-[1400px] mx-auto px-4 sm:px-6">
        <div className="relative w-full h-[640px] xl:h-[690px] pt-3">
          {/* Layer 1 (z-0): 6 Fanned Monochrome Service Panels */}
          <div className="absolute inset-0 top-3 z-0">
            {DESKTOP_WEDGES.map((panel) => {
              const isHovered = hoveredId === panel.id;
              return (
                <motion.button
                  key={panel.id}
                  type="button"
                  onClick={() => onSelectService?.(panel.label)}
                  onMouseEnter={() => setHoveredId(panel.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  onFocus={() => setHoveredId(panel.id)}
                  onBlur={() => setHoveredId(null)}
                  animate={{ y: isHovered ? -11 : 0 }}
                  transition={{ type: 'spring', stiffness: 360, damping: 26 }}
                  style={{ clipPath: panel.clipPath }}
                  className="absolute inset-0 w-full h-full cursor-pointer text-left focus:outline-none group"
                  aria-label={`Select ${panel.label} service`}
                >
                  {/* Solid dark studio backdrop for each wedge */}
                  <div
                    className={`relative w-full h-full bg-[#090a0d] transition-all duration-300 ${
                      isHovered ? 'brightness-125 contrast-110' : ''
                    }`}
                  >
                    {/* Subtle radial studio spotlight inside the wedge */}
                    <div
                      className="absolute inset-0 bg-[radial-gradient(circle_at_50%_28%,rgba(255,255,255,0.05),transparent_65%)]"
                      aria-hidden="true"
                    />

                    {/* Monochrome graphic feathered seamlessly into the wedge background */}
                    <div
                      style={{
                        ...panel.artBox,
                        WebkitMaskImage:
                          'radial-gradient(ellipse 68% 68% at 50% 54%, black 42%, transparent 96%)',
                        maskImage:
                          'radial-gradient(ellipse 68% 68% at 50% 54%, black 42%, transparent 96%)',
                      }}
                      className="absolute flex items-center justify-center pointer-events-none"
                    >
                      <img
                        src={panel.image}
                        alt={panel.label}
                        className={`w-full h-full ${panel.artScale} grayscale contrast-125 transition-transform duration-500 group-hover:scale-120`}
                      />
                    </div>

                    {/* Top vignette so white typography is always razor-sharp */}
                    <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#111317] via-[#111317]/75 to-transparent pointer-events-none" />

                    {/* Top accent highlight bar on hover */}
                    <div
                      className={`absolute inset-x-0 top-0 h-1 bg-[#F5B700] transition-opacity duration-300 ${
                        isHovered ? 'opacity-100' : 'opacity-0'
                      }`}
                    />
                  </div>

                  {/* Panel Title + Yellow Underline positioned safely away from diagonal gaps */}
                  <div
                    style={panel.labelBox}
                    className="absolute flex flex-col items-center justify-start px-1 pointer-events-none"
                  >
                    <span className="text-center text-white font-extrabold uppercase tracking-tight text-xs xl:text-[15px] leading-[1.14] drop-shadow-[0_2px_8px_rgba(0,0,0,0.95)] whitespace-pre-line">
                      {panel.title.replace(' ', '\n')}
                    </span>
                    <div className={`mt-1.5 ${panel.accentRotate}`}>
                      <YellowBrushUnderline
                        className={panel.underlineWidth}
                        highlighted={isHovered}
                      />
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Layer 2 (z-20): Foreground Cutout Portrait — always 100% opaque in front of wedges */}
          <div className="absolute inset-x-0 bottom-0 z-20 flex justify-center pointer-events-none">
            <div className="relative flex justify-center items-end">
              <div
                className="absolute bottom-2 w-[340px] xl:w-[400px] h-10 rounded-full bg-slate-900/20 blur-xl"
                aria-hidden="true"
              />
              <img
                src="/images/sagar-hero.png"
                alt="Sagar Sarkar portrait"
                className="relative h-[430px] xl:h-[485px] w-auto object-contain select-none drop-shadow-[0_16px_28px_rgba(15,23,42,0.2)]"
              />
            </div>
          </div>

          {/* Layer 3 (z-30): Left Side Download Resume Button (replaces "WE DON'T JUST POST") */}
          <div className="absolute left-6 xl:left-14 bottom-12 xl:bottom-16 z-30">
            <DownloadResumeButton />
          </div>

          {/* Layer 3 (z-30): Right Side "WE HELP YOUR BRAND GROW" */}
          <div className="absolute right-6 xl:right-14 bottom-12 xl:bottom-16 z-30">
            <BrandGrowLockup />
          </div>
        </div>
      </div>

      {/* ===================== MOBILE & TABLET RESPONSIVE HERO (< lg) ===================== */}
      <div className="lg:hidden max-w-4xl mx-auto px-4 sm:px-6 pt-4">
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
          {HERO_SERVICES.map((panel) => {
            const isHovered = hoveredId === panel.id;
            return (
              <motion.button
                key={panel.id}
                type="button"
                onClick={() => onSelectService?.(panel.label)}
                onMouseEnter={() => setHoveredId(panel.id)}
                onMouseLeave={() => setHoveredId(null)}
                whileHover={{ y: -10 }}
                whileTap={{ scale: 0.98 }}
                className="relative h-44 sm:h-48 rounded-2xl overflow-hidden bg-[#090a0d] text-left group shadow-md focus:outline-none"
              >
                <img
                  src={panel.image}
                  alt={panel.label}
                  style={{
                    WebkitMaskImage:
                      'radial-gradient(ellipse 74% 74% at 50% 62%, black 48%, transparent 98%)',
                    maskImage:
                      'radial-gradient(ellipse 74% 74% at 50% 62%, black 48%, transparent 98%)',
                  }}
                  className={`w-full h-full object-contain object-bottom pt-10 px-2 grayscale contrast-115 transition-all duration-300 ${
                    isHovered ? 'brightness-125 scale-105' : 'brightness-95'
                  }`}
                />
                <div className="absolute inset-0 bg-gradient-to-b from-[#090a0d] via-transparent to-black/35 pointer-events-none" />
                <div className="absolute inset-x-0 top-0 p-3 sm:p-4 flex flex-col items-start">
                  <span className="text-white font-extrabold uppercase tracking-tight text-[11px] sm:text-sm leading-tight">
                    {panel.title}
                  </span>
                  <div className="mt-1">
                    <YellowBrushUnderline
                      className="w-12 sm:w-16"
                      highlighted={isHovered}
                    />
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>

        <div className="mt-6 flex flex-col items-center">
          <div className="relative flex justify-center">
            <div
              className="absolute bottom-2 w-60 h-8 rounded-full bg-slate-900/20 blur-lg"
              aria-hidden="true"
            />
            <img
              src="/images/sagar-hero.png"
              alt="Sagar Sarkar portrait"
              className="relative h-72 sm:h-88 w-auto object-contain select-none"
            />
          </div>

          <div className="mt-6 w-full grid grid-cols-1 sm:grid-cols-2 gap-6 items-center justify-items-center bg-slate-50 border border-slate-100 rounded-3xl p-6">
            <DownloadResumeButton />
            <BrandGrowLockup align="center" />
          </div>
        </div>
      </div>
    </section>
  );
}
