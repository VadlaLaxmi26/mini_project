// Pure Woodenzon Solid Wood Furniture Dataset

export const CARPENTERS_DATABASE = {
  'david-sharma': {
    id: 'david-sharma',
    name: 'Master David Sharma',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&q=80',
    experienceYears: 16,
    rating: 4.9,
    totalReviews: 432,
    workshop: 'Woodenzon Artisan Studio, Hitech City, Hyderabad',
    specialties: ['Burma Teak Carving', 'Mortise & Tenon Joinery', 'Royal Living Room Sets'],
    bio: 'Third-generation master woodworker specializing in kiln-dried Burma Teak structural frames, classical hand-carved motifs, and heirloom-quality upholstery.',
    completedProjects: 580,
    badge: 'Master Artisan Gold'
  },
  'rajesh-verma': {
    id: 'rajesh-verma',
    name: 'Artisan Rajesh Verma',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&q=80',
    experienceYears: 12,
    rating: 4.8,
    totalReviews: 310,
    workshop: 'Royal Timber Works, Indiranagar, Bangalore',
    specialties: ['Indian Sheesham Live Edge', 'Hydraulic King Beds', 'Modular Dining Sets'],
    bio: 'Specialist in single-slab natural live-edge Sheesham tables and acoustic anti-squeak hydraulic storage bed frames.',
    completedProjects: 410,
    badge: 'Hardwood Specialist'
  },
  'arjun-nayak': {
    id: 'arjun-nayak',
    name: 'Metal-Wood Specialist Arjun Nayak',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&q=80',
    experienceYears: 14,
    rating: 4.9,
    totalReviews: 385,
    workshop: 'Iron & Timber Foundry, Hadapsar, Pune',
    specialties: ['Wrought Iron Fabrication', 'Industrial Steel Desks', 'Cast Iron Garden Teak'],
    bio: 'Pioneer of fusion furniture marrying heavy anti-rust powder-coated wrought iron frames with reclaimed solid oak and teak slabs.',
    completedProjects: 490,
    badge: 'IronCraft Master'
  },
  'vikram-mistry': {
    id: 'vikram-mistry',
    name: 'Master Craftsman Vikram Mistry',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=300&q=80',
    experienceYears: 19,
    rating: 5.0,
    totalReviews: 520,
    workshop: 'Artisan Heritage Guild, Jodhpur, Rajasthan',
    specialties: ['Traditional Pooja Mandirs', 'French Cane Weaving', 'Rosewood Finishing'],
    bio: 'Celebrated Rajasthani master craftsman specializing in sacred pooja architecture, brass inlays, and French woven cane bookshelves.',
    completedProjects: 720,
    badge: 'Guild Grandmaster'
  }
};

export const BRANDS_COLLECTIONS = [
  'All Brands',
  'Woodenzon Heritage',
  'Woodenzon IronCraft',
  'Woodenzon RoyalTeak',
  'Woodenzon Nordic',
  'Woodenzon Studio'
];

export const MATERIAL_TYPES = [
  'All Materials',
  '100% Solid Hardwood',
  'Wrought Iron & Solid Wood',
  'Cast Iron & Teak',
  'Industrial Steel & Oak'
];

export const SIZE_CATEGORIES = [
  'All Sizes',
  'Compact (1-2 Seater / Small)',
  'Medium (3-4 Seater / Standard)',
  'Large (6+ Seater / King / Jumbo)'
];

export const WOOD_TYPES = [
  'All Wood Types',
  'Burma Teak Wood',
  'Indian Sheesham Wood',
  'American Walnut',
  'European White Oak',
  'African Mahogany',
  'Indian Rosewood',
  'Scandinavian Pine'
];

export const WOOD_GRAIN_SPECS = {
  'Burma Teak Wood': {
    origin: 'Myanmar / Central India',
    hardness: '1,155 lbf Janka',
    moistureContent: '8% - 10% (Kiln-Dried)',
    naturalOil: 'Very High (Natural Termite & Water Proof)',
    lifespan: '50+ Years',
    texture: 'Straight golden-brown grain with natural luster'
  },
  'Indian Sheesham Wood': {
    origin: 'Rajasthan & Punjab, India',
    hardness: '1,780 lbf Janka',
    moistureContent: '9% - 11% (Seasoned)',
    naturalOil: 'High (Dense & Warp Resistant)',
    lifespan: '40+ Years',
    texture: 'Rich contrasting dark chestnut and golden ribbons'
  },
  'American Walnut': {
    origin: 'North America',
    hardness: '1,010 lbf Janka',
    moistureContent: '7% - 9% (Vacuum Dried)',
    naturalOil: 'Medium (Silky Smooth Satin Finish)',
    lifespan: '45+ Years',
    texture: 'Deep chocolate tone with exquisite wavy figured patterns'
  },
  'European White Oak': {
    origin: 'Germany / France',
    hardness: '1,360 lbf Janka',
    moistureContent: '8% - 10% (FSC Certified)',
    naturalOil: 'High Tannin (Fungus & Scratch Proof)',
    lifespan: '50+ Years',
    texture: 'Prominent ray fleck tiger grain with light biscuit hue'
  },
  'African Mahogany': {
    origin: 'West Africa',
    hardness: '1,070 lbf Janka',
    moistureContent: '8% - 10% (Thermally Treated)',
    naturalOil: 'High (Rot & Decay Resistant)',
    lifespan: '40+ Years',
    texture: 'Deep reddish-amber with shimmering iridescent grain'
  },
  'Scandinavian Pine': {
    origin: 'Finland / Sweden',
    hardness: '870 lbf Janka',
    moistureContent: '9% - 11% (Organic Wax Finished)',
    naturalOil: 'Moderate (Resilient & Child Safe)',
    lifespan: '25+ Years',
    texture: 'Clean pale ivory wood with subtle rustic pin-knots'
  }
};

