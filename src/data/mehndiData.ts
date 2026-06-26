export interface MehndiDesign {
  id: string;
  title: string;
  category: string;
  image: any;
  description: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  timeToApply: string;
  rating: number;
  views: string;
  steps: string[];
  artistId: string;
}

export interface Artist {
  id: string;
  name: string;
  bio: string;
  location: string;
  priceRange: string;
  rating: number;
  reviewsCount: number;
  image: any;
}

export const CATEGORIES = [
  'All',
  'Arabic',
  'Bridal',
  'Minimalist',
  'Peacock',
  'Mandala'
];

export const ARTISTS: Artist[] = [
  {
    id: 'a1',
    name: 'Priya Sharma',
    bio: 'Specializes in highly intricate bridal designs with over 10 years of experience. Her work is known for extreme precision and traditional motifs like lotuses, elephants, and bride-groom portraits.',
    location: 'Chennai, TN',
    priceRange: '₹3000 - ₹8000',
    rating: 4.9,
    reviewsCount: 145,
    image: require('../assets/bridal.png'),
  },
  {
    id: 'a2',
    name: 'Aisha Mehndi Art',
    bio: 'Expert in contemporary and traditional Arabic patterns. Aisha brings a modern touch to flowing vines and floral outlines, perfect for parties and engagements.',
    location: 'Bangalore, KA',
    priceRange: '₹1500 - ₹4000',
    rating: 4.8,
    reviewsCount: 92,
    image: require('../assets/arabic.png'),
  },
  {
    id: 'a3',
    name: 'Zara Designs',
    bio: 'Minimalist and chic. Zara creates beautiful subtle henna patterns for those who prefer modern aesthetics and geometric fusion over heavy traditional designs.',
    location: 'Mumbai, MH',
    priceRange: '₹1000 - ₹2500',
    rating: 4.7,
    reviewsCount: 210,
    image: require('../assets/beauty.png'),
  },
  {
    id: 'a4',
    name: 'Kavita Creations',
    bio: 'Master of the Mandala and Peacock styles. Kavita weaves magic with symmetrical geometric grids combined with detailed peacock feathers.',
    location: 'Hyderabad, TS',
    priceRange: '₹2000 - ₹5000',
    rating: 4.9,
    reviewsCount: 78,
    image: require('../assets/peacock.png'),
  },
  {
    id: 'a5',
    name: 'Neha Henna',
    bio: 'Focused on perfect symmetry and floral mandalas. Neha\'s designs are visually striking and balance negative space beautifully.',
    location: 'Pune, MH',
    priceRange: '₹1200 - ₹3500',
    rating: 4.6,
    reviewsCount: 112,
    image: require('../assets/mandala.png'),
  },
  {
    id: 'a6',
    name: 'Riya Studio',
    bio: 'Bringing modern geometric fusion to traditional henna artistry. A favorite among modern brides looking for something different.',
    location: 'Delhi, NCR',
    priceRange: '₹2500 - ₹6000',
    rating: 4.8,
    reviewsCount: 65,
    image: require('../assets/beauty.png'),
  },
  {
    id: 'a7',
    name: 'Fatima Arts',
    bio: 'Specialist in Khaleeji (Gulf) style henna featuring bold roses and thick vines that leave a gorgeous dark mahogany stain.',
    location: 'Kochi, KL',
    priceRange: '₹1500 - ₹3000',
    rating: 4.5,
    reviewsCount: 88,
    image: require('../assets/arabic.png'),
  }
];

