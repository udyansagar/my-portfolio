export const HERO_SERVICES = [
  {
    id: 'social-media',
    title: 'SOCIAL MEDIA',
    label: 'Social Media',
    image: '/images/panel-social.jpg',
    description: 'High-retention content, reels, and community growth across every platform.',
    // Wedge polygon points (%) radiating from focal apex (50%, 84%)
    clipPath: 'polygon(-10% 0%, 16.5% 0%, 49.4% 84%, 15% 84%)',
    labelPos: { left: '7.5%', top: '14%' },
    underlineWidth: 'w-14',
    accentRotate: '-rotate-2',
  },
  {
    id: 'digital-marketing',
    title: 'DIGITAL MARKETING',
    label: 'Digital Marketing',
    image: '/images/panel-marketing.jpg',
    description: 'Full-funnel acquisition campaigns built for measurable revenue growth.',
    clipPath: 'polygon(17.5% 0%, 34.8% 0%, 49.7% 84%, 48.8% 84%)',
    labelPos: { left: '22.5%', top: '8%' },
    underlineWidth: 'w-20',
    accentRotate: '-rotate-1',
  },
  {
    id: 'seo',
    title: 'SEO',
    label: 'SEO',
    image: '/images/panel-seo.jpg',
    description: 'Technical SEO, search intent strategy, and sustainable organic rankings.',
    clipPath: 'polygon(35.8% 0%, 49.5% 0%, 49.9% 84%, 49.4% 84%)',
    labelPos: { left: '42%', top: '8.5%' },
    underlineWidth: 'w-12',
    accentRotate: 'rotate-0',
  },
  {
    id: 'branding',
    title: 'BRANDING',
    label: 'Branding',
    image: '/images/panel-branding.svg',
    description: 'Distinctive brand identities, visual systems, and memorable positioning.',
    clipPath: 'polygon(50.5% 0%, 64.2% 0%, 50.6% 84%, 50.1% 84%)',
    labelPos: { left: '57.5%', top: '8.5%' },
    underlineWidth: 'w-20',
    accentRotate: 'rotate-1',
  },
  {
    id: 'ad-strategy',
    title: 'AD STRATEGY',
    label: 'Ad Strategy',
    image: '/images/panel-ads.svg',
    description: 'High-ROAS Meta, Google, and YouTube ad creatives with tight targeting.',
    clipPath: 'polygon(65.2% 0%, 82.5% 0%, 51.2% 84%, 50.3% 84%)',
    labelPos: { left: '73.5%', top: '8%' },
    underlineWidth: 'w-16',
    accentRotate: 'rotate-1',
  },
  {
    id: 'web-designing',
    title: 'WEB DESIGNING',
    label: 'Web Designing',
    image: '/images/panel-web.svg',
    description: 'Conversion-focused websites with crisp UI, speed, and storytelling.',
    clipPath: 'polygon(83.5% 0%, 110% 0%, 85% 84%, 50.6% 84%)',
    labelPos: { left: '89.5%', top: '14%' },
    underlineWidth: 'w-16',
    accentRotate: 'rotate-2',
  },
];

export const SERVICE_OPTIONS = [
  'Social Media',
  'Digital Marketing',
  'SEO',
  'Branding',
  'Ad Strategy',
  'Web Designing',
];

export const SKILLS = [
  {
    id: 'figma',
    name: 'Figma',
    subtitle: 'UI/UX Design',
    percent: 95,
    badgeBg: 'bg-slate-900',
    badgeType: 'figma',
  },
  {
    id: 'photoshop',
    name: 'Adobe Photoshop',
    subtitle: 'Visual Design',
    percent: 90,
    badgeBg: 'bg-[#001E36]',
    badgeText: 'Ps',
    badgeTextColor: 'text-[#31A8FF]',
  },
  {
    id: 'illustrator',
    name: 'Adobe Illustrator',
    subtitle: 'Graphics & Branding',
    percent: 85,
    badgeBg: 'bg-[#330000]',
    badgeText: 'Ai',
    badgeTextColor: 'text-[#FF9A00]',
  },
  {
    id: 'html-css',
    name: 'HTML & CSS',
    subtitle: 'Web Development',
    percent: 80,
    badgeBg: 'bg-red-50 border border-red-100',
    badgeText: '</>',
    badgeTextColor: 'text-red-600',
  },
];

export const ABOUT_STATS = [
  { value: '3+', label: 'Years Experience' },
  { value: '50+', label: 'Projects Completed' },
  { value: '30+', label: 'Happy Clients' },
];

export const PROJECTS = [
  {
    id: 'social-campaign',
    title: 'Social Media Campaign',
    category: 'Fitness & Health App',
    service: 'Social Media',
    image: '/images/project-social.jpg',
    metrics: '+240% Organic Reach',
    summary:
      'Built a multi-platform short-form video and creator content engine paired with conversion-focused dark-mode mobile landing pages.',
  },
  {
    id: 'website-design',
    title: 'Website Design',
    category: 'Travel Landing Page',
    service: 'Web Designing',
    image: '/images/project-web.jpg',
    metrics: '4.8% Booking Conversion',
    summary:
      'Designed and launched an editorial travel booking experience focused on visual storytelling, rapid search filtering, and mobile speed.',
  },
  {
    id: 'dashboard-ui',
    title: 'Ad Analytics Dashboard',
    category: 'Performance Marketing UI',
    service: 'Ad Strategy',
    image: '/images/project-ads.jpg',
    metrics: '3.9x Blended ROAS',
    summary:
      'Created a unified paid-acquisition reporting dashboard and creative testing framework for Meta and Google Ads campaigns.',
  },
  {
    id: 'branding-design',
    title: 'Branding Design',
    category: 'Tech Brand Identity',
    service: 'Branding',
    image: '/images/project-brand.svg',
    metrics: 'Full Identity System',
    summary:
      'Crafted a bold crimson-and-obsidian brand identity system, typography guidelines, pitch collateral, and print stationery.',
  },
];
