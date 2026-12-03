export interface SubCategoryItem {
  name: string;
  image: string;
  badge?: "hot" | "trend";
}

export interface CategoryGroup {
  id: string;
  name: string;
  iconName:
    | "Star"
    | "Shirt"
    | "Headphones"
    | "Home"
    | "Trophy"
    | "Footprints"
    | "Gem"
    | "Package";
  items: SubCategoryItem[];
}

export const CATEGORIES_DATA: CategoryGroup[] = [
  {
    id: "for-you",
    name: "Categories for you",
    iconName: "Star",
    items: [
      {
        name: "Laptops",
        image:
          "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=240&h=240&fit=crop",
        badge: "hot",
      },
      {
        name: "5G smartphone",
        image:
          "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=240&h=240&fit=crop",
        badge: "trend",
      },
      {
        name: "Cars",
        image:
          "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=240&h=240&fit=crop",
      },
      {
        name: "Mobile Phones",
        image:
          "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=240&h=240&fit=crop",
      },
      {
        name: "Hoodies",
        image:
          "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=240&h=240&fit=crop",
      },
      {
        name: "Drones",
        image:
          "https://images.unsplash.com/photo-1507582020474-9a35b7d455d9?w=240&h=240&fit=crop",
        badge: "hot",
      },
      {
        name: "Sneakers",
        image:
          "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=240&h=240&fit=crop",
      },
      {
        name: "Mountain Bikes",
        image:
          "https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?w=240&h=240&fit=crop",
        badge: "hot",
      },
      {
        name: "E-Scooters",
        image:
          "https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=240&h=240&fit=crop",
        badge: "hot",
      },
      {
        name: "Smart Watches",
        image:
          "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=240&h=240&fit=crop",
        badge: "hot",
      },
      {
        name: "Gift Packaging",
        image:
          "https://images.unsplash.com/photo-1513885535751-8b9238bd345a?w=240&h=240&fit=crop",
        badge: "hot",
      },
      {
        name: "Electric Bikes",
        image:
          "https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=240&h=240&fit=crop",
      },
    ],
  },
  {
    id: "apparel",
    name: "Apparel & Accessories",
    iconName: "Shirt",
    items: [
      {
        name: "Oversized Hoodies",
        image:
          "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=240&h=240&fit=crop",
        badge: "hot",
      },
      {
        name: "T-Shirts",
        image:
          "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=240&h=240&fit=crop",
      },
      {
        name: "Denim Jackets",
        image:
          "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=240&h=240&fit=crop",
        badge: "trend",
      },
      {
        name: "Activewear",
        image:
          "https://images.unsplash.com/photo-1518459031867-a89b944bffe4?w=240&h=240&fit=crop",
      },
      {
        name: "Caps & Hats",
        image:
          "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=240&h=240&fit=crop",
      },
      {
        name: "Winter Coats",
        image:
          "https://images.unsplash.com/photo-1539533113208-f6df8cc8b543?w=240&h=240&fit=crop",
      },
    ],
  },
  {
    id: "electronics",
    name: "Consumer Electronics",
    iconName: "Headphones",
    items: [
      {
        name: "Wireless Earbuds",
        image:
          "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=240&h=240&fit=crop",
        badge: "hot",
      },
      {
        name: "Smart Watches",
        image:
          "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=240&h=240&fit=crop",
        badge: "trend",
      },
      {
        name: "Mini Projectors",
        image:
          "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=240&h=240&fit=crop",
      },
      {
        name: "Power Banks",
        image:
          "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=240&h=240&fit=crop",
      },
      {
        name: "Mechanical Keyboards",
        image:
          "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=240&h=240&fit=crop",
        badge: "hot",
      },
      {
        name: "Bluetooth Speakers",
        image:
          "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=240&h=240&fit=crop",
      },
    ],
  },
  {
    id: "home-garden",
    name: "Home & Garden",
    iconName: "Home",
    items: [
      {
        name: "Smart Lamps",
        image:
          "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=240&h=240&fit=crop",
      },
      {
        name: "Kitchen Tools",
        image:
          "https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=240&h=240&fit=crop",
        badge: "hot",
      },
      {
        name: "Sofa & Seating",
        image:
          "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=240&h=240&fit=crop",
      },
    ],
  },
  {
    id: "sports",
    name: "Sports & Entertainment",
    iconName: "Trophy",
    items: [
      {
        name: "Dumbbells & Gym",
        image:
          "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=240&h=240&fit=crop",
        badge: "hot",
      },
      {
        name: "Camping Gear",
        image:
          "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=240&h=240&fit=crop",
      },
      {
        name: "Cycling Gear",
        image:
          "https://images.unsplash.com/photo-1541625602330-2277a4c46182?w=240&h=240&fit=crop",
        badge: "trend",
      },
    ],
  },
  {
    id: "shoes",
    name: "Shoes & Accessories",
    iconName: "Footprints",
    items: [
      {
        name: "Running Shoes",
        image:
          "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=240&h=240&fit=crop",
        badge: "hot",
      },
      {
        name: "Leather Boots",
        image:
          "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=240&h=240&fit=crop",
      },
    ],
  },
  {
    id: "jewelry",
    name: "Jewelry, Eyewear & Watches",
    iconName: "Gem",
    items: [
      {
        name: "Luxury Watches",
        image:
          "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=240&h=240&fit=crop",
        badge: "hot",
      },
      {
        name: "Sunglasses",
        image:
          "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=240&h=240&fit=crop",
      },
    ],
  },
  {
    id: "packaging",
    name: "Packaging & Printing",
    iconName: "Package",
    items: [
      {
        name: "Custom Mailer Boxes",
        image:
          "https://images.unsplash.com/photo-1607166452427-7e4477079cb9?w=240&h=240&fit=crop",
        badge: "trend",
      },
      {
        name: "Eco Paper Bags",
        image:
          "https://images.unsplash.com/photo-1597484661643-2f5fef640dd1?w=240&h=240&fit=crop",
      },
    ],
  },
];

