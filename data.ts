import { Service, Project, Review, ServiceCoverageArea } from './types';

export const SERVICES: Service[] = [
  {
    id: 'flooring',
    title: 'Boutique Flooring',
    shortDescription: 'Professional hardwood, herringbone, and custom floor layouts crafted for lifetime durability.',
    fullDescription: 'Our boutique flooring service focuses on sourcing and installing premium class hardwood, master-crafted herringbone patterns, and high-performance engineered planks. We handle moisture testing, subfloor leveling, and precision border inlays so your floors remain flawless for generations to come.',
    benefits: [
      'Engineered for long-term structural stability',
      'Flawless geometric subfloor self-leveling',
      'Exclusive premium wood grade sourcing',
      'Increases immediate property resale value by up to 12%'
    ],
    materials: [
      'Select White Oak',
      'Flemish Herringbone Planks',
      'Luxury European Wide Planks',
      'Custom Stains & Eco-Safe Polyurethane'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?auto=format&fit=crop&w=1200&q=80',
    iconName: 'Hammer'
  },
  {
    id: 'tile',
    title: 'Artisanal Tile & Marble',
    shortDescription: 'Unmatched precision tiling, bookmatched marble, and luxury mosaic layouts.',
    fullDescription: 'Tile work is an art form. From custom wet-room systems and curbless showers to magnificent bookmatched marble kitchen backsplashes, Andr’s Construction ensures flawless laser lines, correct schluter trim integration, and 100% waterproof membranes.',
    benefits: [
      'Advanced Schluter-KERDI waterproofing warranty',
      'Precision laser-level alignment (zero lip-page)',
      'Subway, Chevron, and customized mosaic tile layouts',
      'Stain-resistant epoxy grouts for lifetime low-maintenance'
    ],
    materials: [
      'Carrara & Calacatta Marble',
      'Artisanal Glazed Zellige',
      'Large Format Porcelain Panels',
      'High-Performance Glass Mosaics'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1527359396181-c4e3167a4b91?auto=format&fit=crop&w=1200&q=80',
    iconName: 'Grid'
  },
  {
    id: 'remodel',
    title: 'Full Master Remodeling',
    shortDescription: 'Complete high-end transformations of kitchens, master suites, and bath spaces.',
    fullDescription: 'From high-end luxury kitchens to expansive walk-in closets and structural modifications, we guide homeowners from initial architectural rendering to final inspection. Our full remodels emphasize energy-efficient smart building, ergonomic layouts, and modern finishes.',
    benefits: [
      'Complete mechanical, electrical, and structural engineering',
      'Passive-house level thermal and energy upgrades',
      'Bespoke visual layouts with maximized built-in space',
      'Dedicated project manager and daily digital project logs'
    ],
    materials: [
      'Bespoke Built-in Oak cabinetry',
      'Premium Quartzite surfaces',
      'Smart dimmable architectural light grids',
      'High-efficiency soundproof thermal insulation'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1200&q=80',
    iconName: 'Home'
  }
];

export const PROJECTS: Project[] = [
  {
    id: 'project-1',
    title: 'The New Albany Manor',
    category: 'Tile',
    location: 'New Albany, OH',
    description: 'A completely customized architectural home transformation showcasing high-end bookmatched Carrara marble tiling, curbless wet rooms, and premium brass details.',
    beforeUrl: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=800&q=80',
    afterUrl: 'https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1200&q=80',
    galleryUrls: [
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=800&q=80'
    ],
    specs: [
      { label: 'Completion Time', value: '4 Weeks' },
      { label: 'Surface Material', value: 'Calacatta Marble' },
      { label: 'Waterproofing', value: 'Schluter-KERDI System' },
      { label: 'Aesthetic Line', value: 'Contemporary Luxury' }
    ]
  },
  {
    id: 'project-2',
    title: 'Dublin Modern European Herringbone',
    category: 'Flooring',
    location: 'Dublin, OH',
    description: 'Bespoke European White Oak floor layout with premium micro-bevel cuts, installed with sound-dampening acoustic underlay and sealed with master-grade hard wax oil.',
    beforeUrl: 'https://images.unsplash.com/photo-1541123437800-1bb1317badc2?auto=format&fit=crop&w=800&q=80',
    afterUrl: 'https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?auto=format&fit=crop&w=1200&q=80',
    galleryUrls: [
      'https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80'
    ],
    specs: [
      { label: 'Wood Origin', value: 'French White Oak' },
      { label: 'Pattern', value: '45-Degree Herringbone' },
      { label: 'Underlay', value: 'QuietWalk Acoustic LV' },
      { label: 'Protection', value: 'Bona Traffic HD Matte' }
    ]
  },
  {
    id: 'project-3',
    title: 'Upper Arlington Estate Kitchen',
    category: 'Remodel',
    location: 'Upper Arlington, OH',
    description: 'A complete custom remodel involving wall removals to create an integrated open-space living suite with custom rift-sawn white oak millwork, professional range prep station, and dual Quartzite waterfall islands.',
    beforeUrl: 'https://images.unsplash.com/photo-1516455590571-18256e5bb9ff?auto=format&fit=crop&w=800&q=80',
    afterUrl: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80',
    galleryUrls: [
      'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80'
    ],
    specs: [
      { label: 'Structural Changes', value: 'Removed 16ft Load-Bearing Wall' },
      { label: 'Cabinetry', value: 'Custom Sawn White Oak' },
      { label: 'Countertops', value: 'Macaubas Quartzite' },
      { label: 'Appliance Package', value: 'Sub-Zero & Wolf Integrated' }
    ]
  }
];

export const INITIAL_REVIEWS: Review[] = [
  {
    id: 'rev-1',
    name: 'Eleanor Vance',
    location: 'Upper Arlington, OH',
    rating: 5,
    text: '“Andr and his crew are unparalleled. They redid our master bath tiling and herringbone floor last winter. Not only was the detail on the bookmatched quartz immaculate, but their daily cleanup and respect for our home was refreshing. A master of his craft.”',
    date: 'April 14, 2026',
    verified: true
  },
  {
    id: 'rev-2',
    name: 'Marcus Sterling',
    location: 'New Albany, OH',
    rating: 5,
    text: '“We contracted Andr’s team for a complete home renovation including customized hardwood herringbone across the main floor. The precision is stunning. Not a single squeak, perfect expansion gaps, and a flawless grain transition. Strongly recommend!”',
    date: 'May 02, 2026',
    verified: true
  },
  {
    id: 'rev-3',
    name: 'Dr. Sarah Jennings',
    location: 'Dublin, OH',
    rating: 5,
    text: '“Working with a licensed contractor can sometimes be stressful, but Andr provided complete structural drawings, material mockups, and transparent costs from day one. He is incredibly meticulous. Our new luxury curbless glass shower is a work of art.”',
    date: 'March 19, 2026',
    verified: true
  }
];

export const COV_AREAS: ServiceCoverageArea[] = [
  { neighborhood: 'Upper Arlington', completedProjects: 14, featuredProject: 'Estate Kitchen Remodel' },
  { neighborhood: 'New Albany', completedProjects: 9, featuredProject: 'Full Master Bathroom' },
  { neighborhood: 'Dublin', completedProjects: 18, featuredProject: 'Bespoke Herringbone Flooring' },
  { neighborhood: 'Bexley', completedProjects: 6, featuredProject: 'Custom Marble Backsplash' },
  { neighborhood: 'Grandview Heights', completedProjects: 12, featuredProject: 'Boutique Condo Update' },
  { neighborhood: 'Short North / Downtown', completedProjects: 11, featuredProject: 'Modern Hardwood Herringbone' }
];