export const CATEGORIES_LIST = [
  { id: 'all', name: 'All Wooden Crafts', icon: '✨', count: 680 },
  { id: 'Wooden Furniture', name: 'Wooden Furniture', icon: '🪵', count: 180 },
  { id: 'Tables', name: 'Tables', icon: '🪑', count: 75 },
  { id: 'Chairs', name: 'Chairs & Armchairs', icon: '💺', count: 62 },
  { id: 'Sofas', name: 'Sofas & Couches', icon: '🛋️', count: 54 },
  { id: 'Beds', name: 'Beds & Headboards', icon: '🛏️', count: 48 },
  { id: 'Cabinets', name: 'Cabinets & Sideboards', icon: '🗄️', count: 39 },
  { id: 'Wardrobes', name: 'Wardrobes & Closets', icon: '🚪', count: 35 },
  { id: 'Bookshelves', name: 'Bookshelves & Racks', icon: '📚', count: 42 },
  { id: 'Storage', name: 'Storage & Chests', icon: '📦', count: 38 },
  { id: 'Home Decor', name: 'Home Decor', icon: '🏺', count: 85 },
  { id: 'Wooden Kitchen Items', name: 'Wooden Kitchen Items', icon: '🔪', count: 64 },
  { id: 'Dining Products', name: 'Dining Products', icon: '🍽️', count: 58 },
  { id: 'Wooden Utensils', name: 'Wooden Utensils', icon: '🥄', count: 45 },
  { id: 'Wooden Toys', name: 'Wooden Toys & Games', icon: '🧸', count: 52 },
  { id: 'Wooden Handicrafts', name: 'Wooden Handicrafts & Mandirs', icon: '🪔', count: 66 },
  { id: 'Wooden Office Products', name: 'Wooden Office Products', icon: '💼', count: 40 },
  { id: 'Wooden Outdoor Products', name: 'Wooden Outdoor & Patio', icon: '🌿', count: 36 },
  { id: 'Wooden Lamps', name: 'Wooden Lamps & Lighting', icon: '💡', count: 32 },
  { id: 'Wooden Wall Decor', name: 'Wooden Wall Decor', icon: '🖼️', count: 44 },
  { id: 'Wooden Jewelry/Accessories', name: 'Wooden Jewelry & Accessories', icon: '⌚', count: 28 },
  { id: 'Personalized Wooden Gifts', name: 'Personalized Wooden Gifts', icon: '🎁', count: 49 },
  { id: 'Eco-Friendly Wooden Products', name: 'Eco-Friendly & Reclaimed Wood', icon: '🌱', count: 55 }
];

export const VIDEO_SHOWCASE_REELS = [
  {
    id: 'video-1',
    title: 'Hand-Carving Burma Teak Heartwood',
    carpenter: 'Master David Sharma',
    wood: 'Burma Teak Wood',
    duration: '0:45',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-carpenter-measuring-and-cutting-a-wooden-plank-43187-large.mp4',
    thumbnail: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800',
    description: 'Watch the precision chisel work and mortise-tenon joint creation on our Royal 3-Seater Sofa.'
  },
  {
    id: 'video-2',
    title: 'Forging Wrought Iron Canopy Bed Frame',
    carpenter: 'Arjun Nayak',
    wood: 'Wrought Iron & Solid Oak',
    duration: '0:38',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-blacksmith-hammering-glowing-iron-43343-large.mp4',
    thumbnail: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800',
    description: 'Blacksmithing and welding heavy-gauge wrought iron paired with seasoned European Oak.'
  },
  {
    id: 'video-3',
    title: 'Sanding & Oil Polishing Live Edge Sheesham',
    carpenter: 'Artisan Rajesh Verma',
    wood: 'Indian Sheesham Wood',
    duration: '0:50',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-close-up-of-wood-being-cut-with-a-saw-43189-large.mp4',
    thumbnail: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?w=800',
    description: 'Applying natural organic linseed oil wax on a massive 70-inch live-edge slab table.'
  }
];

