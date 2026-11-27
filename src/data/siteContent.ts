export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface MediaAsset {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface ServiceCategory {
  id: string;
  index: string;
  name: string;
  heading: string;
  description: string;
  benefit: string;
  included: string[];
  ctaLabel: string;
  enquiryProjectType: string;
  image: MediaAsset;
  featured?: boolean;
  portfolioFilter?: PortfolioCategory;
}

export type PortfolioCategory =
  | 'All'
  | 'Full Transformations'
  | 'Patios & Masonry'
  | 'Outdoor Living'
  | 'Structures & Planting'
  | 'Driveways & Boundaries';

export interface PortfolioProject {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, 'All'>;
  setting: string;
  summary: string;
  features: string[];
  materials: string[];
  outcome: string;
  enquiryProjectType: string;
  image: MediaAsset;
  span: 'wide' | 'tall' | 'standard';
}

export interface FounderProfile {
  initials: string;
  name: string;
  role: string;
  summary: string;
  highlights: string[];
}

export interface StrengthPillar {
  index: string;
  title: string;
  description: string;
}

export interface ProcessStage {
  index: string;
  title: string;
  description: string;
}

export interface TestimonialItem {
  id: string;
  author: string;
  source: 'Client Testimonial' | 'Google Review';
  quote: string;
  focus: string;
}

export const SITE_CONTACT = {
  companyName: 'Layis Landscaping',
  phoneDisplay: '07855 552990',
  phoneHref: 'tel:+447855552990',
  email: 'info@layislandscaping.co.uk',
  emailHref: 'mailto:info@layislandscaping.co.uk',
  instagramUrl: 'https://www.instagram.com/layis_landscaping/',
  facebookUrl: 'https://www.facebook.com/LayisLandscaping/',
  locationShort: 'Tring, Hertfordshire',
} as const;

export const MEDIA_ASSETS = {
  heroGarden: {
    src: '/src/assets/images/layis_hero_garden_1795803818774.jpg',
    alt: 'Contemporary landscaped garden featuring honed limestone terrace, stone steps, dark timber pergola, raised planters and lawn',
    width: 1600,
    height: 900,
  },
  showGardenKitchen: {
    src: '/src/assets/images/layis_show_garden_kitchen_1795803820792.jpg',
    alt: 'Show garden featuring a bespoke outdoor kitchen with custom concrete worktop, composite slatted fencing, timber-clad steps, balcony balustrade and cedar sauna',
    width: 1600,
    height: 900,
  },
  patioBrickwork: {
    src: '/src/assets/images/layis_patio_brickwork_1795803822146.jpg',
    alt: 'Natural stone patio with brickwork retaining wall, recessed lit steps, stepping stones set into turf and structured planting borders',
    width: 1200,
    height: 900,
  },
  drivewayFencing: {
    src: '/src/assets/images/layis_driveway_fencing_1795803823547.jpg',
    alt: 'Block-paved residential driveway with brick border edging, natural stone entrance path and horizontal slatted timber and composite fencing',
    width: 1200,
    height: 900,
  },
  pergolaWaterPlanting: {
    src: '/src/assets/images/layis_pergola_water_planting_1795803824703.jpg',
    alt: 'Bespoke timber garden pergola over a paved seating terrace beside a natural stone cascading water wall, reflective pond and layered planting',
    width: 1200,
    height: 900,
  },
  tieredGardenLighting: {
    src: '/src/assets/images/layis_tiered_garden_lighting_1795803823874.jpg',
    alt: 'Tiered residential garden at dusk with natural limestone steps, raised oak planters, circular fire pit seating and warm architectural garden lighting',
    width: 1200,
    height: 900,
  },
} satisfies Record<string, MediaAsset>;

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'services', label: 'Services', href: '#services' },
  { id: 'our-work', label: 'Our Work', href: '#our-work' },
  { id: 'our-process', label: 'Our Process', href: '#our-process' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const APPROACH_POINTS = [
  {
    index: '01',
    title: 'How You Use Your Space',
    detail: 'Understanding daily routines, family priorities, privacy needs and how you want to spend time outdoors.',
  },
  {
    index: '02',
    title: 'Reading the Property and Levels',
    detail: 'Assessing boundaries, aspect, existing levels and access so the garden sits naturally alongside the house.',
  },
  {
    index: '03',
    title: 'Considered Design Development',
    detail: 'Shaping clear layouts and practical circulation before construction starts, or building from an existing designer’s plan.',
  },
  {
    index: '04',
    title: 'Materials That Age Well',
    detail: 'Choosing natural stone, porcelain, timber, brickwork and planting suited to the character of the property.',
  },
  {
    index: '05',
    title: 'Hard and Soft Landscaping Together',
    detail: 'Balancing crisp structural construction with layered trees, shrubs, turf and natural water features.',
  },
  {
    index: '06',
    title: 'Careful On-Site Craftsmanship',
    detail: 'Delivering every foundation, joint, edge and finish with practical building discipline and close attention to detail.',
  },
];

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: 'garden-design',
    index: '01',
    name: 'Garden Design and Planning',
    heading: 'A Clear Vision Before the First Spade Goes In.',
    description:
      'From initial ideas to considered garden layouts, we help shape outdoor spaces around your property, priorities and the way you want to live. Every project begins with understanding how you intend to use the garden across the seasons.',
    benefit:
      'Clear planning prevents costly compromises during construction and ensures levels, sightlines, materials and planting work as one cohesive scheme.',
    included: [
      'Garden design and concept development',
      'Layout planning and spatial zoning',
      'Design drawings where required for the project',
      'Collaborating with external garden designers',
      'Turning existing garden designs into completed builds',
    ],
    ctaLabel: 'Discuss Your Garden Design',
    enquiryProjectType: 'Garden design',
    image: MEDIA_ASSETS.heroGarden,
    featured: true,
  },
  {
    id: 'patios-hard-landscaping',
    index: '02',
    name: 'Patios and Hard Landscaping',
    heading: 'Strong Foundations. Beautiful Finishes.',
    description:
      'Paving, steps and masonry set the architectural backbone of a garden. Careful ground preparation, thoughtful material pairing and crisp pointing determine how well a terrace looks and performs for years to come.',
    benefit:
      'Well-built terraces, pathways and level changes make sloping or underused gardens easy to navigate and comfortable to spend time in.',
    included: [
      'Natural stone, porcelain and concrete paving',
      'Patios, seating terraces and garden paths',
      'Brickwork, pointing and masonry detailing',
      'Garden steps and retaining features',
      'Complete hard landscaping construction',
    ],
    ctaLabel: 'Explore Patio and Paving Projects',
    enquiryProjectType: 'Patio and paving',
    portfolioFilter: 'Patios & Masonry',
    image: MEDIA_ASSETS.patioBrickwork,
  },
  {
    id: 'driveways-fencing',
    index: '03',
    name: 'Driveways and Fencing',
    heading: 'A Better First Impression Starts Outside.',
    description:
      'Front entrances and garden boundaries work hard every day. We build durable driveways and well-finished fencing that improve privacy, manage access cleanly and tie into the architecture of your home.',
    benefit:
      'Combines day-to-day durability with tidy sightlines, reliable privacy and visual consistency from the front gate to the rear boundary.',
    included: [
      'Block-paved driveways',
      'Gravel driveways and resin-bound surfaces',
      'Timber fencing and horizontal screening',
      'Composite fencing and metal fencing',
      'Garden boundaries and front entrance paving',
    ],
    ctaLabel: 'Discuss Your Driveway or Fencing',
    enquiryProjectType: 'Driveway',
    image: MEDIA_ASSETS.drivewayFencing,
  },
  {
    id: 'outdoor-kitchens',
    index: '04',
    name: 'Outdoor Kitchens and Entertaining',
    heading: 'Make More of Life Outdoors.',
    description:
      'Create an outdoor space designed for relaxed evenings, family gatherings and entertaining with a bespoke outdoor kitchen and thoughtfully planned surroundings. From custom concrete worktops to integrated seating, every element is built around how you host.',
    benefit:
      'Turns the patio into a practical, sociable extension of the home where cooking, dining and relaxing sit naturally together.',
    included: [
      'Bespoke outdoor kitchens and custom concrete worktops',
      'Dedicated BBQ areas and pizza ovens',
      'Outdoor entertaining spaces and dining terraces',
      'Integrated seating areas and fire-pit surrounds',
      'Coordinated paving, lighting and boundary screening',
    ],
    ctaLabel: 'Plan an Outdoor Kitchen',
    enquiryProjectType: 'Outdoor kitchen',
    image: MEDIA_ASSETS.showGardenKitchen,
    featured: true,
  },
  {
    id: 'pergolas-structures',
    index: '05',
    name: 'Pergolas and Garden Structures',
    heading: 'Structure, Shade and Character.',
    description:
      'Timber structures bring height, shelter and definition to an open garden. We design and construct bespoke pergolas and seating structures positioned to frame views, soften sunlight and complement surrounding planting.',
    benefit:
      'Creates distinct outdoor rooms with dappled shade and year-round architectural presence, whether standing beside the house or tucked deeper in the garden.',
    included: [
      'Bespoke timber pergolas',
      'Tailored garden structures and framing',
      'Shaded outdoor dining and lounge areas',
      'Integrated outdoor seating structures',
      'Structures coordinated with climbing plants and lighting',
    ],
    ctaLabel: 'Explore Pergola Options',
    enquiryProjectType: 'Pergola or garden structure',
    image: MEDIA_ASSETS.pergolaWaterPlanting,
  },
  {
    id: 'planting-natural-features',
    index: '06',
    name: 'Planting, Lawns and Natural Features',
    heading: 'Bring the Garden to Life.',
    description:
      'Thoughtful soft landscaping and moving water soften hard stone edges and give a garden seasonal rhythm. From freshly laid turf and mature trees to ponds and cascading water walls, we balance structure with living texture.',
    benefit:
      'Softens terraces and boundaries with year-round colour, natural sound and greenery that settles gracefully into its surroundings.',
    included: [
      'Turfing and lawn preparation',
      'Large tree planting and multi-stem specimens',
      'Tailored planting schemes, shrubs and flowers',
      'Ponds, fountains and natural water features',
      'Water walls and cascading water features',
    ],
    ctaLabel: 'Discuss Planting and Garden Features',
    enquiryProjectType: 'Turfing and planting',
    image: MEDIA_ASSETS.tieredGardenLighting,
  },
];

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  'All',
  'Full Transformations',
  'Patios & Masonry',
  'Outdoor Living',
  'Structures & Planting',
  'Driveways & Boundaries',
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'tiered-garden-firepit',
    title: 'Tiered Garden Layout with Fire Pit and Lighting',
    category: 'Full Transformations',
    setting: 'Sloping Residential Plot',
    summary:
      'A multi-level residential garden shaped with natural stone terraces, raised oak planters and an evening seating circle around a central fire pit.',
    features: [
      'Tiered garden levels with broad natural stone steps',
      'Raised timber planters with layered perennial planting',
      'Curved stone seating around a dedicated fire pit',
      'Subtle evening garden lighting across steps, trees and fencing',
    ],
    materials: ['Natural limestone paving', 'Hardwood timber planters', 'Horizontal slatted fencing', 'Low-voltage garden lighting'],
    outcome: 'Changed a sloping plot into connected terraces usable from daytime through evening.',
    enquiryProjectType: 'Complete garden transformation',
    image: MEDIA_ASSETS.tieredGardenLighting,
    span: 'wide',
  },
  {
    id: 'wigginton-outdoor-living',
    title: 'Outdoor Kitchen, Decked Steps and Sauna Zone',
    category: 'Outdoor Living',
    setting: 'Wigginton Show Garden',
    summary:
      'An outdoor living showcase uniting a bespoke outdoor kitchen with custom concrete worktop, composite slatted boundaries, Millboard-clad steps and a cedar sauna.',
    features: [
      'Bespoke outdoor kitchen with custom poured concrete worktop',
      'Millboard decking used to clad garden stairs',
      'Balcony balustrades and composite slatted fencing wall',
      'Integrated outdoor seating and feature sauna',
    ],
    materials: ['Custom concrete worktop', 'Millboard decking', 'Composite slatted fencing', 'Glass and dark metal balustrades'],
    outcome: 'Demonstrates how cooking, seating, level changes and wellness features can sit within one cohesive garden layout.',
    enquiryProjectType: 'Outdoor kitchen',
    image: MEDIA_ASSETS.showGardenKitchen,
    span: 'standard',
  },
  {
    id: 'sandstone-patio-brickwork',
    title: 'Natural Stone Terrace, Brickwork and Stepping Stones',
    category: 'Patios & Masonry',
    setting: 'Hertfordshire Residence',
    summary:
      'Precision-laid natural stone paving framed by brick retaining walls, recessed illuminated steps and stone stepping stones set cleanly into a fresh lawn.',
    features: [
      'Natural sandstone paving with crisp joint detailing',
      'Retaining brickwork with clean pointing',
      'Wide recessed steps with subtle under-tread illumination',
      'Stepping stones linking the terrace to newly turfed lawn',
    ],
    materials: ['Natural sandstone paving', 'Facing brickwork', 'Freshly laid turf', 'Structured border planting'],
    outcome: 'Provides a generous dining terrace with clean transitions down to the main lawn.',
    enquiryProjectType: 'Patio and paving',
    image: MEDIA_ASSETS.patioBrickwork,
    span: 'standard',
  },
  {
    id: 'pergola-water-wall',
    title: 'Timber Pergola, Cascading Water Wall and Planting',
    category: 'Structures & Planting',
    setting: 'Private Rear Garden',
    summary:
      'A bespoke oak and blackened-timber pergola creating a sheltered seating retreat beside a stone cascading water wall, reflective pond and layered planting.',
    features: [
      'Bespoke timber pergola with slatted shade detailing',
      'Natural stone cascading water wall feeding a calm pond',
      'Multi-stem trees and layered shade-tolerant planting',
      'Paved seating platform framed by gravel and lawn',
    ],
    materials: ['Bespoke oak and dark-stained timber', 'Natural stone walling', 'Reflective pond liner and coping', 'Mixed perennial planting'],
    outcome: 'Introduces architectural height, gentle water sound and sheltered seating away from the house.',
    enquiryProjectType: 'Pergola or garden structure',
    image: MEDIA_ASSETS.pergolaWaterPlanting,
    span: 'standard',
  },
  {
    id: 'front-entrance-driveway',
    title: 'Block-Paved Driveway, Entrance Path and Slatted Fencing',
    category: 'Driveways & Boundaries',
    setting: 'Residential Frontage',
    summary:
      'A renewed front entrance pairing a block-paved driveway and brick border edging with a natural stone pathway and composite slatted boundary fencing.',
    features: [
      'Block-paved driveway with contrasting brick edging',
      'Natural stone front entrance pathway',
      'Contemporary slatted timber and composite boundary screening',
      'Neat clipped evergreen borders and gravel margins',
    ],
    materials: ['Charcoal and buff block paving', 'Natural stone paving slabs', 'Composite and timber fencing', 'Evergreen hedging'],
    outcome: 'Delivers practical off-street parking alongside a tidy, welcoming approach to the front door.',
    enquiryProjectType: 'Driveway',
    image: MEDIA_ASSETS.drivewayFencing,
    span: 'standard',
  },
  {
    id: 'dining-terrace-pergola',
    title: 'Full Garden Transformation with Pergola and Raised Beds',
    category: 'Full Transformations',
    setting: 'Chilterns Edge Property',
    summary:
      'An architectural limestone terrace stepping down to a structured lawn, framed by a bespoke dining pergola, raised planters and multi-stem silver birch trees.',
    features: [
      'Honed limestone terrace with wrap-around garden steps',
      'Bespoke dining pergola with warm overhead lighting',
      'Raised planters and large multi-stem tree planting',
      'Integrated lounge terrace connecting directly to bi-fold doors',
    ],
    materials: ['Honed natural limestone', 'Dark-stained structural timber', 'Raised steel and timber planters', 'Multi-stem birch trees'],
    outcome: 'Connects indoor living spaces seamlessly to dining, lounging and open lawn zones.',
    enquiryProjectType: 'Complete garden transformation',
    image: MEDIA_ASSETS.heroGarden,
    span: 'wide',
  },
];

