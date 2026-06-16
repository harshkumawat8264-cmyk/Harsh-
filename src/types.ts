/**
 * Data structures and types for Aroma Cafe, Jobner.
 */

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  hindiName?: string;
  price: number;
  tags?: string[];
  isPopular?: boolean;
}

export interface MenuCategory {
  id: string;
  name: string;
  arabicName?: string;
  description: string;
  coverImage: string;
  priceRange: string;
  items: MenuItem[];
}

export interface Testimonial {
  id: string;
  name: string;
  comment: string;
  hindiComment?: string;
  rating: number;
  date: string;
  userId: string;
  avatarUrl: string;
}

export interface GalleryItem {
  id: string;
  url: string;
  title: string;
  hindiTitle?: string;
  description: string;
  category: 'interior' | 'exterior' | 'products' | 'vibes';
}

// Global constants using the generated premium assets
export const IMAGE_ASSETS = {
  facade: "/src/assets/images/aroma_cafe_facade_1781528287902.jpg",
  interior: "/src/assets/images/aroma_cafe_interior_1781528306393.jpg",
  detail: "/src/assets/images/aroma_cafe_detail_1781528322607.jpg",
};

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: "cafe-drinks",
    name: "Cafe Drinks",
    description: "Espressos, handcrafted milk teas, slow-drips, and flavored signature cold coffees.",
    coverImage: IMAGE_ASSETS.detail,
    priceRange: "₹90 - ₹280",
    items: [
      { id: "cd-1", name: "Jobner Gold Cappuccino", description: "Rich double shot espresso, velvety microfoam, topped with a dash of 24k edible gold dust.", price: 180, isPopular: true },
      { id: "cd-2", name: "Premium French Vanilla Latte", description: "Smooth espresso blended with sweet Madagascar vanilla and steamed milk.", price: 160 },
      { id: "cd-3", name: "Signature Iced Hazelnut Mocha", description: "Chilled espresso with premium cacao, dark hazelnut reduction, and high-quality milk.", price: 190, isPopular: true },
      { id: "cd-4", name: "Rose Saffron Cardamom Chai", description: "Jobner's native favorite brewed with organic rose petals, royal saffron, and green cardamom.", price: 95 },
      { id: "cd-5", name: "Classic Pour-Over Coffee", description: "Brewed slow with single-origin beans, carrying subtle fruity and organic notes.", price: 140 }
    ]
  },
  {
    id: "desserts",
    name: "Exquisite Desserts",
    description: "Freshly-baked pastries, gourmet cake slices, and fine confectionery.",
    coverImage: IMAGE_ASSETS.interior,
    priceRange: "₹180 - ₹420",
    items: [
      { id: "ds-1", name: "Saffron Tres Leches", description: "Super moist cake soaked in sweet saffron cardamom infused milks, fresh whipped cream.", price: 290, isPopular: true },
      { id: "ds-2", name: "Choco-Lava Velvet Cupcake", description: "Warm chocolate gateau with a molten premium Belgian chocolate core, dusted with snow sugar.", price: 180 },
      { id: "ds-3", name: "Baked Blueberry Cheesecake", description: "Rich, creamy New York style cheesecake on a crunchy graham crust, loaded with wild blueberry compote.", price: 310, isPopular: true },
      { id: "ds-4", name: "Jobner Special Mawa Pastry", description: "A fusion masterpiece combining local rich milk solids with French puff pastry layers and rose water.", price: 220 }
    ]
  },
  {
    id: "snacks",
    name: "Savory Snacks",
    description: "Continental bites, artisanal wood-fired sandwiches, garlic breads, and customized sliders.",
    coverImage: "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&q=80&w=600",
    priceRange: "₹120 - ₹380",
    items: [
      { id: "sn-1", name: "Arched Window Paneer Tikka Slider", description: "Trio of mini brioche buns stuffed with clay-oven roasted paneer, wild mint mayo, and red onion.", price: 240, isPopular: true },
      { id: "sn-2", name: "Cheese Burst Garlic Pull-Apart", description: "Loaded with fresh mozzarella, sharp cheddar, organic hand-ground garlic cloves, and garden herbs.", price: 210 },
      { id: "sn-3", name: "Jobner Highway Peri-Peri Fries", description: "Extra crispy, double-fried direct-cut local potatoes dusted with blazing hot peri peri seasoning.", price: 150 },
      { id: "sn-4", name: "Truffle Grilled Cheese Sandwich", description: "Artisanal sourdough bread grilled with mature cheddar, gruyere, and a drizzle of rich black truffle oil.", price: 340 }
    ]
  },
  {
    id: "shakes",
    name: "Premium Shakes",
    description: "Thick milkshakes, loaded freakshakes, and refreshing seasonal blends.",
    coverImage: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&q=80&w=600",
    priceRange: "₹150 - ₹290",
    items: [
      { id: "sh-1", name: "Lotus Biscoff Overload Shake", description: "Rich blended vanilla bean gelato, authentic Belgian Biscoff spread, topped with crunchy crushed biscuits and warm caramel drizzle.", price: 260, isPopular: true },
      { id: "sh-2", name: "Alfonso Mango Saffron Shake", description: "Seasonal premium mango pulp blended with rich thick milk and Kashmiri saffron strands.", price: 210 },
      { id: "sh-3", name: "Royal Jobner Pistachio Shake", description: "Creamy pistachio crunch ice cream blended with toasted almonds, walnuts, and green cardamom extracts.", price: 240 },
      { id: "sh-4", name: "Gooey Oreo Choco Brownie Shake", description: "Authentic dark chocolate shake with real brownie chunks, cookies, white cream, and chocolate syrup.", price: 230 }
    ]
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t-1",
    name: "Raju Kumawat",
    comment: "Food tasty tha, ambience cozy tha! Aroma Cafe brought international vibes to Jobner. Finally an elegant aesthetic spot to sit comfortably with friends.",
    hindiComment: "फूड टेस्टी था, एम्बिएंस कोजी था! जोबनेर में इंटरनेशनल वाइब्स लेकर आया है अरोमा कैफे।",
    rating: 5,
    date: "2 weeks ago",
    userId: "user_01",
    avatarUrl: "https://picsum.photos/seed/raju/150/150"
  },
  {
    id: "t-2",
    name: "Divya Sharma",
    comment: "The Saffron Tres Leches is out of this world! The green arched windows make it look modern and highly luxurious. Amazing service and top quality.",
    rating: 4.8,
    date: "1 month ago",
    userId: "user_02",
    avatarUrl: "https://picsum.photos/seed/divya/150/150"
  },
  {
    id: "t-3",
    name: "Amit Choudhary",
    comment: "Jobner needed a place like this. Visited SKN college nearby and dropped in. The filter coffee and French fries are absolutely top notch.",
    rating: 4.5,
    date: "3 days ago",
    userId: "user_03",
    avatarUrl: "https://picsum.photos/seed/amit/150/150"
  },
  {
    id: "t-4",
    name: "Priya Kumawat",
    comment: "Simply beautiful inside! The cake counters are loaded with premium deserts. Perfect lighting for photos and the staff is so friendly.",
    hindiComment: "सच में बहुत ही खूबसूरत इंटीरियर है! केक काउंटर्स बहुत अच्छे हैं।",
    rating: 5,
    date: "1 week ago",
    userId: "user_04",
    avatarUrl: "https://picsum.photos/seed/priya/150/150"
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "g-1",
    url: IMAGE_ASSETS.facade,
    title: "The Elegant Archway Facade",
    hindiTitle: "ग्रीन आर्चवर्क अग्रभाग",
    description: "Our signature deep forest green arched windows capturing golden Rajputana twilight.",
    category: "exterior"
  },
  {
    id: "g-2",
    url: IMAGE_ASSETS.interior,
    title: "Gourmet Dessert Display Counter",
    hindiTitle: "केक और पेस्ट्री काउंटर",
    description: "A premium marble-finished display loaded with cheesecakes, biscuits, and custom pastries.",
    category: "interior"
  },
  {
    id: "g-3",
    url: IMAGE_ASSETS.detail,
    title: "Artisanal Cappuccino Pour",
    hindiTitle: "अरोमा स्पेशल कॉफ़ी",
    description: "Double shot espresso using locally roasted organic premium beans with velvety microfoam.",
    category: "products"
  },
  {
    id: "g-4",
    url: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=600",
    title: "Cozy Indoor Snug Corners",
    hindiTitle: "बैठने का आरामदायक स्थान",
    description: "Comfortable custom seating, warm gold highlights, and lush potted greenery.",
    category: "interior"
  },
  {
    id: "g-5",
    url: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=600",
    title: "Fresh Baked Croissants & Buns",
    hindiTitle: "ताज़ा बेक्ड क्रोइसैन्ट",
    description: "Prepared fresh every morning inside our high-tech artisan confectionery ovens.",
    category: "products"
  },
  {
    id: "g-6",
    url: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=600",
    title: "Nighttime Neon Glow",
    hindiTitle: "रात का खुशनुमा नज़ारा",
    description: "Aroma Cafe lights guiding locals on SKN College Road with an international aesthetic.",
    category: "exterior"
  }
];