export const ALL_SAMPLE_PRODUCTS = [
  // 1. Sofas
  {
    id: 101,
    badge: 'WOODENZON BESTSELLER',
    title: 'Solid Burma Teak Royal 3-Seater Sofa',
    category: 'Sofas',
    parentCategory: 'Wooden Furniture',
    woodType: 'Burma Teak Wood',
    material: '100% Solid Hardwood',
    brand: 'Woodenzon RoyalTeak',
    size: 'Medium (3-4 Seater / Standard)',
    price: 24999,
    originalPrice: 44999,
    discountPercent: 44,
    rating: 4.9,
    reviewCount: 428,
    inStock: true,
    fastDelivery: true,
    isAssured: true,
    carpenterId: 'david-sharma',
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80',
      'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=800&q=80',
      'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?w=800&q=80'
    ],
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-carpenter-measuring-and-cutting-a-wooden-plank-43187-large.mp4',
    dimensions: '82" W x 35" D x 34" H',
    finish: 'Natural Honey Teak Wax Finish',
    warranty: '10-Year Woodenzon Structural Warranty',
    description: 'Handcrafted from 100% kiln-dried Burma Teak heartwood with traditional mortise-and-tenon interlocking joinery, water-repellent organic cotton upholstery, and high-density 40D orthopedic resilience cushioning.',
    tags: ['100% Solid Teak', 'Free Assembly', 'Tenon Joints', 'Orthopedic Cushioning']
  },

  // 2. Dining Products / Tables
  {
    id: 102,
    badge: 'WOODENZON SIGNATURE',
    title: 'Live Edge Indian Sheesham 6-Seater Dining Set',
    category: 'Dining Products',
    parentCategory: 'Wooden Furniture',
    woodType: 'Indian Sheesham Wood',
    material: '100% Solid Hardwood',
    brand: 'Woodenzon Heritage',
    size: 'Large (6+ Seater / King / Jumbo)',
    price: 31999,
    originalPrice: 59999,
    discountPercent: 47,
    rating: 4.8,
    reviewCount: 319,
    inStock: true,
    fastDelivery: true,
    isAssured: true,
    carpenterId: 'rajesh-verma',
    image: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1617806118233-18e1de247200?w=800&q=80',
      'https://images.unsplash.com/photo-1577140917170-285929fb55b7?w=800&q=80',
      'https://images.unsplash.com/photo-1530018607912-eff2daa1bac4?w=800&q=80'
    ],
    dimensions: '70" L x 36" W x 30" H (Table) + 6 Hand-Carved Chairs',
    finish: 'Warm Matte Sealer with Brass Butterfly Inlays',
    warranty: '10-Year Woodenzon Solid Wood Warranty',
    description: 'Cut from a single continuous natural live-edge slab of seasoned North Indian Sheesham (Dalbergia sissoo). High heat resistance, hand-rubbed linseed oil seal, and matching ergonomically contoured hardwood dining chairs.',
    tags: ['Live Edge Slab', 'Handcrafted', 'Brass Butterfly Inlays', 'Heat Resistant']
  },

  // 3. Beds
  {
    id: 103,
    badge: 'IRON & WOOD FUSION',
    title: 'Wrought Iron & Solid Oak Four-Poster Canopy King Bed',
    category: 'Beds',
    parentCategory: 'Wooden Furniture',
    woodType: 'European White Oak',
    material: 'Wrought Iron & Solid Wood',
    brand: 'Woodenzon IRONCRAFT',
    size: 'Large (6+ Seater / King / Jumbo)',
    price: 38999,
    originalPrice: 69999,
    discountPercent: 44,
    rating: 4.9,
    reviewCount: 275,
    inStock: true,
    fastDelivery: true,
    isAssured: true,
    carpenterId: 'arjun-nayak',
    image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800&q=80',
      'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&q=80'
    ],
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-blacksmith-hammering-glowing-iron-43343-large.mp4',
    dimensions: '82" L x 76" W x 80" H (King Size Canopy)',
    finish: 'Matte Black Anti-Rust Powder Coat + Smoked Oak Planks',
    warranty: '15-Year Heavy Duty Metal & Wood Warranty',
    description: 'Forged heavy gauge wrought iron four-poster architecture paired with load-bearing 2-inch European White Oak headboard and footboard panels. Zero wobble, soundless joints, and 600kg weight capacity.',
    tags: ['Wrought Iron Frame', 'Canopy Design', 'Zero Wobble', 'European Oak']
  },

  // 4. Bookshelves
  {
    id: 104,
    badge: 'INDUSTRIAL METAL',
    title: 'Heavy-Duty Cast Iron Frame 5-Tier Teak Wood Bookshelf',
    category: 'Bookshelves',
    parentCategory: 'Wooden Furniture',
    woodType: 'Burma Teak Wood',
    material: 'Wrought Iron & Solid Wood',
    brand: 'Woodenzon IRONCRAFT',
    size: 'Medium (3-4 Seater / Standard)',
    price: 15499,
    originalPrice: 28999,
    discountPercent: 46,
    rating: 4.8,
    reviewCount: 198,
    inStock: true,
    fastDelivery: true,
    isAssured: true,
    carpenterId: 'arjun-nayak',
    image: 'https://images.unsplash.com/photo-1594026112284-02bb6f3352fe?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1594026112284-02bb6f3352fe?w=800&q=80'
    ],
    dimensions: '72" H x 40" W x 15" D',
    finish: 'Industrial Gunmetal Iron + Golden Teak Shelves',
    warranty: '10-Year Woodenzon Warranty',
    description: 'High-strength tubular wrought iron side ladders with solid 1.5-inch thick Burma Teak wood slabs. Engineered for book lovers, holding up to 45kg per tier.',
    tags: ['Heavy Duty Iron', 'Burma Teak', 'Industrial Loft', '45kg Per Tier']
  },

  // 5. Wooden Office Products / Tables
  {
    id: 105,
    badge: 'WOODENZON CRAFT',
    title: 'American Walnut Executive Study Desk with Cable Management',
    category: 'Wooden Office Products',
    parentCategory: 'Tables',
    woodType: 'American Walnut',
    material: '100% Solid Hardwood',
    brand: 'Woodenzon Studio',
    size: 'Medium (3-4 Seater / Standard)',
    price: 18999,
    originalPrice: 32999,
    discountPercent: 42,
    rating: 4.7,
    reviewCount: 204,
    inStock: true,
    fastDelivery: true,
    isAssured: true,
    carpenterId: 'david-sharma',
    image: 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=800&q=80',
      'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800&q=80'
    ],
    dimensions: '60" W x 28" D x 30" H',
    finish: 'Deep Walnut Satin Wood Lacquer',
    warranty: '10-Year Woodenzon Warranty',
    description: 'Precision handcrafted from solid American Black Walnut. Features solid wood dove-tail drawer joints, concealed magnetic cable raceway, and heavy load-bearing tapered legs.',
    tags: ['Dovetail Drawers', 'Cable Raceway', 'Ergonomic Height', 'American Walnut']
  },

  // 6. Wooden Outdoor Products
  {
    id: 106,
    badge: 'OUTDOOR IRON',
    title: 'Victorian Cast Iron & Burma Teak Weatherproof Garden Bench',
    category: 'Wooden Outdoor Products',
    parentCategory: 'Wooden Furniture',
    woodType: 'Burma Teak Wood',
    material: 'Cast Iron & Teak',
    brand: 'Woodenzon IRONCRAFT',
    size: 'Medium (3-4 Seater / Standard)',
    price: 13999,
    originalPrice: 24999,
    discountPercent: 44,
    rating: 4.8,
    reviewCount: 165,
    inStock: true,
    fastDelivery: true,
    isAssured: true,
    carpenterId: 'arjun-nayak',
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80'
    ],
    dimensions: '54" L x 24" D x 34" H',
    finish: 'Anti-Rust Antique Green Cast Iron + Marine Teak Slat Oil',
    warranty: '10-Year Weatherproof Guarantee',
    description: 'Ornate Victorian scroll-work cast iron legs providing immense stability, fitted with oil-saturated Burmese Teak wood backrest and seating slats.',
    tags: ['Victorian Cast Iron', 'All-Weather', 'Anti-Rust', 'Burma Teak']
  },

  // 7. Chairs / Armchairs
  {
    id: 107,
    badge: 'MID-CENTURY ICON',
    title: 'American Walnut Molded Lounge Armchair & Ottoman',
    category: 'Chairs',
    parentCategory: 'Wooden Furniture',
    woodType: 'American Walnut',
    material: '100% Solid Hardwood',
    brand: 'Woodenzon Studio',
    size: 'Compact (1-2 Seater / Small)',
    price: 21999,
    originalPrice: 38999,
    discountPercent: 44,
    rating: 4.9,
    reviewCount: 295,
    inStock: true,
    fastDelivery: true,
    isAssured: true,
    carpenterId: 'david-sharma',
    image: 'https://images.unsplash.com/photo-1580481077197-03f16d56d10c?w=800&q=80',
    dimensions: 'Chair: 34"W x 34"D x 38"H | Ottoman: 24"x18"',
    finish: 'Satin Walnut & Italian Aniline Leather',
    warranty: '10-Year Woodenzon Frame Warranty',
    description: 'Iconic curved lounge chair molded from 7-ply cross-laminated American Walnut with breathable top-grain full aniline leather cushions and a 360-degree swivel base.',
    tags: ['Iconic Design', 'Top Grain Leather', 'Includes Ottoman', 'American Walnut']
  },

  // 8. Wardrobes
  {
    id: 108,
    badge: 'WOODENZON EXCLUSIVE',
    title: 'Teak Wood 4-Door Wardrobe with Vanity & Integrated Safe',
    category: 'Wardrobes',
    parentCategory: 'Wooden Furniture',
    woodType: 'Burma Teak Wood',
    material: '100% Solid Hardwood',
    brand: 'Woodenzon RoyalTeak',
    size: 'Large (6+ Seater / King / Jumbo)',
    price: 45999,
    originalPrice: 78000,
    discountPercent: 41,
    rating: 4.9,
    reviewCount: 188,
    inStock: true,
    fastDelivery: false,
    isAssured: true,
    carpenterId: 'david-sharma',
    image: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=800&q=80',
    dimensions: '84" H x 78" W x 24" D',
    finish: 'Natural Honey Teak Hand Polish',
    warranty: '10-Year Comprehensive Woodenzon Warranty',
    description: 'Massive master wardrobe carved from seasoned Teak. Fitted with soft-close Blum hinges, automatic internal LED sensor lights, lockable jewelry drawers, and full-length dressing mirror.',
    tags: ['LED Sensor Lights', 'Soft Close', 'Lockable Safe', 'Burma Teak']
  },

  // 9. Cabinets
  {
    id: 109,
    badge: 'ARTISAN CRAFTED',
    title: 'Hand-Carved Floral Teak Sideboard & Crockery Cabinet',
    category: 'Cabinets',
    parentCategory: 'Storage',
    woodType: 'Burma Teak Wood',
    material: '100% Solid Hardwood',
    brand: 'Woodenzon Heritage',
    size: 'Medium (3-4 Seater / Standard)',
    price: 28999,
    originalPrice: 49999,
    discountPercent: 42,
    rating: 4.9,
    reviewCount: 172,
    inStock: true,
    fastDelivery: true,
    isAssured: true,
    carpenterId: 'vikram-mistry',
    image: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=800&q=80',
    dimensions: '64" W x 18" D x 36" H',
    finish: 'Antique Walnut Rubbed Wax',
    warranty: '10-Year Solid Wood Guarantee',
    description: 'Features 4 intricately hand-chiseled floral lattice doors with tempered glass backing, 3 cutlery drawers on wooden runners, and adjustable internal hardwood shelves.',
    tags: ['Hand Carved', 'Tempered Glass', 'Floral Lattice', 'Burma Teak']
  },

  // 10. Storage / Chests
  {
    id: 110,
    badge: 'VINTAGE HERITAGE',
    title: 'Solid Sheesham Trunk & Blanket Storage Chest with Brass Cladding',
    category: 'Storage',
    parentCategory: 'Wooden Furniture',
    woodType: 'Indian Sheesham Wood',
    material: '100% Solid Hardwood',
    brand: 'Woodenzon Heritage',
    size: 'Medium (3-4 Seater / Standard)',
    price: 11999,
    originalPrice: 21000,
    discountPercent: 43,
    rating: 4.8,
    reviewCount: 145,
    inStock: true,
    fastDelivery: true,
    isAssured: true,
    carpenterId: 'vikram-mistry',
    image: 'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?w=800&q=80',
    dimensions: '38" L x 20" W x 20" H',
    finish: 'Dark Honey Gloss with Antiqued Brass Accents',
    warranty: '10-Year Woodenzon Warranty',
    description: 'Traditional royal wooden hope chest with hydraulic safety lid hinge to prevent finger pinching, ornamental stamped brass corner brackets, and heavy iron carry handles.',
    tags: ['Brass Inlay', 'Safety Hinge', 'Huge Storage', 'Sheesham Wood']
  },

  // 11. Home Decor
  {
    id: 111,
    badge: 'HANDMADE ART',
    title: 'Handcrafted Teak Wood 3D Geometric Wall Clock (24 Inch)',
    category: 'Home Decor',
    parentCategory: 'Wooden Handicrafts',
    woodType: 'Burma Teak Wood',
    material: '100% Solid Hardwood',
    brand: 'Woodenzon Studio',
    size: 'Compact (1-2 Seater / Small)',
    price: 3499,
    originalPrice: 6500,
    discountPercent: 46,
    rating: 4.9,
    reviewCount: 388,
    inStock: true,
    fastDelivery: true,
    isAssured: true,
    carpenterId: 'david-sharma',
    image: 'https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?w=800&q=80',
    dimensions: '24" Diameter x 2" Depth',
    finish: 'Natural Teak Organic Linseed Oil',
    warranty: '5-Year Wood & Mechanism Warranty',
    description: 'Laser-precise multi-layered geometric radial woodwork with silent sweep quartz movement, solid brass hands, and natural grain contrast segments.',
    tags: ['Silent Movement', '3D Radial Wood', 'Laser Crafted', 'Solid Teak']
  },

  // 12. Wooden Kitchen Items
  {
    id: 112,
    badge: 'CHEF ESSENTIAL',
    title: 'End-Grain Solid Teak Butcher Block Chopping Board',
    category: 'Wooden Kitchen Items',
    parentCategory: 'Wooden Utensils',
    woodType: 'Burma Teak Wood',
    material: '100% Solid Hardwood',
    brand: 'Woodenzon Nordic',
    size: 'Compact (1-2 Seater / Small)',
    price: 2499,
    originalPrice: 4500,
    discountPercent: 44,
    rating: 4.9,
    reviewCount: 520,
    inStock: true,
    fastDelivery: true,
    isAssured: true,
    carpenterId: 'rajesh-verma',
    image: 'https://images.unsplash.com/photo-1590794056226-79ef3a8147e1?w=800&q=80',
    dimensions: '18" L x 12" W x 2" Thick',
    finish: 'Food-Safe Mineral Oil & Organic Beeswax Polish',
    warranty: 'Lifetime Knife-Friendly Guarantee',
    description: 'Self-healing end-grain wood orientation that keeps kitchen knives razor-sharp. Features deep juice drip groove, side finger-grip handles, and non-slip rubber feet.',
    tags: ['Knife Friendly', 'End-Grain Teak', 'Juice Groove', 'Food Grade']
  },

  // 13. Wooden Utensils
  {
    id: 113,
    badge: 'ORGANIC ECO',
    title: 'Handcrafted Neem Wood 7-Piece Non-Stick Cooking Utensil Set',
    category: 'Wooden Utensils',
    parentCategory: 'Wooden Kitchen Items',
    woodType: 'Organic Neem Wood',
    material: '100% Solid Hardwood',
    brand: 'Woodenzon Heritage',
    size: 'Compact (1-2 Seater / Small)',
    price: 1299,
    originalPrice: 2499,
    discountPercent: 48,
    rating: 4.8,
    reviewCount: 412,
    inStock: true,
    fastDelivery: true,
    isAssured: true,
    carpenterId: 'vikram-mistry',
    image: 'https://images.unsplash.com/photo-1584269600519-112d071b35e6?w=800&q=80',
    dimensions: '12" Length (Set of 7 Spoons & Spatulas)',
    finish: 'Virgin Coconut Oil Cured',
    warranty: '3-Year Woodenzon Kitchen Warranty',
    description: 'Naturally antibacterial and anti-fungal solid neem wood spoons. Zero chemical coatings, heat-insulated handles, and 100% safe for expensive Teflon and ceramic cookware.',
    tags: ['Antibacterial Neem', 'Non-Stick Safe', 'Set of 7', 'Chemical Free']
  },

  // 14. Wooden Toys
  {
    id: 114,
    badge: 'MONTESSORI CERTIFIED',
    title: 'Natural Beechwood Curved Balance Board & Rocker for Kids',
    category: 'Wooden Toys',
    parentCategory: 'Kids Furniture',
    woodType: 'European White Oak',
    material: '100% Solid Hardwood',
    brand: 'Woodenzon Nordic',
    size: 'Compact (1-2 Seater / Small)',
    price: 3899,
    originalPrice: 6999,
    discountPercent: 44,
    rating: 4.9,
    reviewCount: 230,
    inStock: true,
    fastDelivery: true,
    isAssured: true,
    carpenterId: 'rajesh-verma',
    image: 'https://images.unsplash.com/photo-1586105251261-72a756497a11?w=800&q=80',
    dimensions: '35" L x 12" W x 8" Curve Arc (Holds 150kg)',
    finish: 'Non-Toxic Water-Based Child-Safe Clear Coat',
    warranty: '5-Year Woodenzon Warranty',
    description: 'Multi-use open-ended toy: converts into a rocker, balance trainer, bridge, slide, and lounge seat. Smooth rounded edges with heavy 10-ply beech construction.',
    tags: ['Holds 150kg', 'Montessori Toy', 'Zero Splinters', 'Child Safe']
  },

  // 15. Wooden Handicrafts
  {
    id: 115,
    badge: 'ROYAL HERITAGE',
    title: 'Solid Rosewood Hand-Carved Royal Jharokha Mirror Frame',
    category: 'Wooden Handicrafts',
    parentCategory: 'Wooden Wall Decor',
    woodType: 'Indian Rosewood',
    material: '100% Solid Hardwood',
    brand: 'Woodenzon Heritage',
    size: 'Compact (1-2 Seater / Small)',
    price: 8499,
    originalPrice: 15999,
    discountPercent: 47,
    rating: 5.0,
    reviewCount: 198,
    inStock: true,
    fastDelivery: true,
    isAssured: true,
    carpenterId: 'vikram-mistry',
    image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=800&q=80',
    dimensions: '32" H x 22" W x 4" D',
    finish: 'Distressed Vintage Rosewood & Brass Trim',
    warranty: '10-Year Woodenzon Craft Warranty',
    description: 'Inspired by traditional Rajasthani royal palace balconies (Jharokhas) with opening shutter doors, ornate floral latticework, and premium beveled mirror glass.',
    tags: ['Rajasthani Jharokha', 'Opening Shutters', 'Beveled Mirror', 'Rosewood']
  },

  // 16. Wooden Lamps
  {
    id: 116,
    badge: 'NORDIC GLOW',
    title: 'Solid Oak Tripod Floor Lamp with Woven Linen Shade',
    category: 'Wooden Lamps',
    parentCategory: 'Home Decor',
    woodType: 'European White Oak',
    material: '100% Solid Hardwood',
    brand: 'Woodenzon Nordic',
    size: 'Medium (3-4 Seater / Standard)',
    price: 6499,
    originalPrice: 11999,
    discountPercent: 46,
    rating: 4.8,
    reviewCount: 164,
    inStock: true,
    fastDelivery: true,
    isAssured: true,
    carpenterId: 'david-sharma',
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800&q=80',
    dimensions: '58" Height x 20" Base Spread',
    finish: 'Natural White Oak Matte Wax',
    warranty: '5-Year Woodenzon Warranty',
    description: 'Tapered solid oak architectural tripod legs with concealed cable channel, brass hardware joints, foot pedal switch, and natural textured oatmeal linen drum shade.',
    tags: ['Concealed Cord', 'Foot Switch', 'Linen Shade', 'Solid Oak']
  },

  // 17. Wooden Wall Decor
  {
    id: 117,
    badge: 'ZEN LIVING',
    title: 'Mandala Carved Solid Mango Wood 3-Piece Wall Art Panel Set',
    category: 'Wooden Wall Decor',
    parentCategory: 'Home Decor',
    woodType: 'Indian Sheesham Wood',
    material: '100% Solid Hardwood',
    brand: 'Woodenzon Heritage',
    size: 'Large (6+ Seater / King / Jumbo)',
    price: 7999,
    originalPrice: 14500,
    discountPercent: 45,
    rating: 4.9,
    reviewCount: 220,
    inStock: true,
    fastDelivery: true,
    isAssured: true,
    carpenterId: 'vikram-mistry',
    image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=800&q=80',
    dimensions: '48" W x 36" H x 1.5" Depth (3 Panels Combined)',
    finish: 'Distressed Antique White & Natural Wood Wash',
    warranty: '10-Year Woodenzon Warranty',
    description: 'Intricately hand-chiseled sacred mandala geometry across 3 balanced wooden panels. Pre-installed heavy-duty French cleat hanging hardware included.',
    tags: ['3-Piece Set', 'Hand Chiseled', 'Mandala Art', 'French Cleats']
  },

  // 18. Wooden Jewelry/Accessories
  {
    id: 118,
    badge: 'LUXURY ACCESSORY',
    title: 'Handcrafted American Walnut & Velvet Watch/Jewelry Box',
    category: 'Wooden Jewelry/Accessories',
    parentCategory: 'Home Decor',
    woodType: 'American Walnut',
    material: '100% Solid Hardwood',
    brand: 'Woodenzon Studio',
    size: 'Compact (1-2 Seater / Small)',
    price: 4299,
    originalPrice: 7999,
    discountPercent: 46,
    rating: 4.9,
    reviewCount: 178,
    inStock: true,
    fastDelivery: true,
    isAssured: true,
    carpenterId: 'david-sharma',
    image: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?w=800&q=80',
    dimensions: '14" L x 9" W x 4.5" H',
    finish: 'Hand-Rubbed Walnut Satin & Emerald Velvet Interior',
    warranty: '5-Year Woodenzon Warranty',
    description: '8 cushioned watch slots, ring rolls, and modular compartments with brass quadrant hinges and magnetic lid lock. Crystal clear glass viewing top.',
    tags: ['Glass Display', 'Brass Hinges', 'Emerald Velvet', 'American Walnut']
  },

  // 19. Personalized Wooden Gifts
  {
    id: 119,
    badge: 'CUSTOM ENGRAVED',
    title: 'Custom Laser-Engraved Solid Oak Family Nameplate & Sign',
    category: 'Personalized Wooden Gifts',
    parentCategory: 'Home Decor',
    woodType: 'European White Oak',
    material: '100% Solid Hardwood',
    brand: 'Woodenzon Studio',
    size: 'Compact (1-2 Seater / Small)',
    price: 1999,
    originalPrice: 3999,
    discountPercent: 50,
    rating: 5.0,
    reviewCount: 640,
    inStock: true,
    fastDelivery: true,
    isAssured: true,
    carpenterId: 'rajesh-verma',
    image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?w=800&q=80',
    dimensions: '16" L x 8" H x 1" Thick',
    finish: 'Weatherproof Outdoor UV Polyurethane Sealer',
    warranty: '5-Year Weather & Engraving Warranty',
    description: 'Personalize with your family surname, house number, and custom motif. Laser engraved deep into solid European Oak with gold leaf or matte black lettering fill.',
    tags: ['Personalized', 'Custom Engraving', 'Weatherproof', 'Gold Leaf Fill']
  },

  // 20. Eco-Friendly Wooden Products
  {
    id: 120,
    badge: 'RECLAIMED & GREEN',
    title: 'Reclaimed Railway Sleeper Solid Teak Rustic Coffee Table',
    category: 'Eco-Friendly Wooden Products',
    parentCategory: 'Tables',
    woodType: 'Burma Teak Wood',
    material: '100% Solid Hardwood',
    brand: 'Woodenzon Heritage',
    size: 'Medium (3-4 Seater / Standard)',
    price: 16999,
    originalPrice: 29999,
    discountPercent: 43,
    rating: 4.9,
    reviewCount: 184,
    inStock: true,
    fastDelivery: true,
    isAssured: true,
    carpenterId: 'arjun-nayak',
    image: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?w=800&q=80',
    dimensions: '44" L x 24" W x 18" H',
    finish: 'Raw Organic Beeswax Polish (Zero VOC)',
    warranty: 'Lifetime Character Wood Warranty',
    description: 'Crafted from 80-year-old seasoned heritage railway sleepers. Every timber block showcases authentic historic grain, nail marks, and rich aged honey patina.',
    tags: ['100% Reclaimed', 'Zero VOC', 'Zero Trees Cut', 'Aged 80 Years']
  },

  // 21. Tables (Coffee Table)
  {
    id: 121,
    badge: 'MODERN ORGANIC',
    title: 'Solid Sheesham Nesting Round Coffee Table Set (Pack of 2)',
    category: 'Tables',
    parentCategory: 'Wooden Furniture',
    woodType: 'Indian Sheesham Wood',
    material: '100% Solid Hardwood',
    brand: 'Woodenzon Heritage',
    size: 'Compact (1-2 Seater / Small)',
    price: 9999,
    originalPrice: 17999,
    discountPercent: 44,
    rating: 4.8,
    reviewCount: 260,
    inStock: true,
    fastDelivery: true,
    isAssured: true,
    carpenterId: 'rajesh-verma',
    image: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?w=800&q=80',
    dimensions: 'Large: 28" Dia x 18" H | Small: 20" Dia x 15" H',
    finish: 'Warm Honey Matte Lacquer',
    warranty: '10-Year Woodenzon Warranty',
    description: 'Space-saving nesting tables with solid 1.25-inch thick Sheesham wood tops and minimalist geometric wooden tripod legs.',
    tags: ['Nesting Set', 'Solid Wood Tops', 'Space Saver', 'Sheesham Wood']
  }
];