export const ABOUT_CARDS = [
  {
    title: "Why choose Alibaaba.com",
    description:
      "50M+ buyers already source from verified suppliers on Alibaaba.com, with AI-powered features for smarter sourcing",
    image:
      "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=500&h=260&fit=crop",
  },
  {
    title: "Order protection",
    description:
      "Every order is backed by secure online PayU payments, guaranteed delivery, money-back guarantee, and after-sales protections",
    image:
      "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=500&h=260&fit=crop",
  },
  {
    title: "CoCreate Pitch",
    description:
      "Startups pitch to elite judges on a global stage, competing for a $1,000,000 total prize pool",
    image:
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=500&h=260&fit=crop",
  },
];

export const HELP_CENTER_ITEMS = [
  "Buyer Help Center",
  "Live chat with customer support",
  "File a trade dispute",
  "Refunds & after-sales",
  "Report IP infringement",
  "Report a violation",
];

export const PROMO_SLIDES = [
  {
    id: 0,
    title: "LOCAL MARKET TRENDS",
    subItems: ["Low MOQ", "Competitive prices"],
    cta: "Stock up now",
    bgClass: "from-[#ffe8d6] via-[#ffd7ba] to-[#ffc299]",
    textClass: "text-[#7c230f]",
    ctaClass: "bg-[#ff6a00] text-white hover:bg-[#e85d00]",
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=300&fit=crop",
  },
  {
    id: 1,
    title: "Discover new manufacturers",
    subItems: ["Verified Factories", "Fast Dispatch"],
    cta: "Explore now",
    bgClass: "from-[#dff7ea] via-[#c7f0db] to-[#a8e6c7]",
    textClass: "text-[#0c5132]",
    ctaClass: "bg-[#115e3b] text-white hover:bg-[#0d4c2f]",
    image:
      "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=400&h=300&fit=crop",
  },
  {
    id: 2,
    title: "Top Deals · Stock up",
    subItems: ["Up to 20% off", "Direct factory pricing"],
    cta: "View more",
    bgClass: "from-[#ff4d4f] via-[#ff6b57] to-[#ff9a76]",
    textClass: "text-white",
    ctaClass: "bg-white text-[#222222] hover:bg-gray-100",
    image:
      "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=400&h=300&fit=crop",
  },
  {
    id: 3,
    title: "Home & Living Sourcing",
    subItems: ["Custom Branding", "Bulk Discounts"],
    cta: "View now",
    bgClass: "from-[#f3e5d8] via-[#e6ccb2] to-[#ddb892]",
    textClass: "text-[#4a2c11]",
    ctaClass: "bg-[#6f4518] text-white hover:bg-[#583101]",
    image:
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=300&fit=crop",
  },
  {
    id: 4,
    title: "Global Dropshipping Hub",
    subItems: ["Zero Inventory", "Fast Shipping"],
    cta: "Explore now",
    bgClass: "from-[#e0f2fe] via-[#bae6fd] to-[#7dd3fc]",
    textClass: "text-[#0c4a6e]",
    ctaClass: "bg-[#0369a1] text-white hover:bg-[#075985]",
    image:
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=400&h=300&fit=crop",
  },
  {
    id: 5,
    title: "Electronics Wholesale",
    subItems: ["Warranty Included", "OEM / ODM Ready"],
    cta: "Stock up now",
    bgClass: "from-[#ede9fe] via-[#ddd6fe] to-[#c4b5fd]",
    textClass: "text-[#4c1d95]",
    ctaClass: "bg-[#6d28d9] text-white hover:bg-[#5b21b6]",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop",
  },
];

export const SEARCH_PLACEHOLDERS = [
  "watch",
  "squishy toys",
  "hoodies",
  "noodles",
  "smart watches",
];