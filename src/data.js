// MM Enterprises — Expanded Product & Content Data v2

export const PHONE = '8247475426';
export const PHONE_DISPLAY = '+91 82474 75426';
export const WA_NUM = '918247475426';

export const CATEGORIES = [
  { id: 'all', name: 'All Products', icon: '✨' },
  { id: 'cloth-hangers', name: 'Ceiling Cloth Hangers', icon: '👔', slug: 'ceiling-cloth-hangers' },
  { id: 'invisible-grills', name: 'Invisible Safety Grills', icon: '🛡️', slug: 'invisible-grills' },
  { id: 'pigeon-nets', name: 'Anti-Pigeon Nets', icon: '🕊️', slug: 'pigeon-nets' },
  { id: 'mosquito-nets', name: 'Mosquito Nets', icon: '🦟', slug: 'mosquito-nets' },
  { id: 'shoe-racks', name: 'Metal Shoe Racks', icon: '👟', slug: 'shoe-racks' },
  { id: 'upvc-windows', name: 'UPVC Windows', icon: '🪟', slug: 'upvc-windows' },
];

export const SERVICES = [
  {
    id: 'cloth-hangers',
    slug: 'ceiling-cloth-hangers',
    title: 'Ceiling Cloth Hangers',
    tagline: 'Dry Clothes Effortlessly from Your Ceiling',
    heroDesc: 'Premium stainless steel ceiling-mounted cloth drying hangers with independent pulley systems. Zero floor space, maximum drying capacity. SS 304 & 316 grade materials with smooth dual-bearing pulleys.',
    image: '/images/ceiling-cloth-hangers.jpg',
    badge: 'Best Seller',
    startingPrice: '₹1,999',
    variants: [
      {
        id: 'ch-1', name: 'Pulley Ceiling Hanger (6-Rod SS 304)', price: 2499, priceUnit: 'Installed',
        rating: 4.9, reviews: 342, badge: 'Best Seller', warranty: '5 Years',
        desc: 'Heavy-duty 6-rod ceiling hanger with independent nylon pull cords and genuine SS 304 rust-proof tubes.',
        specs: ['Material: 100% SS 304 Stainless Steel', 'Capacity: Up to 35 kg wet clothes', 'Pulleys: Brass & nylon dual bearings', 'Cord: UV-resistant braided nylon', 'Same-day installation available'],
        features: ['Independent rod lowering', 'Zero floor space', 'Rust & weatherproof', 'Smooth dual bearings'],
        image: '/images/ceiling-cloth-hangers.jpg',
      },
      {
        id: 'ch-2', name: 'Standard 4-Rod Balcony Hanger', price: 1999, priceUnit: 'Installed',
        rating: 4.8, reviews: 189, badge: 'Popular', warranty: '3 Years',
        desc: 'Compact 4-rod pulley hanger ideal for smaller balconies and utility areas.',
        specs: ['Lengths: 4ft, 5ft, 6ft, 7ft, 8ft', 'Rod: 19mm heavy gauge SS pipe', 'Mounting: Powder-coated ceiling brackets', 'Custom sizing available'],
        features: ['Compact footprint', 'Corrosion-resistant', 'Lightweight pulley', 'Durable anchors'],
        image: '/images/apartments.jpg',
      },
      {
        id: 'ch-3', name: 'Premium 8-Rod Extended Hanger', price: 3499, priceUnit: 'Installed',
        rating: 5.0, reviews: 96, badge: 'Premium', warranty: '5 Years',
        desc: 'Full-sized 8-rod system for large balconies. Handles entire family laundry in one go.',
        specs: ['8 independent SS 304 rods', 'Load capacity: 50 kg', 'Extended lengths up to 10ft', 'Reinforced ceiling mounts'],
        features: ['Family-sized capacity', 'Heavy-load rated', 'Premium brass pulleys', 'Lifetime rust-free'],
        image: '/images/invisible-grills.jpg',
      },
    ],
    comparison: {
      headers: ['Feature', 'MM Enterprises (SS 304)', 'Local Fabricators (SS 202/MS)'],
      rows: [
        ['Material Grade', '✓ Genuine SS 304 (Non-Magnetic)', '✕ SS 202 or Mild Steel (Rusts)'],
        ['Pulley System', '✓ Brass + Nylon Dual Bearings', '✕ Cheap Plastic (Jams in months)'],
        ['Pull Cords', '✓ UV-Resistant Braided Nylon', '✕ Thin cotton rope (Frays fast)'],
        ['Warranty', '✓ Written 3–5 Year Replacement', '✕ None / Verbal promise only'],
        ['Installation', '✓ Same-day by trained technicians', '✕ Untrained labor, messy drilling'],
        ['Price Transparency', '✓ All-inclusive printed quote', '✕ Surprise drill/fitting charges'],
      ],
    },
  },
  {
    id: 'invisible-grills',
    slug: 'invisible-grills',
    title: 'Invisible Safety Grills',
    tagline: 'Protect Your Family Without Blocking the View',
    heroDesc: 'High-tensile 316 Marine Grade stainless steel safety cables for balconies, windows, and staircases. Child-safe, pet-safe, and virtually invisible from a distance.',
    image: '/images/invisible-grills.jpg',
    badge: 'Top Safety',
    startingPrice: '₹120/sq.ft',
    variants: [
      {
        id: 'ig-1', name: 'Balcony Invisible Grill (316 Marine SS)', price: 140, priceUnit: 'per sq.ft.',
        rating: 5.0, reviews: 520, badge: 'Top Safety', warranty: '5 Years',
        desc: 'Premium balcony safety solution with 316 Marine Grade cables. 99% view retention.',
        specs: ['Cable: 316 Marine SS with Dupont nylon coat', 'Tensile: Withstands 450 kg impact', 'Spacing: 2" or 3" child-safe', 'Frame: Anodized aluminium track'],
        features: ['Panoramic view intact', 'Child & pet safe', 'Anti-rust marine steel', 'Emergency exit accessible'],
        image: '/images/invisible-grills.jpg',
      },
      {
        id: 'ig-2', name: 'Window & Staircase Invisible Grill', price: 130, priceUnit: 'per sq.ft.',
        rating: 4.9, reviews: 215, badge: 'Architect Choice', warranty: '5 Years',
        desc: 'Sleek safety cables for windows and internal staircases. Society bye-law compliant.',
        specs: ['Cable: 2.5mm/3.0mm with sleeve', 'Cross-stiffeners optional', 'Wire-cutter resistant tested'],
        features: ['Bye-law friendly', 'Minimal aesthetic', '1-day installation', 'Tamper-resistant'],
        image: '/images/home-interior.jpg',
      },
    ],
    comparison: {
      headers: ['Feature', 'MM Enterprises (316 Grade)', 'Local Fabricators'],
      rows: [
        ['Steel Grade', '✓ 316 Marine SS (Lifetime rust-free)', '✕ 304 or lower (Rusts near coast)'],
        ['Tensile Strength', '✓ 450 kg impact tested', '✕ Unknown / untested cables'],
        ['Child Safety Spacing', '✓ Certified 2" gaps', '✕ Uneven spacing'],
        ['Installation', '✓ Professional anodized track', '✕ Drilled hooks, messy finish'],
        ['Warranty', '✓ 5 Year written replacement', '✕ None'],
      ],
    },
  },
  {
    id: 'pigeon-nets',
    slug: 'pigeon-nets',
    title: 'Anti-Pigeon & Bird Nets',
    tagline: 'Keep Your Balcony Clean & Pigeon-Free',
    heroDesc: 'UV-stabilized HDPE balcony netting with stainless steel perimeter wire. 100% bird-proof while allowing full airflow and sunlight.',
    image: '/images/pigeon-nets.jpg',
    badge: 'Essential',
    startingPrice: '₹18/sq.ft',
    variants: [
      {
        id: 'pn-1', name: 'Balcony Anti-Pigeon Net (HDPE)', price: 22, priceUnit: 'per sq.ft.',
        rating: 4.8, reviews: 680, badge: 'Essential', warranty: '5 Years',
        desc: 'High-density polyethylene net with SS perimeter wire and brass hooks.',
        specs: ['Mesh: 25mm × 25mm (zero bird entry)', 'Material: Virgin UV Stabilized HDPE', 'Colors: Pearl & black', 'Fixing: 8mm anchors + SS tension cable'],
        features: ['Humane bird barrier', 'Zero airflow blockage', 'UV-treated', 'Bite-resistant'],
        image: '/images/pigeon-nets.jpg',
      },
      {
        id: 'pn-2', name: 'Heavy Duct & Terrace Netting', price: 18, priceUnit: 'per sq.ft.',
        rating: 4.9, reviews: 310, badge: 'Heavy Duty', warranty: '5 Years',
        desc: 'Engineered for building shafts, terraces, and commercial atriums.',
        specs: ['Mesh: 1mm thick 15-ply knotted twine', 'Breaking: 28 kg per strand', 'Tensioning: Heavy turnbuckles'],
        features: ['Wind resistant', 'Fire-retardant', 'Large void coverage', 'Zero maintenance'],
        image: '/images/home-exterior.jpg',
      },
    ],
    comparison: {
      headers: ['Feature', 'MM Enterprises', 'Cheap Local Nets'],
      rows: [
        ['Material', '✓ Virgin HDPE with UV stabilizer', '✕ Recycled plastic (brittle)'],
        ['Mesh Strength', '✓ 28 kg break strength per strand', '✕ Tears within months'],
        ['UV Protection', '✓ 5+ year UV treatment', '✕ Degrades in 6 months'],
        ['Anchor System', '✓ SS cable + 8mm heavy anchors', '✕ Nails that pull out'],
        ['Warranty', '✓ 5 Year replacement warranty', '✕ No warranty'],
      ],
    },
  },
  {
    id: 'mosquito-nets',
    slug: 'mosquito-nets',
    title: 'Mosquito Nets & Mesh',
    tagline: 'Breathe Fresh Air Without the Bites',
    heroDesc: 'Premium pleated, roller, magnetic, and fixed mosquito mesh solutions with architectural aluminium frames. Keep mosquitoes, flies, and dust out while enjoying fresh ventilation.',
    image: '/images/mosquito-nets.jpg',
    badge: 'Luxury Finish',
    startingPrice: '₹110/sq.ft',
    variants: [
      {
        id: 'mn-1', name: 'Sliding Pleated Mosquito Mesh', price: 240, priceUnit: 'per sq.ft.',
        rating: 4.9, reviews: 420, badge: 'Luxury', warranty: '3 Years',
        desc: 'European zig-zag folding system with slim aluminium frame and imported polyester mesh.',
        specs: ['Frame: 6063-T6 extruded aluminium', 'Mesh: UV-resistant pleated polyester', 'Track: Barrier-free bottom track', 'Colors: Black, White, Walnut, Grey'],
        features: ['Accordion sliding', 'Barrier-free track', 'Blocks insects & dust', 'Ultra-modern look'],
        image: '/images/mosquito-nets.jpg',
      },
      {
        id: 'mn-2', name: 'Magnetic Window Screen', price: 110, priceUnit: 'per sq.ft.',
        rating: 4.7, reviews: 290, badge: 'Popular', warranty: '2 Years',
        desc: 'Detachable magnetic mesh screens for UPVC and wooden windows.',
        specs: ['Mesh: Fiberglass charcoal wire mesh', 'Magnets: Neodymium strips + 3M adhesive', 'Zero drill marks'],
        features: ['Removable & washable', 'No window damage', 'Clear vision', 'Snug magnetic seal'],
        image: '/images/pigeon-nets.jpg',
      },
    ],
    comparison: {
      headers: ['Feature', 'MM Enterprises', 'Local Alternatives'],
      rows: [
        ['Frame Quality', '✓ Architectural 6063 aluminium', '✕ Thin stamped aluminium'],
        ['Mesh Durability', '✓ UV-treated polyester (3+ yrs)', '✕ Cheap nylon (tears in months)'],
        ['Track System', '✓ Smooth barrier-free operation', '✕ Stiff, jamming tracks'],
        ['Aesthetics', '✓ Premium matte powder coat', '✕ Raw unfinished metal'],
        ['Warranty', '✓ 2–3 Year warranty', '✕ No warranty'],
      ],
    },
  },
  {
    id: 'shoe-racks',
    slug: 'shoe-racks',
    title: 'Metal Shoe Racks',
    tagline: 'Organize Your Entryway in Style',
    heroDesc: 'Wall-mounted slim metal shoe cabinets with powder-coated galvanized steel, centralized locking, and ventilated back panels. Keep your hallway clutter-free.',
    image: '/images/shoe-racks.jpg',
    badge: 'Space Saver',
    startingPrice: '₹3,499',
    variants: [
      {
        id: 'sr-1', name: 'Wall Mounted Slim Shoe Den', price: 3899, priceUnit: 'Installed',
        rating: 5.0, reviews: 410, badge: 'Space Saver', warranty: '3 Years',
        desc: 'Ultra-slim 5.5" profile wall-mounted shoe storage with tilting drawers.',
        specs: ['Capacity: 12–16 pairs', 'Profile: 5.5 inches wall depth', 'Locking: Central lock with keys', 'Ventilation: Perforated back panel'],
        features: ['Slim wall depth', 'Central locking', 'Anti-rust powder coat', 'Clutter-free hallway'],
        image: '/images/shoe-racks.jpg',
      },
    ],
    comparison: {
      headers: ['Feature', 'MM Enterprises Metal', 'Wooden/Plastic Racks'],
      rows: [
        ['Durability', '✓ Galvanized steel (10+ years)', '✕ Wood warps, plastic cracks'],
        ['Wall Space', '✓ Only 5.5" from wall', '✕ Floor-standing, blocks hallway'],
        ['Security', '✓ Central lock with keys', '✕ Open shelves'],
        ['Ventilation', '✓ Perforated panels (no odor)', '✕ Closed = shoe smell'],
        ['Warranty', '✓ 3 Year warranty', '✕ None'],
      ],
    },
  },
  {
    id: 'upvc-windows',
    slug: 'upvc-windows',
    title: 'UPVC Windows & Doors',
    tagline: 'Soundproof, Dustproof, Energy-Efficient',
    heroDesc: 'High-performance UPVC multi-chamber profile windows with double/triple glazing. Drastically reduce street noise, dust, and electricity bills.',
    image: '/images/upvc-windows.jpg',
    badge: 'Soundproof',
    startingPrice: '₹450/sq.ft',
    variants: [
      {
        id: 'upvc-1', name: 'UPVC Sliding Windows', price: 450, priceUnit: 'per sq.ft.',
        rating: 4.9, reviews: 175, badge: 'Soundproof', warranty: '10 Years',
        desc: 'Multi-chamber UPVC profile with argon-filled double glazing for noise and heat insulation.',
        specs: ['Profile: Lead-free tropicalized UPVC', 'Hardware: German multi-point locking', 'Glass: 5mm+12A+5mm argon DGU', 'Seals: EPDM co-extruded gaskets'],
        features: ['80% noise reduction', 'Leakproof rain barrier', 'Energy saving', 'Termite immune'],
        image: '/images/upvc-windows.jpg',
      },
    ],
    comparison: {
      headers: ['Feature', 'UPVC (MM Enterprises)', 'Aluminium Windows'],
      rows: [
        ['Sound Insulation', '✓ Up to 80% noise reduction', '✕ Minimal noise blocking'],
        ['Heat Insulation', '✓ Multi-chamber thermal break', '✕ Conducts heat directly'],
        ['Maintenance', '✓ Zero painting, wipe clean', '✕ Needs regular painting'],
        ['Weatherproofing', '✓ EPDM seals, zero leaks', '✕ Gaps allow rain/dust'],
        ['Warranty', '✓ 10 Year profile warranty', '✕ 1 Year or none'],
      ],
    },
  },
];