export const FEATURED_DEALS = ALL_SAMPLE_PRODUCTS.slice(0, 8);

export const ROOM_COLLECTIONS = [
  {
    id: 'living',
    name: 'Living Room Sanctum',
    tagline: 'Heirloom Teak Sofas, Live Edge Coffee Tables & Media Consoles',
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80',
    itemCount: '180+ Designs',
    badge: 'Popular Choice',
    accentColor: '#8B4513',
    link: '/shop?category=Living%20Room'
  },
  {
    id: 'bedroom',
    name: 'Royal Master Bedroom',
    tagline: 'Hydraulic Storage Beds, Cane Nightstands & Solid Wardrobes',
    image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800&q=80',
    itemCount: '120+ Designs',
    badge: 'Trending',
    accentColor: '#92400e',
    link: '/shop?category=Bedroom'
  },
  {
    id: 'dining',
    name: 'Heritage Dining & Feast',
    tagline: '6-Seater Solid Sheesham Tables & Cushioned Ergonomic Chairs',
    image: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?w=800&q=80',
    itemCount: '95+ Designs',
    badge: 'Family Favorite',
    accentColor: '#78350f',
    link: '/shop?category=Dining'
  },
  {
    id: 'ironwood',
    name: 'Wrought Iron & Loft Studio',
    tagline: 'Anti-Rust Powder-Coated Metal Frames & Reclaimed Wood Tops',
    image: 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=800&q=80',
    itemCount: '80+ Designs',
    badge: 'Industrial Loft',
    accentColor: '#0284c7',
    link: '/shop?category=Iron%20%26%20Wood%20Work'
  },
  {
    id: 'study',
    name: 'Executive Study & Books',
    tagline: 'Solid Walnut Desks, French Cane Bookshelves & Ergonomic Chairs',
    image: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800&q=80',
    itemCount: '65+ Designs',
    badge: 'Work From Home',
    accentColor: '#1e293b',
    link: '/shop?category=Study%20%26%20Office'
  },
  {
    id: 'balcony',
    name: 'Balcony & Outdoor Living',
    tagline: 'All-Weather Teak Settees, Swing Chairs & Garden Iron Lounges',
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80',
    itemCount: '50+ Designs',
    badge: 'Outdoor Rated',
    accentColor: '#15803d',
    link: '/shop?category=Balcony%20%26%20Outdoor'
  }
];

