export const PAYPAL_MERCHANT_EMAIL = 'fluidmotion.tv@gmail.com';
export const PRIMARY_HUB_URL = 'https://fluidmotiontv-oss.github.io/';

export const HARMONIC_TIERS = [
  3, 9, 18, 27, 54, 270, 540, 810, 1800, 2700, 5400,
] as const;

export type HarmonicTier = (typeof HARMONIC_TIERS)[number];

export type ProductCategory =
  | 'All Editions'
  | 'Digital Ebooks'
  | 'Harmonic Audio'
  | 'Curated Assets';

export interface TierOption {
  price: HarmonicTier;
  label: string;
  deliverable: string;
}

export interface StoreProduct {
  id: string;
  sku: string;
  title: string;
  authorOrOrigin: string;
  category: Exclude<ProductCategory, 'All Editions'>;
  formatSummary: string;
  shortTag: string;
  image: string;
  imageAlt: string;
  description: string;
  highlights: string[];
  tiers: TierOption[];
}

export function buildPayPalCheckoutUrl(
  itemName: string,
  amountUsd: number,
  sku?: string
): string {
  const params = new URLSearchParams({
    cmd: '_xclick',
    business: PAYPAL_MERCHANT_EMAIL,
    item_name: itemName,
    amount: amountUsd.toFixed(2),
    currency_code: 'USD',
    no_shipping: '1',
    no_note: '0',
    return: PRIMARY_HUB_URL,
  });
  if (sku) {
    params.set('item_number', sku);
  }
  return `https://www.paypal.com/cgi-bin/webscr?${params.toString()}`;
}

export const HERO_IMAGE = {
  src: '/src/assets/images/hero_wave_motion_1796267734354.jpg',
  alt: 'Golden hour Pacific swell breaking along the Waikato coast in deep teal and seafoam',
};

