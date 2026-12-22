export type WorkCategory = 'websites' | 'video-ads' | 'social-posts' | 'thumbnails';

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
  imageFit?: 'cover' | 'contain';
  imageBg?: string;
  featured?: boolean;
  /** Used when rendering the bespoke typographic/UI showcase card */
  customMockup?: 'rentspace';
}

export interface YouTubeVideoItem {
  id: string;
  title: string;
  format: 'short' | 'wide';
  formatLabel: string;
  tag: string;
  url: string;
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
  avatarUrl: '/assets/aistudio/KULDEEP_3b7d46fa.jpg',
  businessName: 'Solvify Digital & Marketing',
  fullName: 'Mr. Kuldeep Shrivas',
  role: 'Websites · Video Ads · Social Creatives',
  phone: '+91 8649980104',
  phoneHref: 'tel:+918649980104',
  whatsappHref: 'https://wa.me/918649980104',
  email: 'support@rentlohub.com',
  secondaryEmail: 'kuldeepshrivas81@gmail.com',
  website: 'www.rentlohub.com',
  websiteHref: 'https://www.rentlohub.com',
  availability: 'Available for select projects',
  responseWindow: 'Replies within 24 hours',
};

export const HERO_IMAGE = {
  src: '/src/assets/images/hero_creative_studio_1797940838695.jpg',
  alt: 'Dark creative director studio desk with cinema camera and calibrated display showing web layout design',
};

