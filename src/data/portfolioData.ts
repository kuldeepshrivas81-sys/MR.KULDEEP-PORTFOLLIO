export type WorkCategory = 'websites' | 'video-ads' | 'social-posts';

export interface ProjectItem {
  id: string;
  title: string;
  category: WorkCategory;
  categoryLabel: string;
  projectType: string;
  year: string;
  summary: string;
  challenge: string;
  deliverables: string[];
  formatSpec: string;
  turnaround: string;
  imageUrl?: string;
  imageAlt: string;
  imagePosition?: string;
  featured?: boolean;
  /** Used when rendering the bespoke typographic/UI showcase card */
  customMockup?: 'rentspace';
}

export interface ServiceItem {
  index: string;
  id: WorkCategory;
  title: string;
  editorialTag: string;
  description: string;
  deliverables: string[];
  idealFor: string;
}

export interface ProcessStep {
  index: string;
  title: string;
  timing: string;
  description: string;
}

export const OWNER = {
  brand: 'Kuldeep Shrivas',
  fullName: 'Mr. Kuldeep Shrivas',
  role: 'Websites · Video Ads · Social Creatives',
  email: 'kuldeepshrivas81@gmail.com',
  availability: 'Available for select projects',
  responseWindow: 'Replies within 24 hours',
};