export const INITIAL_PRODUCTS = SERVICES.flatMap(s => 
  (s.variants || []).map(v => ({
    id: v.id,
    name: v.name,
    category: s.id,
    categoryName: s.title,
    price: v.price,
    priceUnit: v.priceUnit || 'Installed',
    rating: v.rating || 5.0,
    reviewsCount: v.reviews || 50,
    badge: v.badge || 'Popular',
    warranty: v.warranty || '3 Years Warranty',
    description: v.desc || '',
    specs: v.specs || [],
    features: v.features || [],
    image: v.image || s.image,
    inStock: true,
    createdAt: new Date().toISOString()
  }))
);

export const INITIAL_REVIEWS = [
  {
    id: 'rev-1', customerName: 'Suresh & Kavitha Reddy', community: 'My Home Bhooja',
    area: 'Hitech City', rating: 5, date: '2026-09-18', serviceType: 'cloth-hangers',
    productName: '6-Rod SS 304 Ceiling Hanger',
    reviewText: 'Outstanding installation! The pulley is feather-light and the steel is genuine 304. Completed within an hour.',
    photoUrl: '/images/ceiling-cloth-hangers.jpg',
    verified: true, likes: 42,
  },
  {
    id: 'rev-2', customerName: 'Anand Varma', community: 'Aparna Sarovar Zenith',
    area: 'Nallagandla', rating: 5, date: '2026-09-29', serviceType: 'invisible-grills',
    productName: 'Invisible Balcony Safety Grill (316 Marine SS)',
    reviewText: 'With two small kids, this was essential. The grill is invisible from a distance but rock solid. Highly recommended!',
    photoUrl: '/images/invisible-grills.jpg',
    verified: true, likes: 58,
  },
  {
    id: 'rev-3', customerName: 'Dr. Meenakshi', community: 'Rainbow Vistas',
    area: 'Kukatpally', rating: 5, date: '2026-10-04', serviceType: 'pigeon-nets',
    productName: 'HDPE Balcony Anti-Pigeon Net',
    reviewText: 'Pigeons had ruined our balcony. MM Enterprises sealed it with transparent HDPE netting. The balcony is completely clean now!',
    photoUrl: '/images/home-exterior.jpg',
    verified: true, likes: 31,
  },
  {
    id: 'rev-4', customerName: 'Praneeth & Divya', community: 'Jayabheri The Peak',
    area: 'Financial District', rating: 5, date: '2026-10-12', serviceType: 'mosquito-nets',
    productName: 'Sliding Pleated Mosquito Mesh',
    reviewText: 'The pleated mesh looks like a luxury hotel fitting! Zero mosquitoes inside now and it folds into a tiny 2-inch stack.',
    photoUrl: '/images/mosquito-nets.jpg',
    verified: true, likes: 39,
  },
  {
    id: 'rev-5', customerName: 'Venkatesh Rao', community: 'Lodha Bellezza',
    area: 'KPHB Colony', rating: 5, date: '2026-10-16', serviceType: 'shoe-racks',
    productName: 'Wall Mounted Slim Metal Shoe Rack',
    reviewText: 'Only 5 inches from the wall and holds 16 pairs. Extremely sturdy and neat wall mounting. Hallway looks great!',
    photoUrl: '/images/shoe-racks.jpg',
    verified: true, likes: 27,
  },
  {
    id: 'rev-6', customerName: 'Karthik Nambiar', community: 'Lansum Etania',
    area: 'Gachibowli', rating: 5, date: '2026-10-21', serviceType: 'invisible-grills',
    productName: 'Invisible Grill + Cloth Hanger Combo',
    reviewText: 'Booked both and got an incredible combo discount. Both installations done the same afternoon. Clean workmanship!',
    photoUrl: '/images/apartments.jpg',
    verified: true, likes: 49,
  },
];