export const MEHNDI_DESIGNS: MehndiDesign[] = [
  {
    id: '1',
    title: 'Royal Indian Beauty',
    category: 'Bridal',
    image: require('../assets/bridal.png'),
    description: 'An extremely intricate and detailed full-hand bridal design featuring traditional checks, elephant motifs, and custom flowers. Ideal for weddings and special festive ceremonies.',
    difficulty: 'Hard',
    timeToApply: '2.5 hours',
    rating: 4.9,
    views: '24.5K',
    artistId: 'a1',
    steps: [
      'Clean hands thoroughly with water and lemon juice. Apply henna oil to prepare the skin.',
      'Start with the central wrist design, sketching the circular grid first.',
      'Fill in the forearm checks and traditional mango leaf/paisley motifs carefully with fine-tipped cones.',
      'Draw the intricate palm mesh, integrating the name of the groom if desired.',
      'Finish the tips of the fingers with matching heavy cap designs.',
      'Keep the henna on for at least 6 hours, spray with sugar-lemon water, and scrape off gently (do not wash with water).'
    ]
  },
  {
    id: '2',
    title: 'Flowing Arabic Vine',
    category: 'Arabic',
    image: require('../assets/arabic.png'),
    description: 'A modern, bold Arabic pattern featuring flowing vines, large floral outlines, and beautiful shaded details. It leaves elegant negative spaces on the hand to create a striking contrast.',
    difficulty: 'Medium',
    timeToApply: '45 mins',
    rating: 4.8,
    views: '18.2K',
    artistId: 'a2',
    steps: [
      'Map the diagonal flow from the index finger down to the side of the wrist using light dots.',
      'Draw the primary thick outlines of the flowers and paisleys along the path.',
      'Apply thin shading inside the flowers to give a 3D gradient effect.',
      'Add the surrounding leaf trails and decorative dotted spirals to fill gaps.',
      'Detail the index finger with matching diagonal rings.',
      'Let dry for 2 hours, then peel off for a beautiful rich mahogany stain.'
    ]
  },
  {
    id: '3',
    title: 'Elegant Minimalist Wrist Band',
    category: 'Minimalist',
    image: require('../assets/beauty.png'),
    description: 'A stylish, bracelet-style wrist band design with matching finger accents. Perfect for beginners and those looking for a subtle, contemporary henna statement.',
    difficulty: 'Easy',
    timeToApply: '15 mins',
    rating: 4.7,
    views: '32.1K',
    artistId: 'a3',
    steps: [
      'Draw three thin parallel lines around the wrist to create the bracelet base.',
      'Add tiny scallops and dots along the lines to form a chain-like appearance.',
      'Create a small central leafy vine rising slightly towards the back of the hand.',
      'Apply simple ring bands on the middle and ring fingers.',
      'Allow to dry for 1 hour, apply coconut oil, and peel.'
    ]
  },
  {
    id: '4',
    title: 'Majestic Peacock Mandala',
    category: 'Peacock',
    image: require('../assets/peacock.png'),
    description: 'A gorgeous design centering around a majestic peacock motif with highly detailed feathers, surrounded by a royal mandala grid. Blends traditional art with contemporary design.',
    difficulty: 'Hard',
    timeToApply: '1.5 hours',
    rating: 4.9,
    views: '15.9K',
    artistId: 'a4',
    steps: [
      'Outline the body of the peacock in the center of the palm.',
      'Draw the surrounding circular mandala borders (circles of scallops and dots).',
      'Fill in the peacock feathers with micro-lines (intricate filling).',
      'Extend the design outwards with floral extensions towards the fingers.',
      'Complete with detailed matching lace patterns on the fingers.',
      'Leave for 4-5 hours. Apply mustard oil after peeling to enhance the dark stain.'
    ]
  },
  {
    id: '5',
    title: 'Symmetrical Floral Mandala',
    category: 'Mandala',
    image: require('../assets/mandala.png'),
    description: 'A classic circular mandala henna design for the back of the hand. It represents symmetry, unity, and elegance, flanked by finger rings that draw focus to the center.',
    difficulty: 'Medium',
    timeToApply: '35 mins',
    rating: 4.6,
    views: '11.4K',
    artistId: 'a5',
    steps: [
      'Mark the exact center of the back of the hand with a small circle.',
      'Expand the mandala outwards in layers, adding petals, nets, and circular frames.',
      'Ensure the gaps between circular layers are consistent for a clean, symmetrical look.',
      'Draw small leaf drops at the outermost layer of the mandala.',
      'Decorate all five fingers with identical light band patterns.',
      'Let dry completely, scrape, and keep dry for the first 12 hours.'
    ]
  },
  {
    id: '6',
    title: 'Modern Geometric Fusion',
    category: 'Min                                                                                                                                                                            imalist',
    image: require('../assets/beauty.png'),
    description: 'A contemporary design using sharp geometric lines fused with delicate floral patterns. Ideal for a modern aesthetic.',
    difficulty: 'Medium',
    timeToApply: '50 mins',
    rating: 4.8,
    views: '14.2K',
    artistId: 'a6',
    steps: [
      'Create a grid of geometric diamonds on the back of the hand.',
      'Fill alternate diamonds with thick and thin shading.',
      'Intertwine floral vines around the geometric edges.',
      'Add simple lines on the fingers.',
      'Keep on for 4 hours and seal with lemon-sugar.'
    ]
  },
  {
    id: '7',
    title: 'Classic Gulf Rose',
    category: 'Arabic',
    image: require('../assets/arabic.png'),
    description: 'Signature large roses and thick leaves characteristic of Khaleeji (Gulf) style henna, perfect for parties.',
    difficulty: 'Easy',
    timeToApply: '30 mins',
    rating: 4.5,
    views: '22.0K',
    artistId: 'a7',
    steps: [
      'Start with a large rose motif near the wrist.',
      'Draw thick, bold leaves extending outwards.',
      'Add trailing vines connecting to the middle finger.',
      'Keep on for 3 hours.'
    ]
  },
  {
    id: '8',
    title: 'Intricate Bridal Feet',
    category: 'Bridal',
    image: require('../assets/bridal.png'),
    description: 'Matching heavy bridal design for the feet, featuring anklet-style borders and full toe coverage.',
    difficulty: 'Hard',
    timeToApply: '3 hours',
    rating: 4.9,
    views: '19.8K',
    artistId: 'a1',
    steps: [
      'Outline the anklet border around the ankles.',
      'Fill the center with check patterns and lotuses.',
      'Decorate the toes with heavy caps and dots.',
      'Leave on overnight for best stain.'
    ]
  },
  {
    id: '9',
    title: 'Delicate Rose Vines',
    category: 'Arabic',
    image: require('../assets/arabic.png'),
    description: 'A delicate and flowing vine of roses extending from the index finger to the wrist. Perfect for a quick and elegant look.',
    difficulty: 'Easy',
    timeToApply: '20 mins',
    rating: 4.8,
    views: '12.5K',
    artistId: 'a2',
    steps: [
      'Draw a central sweeping line from the wrist to the index finger.',
      'Add small, open rose motifs along the line.',
      'Fill the gaps with tiny leaves and teardrop dots.',
      'Allow 1 hour to dry before peeling.'
    ]
  },
  {
    id: '10',
    title: 'Bridal Portrait Masterpiece',
    category: 'Bridal',
    image: require('../assets/bridal.png'),
    description: 'A stunning bridal design featuring detailed portraits of the bride and groom amidst traditional motifs.',
    difficulty: 'Hard',
    timeToApply: '4 hours',
    rating: 5.0,
    views: '45.1K',
    artistId: 'a1',
    steps: [
      'Start with sketching the bride and groom portraits on the center of the palms.',
      'Build intricate frames and lotuses around the portraits.',
      'Fill the forearms with a dense grid and traditional mango motifs.',
      'Ensure extreme precision with thin cones.'
    ]
  },
  {
    id: '11',
    title: 'Subtle Finger Accents',
    category: 'Minimalist',
    image: require('../assets/beauty.png'),
    description: 'Ultra-minimalist design focusing only on delicate rings and dots on the fingers, leaving the palm entirely bare.',
    difficulty: 'Easy',
    timeToApply: '10 mins',
    rating: 4.6,
    views: '28.9K',
    artistId: 'a3',
    steps: [
      'Draw thin double lines at the base of each finger.',
      'Add a single leaf or diamond motif on the middle finger.',
      'Place three descending dots on the other fingers.',
      'Wash off after 45 minutes.'
    ]
  },
  {
    id: '12',
    title: 'Royal Peacock Array',
    category: 'Peacock',
    image: require('../assets/beauty.png'),
    description: 'Twin peacocks facing each other on the back of the hands, surrounded by a heavy floral mesh.',
    difficulty: 'Medium',
    timeToApply: '1.5 hours',
    rating: 4.9,
    views: '19.3K',
    artistId: 'a4',
    steps: [
      'Outline the peacocks symmetrically on both hands.',
      'Fill the bodies with shading and the feathers with tight curls.',
      'Draw a floral border connecting the two peacocks.',
      'Leave for 3 hours for a deep stain.'
    ]
  },
  {
    id: '13',
    title: 'Elegant Peacock Feather',
    category: 'Peacock',
    image: require('../assets/mandala.png'),
    description: 'A graceful peacock feather motif spreading across the wrist and hand, combining delicate lines with subtle shading.',
    difficulty: 'Medium',
    timeToApply: '1 hour',
    rating: 4.8,
    views: '12.0K',
    artistId: 'a4',
    steps: [
      'Sketch the central feather spine along the center of the palm.',
      'Draw elegant feather barbules spreading outward with fine lines.',
      'Add soft shading to give depth to the feathers.',
      'Finish with small leaf accents around the wrist.',
    ]
  }
];