export const TIMBER_SPECIES_DATA = [
  {
    id: 'teak',
    name: 'Burma & CP Teak',
    badge: 'The Gold Standard',
    desc: 'High natural oil content, natural termite immunity, rich golden-honey tone, and extreme water resistance.',
    density: '680 kg/m³ (Heavy)',
    durability: '50+ Years',
    bestFor: 'Living Room Sofas, Master Beds & Outdoor Suites',
    image: 'https://images.unsplash.com/photo-1540518614846-7ede433c4550?w=600&q=80',
    colorHex: '#d97706'
  },
  {
    id: 'sheesham',
    name: 'Indian Sheesham (Rosewood)',
    badge: 'Deep Grain Drama',
    desc: 'Dense, interlocking grain patterns with dramatic high-contrast streaks from golden-brown to dark chestnut.',
    density: '750 kg/m³ (Very Heavy)',
    durability: '40+ Years',
    bestFor: 'Dining Tables, Heavy Wardrobes & Mandirs',
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&q=80',
    colorHex: '#8B4513'
  },
  {
    id: 'iron',
    name: 'Forged Wrought Iron & Steel',
    badge: 'Indestructible Frame',
    desc: '16-gauge industrial wrought iron treated with 7-tank anti-rust phosphating and architectural powder coat.',
    density: '7850 kg/m³ (Structural Steel)',
    durability: 'Lifetime',
    bestFor: 'Loft Coffee Tables, Metal Bed Canopies & Bar Stools',
    image: 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=600&q=80',
    colorHex: '#334155'
  },
  {
    id: 'walnut',
    name: 'American Black Walnut',
    badge: 'Aristocratic Luxury',
    desc: 'Fine, straight grain with lustrous chocolate and espresso hues that develop a rich patina over decades.',
    density: '610 kg/m³ (Hardwood)',
    durability: '35+ Years',
    bestFor: 'Executive Desks, Accent Credenzas & Consoles',
    image: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?w=600&q=80',
    colorHex: '#582f0e'
  },
  {
    id: 'oak',
    name: 'White European Oak',
    badge: 'Scandinavian Minimalist',
    desc: 'Clean, linear grain with warm sandy tones, exceptional shock resistance, and modern Japandi appeal.',
    density: '710 kg/m³ (Dense)',
    durability: '45+ Years',
    bestFor: 'Minimalist Dining Benches & Cane Lounge Chairs',
    image: 'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?w=600&q=80',
    colorHex: '#b45309'
  }
];

