export interface ProductItem {
  id: string;
  title: string;
  priceInr: number;
  discountText?: string;
  moq: string;
  image: string;
  supplier: string;
  verified?: boolean;
  years?: number;
}

export const FREQUENTLY_SEARCHED_ITEMS = [
  {
    id: "smart-watches",
    title: "Smart Watches",
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=420&h=420&fit=crop",
  },
  {
    id: "laptops",
    title: "Laptops",
    image:
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=420&h=420&fit=crop",
  },
  {
    id: "5g-smartphone",
    title: "5G smartphone",
    image:
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=420&h=420&fit=crop",
  },
  {
    id: "loose-gemstones",
    title: "Loose Gemstones",
    image:
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=420&h=420&fit=crop",
  },
  {
    id: "wireless-earbuds",
    title: "Wireless Earbuds",
    image:
      "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=420&h=420&fit=crop",
  },
  {
    id: "hoodies",
    title: "Oversized Hoodies",
    image:
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=420&h=420&fit=crop",
  },
];

export const HOT_SELLERS_INDIA: ProductItem[] = [
  {
    id: "hs-1",
    title: "Ruby Crystal Pendant Necklace & Earrings Jewelry Set",
    priceInr: 84.83,
    discountText: "10% off",
    moq: "Min. order: 10 sets",
    image:
      "https://images.unsplash.com/photo-1599643477877-530eb83abc8e?w=400&h=400&fit=crop",
    supplier: "Jaipur Heritage Exports",
    verified: true,
    years: 5,
  },
  {
    id: "hs-2",
    title: "Professional Rechargeable Hair Trimmer & Grooming Kit",
    priceInr: 943.52,
    discountText: "10% off",
    moq: "Min. order: 2 pieces",
    image:
      "https://images.unsplash.com/photo-1621607512214-68297480165e?w=400&h=400&fit=crop",
    supplier: "Shenzhen GroomTech Co.",
    verified: true,
    years: 7,
  },
  {
    id: "hs-3",
    title: "Open-Ear Bone Conduction Sports Bluetooth Headphones",
    priceInr: 681.43,
    discountText: "19% off",
    moq: "Min. order: 5 pieces",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop",
    supplier: "PulseAudio Acoustics Ltd.",
    verified: true,
    years: 4,
  },
  {
    id: "hs-4",
    title: "Bulk Alloy Swivel Lobster Clasp Keychain Rings Hardware",
    priceInr: 6.68,
    discountText: "13% off",
    moq: "Min. order: 100 pieces",
    image:
      "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400&h=400&fit=crop",
    supplier: "Yiwu Craft Hardware Co.",
    verified: true,
    years: 9,
  },
  {
    id: "hs-5",
    title: "4-Port Ultra-Slim Aluminum USB 3.0 Type-C Multi Hub",
    priceInr: 81.01,
    discountText: "11% off",
    moq: "Min. order: 20 pieces",
    image:
      "https://images.unsplash.com/photo-1625842268584-8f3296236761?w=400&h=400&fit=crop",
    supplier: "NextGen Cable Factory",
    verified: true,
    years: 6,
  },
  {
    id: "hs-6",
    title: "Portable Mini Thermal Bluetooth Label & Receipt Printer",
    priceInr: 512.0,
    discountText: "15% off",
    moq: "Min. order: 5 pieces",
    image:
      "https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?w=400&h=400&fit=crop",
    supplier: "SmartPrint OEM Tech",
    verified: true,
    years: 3,
  },
  {
    id: "hs-7",
    title: "Insulated Double Wall Stainless Steel Vacuum Flask",
    priceInr: 229.5,
    discountText: "12% off",
    moq: "Min. order: 25 pieces",
    image:
      "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&h=400&fit=crop",
    supplier: "Bharat Steelware House",
    verified: true,
    years: 8,
  },
];

export const RECOMMENDED_PRODUCTS: ProductItem[] = [
  {
    id: "rec-1",
    title: "Smart Health Fitness Ring Waterproof Sleep & Heart Rate Tracker",
    priceInr: 1490.0,
    moq: "Min. order: 2 pieces",
    image:
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=480&h=480&fit=crop",
    supplier: "WearTech Innovations",
    verified: true,
    years: 5,
  },
  {
    id: "rec-2",
    title: "6.8-inch Global 5G Unlocked Smartphone 16GB+512GB Dual SIM",
    priceInr: 7850.0,
    moq: "Min. order: 1 piece",
    image:
      "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=480&h=480&fit=crop",
    supplier: "Apex Mobile Direct",
    verified: true,
    years: 6,
  },
  {
    id: "rec-3",
    title: "Corporate Vacuum Flask & 3-Cup Luxury Matte Black Gift Set",
    priceInr: 345.0,
    moq: "Min. order: 20 sets",
    image:
      "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=480&h=480&fit=crop",
    supplier: "Mumbai Corporate Gifts",
    verified: true,
    years: 4,
  },
  {
    id: "rec-4",
    title: "Pastel Pink Tumbler, Mini Humidifier & Gift Box Combo Set",
    priceInr: 499.0,
    moq: "Min. order: 10 boxes",
    image:
      "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=480&h=480&fit=crop",
    supplier: "Kawaii Living Supplies",
    verified: false,
    years: 2,
  },
  {
    id: "rec-5",
    title: "S26 Ultra Series HD AMOLED Display Android Flagship Wholesale",
    priceInr: 8420.0,
    moq: "Min. order: 2 pieces",
    image:
      "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=480&h=480&fit=crop",
    supplier: "Global Telecom Hub",
    verified: true,
    years: 8,
  },
  {
    id: "rec-6",
    title: "Luxury Men Automatic Mechanical Skeleton Chronograph Watch",
    priceInr: 1850.0,
    moq: "Min. order: 5 pieces",
    image:
      "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=480&h=480&fit=crop",
    supplier: "ChronoCraft Watches",
    verified: true,
    years: 10,
  },
  {
    id: "rec-7",
    title: "Heavyweight 320GSM Custom Logo Drop-Shoulder Cotton Hoodie",
    priceInr: 420.0,
    moq: "Min. order: 25 pieces",
    image:
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=480&h=480&fit=crop",
    supplier: "Tirupur Apparel Mills",
    verified: true,
    years: 7,
  },
  {
    id: "rec-8",
    title: "Foldable 4K Dual Camera GPS Brushless Obstacle Avoidance Drone",
    priceInr: 3290.0,
    moq: "Min. order: 2 pieces",
    image:
      "https://images.unsplash.com/photo-1507582020474-9a35b7d455d9?w=480&h=480&fit=crop",
    supplier: "SkyVision Robotics",
    verified: true,
    years: 5,
  },
  {
    id: "rec-9",
    title: "RGB Hot-Swappable Wireless Mechanical Gaming Keyboard 75%",
    priceInr: 1620.0,
    moq: "Min. order: 5 pieces",
    image:
      "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=480&h=480&fit=crop",
    supplier: "KeyForge Peripherals",
    verified: true,
    years: 4,
  },
  {
    id: "rec-10",
    title: "Breathable Mesh Cushion Running Sneakers OEM Custom Brand",
    priceInr: 690.0,
    moq: "Min. order: 12 pairs",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=480&h=480&fit=crop",
    supplier: "Agra Footwear Export Co.",
    verified: true,
    years: 11,
  },
];