export const SHOW_GARDEN_FEATURES = [
  'Bespoke outdoor kitchen layout',
  'Custom poured concrete worktop',
  'Composite slatted fencing and feature wall',
  'Millboard decking used to clad garden stairs',
  'Balcony balustrades',
  'Dedicated integrated seating area',
  'Feature garden sauna',
  'Coordinated planting and outdoor living details',
];

export const FOUNDERS: FounderProfile[] = [
  {
    initials: 'CB',
    name: 'Christopher Ballard',
    role: 'Co-Founder · Garden Design & Construction',
    summary:
      'Christopher brings over 30 years of personal experience in construction alongside formal training as a graduate of the London School of Garden Design. His background bridges art, garden design, landscape architecture and hands-on building, ensuring that ideas on paper translate cleanly into enduring structures on site.',
    highlights: [
      'Over 30 years of individual experience in construction',
      'Graduate of the London School of Garden Design',
      'Combines landscape architecture principles with practical construction',
      'Focuses on structure, levels, buildability and long-term finish',
    ],
  },
  {
    initials: 'LD',
    name: 'Layton Dyer',
    role: 'Co-Founder · Visual Direction & Practical Design',
    summary:
      'With a background in image retouching and printing, Layton brings a distinct artistic perspective and a trained eye for proportion, surface texture and visual balance. He focuses closely on aesthetics, detailing and practical design so every finished garden feels resolved from every viewpoint.',
    highlights: [
      'Professional background in image retouching and printing',
      'Artistic eye for composition, colour and material balance',
      'Dedicated focus on visual aesthetics and fine finishing details',
      'Practical design thinking grounded in everyday outdoor use',
    ],
  },
];