export const CUSTOMER_HOME_REVIEWS = [
  {
    id: 1,
    name: 'Vikramaditya & Sneha Rao',
    city: 'Jubilee Hills, Hyderabad',
    rating: 5,
    title: 'Solid Teak Sofa is the center of our home!',
    review: 'We ordered the 3+1+1 Heritage Teak Sofa. The wood weight is unbelievable — you can immediately tell it is 100% solid timber without any veneer tricks. The carpenter even stamped his guild seal underneath!',
    productName: 'Royal Teak 3-Seater Sofa Suite',
    verifiedBuyer: true,
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80'
  },
  {
    id: 2,
    name: 'Ananya Deshmukh',
    city: 'Koregaon Park, Pune',
    rating: 5,
    title: 'Wrought Iron & Oak Coffee Table is a stunner',
    review: 'The matte black powder-coated metal frame is rock solid, and the oak slab top has glorious natural rings. Delivery and assembly was done within 48 hours without any hassle.',
    productName: 'Industrial Oak & Steel Coffee Table',
    verifiedBuyer: true,
    image: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?w=600&q=80'
  },
  {
    id: 3,
    name: 'Dr. Ramesh & Priya Iyer',
    city: 'Indiranagar, Bangalore',
    rating: 5,
    title: 'Hydraulic Sheesham Bed with zero creaking noise',
    review: `Previous beds we bought from big online platforms started squeaking within months. Woodenzon's mortise- and - tenon construction is dead silent and the hydraulic lift is effortless.`,
    productName: 'Handcrafted Sheesham Hydraulic Bed',
  verifiedBuyer: true,
  image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=600&q=80'
  },
{
  id: 4,
    name: 'Karan Mehra',
      city: 'Bandra West, Mumbai',
        rating: 5,
          title: 'Bespoke custom size service is unbeatable',
            review: 'Our apartment hallway had an awkward corner. Master David customized the French Cane bookshelf to exact 42" inch width. Fits like a glove!',
              productName: 'French Cane Solid Teak Bookshelf',
                verifiedBuyer: true,
                  image: 'https://images.unsplash.com/photo-1544457070-4cd773b4d71e?w=600&q=80'
}
];