export const TIPS = [
  {
    id: 't1',
    title: 'How to Get a Dark Mahogany Stain',
    category: 'Staining Tips',
    duration: '5 min read',
    content: '1. Leave the paste on for 6-8 hours or overnight.\n2. Apply a mixture of lemon juice and sugar while it is drying (dabs with cotton).\n3. Warm your hands with cloves steam (dry-heating cloves in a pan and hovering hands above).\n4. NEVER wash with water. Always scrape it off and apply mustard oil or coconut oil to protect the stain from water for the first 24 hours.'
  },
  {      
    id: 't2',
    title: 'DIY Henna Cone Making Guide',
    category: 'Tutorials',
    duration: '8 min read',
    content: '1. Roll a glossy plastic sheet (cellophane/mylar) into a tight cone shape and secure with tape.\n2. Sift organic triple-filtered henna powder to remove clumps.\n3. Mix powder with water, sugar, and essential oils (cajeput, eucalyptus, or lavender).\n4. Let the paste rest for 12-24 hours for dye release.\n5. Fill the cone, seal the top securely with tape, and cut a microscopic tip for precise lines.'
  },
  {
    id: 't3',
    title: 'Aftercare: Preserving Your Design',
    category: 'Aftercare',
    duration: '3 min read',
    content: '1. Avoid soap, chlorinated water, and hand sanitizers on the first day.\n2. Keep your hands warm (warm skin takes dye better).\n3. Apply a thin layer of balms or oils before showering to repel water.\n4. Do not scrub or exfoliate the skin where henna is applied.'
  }
];