export const STORE_PRODUCTS: StoreProduct[] = [
  {
    id: 'distinguished-thoughts',
    sku: 'FMTV-BK-001',
    title: 'Distinguished Thoughts',
    authorOrOrigin: 'Dr. Agonine',
    category: 'Digital Ebooks',
    formatSummary: 'EPUB & Archival PDF · 240 Pages',
    shortTag: 'Digital Edition',
    image: '/src/assets/images/book_distinguished_thoughts_1796267735837.jpg',
    imageAlt: 'Hardcover and digital edition presentation of Distinguished Thoughts by Dr. Agonine on travertine stone',
    description:
      'Collected philosophical essays and structural meditations by Dr. Agonine on harmonic cadence, coastal stillness, and independent digital stewardship.',
    highlights: [
      'DRM-free EPUB and high-resolution illustrated PDF',
      'Includes Dr. Agonine’s annotated marginalia and harmonic ratio plates',
      'Instant digital fulfillment upon PayPal confirmation',
    ],
    tiers: [
      {
        price: 9,
        label: 'Reader Edition',
        deliverable: 'DRM-free EPUB & PDF',
      },
      {
        price: 27,
        label: 'Annotated Monograph',
        deliverable: 'EPUB, PDF + Margin Notes Folio',
      },
      {
        price: 54,
        label: 'Patron Archive',
        deliverable: 'Monograph + Audio Narration Stems',
      },
    ],
  },
  {
    id: 'fluid-motion-future',
    sku: 'FMTV-BK-002',
    title: 'The Fluid Motion of the Future',
    authorOrOrigin: 'Fluid Motion TV Press',
    category: 'Digital Ebooks',
    formatSummary: 'Digital Monograph · 184 Pages',
    shortTag: 'New Release',
    image: '/src/assets/images/book_fluid_motion_future_1796267736217.jpg',
    imageAlt: 'Slate-teal monograph edition of The Fluid Motion of the Future resting on coastal basalt',
    description:
      'A visual and kinetic manifesto detailing hydrodynamic aesthetics, local-first publishing, and sovereign media ecosystems built for longevity.',
    highlights: [
      'High-DPI vector diagrams and coastal case studies',
      'Complete 3×3 sovereign publishing blueprint',
      'Formatted for desktop, e-ink tablets, and print reference',
    ],
    tiers: [
      {
        price: 9,
        label: 'Standard Ebook',
        deliverable: 'EPUB & Screen PDF',
      },
      {
        price: 18,
        label: 'Studio Monograph',
        deliverable: 'Ebook + Vector Plate Set',
      },
      {
        price: 54,
        label: 'Collector Bundle',
        deliverable: 'Both Flagship Ebooks + Asset Plates',
      },
    ],
  },
  {
    id: 'unisounds-harmonic-deck',
    sku: 'FMTV-AU-003',
    title: 'Unisounds 432Hz / 528Hz Deck Pack',
    authorOrOrigin: 'fluidmotiontv.site',
    category: 'Harmonic Audio',
    formatSummary: '24-bit WAV & FLAC · 9 Sessions',
    shortTag: '432Hz · 528Hz',
    image: '/src/assets/images/audio_unisounds_deck_1796267738100.jpg',
    imageAlt: 'Brushed aluminum and brass harmonic audio interface on limestone',
    description:
      'Pure, unclipped 432Hz and 528Hz harmonic drone beds and spatial ambient loops tuned for deep focus, breathwork, and studio reference.',
    highlights: [
      '24-bit / 96kHz lossless WAV masters with zero compression',
      'Seamless loop points engineered for continuous playback',
      'Audition live directly in the Unisounds Deck below',
    ],
    tiers: [
      {
        price: 18,
        label: 'Listener Pack',
        deliverable: '9 Lossless FLAC & WAV Tracks',
      },
      {
        price: 54,
        label: 'Studio Stems',
        deliverable: 'Isolated 432Hz & 528Hz Harmonic Layers',
      },
      {
        price: 270,
        label: 'Spatial Commercial',
        deliverable: 'Gallery & Broadcast Performance License',
      },
    ],
  },
  {
    id: 'symphony-peace-to-the-world',
    sku: 'FMTV-AU-004',
    title: 'Symphony: Peace to the World',
    authorOrOrigin: 'Fluid Motion Sound',
    category: 'Harmonic Audio',
    formatSummary: 'Seed Track & 8-Stem Remix Pack',
    shortTag: 'Seed Track',
    image: '/src/assets/images/hero_wave_motion_1796267734354.jpg',
    imageAlt: 'Pacific swell visual cover for Symphony Peace to the World seed track',
    description:
      'The foundational seed composition from the Symphony modular remix project. Structured around harmonic intervals of 3 and 9 for personal listening or creative remixing.',
    highlights: [
      'Includes master stereo mix plus 8 tempo-synced stems',
      'Harmonic tuning sheet in 432Hz concert pitch',
      'Supports independent creative remix licensing',
    ],
    tiers: [
      {
        price: 3,
        label: 'Seed Single',
        deliverable: 'Master FLAC & 320kbps MP3',
      },
      {
        price: 27,
        label: 'Modular Remix Pack',
        deliverable: '8 Isolated WAV Stems + Chart',
      },
      {
        price: 540,
        label: 'Exhibition License',
        deliverable: 'Full Stem Archive + Public Installation Rights',
      },
    ],
  },
  {
    id: 'ice-plant-seasonal-showcase',
    sku: 'FMTV-AS-005',
    title: 'Ice-Plant Seasonal Asset Folio',
    authorOrOrigin: 'Waikato Coastal Studio',
    category: 'Curated Assets',
    formatSummary: '4K Botanical Plates · Color LUTs',
    shortTag: 'Seasonal Drop',
    image: '/src/assets/images/asset_ice_plant_edition_1796267735181.jpg',
    imageAlt: 'Coastal ice-plant succulents with morning dew on dark volcanic stone',
    description:
      'Curated macro botanical studies and Pacific coastal color grading plates captured during the spring ice-plant bloom along volcanic shorelines.',
    highlights: [
      '27 uncompressed 4K still plates for editorial & spatial backdrops',
      'Custom coastal mineral LUT pack (.cube)',
      'Zero raw scripts — purely curated visual & print-ready assets',
    ],
    tiers: [
      {
        price: 18,
        label: 'Digital Plate Set',
        deliverable: '27 4K Visual Plates',
      },
      {
        price: 270,
        label: 'Archival Folio',
        deliverable: 'Full 6K Plates + Editorial Usage Rights',
      },
      {
        price: 810,
        label: 'Gallery Edition',
        deliverable: 'Signed Fine-Art Print Commission + Digital Folio',
      },
    ],
  },
  {
    id: 'armillary-flowtouch-assets',
    sku: 'FMTV-AS-006',
    title: 'Armillary Globe & FlowTouch Visuals',
    authorOrOrigin: 'fluidmotiontv.tech',
    category: 'Curated Assets',
    formatSummary: 'Curated 3D Textures & Motion Loops',
    shortTag: 'Spatial Pack',
    image: '/src/assets/images/asset_armillary_globe_1796267736622.jpg',
    imageAlt: 'Brushed brass and matte slate armillary sphere sculpture on travertine pedestal',
    description:
      'High-resolution spatial texture maps, brass surface shaders, and seamless 4K oceanic motion loops curated from the Armillary Globe and Motion Canvas archives.',
    highlights: [
      'Curated PBR material textures & seamless ProRes/MP4 loops',
      'Compatible with spatial viewers and installation displays',
      'Backed by sovereign archival stewardship',
    ],
    tiers: [
      {
        price: 27,
        label: 'Creator Asset Pack',
        deliverable: '4K Texture Maps & 6 Motion Loops',
      },
      {
        price: 540,
        label: 'Studio Spatial License',
        deliverable: 'Full 6K Archive & Exhibition Loops',
      },
      {
        price: 1800,
        label: 'Sovereign Patronage',
        deliverable: 'Full Ecosystem Asset Library + Custom Visual Commission',
      },
    ],
  },
];