export const QUALITY_COMPARISON_DATA = [
  {
    feature: 'Core Material',
    woodenzon: '100% Seasoned Kiln-Dried Hardwood (Teak / Sheesham / Oak)',
    cheapBrands: 'MDF, Particle Board & Engineered Sawdust',
    woodenzonGood: true
  },
  {
    feature: 'Joinery Engineering',
    woodenzon: 'Traditional Mortise & Tenon + Dovetail Wood Joinery',
    cheapBrands: 'Flimsy Cam-Locks & Plastic Dowels',
    woodenzonGood: true
  },
  {
    feature: 'Metal Structure',
    woodenzon: '16-Gauge Seamless Forged Iron with Anti-Rust Phosphating',
    cheapBrands: 'Thin Hollow Tin Pipes with Quick Paint',
    woodenzonGood: true
  },
  {
    feature: 'Expected Lifespan',
    woodenzon: '50+ Years (Can be sanded and refinished for generations)',
    cheapBrands: '2 to 4 Years (Swells on water contact, not repairable)',
    woodenzonGood: true
  },
  {
    feature: 'Environmental Impact',
    woodenzon: 'Sustainable Farmed Timber with 1-Tree-Planted Pledge',
    cheapBrands: 'Toxic Formaldehyde Glue & Non-Recyclable Resins',
    woodenzonGood: true
  },
  {
    feature: 'Warranty & Support',
    woodenzon: '10-Year Direct Structural & Termite Warranty',
    cheapBrands: '6 Months to 1 Year Limited Warranty',
    woodenzonGood: true
  }
];

