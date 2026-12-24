export type PageRoute = 'home' | 'services' | 'contact';

export type ServiceCategory = 'all' | 'digital' | 'community' | 'consultation';

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  category: Exclude<ServiceCategory, 'all'>;
  categoryLabel: string;
  deliveryMode: string;
  summary: string;
  deliverables: string[];
  idealFor: string;
}

export interface SocialPlatform {
  id: string;
  name: string;
  handle: string;
  description: string;
  copyLabel: string;
  actionHref?: string;
  actionLabel?: string;
}

export const SITE_INFO = {
  brandName: 'Light Bearer Hub',
  facebookPageName: 'Light Bearer Hub',
  socialHandle: '@LightBearerHub',
  phoneDisplay: '0768445227',
  phoneHref: 'tel:0768445227',
  whatsappHref: 'https://wa.me/254768445227',
  email: 'Lopezwanyonyi56@gmail.com',
  emailHref: 'mailto:Lopezwanyonyi56@gmail.com',
  locationShort: 'Kitale, Kenya',
  locationFull: 'Kitale, Trans Nzoia County, Kenya',
  homeAddressLine1: 'Central Kitale, P.O. Box 30200',
  homeAddressLine2: 'Trans Nzoia County, 30200 Kitale, Kenya',
  homeAddressFull: 'Central Kitale, P.O. Box 30200, Trans Nzoia County, Kenya',
  availability: 'Available by phone, email, and direct social message',
  bioLine:
    'Light Bearer Hub · Kitale (P.O. Box 30200) | Call 0768445227 | Lopezwanyonyi56@gmail.com',
};

export const SOCIAL_PLATFORMS: SocialPlatform[] = [
  {
    id: 'facebook',
    name: 'Facebook',
    handle: 'Light Bearer Hub',
    description: 'Primary community page, updates, announcements, and featured spotlights.',
    copyLabel: 'Copy Page Name',
  },
  {
    id: 'whatsapp',
    name: 'WhatsApp',
    handle: '0768445227',
    description: 'Fast direct messaging for inquiries, bookings, and collaborations.',
    copyLabel: 'Copy Number',
    actionHref: 'https://wa.me/254768445227',
    actionLabel: 'Chat on WhatsApp',
  },
  {
    id: 'instagram',
    name: 'Instagram',
    handle: '@LightBearerHub',
    description: 'Visual highlights, creative snapshots, and short-form stories from Kitale.',
    copyLabel: 'Copy Handle',
  },
  {
    id: 'tiktok',
    name: 'TikTok',
    handle: '@LightBearerHub',
    description: 'Quick updates, local community clips, and behind-the-scenes moments.',
    copyLabel: 'Copy Handle',
  },
  {
    id: 'youtube',
    name: 'YouTube',
    handle: 'Light Bearer Hub',
    description: 'Longer discussions, event recaps, and practical digital guides.',
    copyLabel: 'Copy Channel',
  },
];

export const SITE_IMAGES = {
  hero: {
    src: '/src/assets/images/hero_kitale_light_1798097683361.jpg',
    alt: 'Sunlit glass and timber community studio overlooking the green highland hills of Kitale at morning light',
    fallbackTitle: 'Light Bearer Hub — Kitale',
  },
  about: {
    src: '/src/assets/images/about_community_hub_1798097683662.jpg',
    alt: 'Warm sunlit workspace desk with an open notebook, ceramic mug, and green plant beside a tall window',
    fallbackTitle: 'A Welcoming Space for Ideas and Support',
  },
  digitalService: {
    src: '/src/assets/images/service_digital_content_1798097684086.jpg',
    alt: 'Minimalist creator desk with a laptop, compact camera, and sketchbook bathed in soft natural daylight',
    fallbackTitle: 'Digital & Page Support',
  },
  communityService: {
    src: '/src/assets/images/service_community_gathering_1798097684476.jpg',
    alt: 'Small group of East African community members collaborating warmly around a bright wooden table with notebooks and laptops',
    fallbackTitle: 'Community Connection in Kitale',
  },
};