export const HERO_IMAGE = {
  src: '/src/assets/images/hero_creative_studio_1797940838695.jpg',
  alt: 'Dark creative director studio desk with cinema camera and calibrated display showing web layout design',
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'monolith-architects',
    title: 'Monolith Architects',
    category: 'websites',
    categoryLabel: 'Websites',
    projectType: 'Studio Concept',
    year: '2026',
    summary:
      'Editorial portfolio and residential inquiry website crafted for a modern architectural practice, balancing full-bleed property photography with crisp navigation and mobile-ready performance.',
    challenge:
      'Architects and builders need potential clients to feel the quality of a space within seconds. This build pairs uncluttered grid pacing with direct consultation booking.',
    deliverables: [
      'Responsive Desktop & Mobile Design',
      'Project Gallery & Case Study Layouts',
      'Lead Inquiry Flow',
      'SEO-Ready Page Structure',
    ],
    formatSpec: 'React · Responsive Web · 16:9 Showcase',
    turnaround: '2–3 Weeks',
    imageUrl: '/src/assets/images/work_web_architecture_1797940841329.jpg',
    imageAlt: 'Laptop displaying the Monolith Architects minimalist villa website on dark stone',
    featured: true,
  },
  {
    id: 'velvet-espresso-spot',
    title: 'Velvet Roast Espresso Launch',
    category: 'video-ads',
    categoryLabel: 'Video Ads',
    projectType: 'Commercial Ad Cut',
    year: '2026',
    summary:
      'High-contrast product promo cut designed to stop the scroll on Instagram Reels and YouTube Shorts, pairing warm amber lighting with tight rhythmic pacing and sensory sound design.',
    challenge:
      'Short-form beverage ads must earn attention in the first two seconds while making the product feel rich and tactile on small phone screens.',
    deliverables: [
      '30s Hero Commercial Cut',
      '15s Vertical Reel & Story Edit',
      'Color Grading & Sound Design',
      'Hook Variations for Ad Testing',
    ],
    formatSpec: '4K Master · 9:16 Vertical & 16:9 Wide',
    turnaround: '5–7 Days',
    imageUrl: '/src/assets/images/work_video_coffee_1797940841023.jpg',
    imageAlt: 'Slow-motion espresso pouring into a smoked glass cup with warm amber backlight',
  },
  {
    id: 'noir-identity-posts',
    title: 'Noir Studio Campaign Pack',
    category: 'social-posts',
    categoryLabel: 'Social Posts',
    projectType: 'Brand Visual System',
    year: '2026',
    summary:
      'A unified dark-and-gold social post series built for product announcements, carousels, and brand storytelling so every feed update feels unmistakably recognizable.',
    challenge:
      'Growing businesses often lose trust with mismatched fonts and colors across posts. This pack establishes a repeatable visual grid that keeps every campaign sharp.',
    deliverables: [
      '12 Modular Carousel & Single Post Frames',
      'Story & Promotional Offer Layouts',
      'Typography & Color Style Guide',
      'Editable Source Templates',
    ],
    formatSpec: '4:5 Feed · 1:1 Square · 9:16 Story',
    turnaround: '4–6 Days',
    imageUrl: '/src/assets/images/work_posts_campaign_1797940840693.jpg',
    imageAlt: 'Overhead studio flat-lay of matte black and gold editorial social campaign prints',
  },
  {
    id: 'obsidian-gt-film',
    title: 'Obsidian GT Night Commercial',
    category: 'video-ads',
    categoryLabel: 'Video Ads',
    projectType: 'Automotive Promo',
    year: '2026',
    summary:
      'Moody twilight promotional spot tailored for showrooms, automotive detailers, and high-ticket product launches—built around silhouette lighting, smooth motion curves, and clean title cards.',
    challenge:
      'Luxury vehicles and premium services demand restraint rather than noisy transitions. Every frame is timed to let light, form, and copy breathe.',
    deliverables: [
      '45s Brand Showcase Edit',
      '20s Paid Social Performance Cut',
      'Minimal Kinetic Title Cards',
      'Exported Web & Social Masters',
    ],
    formatSpec: '60fps Timeline · 16:9 & 9:16 Deliverables',
    turnaround: '7–10 Days',
    imageUrl: '/src/assets/images/work_video_automotive_1797940842123.jpg',
    imageAlt: 'Matte charcoal coupe parked in a concrete architectural pavilion at dusk',
  },
  {
    id: 'atelier-lookbook-series',
    title: 'Atelier Autumn Lookbook',
    category: 'social-posts',
    categoryLabel: 'Social Posts',
    projectType: 'Editorial Social Series',
    year: '2026',
    summary:
      'High-fashion campaign creatives and swipeable lookbook posts crafted for apparel labels, boutiques, and personal brands aiming to elevate product launches on Instagram.',
    challenge:
      'Clothing brands compete in crowded feeds. Controlled lighting, generous negative space, and crisp hierarchy put the garment and offer front and center.',
    deliverables: [
      'Launch Teaser & Drop Day Posters',
      'Swipeable Lookbook Carousels',
      'Catalog Highlight Covers',
      'Ad-Ready Aspect Ratios',
    ],
    formatSpec: 'Instagram Carousel · Meta Ad Sets',
    turnaround: '3–5 Days',
    imageUrl: '/src/assets/images/work_posts_fashion_1797940842577.jpg',
    imageAlt: 'Editorial fashion campaign portrait in a charcoal wool overcoat against dark backdrop',
    imagePosition: 'object-[58%_18%]',
  },
  {
    id: 'rentspace-portal',
    title: 'RentSpace Room & Shop Portal',
    category: 'websites',
    categoryLabel: 'Websites',
    projectType: 'Marketplace UI Concept',
    year: '2026',
    summary:
      'Clean property and commercial shop listing interface designed for local landlords and tenants—featuring filterable listings, photo/video media galleries, and one-tap owner contact flows.',
    challenge:
      'Local rental sites are often cluttered and confusing on phones. This design simplifies browsing rooms and shops with instant clarity, scannable rent details, and clear listing submission.',
    deliverables: [
      'Property Browse & Filter UI',
      'Listing Upload Workflow (Photo & Video Ready)',
      'Owner Contact & Inquiry Drawer',
      'Mobile-First Navigation',
    ],
    formatSpec: 'Web App UI · Mobile & Desktop Layouts',
    turnaround: '3–4 Weeks',
    imageAlt: 'Interface concept mockup for RentSpace Room and Shop rental listing platform',
    customMockup: 'rentspace',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    index: '01.',
    id: 'websites',
    title: 'Websites & Digital Platforms',
    editorialTag: 'Built to convert and scale',
    description:
      'Custom business websites, portfolio showcases, room and shop listing portals, and sharp product landing pages designed to load fast, look refined on every screen, and turn visitors into direct inquiries.',
    deliverables: [
      'Business & Brand Websites',
      'Landing Pages & Lead Funnels',
      'Property & Catalog Listing Portals',
      'Responsive UI & Launch Support',
    ],
    idealFor: 'Local businesses, creators, startups, and real estate brands',
  },
  {
    index: '02.',
    id: 'video-ads',
    title: 'Video Ads & Motion Reels',
    editorialTag: 'Engineered to hold attention',
    description:
      'High-impact promotional video edits, Instagram Reels, YouTube Shorts, and commercial product spots built with crisp hook openings, clean typography, color grading, and purposeful pacing.',
    deliverables: [
      'Instagram Reels & YouTube Shorts',
      'Product Launch Video Ads',
      'Meta & YouTube Paid Ad Edits',
      'Motion Titles & Color Grading',
    ],
    idealFor: 'D2C brands, showrooms, cafes, coaching, and service providers',
  },
  {
    index: '03.',
    id: 'social-posts',
    title: 'Social Posts & Brand Creatives',
    editorialTag: 'Consistent feed presence',
    description:
      'Scroll-stopping campaign posters, swipeable educational carousels, festive offer graphics, and cohesive brand identity templates that give your social profile a polished, trustworthy look.',
    deliverables: [
      'Monthly Social Media Post Packs',
      'Educational & Promo Carousels',
      'Festival & Sale Campaign Posters',
      'YouTube Thumbnails & Cover Art',
    ],
    idealFor: 'Brands, influencers, retail shops, and digital campaigns',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    index: '01',
    title: 'Brief & Goal Alignment',
    timing: 'Day 1',
    description:
      'Share your business goal, reference style, and target audience. We define the exact deliverable scope before starting production.',
  },
  {
    index: '02',
    title: 'Direction & Script',
    timing: 'Days 2–3',
    description:
      'Wireframes for websites, hook-led scripts for video ads, or visual moodboards for post campaigns—approved before full build.',
  },
  {
    index: '03',
    title: 'Design, Edit & Build',
    timing: 'Core Phase',
    description:
      'Dedicated execution with focused revision rounds so every pixel, cut, transition, and line of copy matches your brand tone.',
  },
  {
    index: '04',
    title: 'Launch & Final Delivery',
    timing: 'Handover',
    description:
      'Clean final files ready for Meta/Instagram/YouTube, or live responsive websites optimized for mobile and desktop visitors.',
  },
];