export const WOODWORKING_JOURNAL_ARTICLES = [
  {
    id: 1,
    title: 'The Art of Mortise & Tenon: Why Real Woodworking Never Wobbles',
    author: 'Master David Sharma',
    readTime: '4 min read',
    category: 'Craftsmanship Secrets',
    summary: 'Discover how 2000-year-old interlocking wood joinery absorbs daily stress without screws loosening over time.',
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&q=80'
  },
  {
    id: 2,
    title: 'Kiln Seasoning 101: Preventing Wood Cracks in Winter & Monsoon',
    author: 'Woodenzon Timber Labs',
    readTime: '5 min read',
    category: 'Wood Care Guide',
    summary: 'Why controlling moisture content between 8% to 12% is the secret to lifetime warp resistance in tropical climates.',
    image: 'https://images.unsplash.com/photo-1540518614846-7ede433c4550?w=600&q=80'
  },
  {
    id: 3,
    title: 'Why Wrought Iron & Solid Teak is the Ultimate Modern Aesthetic',
    author: 'Arjun Nayak, Metal Specialist',
    readTime: '3 min read',
    category: 'Design Trends',
    summary: 'The harmony of cold industrial black metal and organic warm wood grains in contemporary loft apartments.',
    image: 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=600&q=80'
  }
];