export const SERVICE_CATEGORIES: { id: ServiceCategory; label: string }[] = [
  { id: 'all', label: 'All Services' },
  { id: 'digital', label: 'Digital & Social' },
  { id: 'community', label: 'Community & Events' },
  { id: 'consultation', label: 'Consultation' },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'facebook-page-management',
    number: '01',
    title: 'Facebook Page Setup & Management',
    category: 'digital',
    categoryLabel: 'Digital & Social',
    deliveryMode: 'Remote or Kitale',
    summary:
      'Structured setup, profile refinement, and steady posting plans to help local businesses and initiatives keep their Facebook page clear, active, and easy to contact.',
    deliverables: [
      'Page profile details, contact buttons, and bio cleanup',
      'Consistent weekly posting rhythm aligned with your audience',
      'Direct message response templates for faster customer replies',
    ],
    idealFor: 'Small businesses, community groups, and personal brands starting or refreshing their Facebook presence.',
  },
  {
    id: 'content-and-updates',
    number: '02',
    title: 'Content Creation & Local Storytelling',
    category: 'digital',
    categoryLabel: 'Digital & Social',
    deliveryMode: 'Remote or On-Site',
    summary:
      'Clear written posts, announcement copy, and visual layout guidance designed to share your message in a relatable, professional way across Facebook and digital channels.',
    deliverables: [
      'Engaging captions and plain-language announcement drafts',
      'Structured post ideas focused on education, updates, and trust',
      'Coordinated rollout plans for new products or community news',
    ],
    idealFor: 'Organizations and creators in Kitale looking for steady, thoughtful communication with their followers.',
  },
  {
    id: 'event-and-initiative-promotion',
    number: '03',
    title: 'Community Highlights & Event Promotion',
    category: 'community',
    categoryLabel: 'Community & Events',
    deliveryMode: 'Kitale & Online',
    summary:
      'Dedicated awareness support for local gatherings, youth forums, workshops, and community programs across Trans Nzoia County.',
    deliverables: [
      'Pre-event announcement posts with clear date and venue details',
      'Reminder posts that make it simple for attendees to call or RSVP',
      'Post-event summary updates highlighting key takeaways and gratitude',
    ],
    idealFor: 'Event hosts, churches, youth initiatives, and neighborhood projects reaching people in Kitale.',
  },
  {
    id: 'local-business-features',
    number: '04',
    title: 'Brand Visibility & Featured Spotlights',
    category: 'community',
    categoryLabel: 'Community & Events',
    deliveryMode: 'Online via Facebook',
    summary:
      'Clean feature posts introducing your venture, service, or project to the Light Bearer Hub audience with direct contact details so interested people can reach you right away.',
    deliverables: [
      'Structured spotlight write-up tailored to your service',
      'Prominent call-to-action including your phone and email',
      'Direct coordination before publishing to confirm every detail',
    ],
    idealFor: 'Entrepreneurs and local service providers looking to build awareness across Kitale and beyond.',
  },
  {
    id: 'direct-consultation',
    number: '05',
    title: 'One-on-One Strategy & Guidance Calls',
    category: 'consultation',
    categoryLabel: 'Consultation',
    deliveryMode: 'Phone or In-Person',
    summary:
      'Focused conversations to help you plan your online communication, clarify your service offerings, or troubleshoot practical next steps for your page or initiative.',
    deliverables: [
      'Practical phone or face-to-face session in Kitale',
      'Honest review of your current page or message clarity',
      'Simple written action checklist sent directly to your email',
    ],
    idealFor: 'Individuals who want clear, grounded feedback before launching a page, campaign, or community effort.',
  },
  {
    id: 'audience-outreach-support',
    number: '06',
    title: 'Direct Outreach & Inquiry Coordination',
    category: 'consultation',
    categoryLabel: 'Consultation',
    deliveryMode: 'Remote',
    summary:
      'Simple workflows that turn Facebook comments, messages, and referrals into clear phone calls and organized email inquiries without losing track of people.',
    deliverables: [
      'Straightforward contact-channel setup for phone and email',
      'Polite follow-up scripts for incoming questions',
      'Guidance on turning casual followers into dependable contacts',
    ],
    idealFor: 'Busy founders and coordinators who want reliable, responsive communication with their community.',
  },
];

export const ABOUT_PRINCIPLES = [
  {
    number: '01',
    title: 'Direct Communication',
    description:
      'No complicated menus or hidden contact forms. Call 0768445227 or email Lopezwanyonyi56@gmail.com to speak directly with the person behind the page.',
  },
  {
    number: '02',
    title: 'Rooted in Kitale',
    description:
      'Built in Kitale, Trans Nzoia County, with an understanding of the local community, small businesses, and everyday conversations that matter here.',
  },
  {
    number: '03',
    title: 'Clear, Practical Help',
    description:
      'Whether you need help shaping a Facebook page, sharing an event update, or planning your next step, every service focuses on useful outcomes you can see.',
  },
];

export const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Reach Out',
    description:
      'Give us a call on 0768445227, send an email to Lopezwanyonyi56@gmail.com, or pick a service on this page to start a message.',
  },
  {
    number: '02',
    title: 'Share Your Goal',
    description:
      'Tell us briefly what you are working on, who you want to reach, and the timeline you have in mind so we can align on the right approach.',
  },
  {
    number: '03',
    title: 'Get Moving',
    description:
      'Once details are confirmed, we get to work promptly and keep you updated by phone or email at every step.',
  },
];