export interface MatrixSubNode {
  id: string;
  name: string;
  summary: string;
  detail: string;
  metricLabel: string;
  interactiveMode?: 'flowtouch' | 'audio' | 'coastal';
}

export interface SovereignPortalNode {
  id: string;
  domain: string;
  nodeTitle: string;
  pillar: string;
  description: string;
  subNodes: MatrixSubNode[];
}

export const SOVEREIGN_MATRIX: SovereignPortalNode[] = [
  {
    id: 'node-1',
    domain: 'fluidmotiontv.tech',
    nodeTitle: 'Node 01 · Spatial & Visual',
    pillar: 'Interactive Geometry & Wave Motion',
    description:
      'Spatial web canvases, armillary kinematics, and FlowTouch wave fields engineered for tactile exploration.',
    subNodes: [
      {
        id: 'flowtouch-3d',
        name: 'FlowTouch 3D Viewer',
        summary: 'Tactile fluid particle surface with Kombucha harmonic easter egg.',
        detail:
          'Interactive spatial wave canvas responding to pointer velocity and harmonic resonance. Includes the hidden Kombucha fermentation amber mode.',
        metricLabel: 'Interactive Canvas · Easter Egg Ready',
        interactiveMode: 'flowtouch',
      },
      {
        id: 'infinity-flow',
        name: 'Infinity Flow Canvas',
        summary: 'Continuous harmonic vector plane for editorial projection.',
        detail:
          'Seamless kinetic ribbons calibrated to 3:9 harmonic phase ratios without frame stutter.',
        metricLabel: '60 FPS · Vector Wave Field',
      },
      {
        id: 'armillary-globe',
        name: 'Armillary Globe & Motion Web',
        summary: 'Celestial ring kinematics and coastal horizon orientation.',
        detail:
          'Precision brass-and-slate rotational geometry mapped to Southern Hemisphere latitudes.',
        metricLabel: '37.8° S · Waikato Bearing',
      },
    ],
  },
  {
    id: 'node-2',
    domain: 'fluidmotiontv.site',
    nodeTitle: 'Node 02 · Harmonic Audio & Commerce',
    pillar: '432Hz/528Hz Sound & Sovereign Store',
    description:
      'Pure-tone harmonic audio synthesis, modular Peace to the World stems, and curated seasonal storefront editions.',
    subNodes: [
      {
        id: 'unisounds-deck',
        name: 'Unisounds 432Hz / 528Hz Deck',
        summary: 'Dual-oscillator harmonic tuning deck with real-time oscilloscope.',
        detail:
          'Generate pure 432Hz earth resonance, 528Hz solfeggio fifths, and gentle harmonic chords natively in your browser.',
        metricLabel: '432Hz · 528Hz · Pure Sine',
        interactiveMode: 'audio',
      },
      {
        id: 'symphony-pwa',
        name: 'Symphony Modular Remix',
        summary: 'Peace to the World seed track and 8-stem modular arrangement.',
        detail:
          'Harmonic arrangement built around multiples of 3 and 9, available in $3 seed and $27 stem editions.',
        metricLabel: 'Seed Track · $3 / $27 / $540',
      },
      {
        id: 'ice-plant-shop',
        name: 'Ice-Plant Seasonal Showcase',
        summary: 'Curated coastal botanical editions and digital monographs.',
        detail:
          'Seasonal digital photography plates and books routed directly to fluidmotion.tv@gmail.com.',
        metricLabel: 'Multiples of 3 & 9 Only',
      },
    ],
  },
  {
    id: 'node-3',
    domain: 'dragon9.online',
    nodeTitle: 'Node 03 · Grid & Coastal Feed',
    pillar: 'Infrastructure & Waikato Surf Safety',
    description:
      'Local-first node stewardship, atmospheric grid telemetry, and community coastal safety bulletins.',
    subNodes: [
      {
        id: 'taupo-lights',
        name: 'Taupo-Lights Atmospheric Grid',
        summary: 'Regional atmospheric luminance and clean grid harmonic tracking.',
        detail:
          'Monitors atmospheric clarity and solar/geothermal harmonic balance across the central plateau.',
        metricLabel: 'Central Plateau · Clear Sky',
      },
      {
        id: 'argon-d9',
        name: 'Argon-D9-XHardware Node',
        summary: 'Zero-tracking local server stack and WireGuard encrypted mesh.',
        detail:
          'Local-first dragon9 desktop, dragon9top, and mobile Termux relay running Caddy reverse proxy and off-site archival sync.',
        metricLabel: 'Zero-Tracking · WireGuard Mesh',
      },
      {
        id: 'waikato-boardriders',
        name: 'Te-Puaha-o-Waikato Boardriders',
        summary: 'Coastal swell, tide window, and bar crossing safety feed.',
        detail:
          'Live-structured coastal outlook for Port Waikato bar conditions, Tasman swell period, and offshore wind windows.',
        metricLabel: 'Tasman Swell · 1.8m @ 13s',
        interactiveMode: 'coastal',
      },
    ],
  },
];