export const AREAS = [
  'Gachibowli', 'Kondapur', 'Hitech City', 'Madhapur', 'Banjara Hills',
  'Jubilee Hills', 'Kukatpally', 'Miyapur', 'Manikonda', 'Financial District',
  'Nallagandla', 'Tellapur', 'Kokapet', 'Secunderabad', 'Ameerpet',
  'LB Nagar', 'Dilsukhnagar', 'Uppal', 'Kompally', 'Begumpet',
  'Attapur', 'Chandanagar', 'Bowenpally', 'Sainikpuri', 'Bachupally',
];

export const COMMUNITIES = [
  'My Home Bhooja', 'Aparna Sarovar', 'Rainbow Vistas', 'Jayabheri The Peak',
  'Lodha Bellezza', 'Lansum Etania', 'SMR Vinay Iconia', 'PBEL City',
  'Golf View Apartments', 'Ramky Towers', 'L&T Serene County', 'Aparna CyberLife',
];

export const FAQ_DATA = [
  { q: 'What is the starting price for ceiling cloth hanger installation?', a: 'Our standard 4-rod pulley hanger starts at ₹1,999 fully installed. The premium 6-rod SS 304 model starts at ₹2,499. All prices include hardware, pulleys, nylon cords, and professional ceiling fitting by our trained technicians.' },
  { q: 'Do you offer same-day installation?', a: 'Yes! For ceiling cloth hangers, mosquito nets, pigeon nets, and shoe racks, same-day installation is available across Hyderabad if you confirm your booking before 2:00 PM.' },
  { q: 'How can I get product details and pricing?', a: 'Call or WhatsApp us with your requirements. Our team can share product information, pricing, and availability.' },
  { q: 'How safe are invisible safety grills? Can they hold human weight?', a: 'Our invisible grills use authentic 316 Marine Grade stainless steel cables with Dupont nylon coating. Each cable withstands over 450 kg of tensile impact — far exceeding safety requirements. They are certified for child and pet fall prevention.' },
  { q: 'Will anti-pigeon nets block ventilation or sunlight?', a: 'Not at all. Our high-density polyethylene (HDPE) nets are ultra-thin and translucent. They allow 100% airflow and natural sunlight into your balcony while completely blocking pigeons, crows, and other birds from entering.' },
  { q: 'What warranty do you provide on your products?', a: 'We offer written warranties on all products: 5 Years on Invisible Grills, Pigeon Nets, and SS 304 Ceiling Hangers; 3 Years on Metal Shoe Racks and Pleated Mosquito Mesh; and 10 Years on UPVC Window Profiles.' },
  { q: 'How do I verify if the steel is genuine SS 304 or SS 316?', a: 'Genuine SS 304 and SS 316 are non-magnetic — a simple magnet test will confirm. Inferior SS 202 and mild steel are magnetic. We invite all customers to test our materials on-site before installation.' },
  { q: 'Can I get invisible grills installed in a rented apartment?', a: 'Yes, our invisible grill system uses a clamped anodized aluminium track that can be installed without permanent damage to walls or railings. Many of our clients in rented apartments have successfully used this system.' },
  { q: 'Do you cover my apartment society / gated community?', a: 'We serve 25+ areas across Hyderabad & Secunderabad, including all major gated communities like My Home Bhooja, Aparna Sarovar, Rainbow Vistas, Jayabheri The Peak, Lodha Bellezza, and many more. If your community is not listed, call us — we likely cover it!' },
  { q: 'What payment methods do you accept?', a: 'We accept UPI (Google Pay, PhonePe, Paytm), bank transfer (NEFT/IMPS), cash, and credit/debit cards. Payment is collected only after you inspect and approve the completed installation.' },
  { q: 'Can I get a combo discount for multiple products?', a: 'Yes! We offer special combo packages when you install two or more products together — for example, invisible grills + ceiling cloth hangers, or pigeon nets + mosquito mesh. Call or WhatsApp us for combo pricing.' },
  { q: 'How long does installation typically take?', a: 'Ceiling cloth hangers: 45–90 minutes. Invisible grills: 2–4 hours depending on balcony size. Pigeon nets: 1–2 hours. Mosquito mesh: 1–2 hours per window/door. Shoe racks: 30–45 minutes. UPVC windows: 4–8 hours.' },
];
