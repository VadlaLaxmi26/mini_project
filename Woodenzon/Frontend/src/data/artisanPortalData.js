// Master Artisan Data & State Store for Woodenzon Partner Portal

export const DEFAULT_ARTISAN_PROFILE = {
  id: 'david-sharma',
  businessName: 'Woodenzon Master Studio & Timberworks',
  ownerName: 'Master David Sharma',
  email: 'david.woodcraft@woodenzon.in',
  phone: '+91 98450 12890',
  avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80',
  coverImage: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=1600&q=80',
  bio: 'Third-generation master woodworker with 16+ years of expertise in handcrafted solid Burma Teak, Indian Sheesham, and American Walnut furniture. Specializing in traditional mortise & tenon joinery, custom bespoke dining suites, hydraulic storage beds, and royal pooja architecture.',
  experienceYears: 16,
  guildLevel: 'Master Woodworker Elite', // 'Silver Guild' | 'Artisan Gold' | 'Master Woodworker Elite'
  guildLevelTier: 3,
  verificationStatus: 'verified', // 'pending' | 'under_review' | 'verified' | 'rejected'
  specializationBadges: [
    'Master Woodworker Elite',
    'Burma Teak Specialist',
    'Mortise & Tenon Certified',
    'Kiln-Dry Seasoning Expert',
    'Natural Oil & Wax Finishing',
    'Heirloom Quality Guarantee'
  ],
  workshopLocation: 'Plot 42, Artisan Heritage Craft Corridor, Hitech City, Hyderabad, Telangana - 500081',
  workshopCoordinates: { lat: 17.4483, lng: 78.3915 },
  serviceRadiusKm: 65,
  serviceLocations: ['Hyderabad', 'Secunderabad', 'Gachibowli', 'Jubilee Hills', 'Banjara Hills', 'Cyberabad', 'Kondapur'],
  workingHours: 'Monday - Saturday: 08:30 AM - 07:30 PM (Sunday by Appointment)',
  contactOptions: {
    whatsapp: '+91 98450 12890',
    directCall: '+91 98450 12890',
    workshopVisit: 'Prior 24h booking recommended'
  },
  customerRating: 4.94,
  totalReviews: 486,
  totalCompletedProjects: 620,
  totalProductsSold: 1450,
  emergencyRepairsAvailable: true,
  vacationMode: false,
  socialLinks: {
    instagram: 'instagram.com/woodenzon.artisan.david',
    youtube: 'youtube.com/@woodenzoncraftsmanship',
    website: 'https://woodenzon.com/artisan/david-sharma'
  },
  workshopPhotos: [
    { id: 1, title: 'Main Assembly Hall & Seasoning Kiln', url: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=800&q=80' },
    { id: 2, title: 'Precision Joinery & Tenon Station', url: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=800&q=80' },
    { id: 3, title: 'Hand Oil & Organic Polish Bay', url: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800&q=80' },
    { id: 4, title: 'Raw Timber Yard & Slab Selection', url: 'https://images.unsplash.com/photo-1502005229762-ee1b2da97e06?w=800&q=80' }
  ],
  certifications: [
    { id: 1, name: 'National Guild Master Woodworker Certification (NCO-2021)', issuer: 'Crafts Council of India', year: 2021, verified: true },
    { id: 2, name: 'Sustainable FSC-Certified Timber Handler', issuer: 'Forest Stewardship Council', year: 2022, verified: true },
    { id: 3, name: 'Traditional Indian Joinery & Structural Heritage Badge', issuer: 'Woodenzon Master Artisan Guild', year: 2023, verified: true }
  ],
  kycDetails: {
    aadhaarVerified: true,
    panVerified: true,
    workshopGeoVerified: true,
    bankVerified: true,
    verifiedDate: '2023-04-15'
  },
  payoutDetails: {
    accountHolder: 'David Sharma Timberworks',
    bankName: 'HDFC Bank Ltd',
    accountNumber: '•••• •••• 8842',
    ifscCode: 'HDFC0001248',
    upiId: 'davidsharma@okhdfcbank',
    autoPayoutSchedule: 'Weekly (Every Monday)'
  }
};

export const INITIAL_PRODUCTS = [
  {
    id: 'prod-101',
    name: 'Royal Burma Teak Hand-Carved 8-Seater Dining Suite',
    category: 'dining',
    subcategory: 'Dining Tables & Sets',
    classification: 'Made to Order', // 'Ready Made' | 'Made to Order' | 'Fully Customizable' | 'Pre-Order' | 'One-of-a-Kind'
    price: 94999,
    originalPrice: 115000,
    discountPercent: 17,
    stock: 4,
    minStockAlert: 2,
    sku: 'WDZ-TEAK-DT8-01',
    woodSpecies: 'Burma Teak Wood',
    woodGrade: 'Grade-A Heartwood (Quarter-Sawn)',
    finish: 'Natural Matte Hardwax Oil & Polyurethane',
    colorStain: 'Golden Amber Natural Teak',
    dimensions: '240cm L × 105cm W × 78cm H',
    weightKg: 110,
    manufacturingTimeDays: 14,
    estimatedDeliveryDays: 18,
    isCustomizable: true,
    variants: [
      { name: '6-Seater (180cm)', priceOffset: -18000, sku: 'WDZ-TEAK-DT6' },
      { name: '8-Seater (240cm)', priceOffset: 0, sku: 'WDZ-TEAK-DT8' },
      { name: '10-Seater (300cm)', priceOffset: 24000, sku: 'WDZ-TEAK-DT10' }
    ],
    images: [
      'https://images.unsplash.com/photo-1617806118233-18e1de247200?w=800&q=80',
      'https://images.unsplash.com/photo-1530018607912-eff2daa1bac4?w=800&q=80',
      'https://images.unsplash.com/photo-1577140917170-285929fb55b7?w=800&q=80'
    ],
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-hands-of-a-carpenter-measuring-a-piece-of-wood-41485-large.mp4',
    description: 'Masterfully carved dining table crafted from 100% Grade-A kiln-dried Burma Teak heartwood. Features classical mortise & tenon joinery, butterfly key stabilizes, and heat-resistant natural hardwax polish. Built to last generations.',
    warranty: '10-Year Structural Timber & Termite Warranty',
    careInstructions: 'Wipe with damp microfiber cloth. Treat with natural beeswax every 12 months. Avoid abrasive chemicals.',
    returnEligibility: '7-Day Return / Replacement on Manufacturing Defects',
    status: 'published', // 'published' | 'draft' | 'archived'
    rating: 4.95,
    reviewsCount: 68,
    views: 4280,
    clicks: 1890,
    wishlistCount: 342,
    cartAdditions: 115,
    salesCount: 42,
    revenueGenerated: 3989958,
    dateAdded: '2024-01-15'
  },
  {
    id: 'prod-102',
    name: 'Heritage Sheesham Hydraulic King Bed with Brass Inlay',
    category: 'bedroom',
    subcategory: 'Beds & Storage',
    classification: 'Ready Made',
    price: 68500,
    originalPrice: 79999,
    discountPercent: 14,
    stock: 7,
    minStockAlert: 3,
    sku: 'WDZ-SHEESH-KB02',
    woodSpecies: 'Indian Sheesham Wood',
    woodGrade: 'Premium Selected Heartwood',
    finish: 'Semi-Gloss Honey Glaze Polish',
    colorStain: 'Rich Honey Brown with Dark Mineral Streaks',
    dimensions: '215cm L × 195cm W × 115cm H (Mattress 78x72)',
    weightKg: 135,
    manufacturingTimeDays: 7,
    estimatedDeliveryDays: 10,
    isCustomizable: true,
    variants: [
      { name: 'Queen (78x60 in)', priceOffset: -9000, sku: 'WDZ-SHEESH-QB' },
      { name: 'King (78x72 in)', priceOffset: 0, sku: 'WDZ-SHEESH-KB' }
    ],
    images: [
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800&q=80',
      'https://images.unsplash.com/photo-1540518614846-7ede433c4550?w=800&q=80'
    ],
    description: 'Heavy solid Sheesham hydraulic storage bed with soundless German gas struts and hand-etched pure brass floral headboard inlays.',
    warranty: '15-Year Solid Wood Warranty against Termite & Borer',
    careInstructions: 'Keep away from direct heat vents. Dust weekly with soft cotton cloth.',
    returnEligibility: 'Eligible for 7-day replacement',
    status: 'published',
    rating: 4.9,
    reviewsCount: 94,
    views: 6150,
    clicks: 2940,
    wishlistCount: 512,
    cartAdditions: 210,
    salesCount: 78,
    revenueGenerated: 5343000,
    dateAdded: '2024-02-01'
  },
  {
    id: 'prod-103',
    name: 'Live-Edge American Walnut Waterfall Executive Desk',
    category: 'office',
    subcategory: 'Study & Desks',
    classification: 'One-of-a-Kind',
    price: 82000,
    originalPrice: 95000,
    discountPercent: 13,
    stock: 2,
    minStockAlert: 1,
    sku: 'WDZ-WALNUT-EXD3',
    woodSpecies: 'American Walnut',
    woodGrade: 'FAS Single-Slab Live Edge',
    finish: 'Hand-Rubbed Danish Oil & Satin Wax',
    colorStain: 'Dark Cocoa Natural Grain',
    dimensions: '180cm L × 85cm W × 76cm H',
    weightKg: 78,
    manufacturingTimeDays: 18,
    estimatedDeliveryDays: 22,
    isCustomizable: true,
    variants: [
      { name: 'Standard 180cm', priceOffset: 0, sku: 'WDZ-WALNUT-180' },
      { name: 'Large 210cm', priceOffset: 16000, sku: 'WDZ-WALNUT-210' }
    ],
    images: [
      'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=800&q=80',
      'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800&q=80'
    ],
    description: 'Continuous grain waterfall edge desk sculpted from a single book-matched American Walnut slab with concealed wire channels and brass cable port.',
    warranty: 'Lifetime Structural Integrity Guarantee',
    careInstructions: 'Reapply Danish oil twice a year to maintain deep natural luster.',
    returnEligibility: 'Custom handcrafted item - 3-day transit defect claim',
    status: 'published',
    rating: 5.0,
    reviewsCount: 31,
    views: 3120,
    clicks: 1450,
    wishlistCount: 289,
    cartAdditions: 64,
    salesCount: 22,
    revenueGenerated: 1804000,
    dateAdded: '2024-03-10'
  },
  {
    id: 'prod-104',
    name: 'Artisan French Cane & Teak Wood 4-Door Wardrobe',
    category: 'storage',
    subcategory: 'Wardrobes & Armoires',
    classification: 'Made to Order',
    price: 112000,
    originalPrice: 130000,
    discountPercent: 14,
    stock: 3,
    minStockAlert: 1,
    sku: 'WDZ-CANE-WD4',
    woodSpecies: 'Burma Teak Wood',
    woodGrade: 'Grade-A Kiln Dried',
    finish: 'Warm Teak Matte French Polish',
    colorStain: 'Natural Teak with Blonde Natural Cane',
    dimensions: '200cm L × 60cm W × 210cm H',
    weightKg: 160,
    manufacturingTimeDays: 21,
    estimatedDeliveryDays: 25,
    isCustomizable: true,
    variants: [
      { name: '3-Door Standard', priceOffset: -24000, sku: 'WDZ-CANE-WD3' },
      { name: '4-Door Grand', priceOffset: 0, sku: 'WDZ-CANE-WD4' }
    ],
    images: [
      'https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=800&q=80',
      'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80'
    ],
    description: 'Grand 4-door wardrobe featuring breathable hand-woven French wicker cane door panels, solid brass hardware, and integrated internal drawers.',
    warranty: '10-Year Comprehensive Woodenzon Warranty',
    careInstructions: 'Gently mist cane panels once every season to maintain elasticity.',
    returnEligibility: '7-Day Return / Replacement on Defect',
    status: 'published',
    rating: 4.88,
    reviewsCount: 19,
    views: 2890,
    clicks: 1120,
    wishlistCount: 198,
    cartAdditions: 45,
    salesCount: 14,
    revenueGenerated: 1568000,
    dateAdded: '2024-04-05'
  },
  {
    id: 'prod-105',
    name: 'Handcrafted Rosewood Traditional Temple / Pooja Mandir',
    category: 'decor',
    subcategory: 'Pooja & Temple Architecture',
    classification: 'Fully Customizable',
    price: 49500,
    originalPrice: 58000,
    discountPercent: 15,
    stock: 5,
    minStockAlert: 2,
    sku: 'WDZ-MANDIR-RW05',
    woodSpecies: 'Indian Rosewood',
    woodGrade: 'Dense Dark Heartwood',
    finish: 'Gloss Royal Lacquer Polish',
    colorStain: 'Deep Red-Brown Rosewood',
    dimensions: '100cm L × 55cm W × 150cm H',
    weightKg: 58,
    manufacturingTimeDays: 10,
    estimatedDeliveryDays: 14,
    isCustomizable: true,
    variants: [
      { name: 'Wall Mount (75cm)', priceOffset: -14000, sku: 'WDZ-MANDIR-WM' },
      { name: 'Floor Standing Grand (100cm)', priceOffset: 0, sku: 'WDZ-MANDIR-FS' }
    ],
    images: [
      'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=800&q=80',
      'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&q=80'
    ],
    description: 'Auspicious home temple with sacred hand-carved gopuram dome, brass bell pillars, pull-out bhog tray, and dual storage drawers.',
    warranty: '20-Year Termite Proof Warranty',
    careInstructions: 'Clean brass parts with natural brasso; dust wood with dry flannel.',
    returnEligibility: 'Eligible for return on damage in transit',
    status: 'published',
    rating: 4.97,
    reviewsCount: 82,
    views: 5410,
    clicks: 2800,
    wishlistCount: 470,
    cartAdditions: 140,
    salesCount: 56,
    revenueGenerated: 2772000,
    dateAdded: '2024-02-18'
  },
  {
    id: 'prod-106',
    name: 'Mid-Century Scandinavian Oak Coffee Table with Glass Shelf',
    category: 'furniture',
    subcategory: 'Coffee & Accent Tables',
    classification: 'Ready Made',
    price: 24500,
    originalPrice: 29000,
    discountPercent: 15,
    stock: 12,
    minStockAlert: 4,
    sku: 'WDZ-OAK-CT06',
    woodSpecies: 'European White Oak',
    woodGrade: 'Quarter-Sawn Select',
    finish: 'Ultra-Matte Invisible Water-Based Poly',
    colorStain: 'Natural Pale Nordic Oak',
    dimensions: '120cm L × 65cm W × 45cm H',
    weightKg: 32,
    manufacturingTimeDays: 4,
    estimatedDeliveryDays: 7,
    isCustomizable: false,
    variants: [
      { name: 'Standard 120cm', priceOffset: 0, sku: 'WDZ-OAK-CT' }
    ],
    images: [
      'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?w=800&q=80',
      'https://images.unsplash.com/photo-1532372320572-cda25653a26d?w=800&q=80'
    ],
    description: 'Clean tapered legs with mortise joints, floating clear tempered glass magazine tier, and organic soft-radiused tabletop edges.',
    warranty: '5-Year Woodenzon Quality Guarantee',
    careInstructions: 'Use coasters for hot beverages. Clean glass with glass cleaner.',
    returnEligibility: '7-Day Hassle-Free Returns',
    status: 'published',
    rating: 4.82,
    reviewsCount: 44,
    views: 3900,
    clicks: 1650,
    wishlistCount: 310,
    cartAdditions: 98,
    salesCount: 48,
    revenueGenerated: 1176000,
    dateAdded: '2024-03-01'
  }
];

export const INITIAL_SERVICES = [
  {
    id: 'srv-01',
    name: 'Custom Bespoke Furniture Manufacturing',
    category: 'Custom Woodworking',
    pricingModel: 'Custom Quotation / Milestone Based',
    basePrice: 15000,
    priceUnit: 'Base design fee + Material & Labor',
    duration: '10 - 25 Days',
    serviceArea: 'Hyderabad & 65km Radius',
    emergencyAvailable: false,
    rating: 4.96,
    completedJobs: 240,
    image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=800&q=80',
    description: 'From 3D blueprints and on-site laser room measurement to handcrafted delivery. We bring your dream luxury furniture to life in solid Teak, Walnut, or Rosewood.',
    includes: ['Doorstep Laser Measurement', 'CAD / 3D Renderings & Sketches', 'Kiln-Dried Timber Selection', '17-Stage Progress Photo Updates', 'White-Glove Delivery & Assembly']
  },
  {
    id: 'srv-02',
    name: 'Heritage Antique Furniture Restoration & Re-polishing',
    category: 'Restoration & Polish',
    pricingModel: 'Per Piece / Inspection Estimate',
    basePrice: 4500,
    priceUnit: 'Starting from ₹4,500/piece',
    duration: '3 - 7 Days',
    serviceArea: 'Hyderabad & Secunderabad',
    emergencyAvailable: false,
    rating: 4.92,
    completedJobs: 185,
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800&q=80',
    description: 'Restore faded, scratched, or vintage heirloom timber to its original glory using traditional French spirit polishing, polyurethane spray, or natural organic oils.',
    includes: ['Stripping of Old Lacquer', 'Wood Dent & Crack Filler Repair', 'Color Staining & Grain Matching', 'Multi-Coat Hand French Polish', 'Moisture Sealing']
  },
  {
    id: 'srv-03',
    name: 'Emergency Door, Lock & Structural Timber Repair',
    category: 'Emergency Repair',
    pricingModel: 'Fixed Visit + Repair Labor',
    basePrice: 899,
    priceUnit: '₹899 Inspection/Base + Parts',
    duration: '1 - 3 Hours (Fast Response)',
    serviceArea: 'Within 30km of Studio',
    emergencyAvailable: true,
    rating: 4.88,
    completedJobs: 310,
    image: 'https://images.unsplash.com/photo-1504148455328-c376907d081c?w=800&q=80',
    description: 'Urgent 2-hour doorstep response for jammed main doors, broken hinges, fractured bed frames, squeaking joinery, and lock alignment.',
    includes: ['Guaranteed 2-4h Arrival Window', 'Heavy-Duty Hardware Replacement', 'Planer Shaving & Alignment', 'Structural Reinforcements', '30-Day Service Guarantee']
  },
  {
    id: 'srv-04',
    name: 'Modular Wardrobe & Kitchen Cabinet Installation',
    category: 'Installation & Assembly',
    pricingModel: 'Per Running Foot / Square Foot',
    basePrice: 180,
    priceUnit: '₹180 per sq.ft / running ft',
    duration: '1 - 4 Days',
    serviceArea: 'Hyderabad Metropolitan Area',
    emergencyAvailable: false,
    rating: 4.9,
    completedJobs: 140,
    image: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=800&q=80',
    description: 'Professional precision laser-level installation of modular kitchen cabinets, tandem boxes, hydraulic soft-close hinges, and floor-to-ceiling wardrobes.',
    includes: ['Laser Alignment & Levelling', 'Hettich/Hafele Hardware Fitting', 'Waterproof Edge Banding Inspection', 'Clean Post-Install Vacuuming']
  },
  {
    id: 'srv-05',
    name: 'Termite Damage Assessment & Structural Timber Replacement',
    category: 'Assessment & Timber Surgery',
    pricingModel: 'Site Inspection + Scope Estimate',
    basePrice: 1200,
    priceUnit: '₹1,200 On-Site Assessment',
    duration: '2 - 5 Days',
    serviceArea: 'Hyderabad & 50km Radius',
    emergencyAvailable: true,
    rating: 4.85,
    completedJobs: 95,
    image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=800&q=80',
    description: 'Thorough acoustic and probe inspection for hidden hollow termite infestations, followed by surgical excision of infected sections and spliced solid hardwood reinforcement.',
    includes: ['Borescope & Acoustic Density Test', 'Infested Timber Removal', 'Chemical Deep Anti-Borer Injection', 'Matched Hardwood Dutchman Patching']
  }
];

export const INITIAL_ORDERS = [
  {
    id: 'ORD-98241',
    customerName: 'Ananya Deshmukh',
    customerPhone: '+91 98230 45891',
    customerEmail: 'ananya.d@gmail.com',
    shippingAddress: 'Flat 402, Oakwood Towers, Gachibowli, Hyderabad - 500032',
    productName: 'Royal Burma Teak Hand-Carved 8-Seater Dining Suite',
    productId: 'prod-101',
    quantity: 1,
    customizationDetails: 'Finish: Natural Matte. Include custom brass corner caps on tabletop.',
    orderDate: '2025-02-10T11:30:00Z',
    paymentStatus: 'Paid (Online Escrow)',
    productionStatus: 'Finishing & Polishing', // 'Design Approved' | 'Kiln Seasoning' | 'Cutting & Joinery' | 'Assembly' | 'Finishing & Polishing' | 'Quality Check' | 'Ready for Dispatch'
    shippingStatus: 'Processing in Workshop', // 'Pending' | 'Confirmed' | 'In Production' | 'Ready for Dispatch' | 'Shipped' | 'Out for Delivery' | 'Delivered' | 'Returned' | 'Cancelled'
    expectedDeliveryDate: '2025-02-28',
    totalAmount: 94999,
    deliveryOtp: '7418',
    progressPercent: 85,
    timeline: [
      { step: 'Order Placed & Escrow Funded', date: '10 Feb 2025', completed: true },
      { step: 'Timber Selected (Burma Teak Batch #TK-882)', date: '12 Feb 2025', completed: true },
      { step: 'Mortise & Tenon Assembly Completed', date: '18 Feb 2025', completed: true },
      { step: '4-Stage Hand Sanding & Hardwax Oil Polish', date: '22 Feb 2025', completed: true },
      { step: 'Final Guild Quality Audit & Packing', date: '26 Feb 2025', completed: false },
      { step: 'White-Glove Doorstep Delivery & OTP Verification', date: '28 Feb 2025', completed: false }
    ],
    progressImages: [
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=600&q=80',
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=600&q=80'
    ]
  },
  {
    id: 'ORD-98242',
    customerName: 'Rahul & Meera Kapoor',
    customerPhone: '+91 97110 88231',
    customerEmail: 'rahul.kapoor@techcorp.in',
    shippingAddress: 'Villa 18, Palm Meadows, Jubilee Hills, Hyderabad - 500033',
    productName: 'Heritage Sheesham Hydraulic King Bed with Brass Inlay',
    productId: 'prod-102',
    quantity: 1,
    customizationDetails: 'King 78x72 with 450N Gas Struts. Warm Honey Brown Polish.',
    orderDate: '2025-02-14T09:15:00Z',
    paymentStatus: 'Paid (UPI)',
    productionStatus: 'Ready for Dispatch',
    shippingStatus: 'Out for Delivery',
    expectedDeliveryDate: '2025-02-24',
    totalAmount: 68500,
    deliveryOtp: '3902',
    progressPercent: 95,
    timeline: [
      { step: 'Order Confirmed', date: '14 Feb 2025', completed: true },
      { step: 'Hydraulic Mechanism Test', date: '17 Feb 2025', completed: true },
      { step: 'Brass Headboard Inlay Polished', date: '20 Feb 2025', completed: true },
      { step: 'Quality Checked & Packed in Foam', date: '23 Feb 2025', completed: true },
      { step: 'Woodenzon Express Vehicle Out for Delivery', date: 'Today (24 Feb)', completed: true }
    ],
    progressImages: [
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=600&q=80'
    ]
  },
  {
    id: 'ORD-98243',
    customerName: 'Dr. Srinivas Rao',
    customerPhone: '+91 94401 22910',
    customerEmail: 'dr.srinivas@carehospital.org',
    shippingAddress: 'Flat 12B, Skyview Towers, Hitech City, Hyderabad - 500081',
    productName: 'Live-Edge American Walnut Waterfall Executive Desk',
    productId: 'prod-103',
    quantity: 1,
    customizationDetails: 'Length 210cm. Dual integrated wireless charging docks inlaid in timber.',
    orderDate: '2025-02-18T14:40:00Z',
    paymentStatus: '50% Advance Escrow Paid (₹49,000)',
    productionStatus: 'Cutting & Joinery',
    shippingStatus: 'In Production',
    expectedDeliveryDate: '2025-03-08',
    totalAmount: 98000,
    deliveryOtp: '8154',
    progressPercent: 40,
    timeline: [
      { step: 'Custom Milestone Blueprint Approved', date: '19 Feb 2025', completed: true },
      { step: 'Single-Slab Walnut Planed & Flattened', date: '22 Feb 2025', completed: true },
      { step: 'Waterfall Mitre Joint Cut & Dowelled', date: '24 Feb 2025', completed: false },
      { step: 'Danish Oil Finishing', date: '01 Mar 2025', completed: false }
    ],
    progressImages: [
      'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=600&q=80'
    ]
  },
  {
    id: 'ORD-98240',
    customerName: 'Pooja Agarwal',
    customerPhone: '+91 98840 91823',
    customerEmail: 'pooja.agarwal@designstudio.com',
    shippingAddress: 'Plot 77, Road 10, Banjara Hills, Hyderabad - 500034',
    productName: 'Handcrafted Rosewood Traditional Temple / Pooja Mandir',
    productId: 'prod-105',
    quantity: 1,
    customizationDetails: 'Include brass bell bells on top dome. Gold leaf accents.',
    orderDate: '2025-01-28T16:00:00Z',
    paymentStatus: 'Fully Settled (₹49,500)',
    productionStatus: 'Completed & Installed',
    shippingStatus: 'Delivered',
    expectedDeliveryDate: '2025-02-12',
    totalAmount: 49500,
    deliveryOtp: '5129',
    progressPercent: 100,
    deliveredDate: '2025-02-11',
    timeline: [
      { step: 'Order Placed', date: '28 Jan 2025', completed: true },
      { step: 'Carving Completed', date: '03 Feb 2025', completed: true },
      { step: 'Brass Accents Inlaid', date: '07 Feb 2025', completed: true },
      { step: 'Delivered & Installed with OTP', date: '11 Feb 2025', completed: true }
    ],
    progressImages: [
      'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=600&q=80'
    ]
  }
];

export const INITIAL_CUSTOM_COMMISSIONS = [
  {
    id: 'CUST-COM-401',
    customerName: 'Vikram & Radhika Singhania',
    customerPhone: '+91 98190 77410',
    customerEmail: 'vikram.singhania@apexinfra.com',
    deliveryLocation: 'Road No 36, Jubilee Hills, Hyderabad',
    requestedDate: '2025-03-25',
    budgetRange: '₹1,50,000 - ₹2,000,000',
    preferredWood: 'Burma Teak + Brass Inlays',
    title: 'Custom Curved 12-Seater Teak Conference / Dining Table',
    roomDimensions: '24ft × 16ft Private Penthouse Dining Salon',
    description: 'We need a bespoke 12-seater organically curved table with tapered fluted wooden pedestal bases, integrated hidden power popups, and contrasting rosewood butterfly joints.',
    referenceImages: [
      'https://images.unsplash.com/photo-1617806118233-18e1de247200?w=800&q=80',
      'https://images.unsplash.com/photo-1530018607912-eff2daa1bac4?w=800&q=80'
    ],
    status: 'Quotation Sent & Pending Approval', // 'New Request' | 'Measurement Scheduled' | 'Quotation Sent & Pending Approval' | 'Milestone 1 Paid' | 'In Production' | 'Completed'
    scheduledMeasurement: '2025-02-26 11:00 AM',
    proposedQuotationId: 'QUOT-8801',
    quotedAmount: 185000,
    estimatedDays: 28,
    sketchesAttached: 3
  },
  {
    id: 'CUST-COM-402',
    customerName: 'Nandita Reddy',
    customerPhone: '+91 99490 11234',
    customerEmail: 'nandita.reddy@gmail.com',
    deliveryLocation: 'Financial District, Nanakramguda, Hyderabad',
    requestedDate: '2025-03-15',
    budgetRange: '₹75,000 - ₹95,000',
    preferredWood: 'Indian Sheesham Wood',
    title: 'Double-Sided Floor-to-Ceiling Library Bookshelf with Sliding Ladder',
    roomDimensions: '12ft Height × 10ft Width Study Wall',
    description: 'Floor-to-ceiling solid Sheesham library unit with an authentic brass rolling ladder rail, adjustable shelf pegs, and lower concealed filing cabinets.',
    referenceImages: [
      'https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=800&q=80'
    ],
    status: 'Measurement Scheduled',
    scheduledMeasurement: '2025-02-25 03:30 PM',
    proposedQuotationId: null,
    quotedAmount: null,
    estimatedDays: 18,
    sketchesAttached: 1
  },
  {
    id: 'CUST-COM-403',
    customerName: 'Karthik Balakrishnan',
    customerPhone: '+91 98400 99881',
    customerEmail: 'karthik.b@innovate.co',
    deliveryLocation: 'Tellapur, Hyderabad',
    requestedDate: '2025-03-05',
    budgetRange: '₹50,000 - ₹65,000',
    preferredWood: 'European White Oak',
    title: 'Floating Minimalist Teak/Oak Entertainment Credenza with Acoustic Slats',
    roomDimensions: '8ft Living Room Accent Wall',
    description: 'Wall-mounted floating media console featuring vertical acoustic oak tambour slats that allow remote infrared signals to pass through while keeping electronics concealed.',
    referenceImages: [
      'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?w=800&q=80'
    ],
    status: 'Milestone 1 Paid & In Production',
    scheduledMeasurement: 'Completed 15 Feb',
    proposedQuotationId: 'QUOT-8794',
    quotedAmount: 58000,
    estimatedDays: 14,
    sketchesAttached: 2
  }
];

export const INITIAL_QUOTATIONS = [
  {
    id: 'QUOT-8801',
    commissionId: 'CUST-COM-401',
    title: 'Custom Curved 12-Seater Teak Conference / Dining Table',
    customerName: 'Vikram & Radhika Singhania',
    customerPhone: '+91 98190 77410',
    customerEmail: 'vikram.singhania@apexinfra.com',
    createdAt: '2025-02-21',
    validUntil: '2025-03-07',
    woodSpecies: 'Grade-A Burma Teak (Kiln Dried 9% Moisture)',
    woodQuantity: '18 Cubic Feet Heartwood',
    measurements: '340cm L × 120cm W × 77cm H (Curved Ellipse)',
    hardwareFittings: 'German Hafele Fluted Heavy Support Brackets & Pop-up Wire Boxes',
    finishingType: 'Bona Traffic HD Satin Polyurethane + Organic Hardwax',
    costBreakdown: {
      rawTimberCost: 88000,
      hardwareFittingsCost: 14500,
      masterLaborCarving: 45000,
      finishingPolishingCost: 16000,
      transportationWhiteGlove: 8500,
      gstTax: 20000,
      discount: 7000
    },
    totalAmount: 185000,
    paymentMilestones: [
      { milestone: '1. Advance on 3D Blueprint Approval & Timber Sourcing (40%)', amount: 74000, status: 'Pending' },
      { milestone: '2. Mid-Production Assembly & Raw Polish Inspection (40%)', amount: 74000, status: 'Pending' },
      { milestone: '3. Final On-Site Installation & OTP Sign-off (20%)', amount: 37000, status: 'Pending' }
    ],
    estimatedProductionDays: 24,
    estimatedDeliveryDate: '2025-03-25',
    blueprints: [
      { name: 'CAD-Dining-Curved-Top-V2.dwg', url: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=800&q=80', type: 'CAD Blueprint' },
      { name: 'Hand-Drawn-Tenon-Joint-Detail.png', url: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800&q=80', type: 'Craftsman Sketch' }
    ],
    terms: '1. 10-Year timber warranty included. 2. Any dimension modifications must be requested before raw cutting begins. 3. Free maintenance polish after 12 months.',
    status: 'Sent to Customer' // 'Draft' | 'Sent to Customer' | 'Approved & Converted' | 'Modification Requested' | 'Rejected'
  },
  {
    id: 'QUOT-8794',
    commissionId: 'CUST-COM-403',
    title: 'Floating Minimalist Oak Entertainment Credenza',
    customerName: 'Karthik Balakrishnan',
    customerPhone: '+91 98400 99881',
    customerEmail: 'karthik.b@innovate.co',
    createdAt: '2025-02-16',
    validUntil: '2025-03-02',
    woodSpecies: 'European White Oak & Marine Grade Birch Ply Core',
    woodQuantity: '6.5 Cubic Feet',
    measurements: '240cm L × 42cm D × 45cm H',
    hardwareFittings: 'Blum Tip-On Push-to-Open Concealed Runners & Heavy Wall Cleats',
    finishingType: 'Natural Matte Water-Based Invisible Poly',
    costBreakdown: {
      rawTimberCost: 26000,
      hardwareFittingsCost: 7500,
      masterLaborCarving: 15000,
      finishingPolishingCost: 4500,
      transportationWhiteGlove: 3000,
      gstTax: 6000,
      discount: 4000
    },
    totalAmount: 58000,
    paymentMilestones: [
      { milestone: '1. Advance Sourcing (50%)', amount: 29000, status: 'Paid' },
      { milestone: '2. Delivery & Wall Anchoring (50%)', amount: 29000, status: 'Pending' }
    ],
    estimatedProductionDays: 14,
    estimatedDeliveryDate: '2025-03-05',
    blueprints: [
      { name: 'Acoustic-Slats-Cross-Section.png', url: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?w=800&q=80', type: 'Design Drawing' }
    ],
    terms: 'Heavy masonry anchor testing required during doorstep visit. 5-year hardware guarantee.',
    status: 'Approved & Converted'
  }
];

export const INITIAL_SERVICE_PIPELINE = [
  {
    id: 'SRV-REQ-201',
    serviceId: 'srv-03',
    serviceTitle: 'Emergency Door & Lock Jammed Repair',
    customerName: 'Sunita Mehra',
    phone: '+91 99880 12345',
    address: 'B-604, Rainbow Vistas, Moosapet, Hyderabad',
    scheduledDate: 'Today (24 Feb) 04:30 PM',
    status: 'Work Scheduled', // 'New Request' | 'Contacted' | 'Measurement Scheduled' | 'Quotation Sent' | 'Customer Approved' | 'Work Scheduled' | 'In Progress' | 'Quality Check' | 'Ready for Delivery' | 'Completed' | 'Cancelled'
    urgency: 'High (Emergency)',
    estimatedFee: '₹1,450',
    notes: 'Main double teak door swollen due to humidity and latch not catching. Heavy chisel plane required.',
    locationCoordinates: { lat: 17.4712, lng: 78.4321 }
  },
  {
    id: 'SRV-REQ-202',
    serviceId: 'srv-02',
    serviceTitle: 'Antique 1940s Rosewood Rocking Chair Re-polishing',
    customerName: 'Prof. Ramakrishna Rao',
    phone: '+91 94411 77234',
    address: 'Street 4, Tarnaka, Secunderabad',
    scheduledDate: '2025-02-27 10:00 AM',
    status: 'Measurement Scheduled',
    urgency: 'Standard',
    estimatedFee: '₹5,800',
    notes: 'Family heirloom chair. Requires authentic shellac French spirit polish without stripping original patina.',
    locationCoordinates: { lat: 17.4289, lng: 78.5382 }
  },
  {
    id: 'SRV-REQ-203',
    serviceId: 'srv-04',
    serviceTitle: 'Modular Wardrobe Hafele Soft-Close Drawer Retrofit',
    customerName: 'Deepak & Sneha Verma',
    phone: '+91 98102 33455',
    address: 'Tower 9, My Home Bhooja, Knowledge City, Hyderabad',
    scheduledDate: '2025-02-28 02:00 PM',
    status: 'Customer Approved',
    urgency: 'Standard',
    estimatedFee: '₹8,200',
    notes: 'Replace 8 old metal channels with soft-close undermount Blum runners.',
    locationCoordinates: { lat: 17.4385, lng: 78.3812 }
  }
];

export const INITIAL_INVENTORY_ITEMS = [
  {
    id: 'MAT-101',
    name: 'Burma Teak Heartwood Slabs (Quarter Sawn)',
    woodSpecies: 'Burma Teak Wood',
    category: 'Solid Hardwood Timber',
    dimensions: '8ft × 14in × 2.5in thick',
    batchNumber: 'TK-BUR-2025-04',
    moistureLevelPercent: 8.4,
    qualityGrade: 'Grade-A Heartwood',
    storageRack: 'Bay-A Timber Shed (Kiln Dried Rack #3)',
    supplier: 'Royal Timber Exporters & Forest Corp',
    quantity: 42,
    unit: 'Planks / Slabs',
    unitPrice: 3800,
    minStockThreshold: 10,
    purchaseDate: '2025-01-10',
    notes: 'Premium straight golden grain with high natural oil. Zero knot defects.'
  },
  {
    id: 'MAT-102',
    name: 'Indian Sheesham (Dalbergia Sissoo) Kiln-Dried Slabs',
    woodSpecies: 'Indian Sheesham Wood',
    category: 'Solid Hardwood Timber',
    dimensions: '7ft × 16in × 2in thick',
    batchNumber: 'SH-RAJ-2025-11',
    moistureLevelPercent: 9.1,
    qualityGrade: 'Select Heartwood',
    storageRack: 'Bay-B Timber Rack #1',
    supplier: 'Rajasthan Hardwood Guild Co.',
    quantity: 28,
    unit: 'Planks',
    unitPrice: 2400,
    minStockThreshold: 8,
    purchaseDate: '2025-01-22',
    notes: 'Rich contrast grains. Excellent for beds and dining tables.'
  },
  {
    id: 'MAT-103',
    name: 'American Walnut Single-Slab Live-Edge Boards',
    woodSpecies: 'American Walnut',
    category: 'Exotic Hardwood',
    dimensions: '9ft × 28in × 2.5in thick',
    batchNumber: 'WAL-USA-2024-88',
    moistureLevelPercent: 7.9,
    qualityGrade: 'FAS Premium Live Edge',
    storageRack: 'Climate Controlled Vault #2',
    supplier: 'North American Timber Imports',
    quantity: 4,
    unit: 'Slabs',
    unitPrice: 22000,
    minStockThreshold: 2,
    purchaseDate: '2024-11-15',
    notes: 'Heirloom book-matched dark chocolate slabs with dramatic swirling grain.'
  },
  {
    id: 'MAT-104',
    name: 'Pure Brass CNC Headboard & Corner Inlay Strips',
    woodSpecies: 'N/A (Hardware)',
    category: 'Hardware & Fittings',
    dimensions: '3mm × 10mm × 2 metre strips',
    batchNumber: 'BRS-IN-2025-01',
    moistureLevelPercent: 0,
    qualityGrade: 'Solid Architectural Brass C260',
    storageRack: 'Cabinet Drawers 4-D',
    supplier: 'Moradabad Heritage Brass Foundry',
    quantity: 85,
    unit: 'Strips',
    unitPrice: 420,
    minStockThreshold: 20,
    purchaseDate: '2025-02-01',
    notes: 'Mirror polished with anti-tarnish protective coating.'
  },
  {
    id: 'MAT-105',
    name: 'German Hafele 450N Hydraulic Gas Struts Bed Lift',
    woodSpecies: 'N/A (Hardware)',
    category: 'Mechanisms & Hydraulics',
    dimensions: 'Standard 78in Bed Mounting Kit',
    batchNumber: 'HAF-HYD-909',
    moistureLevelPercent: 0,
    qualityGrade: 'German TUV Certified Heavy Duty',
    storageRack: 'Accessory Shelf #6',
    supplier: 'Hafele India Authorized Distributor',
    quantity: 6,
    unit: 'Pair Sets',
    unitPrice: 3100,
    minStockThreshold: 5,
    purchaseDate: '2025-01-30',
    notes: 'Low stock warning! Used for storage king/queen beds.'
  },
  {
    id: 'MAT-106',
    name: 'Natural Hardwax Danish Oil & Beeswax Compound',
    woodSpecies: 'N/A (Finishing)',
    category: 'Finishes, Oils & Stains',
    dimensions: '5 Litre Cans',
    batchNumber: 'OIL-NAT-2025',
    moistureLevelPercent: 0,
    qualityGrade: 'Food Safe & Zero VOC Organic',
    storageRack: 'Polish Bay Chemical Safe Rack',
    supplier: 'EcoWood Chemical Solutions',
    quantity: 9,
    unit: 'Cans (5L)',
    unitPrice: 4600,
    minStockThreshold: 3,
    purchaseDate: '2025-02-05',
    notes: 'Provides matte water-resistant natural wood protection.'
  }
];

export const INITIAL_CUSTOMERS = [
  {
    id: 'CUST-001',
    name: 'Ananya Deshmukh',
    email: 'ananya.d@gmail.com',
    phone: '+91 98230 45891',
    location: 'Gachibowli, Hyderabad',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&q=80',
    customerSince: '2023-08-14',
    totalSpent: 163499,
    ordersCount: 2,
    activeProjectsCount: 1,
    ratingGiven: 5.0,
    notes: 'High-end interior enthusiast. Prefers Burma Teak and natural matte finishes.',
    orderHistory: [
      { orderId: 'ORD-98241', item: 'Royal Burma Teak 8-Seater Dining Suite', amount: 94999, status: 'In Production' },
      { orderId: 'ORD-89102', item: 'Scandinavian Oak Coffee Table', amount: 24500, status: 'Delivered (Dec 2023)' }
    ]
  },
  {
    id: 'CUST-002',
    name: 'Rahul & Meera Kapoor',
    email: 'rahul.kapoor@techcorp.in',
    phone: '+91 97110 88231',
    location: 'Jubilee Hills, Hyderabad',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&q=80',
    customerSince: '2024-01-10',
    totalSpent: 118000,
    ordersCount: 2,
    activeProjectsCount: 1,
    ratingGiven: 5.0,
    notes: 'Loves brass inlays and acoustic bed engineering.',
    orderHistory: [
      { orderId: 'ORD-98242', item: 'Heritage Sheesham Hydraulic King Bed', amount: 68500, status: 'Out for Delivery' },
      { orderId: 'ORD-91204', item: 'Solid Sheesham Nightstands (Pair)', amount: 19500, status: 'Delivered' }
    ]
  },
  {
    id: 'CUST-003',
    name: 'Vikram & Radhika Singhania',
    email: 'vikram.singhania@apexinfra.com',
    phone: '+91 98190 77410',
    location: 'Jubilee Hills, Hyderabad',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&q=80',
    customerSince: '2025-02-18',
    totalSpent: 185000,
    ordersCount: 1,
    activeProjectsCount: 1,
    ratingGiven: 5.0,
    notes: 'Commissioning full penthouse bespoke conference suite.',
    orderHistory: [
      { orderId: 'QUOT-8801', item: 'Custom Curved 12-Seater Teak Dining Suite', amount: 185000, status: 'Quotation Approved' }
    ]
  },
  {
    id: 'CUST-004',
    name: 'Pooja Agarwal',
    email: 'pooja.agarwal@designstudio.com',
    phone: '+91 98840 91823',
    location: 'Banjara Hills, Hyderabad',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&q=80',
    customerSince: '2024-06-20',
    totalSpent: 74000,
    ordersCount: 2,
    activeProjectsCount: 0,
    ratingGiven: 5.0,
    notes: 'Architect & Interior Designer. Often recommends Woodenzon artisans to clients.',
    orderHistory: [
      { orderId: 'ORD-98240', item: 'Handcrafted Rosewood Traditional Mandir', amount: 49500, status: 'Delivered' },
      { orderId: 'ORD-93400', item: 'Rosewood Wall Sconces (Set of 4)', amount: 14500, status: 'Delivered' }
    ]
  }
];

export const INITIAL_MESSAGES = [
  {
    id: 'MSG-01',
    customerId: 'CUST-001',
    customerName: 'Ananya Deshmukh',
    customerAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&q=80',
    lastMessage: 'Master David, the grain on the table photo looks magnificent! Could we confirm the hardwax polish matte sheen level?',
    timestamp: '10:45 AM',
    unreadCount: 1,
    linkedOrder: 'ORD-98241',
    conversation: [
      { sender: 'customer', text: 'Namaste Master David! Excited for our dining suite order.', time: 'Yesterday 03:20 PM' },
      { sender: 'carpenter', text: 'Namaste Ananya ji! We selected a prime 100% heartwood Burma Teak log today. Here is the first seasoning photo.', time: 'Yesterday 04:15 PM', attachment: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=800&q=80' },
      { sender: 'customer', text: 'Master David, the grain on the table photo looks magnificent! Could we confirm the hardwax polish matte sheen level?', time: 'Today 10:45 AM' }
    ]
  },
  {
    id: 'MSG-02',
    customerId: 'CUST-003',
    customerName: 'Vikram Singhania',
    customerAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&q=80',
    lastMessage: 'We have reviewed the quotation QUOT-8801. I have marked two dimension changes on the CAD drawing.',
    timestamp: '09:12 AM',
    unreadCount: 1,
    linkedOrder: 'QUOT-8801',
    conversation: [
      { sender: 'carpenter', text: 'Dear Vikram ji, we have compiled the detailed 3D blueprint and milestone quotation for your 12-seater conference table.', time: '21 Feb 06:30 PM' },
      { sender: 'customer', text: 'We have reviewed the quotation QUOT-8801. I have marked two dimension changes on the CAD drawing.', time: 'Today 09:12 AM', attachment: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=800&q=80' }
    ]
  },
  {
    id: 'MSG-03',
    customerId: 'CUST-002',
    customerName: 'Rahul Kapoor',
    customerAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&q=80',
    lastMessage: 'Got the delivery notification! Our gate security has been instructed to allow the Woodenzon van.',
    timestamp: 'Yesterday',
    unreadCount: 0,
    linkedOrder: 'ORD-98242',
    conversation: [
      { sender: 'carpenter', text: 'Your Sheesham King Bed has passed final inspection and is packed in multi-layer protective foam. Dispatch scheduled for morning.', time: 'Yesterday 05:00 PM' },
      { sender: 'customer', text: 'Got the delivery notification! Our gate security has been instructed to allow the Woodenzon van.', time: 'Yesterday 06:15 PM' }
    ]
  }
];

export const INITIAL_REVIEWS = [
  {
    id: 'REV-901',
    customerName: 'Pooja Agarwal',
    rating: 5.0,
    date: '12 Feb 2025',
    productName: 'Handcrafted Rosewood Traditional Temple / Pooja Mandir',
    categories: { quality: 5.0, craftsmanship: 5.0, delivery: 5.0, finishing: 5.0, communication: 5.0 },
    comment: 'Exceptional craftsmanship by Master David Sharma! The temple carving detail on the gopuram dome is sublime. Delivered right on time with flawless packaging and brass fittings. Truly heirloom grade.',
    photos: [
      'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=600&q=80'
    ],
    carpenterReply: 'Thank you Pooja ji! Crafting this sacred rosewood mandir was a spiritual joy for our workshop team. May it bring immense peace and positivity to your home.',
    replyDate: '13 Feb 2025'
  },
  {
    id: 'REV-902',
    customerName: 'Harish Nambiar',
    rating: 5.0,
    date: '28 Jan 2025',
    productName: 'Live-Edge American Walnut Waterfall Executive Desk',
    categories: { quality: 5.0, craftsmanship: 5.0, delivery: 4.8, finishing: 5.0, communication: 5.0 },
    comment: 'The continuous grain waterfall edge is breathtaking. You cannot find this level of true artisan joinery in any mass-market furniture store. 10/10 recommendation!',
    photos: [
      'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=600&q=80'
    ],
    carpenterReply: 'Honored by your words Harish ji. Single-slab American Walnut requires immense patience to season and shape. Enjoy your creative work at this desk!',
    replyDate: '29 Jan 2025'
  },
  {
    id: 'REV-903',
    customerName: 'Deepa Krishnan',
    rating: 4.8,
    date: '14 Jan 2025',
    productName: 'Artisan French Cane & Teak Wood 4-Door Wardrobe',
    categories: { quality: 5.0, craftsmanship: 4.9, delivery: 4.5, finishing: 4.8, communication: 5.0 },
    comment: 'The French woven cane breathes beautifully and gives our master bedroom a serene tropical heritage feel. Slight delay of 2 days during kiln drying, but Master David kept us informed throughout.',
    photos: [],
    carpenterReply: 'Thank you Deepa ji! We appreciate your patience during the extra seasoning cycle — natural timber stability always comes first.',
    replyDate: '15 Jan 2025'
  }
];

export const INITIAL_COMPLAINTS_DISPUTES = [
  {
    id: 'DISP-101',
    customerName: 'Sanjay Deshpande',
    orderId: 'ORD-97810',
    dateFiled: '2025-02-12',
    category: 'Minor Transit Scratch on Dining Table Edge',
    priority: 'Medium',
    status: 'Resolved', // 'Open' | 'Under Review' | 'Awaiting Artisan Response' | 'Awaiting Customer Response' | 'Resolved' | 'Escalated'
    description: 'During white-glove transport, a 2cm minor friction scratch occurred on the left bevel of the dining table.',
    attachments: [
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=600&q=80'
    ],
    assignedAgent: 'Neha (Woodenzon Partner Care)',
    resolutionTimeline: [
      { date: '12 Feb', note: 'Customer uploaded transit scratch photo' },
      { date: '13 Feb', note: 'Master David dispatched senior finisher with mobile hardwax kit' },
      { date: '14 Feb', note: 'Doorstep buffing and polish completed. Customer signed satisfaction OTP' }
    ]
  },
  {
    id: 'DISP-102',
    customerName: 'Ritu Sen',
    orderId: 'ORD-98012',
    dateFiled: '2025-02-20',
    category: 'Cushion Fabric Color Shade Clarification',
    priority: 'Low',
    status: 'Awaiting Customer Response',
    description: 'Customer requested verification if the velvet cushion swatch matches the requested beige natural tone.',
    attachments: [],
    assignedAgent: 'Kiran (Woodenzon Support)',
    resolutionTimeline: [
      { date: '20 Feb', note: 'Query registered by customer' },
      { date: '21 Feb', note: 'Artisan uploaded daylight studio photo of fabric batch #VLT-04' }
    ]
  }
];

export const INITIAL_RETURNS_WARRANTY = [
  {
    id: 'WARR-301',
    customerName: 'Anil Kumble',
    productName: 'Royal Teak Coffee Table',
    orderId: 'ORD-84120',
    claimDate: '2025-02-05',
    claimType: 'Annual Complimentary Polish (Under 5-Yr Warranty)',
    status: 'Service Scheduled',
    reason: 'Routine annual natural oil rejuvenation service',
    actionRequired: 'Artisan doorstep visit on 28 Feb',
    resolutionOutcome: 'Approved under Master Guild warranty'
  },
  {
    id: 'WARR-302',
    customerName: 'Preeti Sharma',
    productName: 'Sheesham 6-Seater Chair',
    orderId: 'ORD-92011',
    claimDate: '2025-01-18',
    claimType: 'Hinge Tightening & Felt Pad Replacement',
    status: 'Completed',
    reason: 'Chair level alignment after floor re-tiling',
    actionRequired: 'Technician visit completed',
    resolutionOutcome: 'Completed on 21 Jan 2025'
  }
];

export const INITIAL_EARNINGS_TRANSACTIONS = [
  { id: 'TXN-9081', date: '2025-02-22', type: 'Product Sale', item: 'Heritage Sheesham King Bed', gross: 68500, fee: 3425, net: 65075, status: 'Processing Payout' },
  { id: 'TXN-9080', date: '2025-02-19', type: 'Custom Milestone', item: 'Custom Walnut Desk Advance (50%)', gross: 49000, fee: 2450, net: 46550, status: 'Paid to HDFC Bank' },
  { id: 'TXN-9079', date: '2025-02-15', type: 'Service Booking', item: 'Antique Restorations (2 Pieces)', gross: 9000, fee: 450, net: 8550, status: 'Paid to HDFC Bank' },
  { id: 'TXN-9078', date: '2025-02-11', type: 'Product Sale', item: 'Rosewood Traditional Mandir', gross: 49500, fee: 2475, net: 47025, status: 'Paid to HDFC Bank' },
  { id: 'TXN-9077', date: '2025-02-08', type: 'Custom Milestone', item: 'Teak Dining Suite Final Settlement', gross: 94999, fee: 4750, net: 90249, status: 'Paid to HDFC Bank' },
  { id: 'TXN-9076', date: '2025-02-02', type: 'Service Booking', item: 'Emergency Door Alignment', gross: 1450, fee: 72, net: 1378, status: 'Paid to HDFC Bank' }
];

export const INITIAL_NOTIFICATIONS = [
  {
    id: 'NOTIF-01',
    type: 'order',
    title: 'New High-Value Order Received!',
    message: 'Ananya Deshmukh placed an order for Royal Burma Teak 8-Seater Dining Suite (₹94,999).',
    time: '2 hours ago',
    unread: true,
    actionId: 'ORD-98241',
    category: 'Orders'
  },
  {
    id: 'NOTIF-02',
    type: 'custom',
    title: 'Custom Commission Milestone Payment Approved',
    message: 'Karthik Balakrishnan approved Milestone 1 (₹29,000) for Floating Oak Credenza.',
    time: '5 hours ago',
    unread: true,
    actionId: 'CUST-COM-403',
    category: 'Commissions'
  },
  {
    id: 'NOTIF-03',
    type: 'inventory',
    title: 'Low Stock Alert: German Hafele Gas Struts',
    message: 'Current stock is 6 pair sets (Threshold: 5). Consider placing a reorder.',
    time: '1 day ago',
    unread: true,
    actionId: 'MAT-105',
    category: 'Inventory'
  },
  {
    id: 'NOTIF-04',
    type: 'payout',
    title: 'Weekly Payout Dispatched',
    message: '₹95,575 settled to HDFC Bank A/c •••• 8842 (UTR: HDFC8912304912).',
    time: '2 days ago',
    unread: false,
    actionId: 'TXN-9080',
    category: 'Financials'
  },
  {
    id: 'NOTIF-05',
    type: 'review',
    title: 'New 5-Star Photo Review from Pooja Agarwal',
    message: '"Sublime carving on the gopuram dome... heirloom grade." Respond now!',
    time: '3 days ago',
    unread: false,
    actionId: 'REV-901',
    category: 'Reviews'
  }
];

// Helper functions for state management with localStorage fallback
const STORAGE_KEY = 'woodenzon_artisan_master_store_v1';

export function getArtisanStore() {
  let store = null;
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      store = JSON.parse(saved);
    }
  } catch (e) {
    console.error('Error loading artisan store from localStorage:', e);
  }

  if (!store) {
    store = {
      profile: DEFAULT_ARTISAN_PROFILE,
      products: INITIAL_PRODUCTS,
      services: INITIAL_SERVICES,
      orders: INITIAL_ORDERS,
      customCommissions: INITIAL_CUSTOM_COMMISSIONS,
      quotations: INITIAL_QUOTATIONS,
      servicePipeline: INITIAL_SERVICE_PIPELINE,
      inventory: INITIAL_INVENTORY_ITEMS,
      customers: INITIAL_CUSTOMERS,
      messages: INITIAL_MESSAGES,
      reviews: INITIAL_REVIEWS,
      complaints: INITIAL_COMPLAINTS_DISPUTES,
      returnsWarranty: INITIAL_RETURNS_WARRANTY,
      earningsTransactions: INITIAL_EARNINGS_TRANSACTIONS,
      notifications: INITIAL_NOTIFICATIONS
    };
  }

  // If a real logged-in user exists, merge their actual details into store.profile
  try {
    const rawUser = localStorage.getItem('user');
    if (rawUser) {
      const u = JSON.parse(rawUser);
      if (u) {
        const fullName = [u.first_name, u.last_name].filter(Boolean).join(' ') || u.username || 'Master Craftsman';
        store.profile = {
          ...store.profile,
          id: u.username || store.profile.id,
          ownerName: fullName,
          email: u.email || store.profile.email,
          phone: u.phone || store.profile.phone,
          businessName: u.carpenter_profile?.shop_name || `${fullName}'s Woodcraft Studio`,
          workshopLocation: u.carpenter_profile?.shop_address || u.address || store.profile.workshopLocation,
          experienceYears: u.carpenter_profile?.experience_years ?? store.profile.experienceYears,
          verificationStatus: u.is_verified ? 'verified' : (u.carpenter_profile?.verification_status || 'pending'),
        };
      }
    }
  } catch (e) {
    // ignore
  }

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
  } catch (e) {
    // Ignore storage quota
  }

  return store;
}

export function saveArtisanStore(newStore) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newStore));
    window.dispatchEvent(new Event('artisan_store_updated'));
  } catch (e) {
    console.error('Error saving artisan store:', e);
  }
}