export const WHY_CHOOSE_PILLARS: StrengthPillar[] = [
  {
    index: '01',
    title: 'Designed Around You',
    description:
      'Every project begins by listening carefully to how you want to use your outdoor space—whether for quiet evenings, family time, entertaining or simply enjoying a better view from the house.',
  },
  {
    index: '02',
    title: 'Design and Construction Together',
    description:
      'Because garden design knowledge and practical building experience sit within the same studio, proposals are grounded in real site conditions, drainage, levels and build quality from the outset.',
  },
  {
    index: '03',
    title: 'Attention to Detail',
    description:
      'The difference between an ordinary garden and a lasting one lies in the junctions—stone cuts, mortar pointing, step proportions, timber joinery and how planting softens the hard edges.',
  },
  {
    index: '04',
    title: 'A Personal Approach',
    description:
      'Founders Christopher Ballard and Layton Dyer stay closely involved in understanding your requirements, guiding material choices and overseeing the finished landscaping work.',
  },
];

export const PROCESS_STAGES: ProcessStage[] = [
  {
    index: '01',
    title: 'Initial Conversation',
    description:
      'We start by discussing your ideas, priorities, lifestyle and what you would like to change or achieve in your garden.',
  },
  {
    index: '02',
    title: 'Site Visit and Understanding',
    description:
      'A visit to your property lets us assess the garden’s layout, dimensions, levels, access, boundaries and existing features in person.',
  },
  {
    index: '03',
    title: 'Design and Material Choices',
    description:
      'We develop a proposed layout and talk through suitable materials, structures, planting and garden features suited to your home.',
  },
  {
    index: '04',
    title: 'Quotation and Preparation',
    description:
      'Before any ground is broken, we define the full project scope, specified materials and practical site requirements clearly.',
  },
  {
    index: '05',
    title: 'Construction and Completion',
    description:
      'Our team carries out the agreed hard and soft landscaping work with care and precision, bringing the completed garden to life.',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'tom-wade',
    author: 'Tom Wade',
    source: 'Client Testimonial',
    focus: 'Complete Garden Transformation',
    quote:
      'Layis Landscaping were responsible for transforming our garden from an unsightly, impractical space into a well-crafted and functional extension of our home.',
  },
  {
    id: 'stuart-rouse',
    author: 'Stuart Rouse',
    source: 'Client Testimonial',
    focus: 'Design Vision & Craftsmanship',
    quote:
      'Layis Landscaping undertook a challenging and lengthy project, delivering a remarkable outcome. Their artistry and vision in seeing the finished result both at the start of the project and during the build stood out—and the work has stood the test of time.',
  },
  {
    id: 'kate-perez',
    author: 'Kate Perez',
    source: 'Client Testimonial',
    focus: 'Sloping Site, Terracing & Lighting',
    quote:
      'The team brought real enthusiasm to our patio and garden redesign, making clever use of terracing across a sloping site alongside garden lighting, a second patio and a dedicated children’s play area.',
  },
  {
    id: 'anna-chris-armitage',
    author: 'Anna & Chris Armitage',
    source: 'Client Testimonial',
    focus: 'Quality Workmanship',
    quote:
      'They take genuine pride in their workmanship, which was consistently carried out to the highest standard throughout the project.',
  },
  {
    id: 'emma-edrich',
    author: 'Emma Edrich',
    source: 'Google Review',
    focus: 'Tailored Sensory Garden',
    quote:
      'Layis Landscaping created a sensory garden tailored carefully to our specific needs, turning the space into a calm, thoughtful and genuinely therapeutic garden.',
  },
  {
    id: 'anita-parry',
    author: 'Anita Parry',
    source: 'Google Review',
    focus: 'Patio, Water Features & Structures',
    quote:
      'Praised Chris Ballard and the team for a comprehensive build bringing together a generous patio, fountain, lighting, colonnade, natural pond, fencing and garden shed.',
  },
  {
    id: 'giles-robertson',
    author: 'Giles Robertson',
    source: 'Google Review',
    focus: 'Design Planning & Execution',
    quote:
      'Recommended Chris Ballard and the Layis team across the Chiltern area for their passion, ingenuity, creativity and thoughtful approach from concept to completion.',
  },
  {
    id: 'jt-betteridge',
    author: 'J&T Betteridge',
    source: 'Google Review',
    focus: 'Verified Google Client',
    quote:
      'Brilliant from concept to completion—innovative with design planning and meticulous in bringing every detail of the garden to life.',
  },
];

export const SERVICE_AREAS = [
  {
    area: 'Tring & Wigginton',
    note: 'Home studio base and show garden location (visits by appointment).',
  },
  {
    area: 'Berkhamsted & Chiltern Villages',
    note: 'Regular design and landscaping projects across nearby towns and villages.',
  },
  {
    area: 'Hertfordshire & Surrounding Areas',
    note: 'Serving homeowners across Hertfordshire and neighbouring borders—enquire with your postcode to confirm coverage.',
  },
];

export const PROJECT_TYPES = [
  'Complete garden transformation',
  'Garden design',
  'Patio and paving',
  'Driveway',
  'Fencing',
  'Outdoor kitchen',
  'Pergola or garden structure',
  'Turfing and planting',
  'Water feature',
  'Show garden visit',
  'Other',
] as const;

export const GARDEN_SIZES = [
  'Compact courtyard or town garden',
  'Medium residential garden',
  'Large or tiered garden',
  'Front driveway / entrance area only',
  'Not sure yet',
] as const;