export const YOUTUBE_VIDEOS: YouTubeVideoItem[] = [
  {
    id: 'bKE4bU0nLcc',
    title: 'Brand Ads Video',
    format: 'wide',
    formatLabel: '16:9 Widescreen',
    tag: 'Commercial Brand Ad',
    url: 'https://youtu.be/bKE4bU0nLcc',
  },
  {
    id: '7Z2B17Blbj0',
    title: 'School Promotion Ads Video',
    format: 'short',
    formatLabel: '9:16 Short',
    tag: 'Education Promo',
    url: 'https://youtube.com/shorts/7Z2B17Blbj0',
  },
  {
    id: '3B-7T72KJCQ',
    title: 'Brands Promotion Ads Video',
    format: 'short',
    formatLabel: '9:16 Short',
    tag: 'Brand Promotion',
    url: 'https://youtube.com/shorts/3B-7T72KJCQ',
  },
  {
    id: 'NVOVdtXIujc',
    title: 'Promotion Ads Video for Business',
    format: 'short',
    formatLabel: '9:16 Short',
    tag: 'Business Promo',
    url: 'https://youtube.com/shorts/NVOVdtXIujc',
  },
  {
    id: 'JpfcbJAd7M0',
    title: 'Digital Marketing Company Ads',
    format: 'short',
    formatLabel: '9:16 Short',
    tag: 'Agency Ad Reel',
    url: 'https://youtube.com/shorts/JpfcbJAd7M0',
  },
  {
    id: 'xPDd5w0TBs8',
    title: 'Brand Promotion Ads Video',
    format: 'short',
    formatLabel: '9:16 Short',
    tag: 'Product Ad Cut',
    url: 'https://youtube.com/shorts/xPDd5w0TBs8',
  },
  {
    id: 'a8f92xEnklI',
    title: 'Business Ads Video',
    format: 'short',
    formatLabel: '9:16 Short',
    tag: 'Local Business Ad',
    url: 'https://youtube.com/shorts/a8f92xEnklI',
  },
  {
    id: 'FUPYEd_g1Nw',
    title: 'A to Z Alphabets Video',
    format: 'short',
    formatLabel: '9:16 Short',
    tag: 'Educational Short',
    url: 'https://youtube.com/shorts/FUPYEd_g1Nw',
  },
  {
    id: 'w_SRDCVSwuU',
    title: 'Ads Video',
    format: 'short',
    formatLabel: '9:16 Short',
    tag: 'Social Reel Ad',
    url: 'https://youtube.com/shorts/w_SRDCVSwuU',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'rentmyspace-marketplace',
    title: 'RentMySpace Rental Marketplace',
    category: 'websites',
    categoryLabel: 'Websites',
    projectType: 'Completed Work',
    year: '2026',
    summary:
      'Full-featured room, shop, home, and office rental platform with location search, photo listings, mobile app view, and dedicated Owner, Tenant, and Admin dashboards.',
    challenge:
      'Local tenants and property owners need an effortless way to post rooms or shops with photos, track bookings, and connect directly—without complex portals.',
    deliverables: [
      'Property Browse & Search Platform',
      'Owner, Tenant & Admin Dashboards',
      'Mobile-First Listing Interface',
      'UPI / Card Payment Integration Ready',
    ],
    formatSpec: 'Web Marketplace · Mobile & Desktop',
    turnaround: '3–4 Weeks',
    imageUrl: '/assets/aistudio/RentMySpace_Rental_Marketplace_Showcase_21f0ff55_21f0ff55.png',
    imageAlt: 'RentMySpace Rental Marketplace showcase featuring home page, mobile app, and owner, tenant, and admin dashboards',
    imageFit: 'contain',
    imageBg: 'bg-[#0b1120]',
    featured: true,
  },
  {
    id: 'apexdev-studio-website',
    title: 'ApexDev Studio Website',
    category: 'websites',
    categoryLabel: 'Websites',
    projectType: 'Completed Work',
    year: '2026',
    summary:
      'Modern dark-mode web agency landing page built to highlight custom development services, tech stack capabilities, and featured client case studies.',
    challenge:
      'Software agencies need immediate technical credibility and a crisp conversion flow for startups seeking web apps and product builds.',
    deliverables: [
      'High-Contrast Dark Hero & Services Grid',
      'Featured Project Carousel Layout',
      'Consultation & Project Inquiry CTA',
      'Responsive Desktop & Mobile Layout',
    ],
    formatSpec: 'Business Website · Responsive Web',
    turnaround: '1–2 Weeks',
    imageUrl: '/assets/aistudio/WEBSITE_BUILDER_897c375b.png',
    imageAlt: 'ApexDev Studio dark agency website layout showing hero banner, services, and featured projects',
    imageFit: 'cover',
    imagePosition: 'object-center',
    imageBg: 'bg-[#12131a]',
  },
  {
    id: 'carefirst-medical-center',
    title: 'CareFirst Medical Center',
    category: 'websites',
    categoryLabel: 'Websites',
    projectType: 'Completed Work',
    year: '2026',
    summary:
      'Clean, trustworthy hospital and clinic website featuring quick appointment booking, medical specialties directory, emergency contact strip, and doctor profiles.',
    challenge:
      'Patients visiting a healthcare website need calm clarity and immediate access to emergency numbers, specialties, and doctor booking.',
    deliverables: [
      'Emergency Hotline & Booking Header',
      'Medical Specialties & Care Directory',
      'Doctor Profiles & Trust Sections',
      'Mobile-Friendly Appointment Flow',
    ],
    formatSpec: 'Healthcare Website · Patient Booking UI',
    turnaround: '2–3 Weeks',
    imageUrl: '/assets/aistudio/DOCTOR_789c4df4.png',
    imageAlt: 'CareFirst Medical Center healthcare website with appointment booking and specialties grid',
    imageFit: 'cover',
    imagePosition: 'object-center',
    imageBg: 'bg-[#eef4f6]',
  },
  {
    id: 'daily-crumb-bakery',
    title: 'The Daily Crumb Bakery & Cafe',
    category: 'websites',
    categoryLabel: 'Websites',
    projectType: 'Completed Work',
    year: '2026',
    summary:
      'Warm artisanal food and bakery ordering website showcasing fresh daily menus, online pickup options, product cards with quick add-to-order actions, and brand story.',
    challenge:
      'Food brands convert best when photography feels warm and appetizing and customers can browse favorites and order in two clicks.',
    deliverables: [
      'Hero Menu & Pickup Ordering Banner',
      'Daily Favorites Product Grid',
      'Add-to-Order Shopping Flow',
      'Mobile-Ready Storefront Design',
    ],
    formatSpec: 'Food & Cafe Website · Online Ordering UI',
    turnaround: '1–2 Weeks',
    imageUrl: '/assets/aistudio/FAST_FOOD_WEBSITE_15a282f7.png',
    imageAlt: 'The Daily Crumb artisanal bakery website showing fresh breads, menu favorites, and online ordering',
    imageFit: 'cover',
    imagePosition: 'object-center',
    imageBg: 'bg-[#f4e8da]',
  },
  {
    id: 'solvify-digital-visiting-card',
    title: 'Solvify Digital Visiting Card',
    category: 'social-posts',
    categoryLabel: 'Social Posts',
    projectType: 'Completed Work',
    year: '2026',
    summary:
      'Branded digital visiting card created for Solvify Digital & Marketing (Kuldeep Shrivas) with portrait framing, direct call/email links, website QR code, and social channels.',
    challenge:
      'Modern business owners need a shareable WhatsApp-ready card that puts phone number, website, QR code, and social links in one crisp screen.',
    deliverables: [
      'Custom Branded Digital Visiting Card',
      'Portrait, QR Code & Social Icon Layout',
      'WhatsApp & Print-Ready Export',
      'Cohesive Blue & White Brand System',
    ],
    formatSpec: 'Digital Card · Print & WhatsApp Ready',
    turnaround: '2–3 Days',
    imageUrl: '/assets/aistudio/Digi_Visiting_Card_solvify_rentlohub_3ec79bed.png',
    imageAlt: 'Solvify Digital & Marketing digital visiting card for Kuldeep Shrivas with phone, email, website, and QR code',
    imageFit: 'contain',
    imageBg: 'bg-white',
  },
  {
    id: 'hostinger-offer-post',
    title: 'Hostinger 20% Off Offer Post',
    category: 'social-posts',
    categoryLabel: 'Social Posts',
    projectType: 'Completed Work',
    year: '2026',
    summary:
      'High-conversion Hindi and English promotional social media poster crafted for hosting affiliate offers, featuring bold discount typography, trust highlights, and clear call-to-action.',
    challenge:
      'Offer posters need to communicate the discount, key features, and next step immediately on mobile feeds without feeling unreadable.',
    deliverables: [
      'Promotional Feed Poster (4:5 / 3:4)',
      'Hindi & English Typography Hierarchy',
      'Feature Checklist & CTA Banner',
      'Social-Ready High Resolution Export',
    ],
    formatSpec: 'Instagram & Facebook Promo Post',
    turnaround: '1–2 Days',
    imageUrl: '/assets/aistudio/POST_828bfed0.png',
    imageAlt: 'Hostinger hosting 20 percent off promotional social media post design',
    imageFit: 'contain',
    imageBg: 'bg-[#190c33]',
  },
  {
    id: 'motivational-hindi-post',
    title: 'Motivational Brand Post',
    category: 'social-posts',
    categoryLabel: 'Social Posts',
    projectType: 'Completed Work',
    year: '2026',
    summary:
      'Dramatic 3D-illustrated Hindi motivational social media graphic built for personal brands and creator pages to drive high saves, shares, and audience engagement.',
    challenge:
      'Creator engagement posts stand out when expressive visual storytelling pairs with punchy, readable headline typography and warm gold accents.',
    deliverables: [
      'Custom 3D Visual Post Composition',
      'Hindi Quote & Icon Highlight Grid',
      'Warm Dark-Mode Brand Styling',
      'Ready-to-Post High Resolution File',
    ],
    formatSpec: 'Instagram & Social Feed Creative',
    turnaround: '1–2 Days',
    imageUrl: '/assets/aistudio/POST__2__5b03e950.png',
    imageAlt: 'Hindi motivational quote social media post featuring 3D illustrated character in armchair',
    imageFit: 'contain',
    imageBg: 'bg-[#090807]',
  },
  {
    id: 'yt-thumb-digital-marketing',
    title: 'Digital Marketing Truth Thumbnail',
    category: 'thumbnails',
    categoryLabel: 'Thumbnails',
    projectType: 'Completed Work',
    year: '2026',
    summary:
      'High-CTR YouTube thumbnail crafted for marketing and educational creators, pairing expressive reaction framing with bold red/black contrast bars and sharp headline legibility.',
    challenge:
      'Viewers decide whether to click in less than a second. Strong visual contrast, clear emotion, and oversized type make the title readable even at small mobile sizes.',
    deliverables: [
      '1280×720 High-CTR YouTube Thumbnail',
      'Subject Cutout & Color Contrast Grading',
      'Bold Headline & Subscribe Visual Accents',
      'Mobile Feed Readability Check',
    ],
    formatSpec: '16:9 YouTube Thumbnail · PNG',
    turnaround: '1 Day',
    imageUrl: '/assets/aistudio/1_eeca2041.png',
    imageAlt: 'Digital Marketing Shocking Truth Revealed YouTube thumbnail design',
    imageFit: 'contain',
    imagePosition: 'object-center',
    imageBg: 'bg-white',
  },
  {
    id: 'yt-thumb-top-10-earning',
    title: 'Top 10 Earning Moments Thumbnail',
    category: 'thumbnails',
    categoryLabel: 'Thumbnails',
    projectType: 'Completed Work',
    year: '2026',
    summary:
      'Vibrant yellow-and-red YouTube thumbnail designed for finance, earning, and listicle channels using bright comic burst framing, clean growth graphics, and expressive portrait focus.',
    challenge:
      'Finance and top-10 videos compete intensely in suggested feeds. High-energy color blocking and clean visual hierarchy immediately draw attention to the core hook.',
    deliverables: [
      '1280×720 High-CTR YouTube Thumbnail',
      'Expressive Portrait Lighting & Rim Glow',
      'Custom Coin Stack & Icon Composition',
      'Ready-to-Upload High Resolution Export',
    ],
    formatSpec: '16:9 YouTube Thumbnail · PNG',
    turnaround: '1 Day',
    imageUrl: '/assets/aistudio/2_c5bd7a48.png',
    imageAlt: 'Top 10 Earning Shocking Moments YouTube thumbnail design',
    imageFit: 'contain',
    imagePosition: 'object-center',
    imageBg: 'bg-[#f4c425]',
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
      'Scroll-stopping campaign posters, swipeable educational carousels, digital visiting cards, festive offer graphics, and cohesive brand identity templates that give your business a polished, trustworthy look.',
    deliverables: [
      'Monthly Social Media Post Packs',
      'Educational & Promo Carousels',
      'Digital Visiting Cards & Posters',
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
