export interface PhilosophyCardItem {
  index: string;
  title: string;
  subtitle: string;
  type: 'fragmented' | 'template' | 'hierarchy' | 'static';
}

export interface ProcessStepItem {
  number: string;
  title: string;
  description: string;
  deliverable: string;
}

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  summary: string;
  deliverables: string[];
  timeline: string;
  format: string;
}

export type ProjectCategory = 'All' | 'Brand Identity' | 'Art Direction' | 'Packaging';

export interface PortfolioProject {
  id: string;
  title: string;
  client: string;
  category: Exclude<ProjectCategory, 'All'>;
  year: string;
  location: string;
  image: string;
  imageHiRes?: string;
  imageAlt: string;
  accentHex: string;
  palette: { hex: string; name: string }[];
  featured?: boolean;
  summary: string;
  challenge: string;
  outcome: string;
  specs: { label: string; value: string }[];
  deliverables: string[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const CLIENT_MARKS = [
  { name: 'HOT SPOT', note: 'Brand' },
  { name: 'ADIK', note: 'Car Market' },
  { name: 'KEFETA', note: 'Coffee' },
  { name: 'ABUGIDA', note: 'Supplement' },
  { name: 'NOVICH', note: 'Store' },
  { name: 'NIBRET.', note: 'Ventures' },
  { name: 'YENE', note: 'Digital' },
  { name: 'SELAM', note: 'Hotel' },
  { name: 'HILINA', note: 'Chiffon & Fetil' },
  { name: 'FASHION FORVITA', note: 'Apparel' },
  { name: 'MISA FASHION', note: 'Apparel' },
  { name: 'GREENPATH', note: 'Organic' },
];

export const PHILOSOPHY_CARDS: PhilosophyCardItem[] = [
  {
    index: '01',
    title: 'Fragmented Visuals',
    subtitle: 'Your pitch deck, packaging, and web presence look like three unrelated companies.',
    type: 'fragmented',
  },
  {
    index: '02',
    title: 'Template Sameness',
    subtitle: 'Off-the-shelf type pairings and trend presets erase what makes your product distinct.',
    type: 'template',
  },
  {
    index: '03',
    title: 'Missing Hierarchy',
    subtitle: 'When every headline, badge, and image shouts at equal volume, nothing gets read.',
    type: 'hierarchy',
  },
  {
    index: '04',
    title: 'Static Guidelines',
    subtitle: 'Brand PDFs gather dust while teams improvise social cards and print layouts.',
    type: 'static',
  },
];

export const PROCESS_STEPS: ProcessStepItem[] = [
  {
    number: '1',
    title: 'Visual Audit & Direction',
    description:
      'We dissect your market, physical touchpoints, and typography voice to establish two distinct creative territories before a single vector is drawn.',
    deliverable: 'Creative Brief · Mood Architecture',
  },
  {
    number: '2',
    title: 'System & Type Craft',
    description:
      'Custom wordmarks, Swiss modular grids, color calibration for Pantone and RGB, and tactile print/packaging prototypes refined to optical perfection.',
    deliverable: 'Identity Suite · Print Proofs',
  },
  {
    number: '3',
    title: 'Living Asset Handoff',
    description:
      'You receive production-ready press files, Figma component libraries, bespoke templates, and clear usage rules your team can ship immediately.',
    deliverable: 'Press Files · Figma Design System',
  },
];

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: 'brand-identity',
    index: '01',
    title: 'Brand Identity & Systems',
    summary:
      'Strategic positioning, bespoke logotypes, custom typography systems, and complete visual guidelines engineered to make your brand instantly recognizable across every touchpoint.',
    deliverables: [
      'Primary & Secondary Marks',
      'Typography & Color Systems',
      'Brand Guidelines Manual',
      'Stationery & Collateral',
    ],
    timeline: '3–5 Weeks',
    format: 'Vector Suite + Figma + Brand Guide PDF',
  },
  {
    id: 'social-media',
    index: '02',
    title: 'Monthly Social Media Design',
    summary:
      'Consistent, scroll-stopping campaign visuals, carousel architectures, story covers, and launch kits delivered on a reliable monthly cadence to keep your feed sharp and cohesive.',
    deliverables: [
      'Custom Post & Carousel Sets',
      'Story & Reel Cover Systems',
      'Campaign Art Direction',
      'Editable Content Templates',
    ],
    timeline: 'Monthly Retainer',
    format: 'Publish-Ready Exports + Source Files',
  },
  {
    id: 'website-dev',
    index: '03',
    title: 'Website Design & Development',
    summary:
      'High-converting, responsive websites crafted from custom UI design through production code—built with crisp motion, fast performance, and seamless inquiry integrations.',
    deliverables: [
      'Custom UI/UX Architecture',
      'Responsive Frontend Build',
      'Motion & Micro-Interactions',
      'Launch & SEO Setup',
    ],
    timeline: '3–6 Weeks',
    format: 'Figma + Production Web Deployment',
  },
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'abugida-fitness',
    title: 'Abugida Fitness Brand System',
    client: 'Abugida Fitness',
    category: 'Brand Identity',
    year: '2026',
    location: 'Addis Ababa',
    image: '/assets/optimized/abugida-fitness-960.webp',
    imageHiRes: '/assets/optimized/abugida-fitness-1440.webp',
    imageAlt:
      'Abugida Fitness moodboard showcasing bold orange A monogram, smartwatch interface, social identity, performance card, and athletic campaign photography',
    accentHex: '#FF5B04',
    palette: [
      { hex: '#FF5B04', name: 'Signal Orange' },
      { hex: '#141519', name: 'Obsidian' },
      { hex: '#E8E9EC', name: 'Mist' },
    ],
    featured: true,
    summary:
      'Kinetic arched monogram paired with wearable watch UI, social templates, and athletic campaign direction.',
    challenge:
      'Build an unmistakable fitness and supplement identity that commands equal impact on a compact smartwatch dial, mobile performance cards, and full-bleed athletic posters.',
    outcome:
      'Delivered a unified visual language anchored in electric signal orange and deep obsidian, complete with custom monogram geometry, social templates, and campaign key visuals.',
    specs: [
      { label: 'Primary Mark', value: 'Kinetic Arched "A" Monogram' },
      { label: 'Palette', value: 'Signal Orange & Obsidian' },
      { label: 'Touchpoints', value: 'Wearable UI · Social · Print' },
    ],
    deliverables: ['Logo & Monogram Suite', 'Wearable Watch UI', 'Social Brand Kit', 'Campaign Posters'],
  },
  {
    id: 'koof-keet-furniture',
    title: 'Koof Keet Furniture Identity',
    client: 'Koof Keet Furniture',
    category: 'Art Direction',
    year: '2026',
    location: 'Addis Ababa',
    image: '/assets/optimized/koof-keet-960.webp',
    imageHiRes: '/assets/optimized/koof-keet-1440.webp',
    imageAlt:
      'Koof Keet Furniture moodboard featuring sculptural teal and walnut K leaf emblem, handcrafted wooden chairs, wearable lockscreen, and social profile kit',
    accentHex: '#2E8B90',
    palette: [
      { hex: '#2E8B90', name: 'Mineral Teal' },
      { hex: '#8F5E38', name: 'Warm Walnut' },
      { hex: '#181B20', name: 'Charcoal' },
    ],
    summary:
      'Sculptural botanical K-mark and tactile photography system crafted for bespoke heirloom furniture.',
    challenge:
      'Express both the warmth of hand-woven timber craftsmanship and modern digital polish across social channels, product photography, and brand collateral.',
    outcome:
      'Created a dual-tone sculptural "K" mark blending deep mineral teal with warm walnut curves, paired with moody architectural photography and cohesive digital templates.',
    specs: [
      { label: 'Emblem Craft', value: 'Dual-Tone Organic "K" Mark' },
      { label: 'Palette', value: 'Mineral Teal & Warm Walnut' },
      { label: 'Focus', value: 'Furniture Craft & Digital' },
    ],
    deliverables: ['Sculptural Brand Mark', 'Photography Direction', 'Social Identity System', 'Digital UI Specs'],
  },
  {
    id: 'nora-cafe',
    title: 'Nora Cafe. Identity & Packaging',
    client: 'Nora Cafe.',
    category: 'Packaging',
    year: '2026',
    location: 'Addis Ababa',
    image: '/assets/optimized/nora-cafe-960.webp',
    imageHiRes: '/assets/optimized/nora-cafe-1440.webp',
    imageAlt:
      'Nora Cafe moodboard displaying editorial serif wordmark, custom takeaway coffee cup and pastry bag packaging, social card, and iced latte photography',
    accentHex: '#D96814',
    palette: [
      { hex: '#D96814', name: 'Burnt Amber' },
      { hex: '#F4EFE8', name: 'Warm Cream' },
      { hex: '#23160E', name: 'Espresso' },
    ],
    summary:
      'Editorial serif wordmark and custom cup and pastry packaging built around a warm café ritual.',
    challenge:
      'Elevate everyday takeaway touchpoints—cups, pastry sleeves, and social storytelling—into a warm, instantly recognizable café ritual.',
    outcome:
      'Crafted an expressive serif wordmark featuring a subtle roasted coffee-bean counter inside the "o", paired with sunlit burnt-amber gradients and botanical packaging graphics.',
    specs: [
      { label: 'Wordmark', value: 'Custom Serif + Bean Counter' },
      { label: 'Palette', value: 'Burnt Amber & Warm Cream' },
      { label: 'Packaging', value: 'Takeaway Cup & Pastry Sleeve' },
    ],
    deliverables: ['Editorial Wordmark', 'Cup & Bag Packaging', 'Social Brand System', 'Café Art Direction'],
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'What is included in a typical brand identity engagement?',
    answer:
      'Every identity engagement includes visual strategy, two curated creative directions, primary and secondary marks, custom typographic and color systems, practical layout templates, and a comprehensive production guidelines manual.',
  },
  {
    question: 'Do you handle print production and packaging vendor coordination?',
    answer:
      'Yes. We prepare press-ready PDF/X-4 files, spot-ink separations, and CAD dielines, and we work directly with European and North American specialty printers to review wet proofs and physical paper dummies before full runs.',
  },
  {
    question: 'How long does an Identity Sprint vs. Full Brand System take?',
    answer:
      'An Identity Sprint takes 3 focused weeks from kickoff to handoff. A Full Brand System—including packaging dielines, multi-page editorial architecture, or digital Figma component kits—typically runs 6 to 8 weeks.',
  },
  {
    question: 'Can we hire the agency for a standalone book, poster, or packaging project?',
    answer:
      'Absolutely. Roughly half of our studio calendar is dedicated to standalone editorial monographs, exhibition identity, vinyl record packaging, and targeted art direction sprints.',
  },
  {
    question: 'How do revisions and client feedback work during a sprint?',
    answer:
      'We work in structured weekly milestones rather than endless micro-tweaks. Each presentation includes rationale, contextual mockups, and two consolidated revision rounds to keep momentum sharp and decisive.',
  },
  {
    question: 'Do you work with international clients?',
    answer:
      'Yes. Barkot Studio | Creative Agency partners seamlessly with founders, publishers, and cultural institutions across Europe, North America, Africa, and global remote teams.',
  },
];
