// Mock data for the hardware store

export interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  rating: number;
  reviews: number;
  category: string;
  stock: number;
  description: string;
  specifications?: { [key: string]: string };
  isOnSale?: boolean;
}

export interface Order {
  id: string;
  customer: string;
  products: string;
  totalPrice: number;
  status: 'Pending' | 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled';
  date: string;
  address?: string;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Professional Cordless Drill",
    price: 129.99,
    originalPrice: 179.99,
    image: "https://images.unsplash.com/photo-1743610350670-db2f1cc54620?w=400",
    rating: 4.8,
    reviews: 342,
    category: "Power Tools",
    stock: 15,
    isOnSale: true,
    description: "High-performance cordless drill with 20V lithium-ion battery. Perfect for professionals and DIY enthusiasts.",
    specifications: {
      "Power": "20V",
      "Battery": "Lithium-Ion",
      "Chuck Size": "13mm",
      "Torque": "50Nm",
      "Weight": "1.8kg"
    }
  },
  {
    id: 2,
    name: "Heavy Duty Chainsaw",
    price: 249.99,
    originalPrice: 349.99,
    image: "https://images.unsplash.com/photo-1642005581880-3536a680febf?w=400",
    rating: 4.6,
    reviews: 189,
    category: "Garden Tools",
    stock: 8,
    isOnSale: true,
    description: "Powerful gas-powered chainsaw for cutting logs and branches with ease.",
    specifications: {
      "Engine": "45cc",
      "Bar Length": "18 inches",
      "Power": "2.5 HP",
      "Weight": "5.2kg"
    }
  },
  {
    id: 3,
    name: "Electric Lawn Mower",
    price: 299.99,
    image: "https://images.unsplash.com/photo-1723811898182-aff0c2eca53f?w=400",
    rating: 4.7,
    reviews: 256,
    category: "Garden Tools",
    stock: 12,
    description: "Efficient electric lawn mower with adjustable cutting height and grass collection bag.",
    specifications: {
      "Power": "1600W",
      "Cutting Width": "40cm",
      "Height Adjustment": "5 levels",
      "Collection Bag": "50L"
    }
  },
  {
    id: 4,
    name: "High Pressure Washer",
    price: 189.99,
    originalPrice: 249.99,
    image: "https://images.unsplash.com/photo-1592365559101-19adfefdf294?w=400",
    rating: 4.5,
    reviews: 178,
    category: "Electricals",
    stock: 3,
    isOnSale: true,
    description: "Professional pressure washer for cleaning driveways, patios, and vehicles.",
    specifications: {
      "Pressure": "2000 PSI",
      "Flow Rate": "1.8 GPM",
      "Power": "1800W",
      "Hose Length": "6m"
    }
  },
  {
    id: 5,
    name: "Precision Screwdriver Set",
    price: 34.99,
    image: "https://images.unsplash.com/photo-1668854191199-959886e118db?w=400",
    rating: 4.9,
    reviews: 512,
    category: "Hand Tools",
    stock: 45,
    description: "Complete screwdriver set with magnetic tips and ergonomic handles.",
    specifications: {
      "Pieces": "24",
      "Material": "Chrome Vanadium Steel",
      "Handle": "Ergonomic Rubber Grip"
    }
  },
  {
    id: 6,
    name: "Workshop Tool Cabinet",
    price: 449.99,
    image: "https://images.unsplash.com/photo-1602052793312-b99c2a9ee797?w=400",
    rating: 4.8,
    reviews: 94,
    category: "Home Improvement",
    stock: 0,
    description: "Heavy-duty steel tool cabinet with multiple drawers and a work surface.",
    specifications: {
      "Material": "Steel",
      "Drawers": "8",
      "Dimensions": "120x45x90cm",
      "Load Capacity": "500kg"
    }
  },
  {
    id: 7,
    name: "Garden Tools Starter Kit",
    price: 79.99,
    originalPrice: 99.99,
    image: "https://images.unsplash.com/photo-1764442680289-8b380211e65f?w=400",
    rating: 4.6,
    reviews: 287,
    category: "Garden Tools",
    stock: 28,
    isOnSale: true,
    description: "Essential garden tools set including spade, rake, hoe, and pruning shears.",
    specifications: {
      "Pieces": "5",
      "Material": "Stainless Steel",
      "Handle": "Wooden",
      "Includes": "Spade, Rake, Hoe, Shears, Trowel"
    }
  },
  {
    id: 8,
    name: "Professional Paint Brush Set",
    price: 44.99,
    image: "https://images.unsplash.com/photo-1444460381791-02e0621c12f4?w=400",
    rating: 4.7,
    reviews: 423,
    category: "Paint & Décor",
    stock: 62,
    description: "Premium paint brushes for smooth, professional finishes on any surface.",
    specifications: {
      "Pieces": "12",
      "Bristle Type": "Synthetic",
      "Sizes": "1-4 inches",
      "Use": "All Paint Types"
    }
  },
  {
    id: 9,
    name: "Heavy Duty Claw Hammer",
    price: 24.99,
    image: "https://images.unsplash.com/photo-1668874184010-87aa286683dd?w=400",
    rating: 4.8,
    reviews: 654,
    category: "Hand Tools",
    stock: 72,
    description: "Durable claw hammer with shock-absorbing grip and precision-balanced head.",
    specifications: {
      "Weight": "16 oz",
      "Handle Material": "Fiberglass",
      "Head Material": "Forged Steel",
      "Length": "13 inches"
    }
  },
  {
    id: 10,
    name: "Adjustable Wrench Set",
    price: 39.99,
    originalPrice: 54.99,
    image: "https://images.unsplash.com/photo-1650501662347-284973714a68?w=400",
    rating: 4.7,
    reviews: 389,
    category: "Hand Tools",
    stock: 38,
    isOnSale: true,
    description: "Professional adjustable wrench set with chrome-vanadium steel construction.",
    specifications: {
      "Pieces": "3",
      "Sizes": "6\", 8\", 10\"",
      "Material": "Chrome Vanadium",
      "Finish": "Chrome Plated"
    }
  },
  {
    id: 11,
    name: "Circular Saw Blade Set",
    price: 59.99,
    image: "https://images.unsplash.com/photo-1702200047649-ddefe9d4faa9?w=400",
    rating: 4.6,
    reviews: 178,
    category: "Power Tools",
    stock: 24,
    description: "Multi-purpose circular saw blades for wood, metal, and composite materials.",
    specifications: {
      "Pieces": "5",
      "Diameter": "7.25 inches",
      "Teeth": "24T, 40T, 60T",
      "Material": "Carbide Tipped"
    }
  },
  {
    id: 12,
    name: "Professional Toolbox",
    price: 89.99,
    originalPrice: 119.99,
    image: "https://images.unsplash.com/photo-1615974680845-c4a92c25f938?w=400",
    rating: 4.9,
    reviews: 512,
    category: "Home Improvement",
    stock: 6,
    isOnSale: true,
    description: "Portable toolbox with removable trays and secure latching system.",
    specifications: {
      "Material": "Heavy-Duty Plastic",
      "Dimensions": "22x12x10 inches",
      "Trays": "2 removable",
      "Weight Capacity": "50 lbs"
    }
  },
  {
    id: 13,
    name: "Orbital Sander",
    price: 119.99,
    image: "https://images.unsplash.com/photo-1559295758-d77a698a2dff?w=400",
    rating: 4.5,
    reviews: 267,
    category: "Power Tools",
    stock: 18,
    description: "Variable speed orbital sander for smooth finishing on wood and metal surfaces.",
    specifications: {
      "Power": "350W",
      "Pad Size": "5 inches",
      "Speed": "7,000-12,000 OPM",
      "Dust Collection": "Yes"
    }
  },
  {
    id: 14,
    name: "Extension Ladder 20ft",
    price: 179.99,
    originalPrice: 219.99,
    image: "https://images.unsplash.com/photo-1549030782-4935f80baeb6?w=400",
    rating: 4.7,
    reviews: 198,
    category: "Home Improvement",
    stock: 9,
    isOnSale: true,
    description: "Aluminum extension ladder with non-slip feet and 300 lb capacity.",
    specifications: {
      "Height": "20 feet",
      "Material": "Aluminum",
      "Weight Capacity": "300 lbs",
      "Type": "Type IA"
    }
  },
  {
    id: 15,
    name: "Cordless Impact Driver",
    price: 149.99,
    image: "https://images.unsplash.com/photo-1743610350670-db2f1cc54620?w=400",
    rating: 4.8,
    reviews: 445,
    category: "Power Tools",
    stock: 22,
    description: "Powerful impact driver with brushless motor and LED work light.",
    specifications: {
      "Voltage": "18V",
      "Torque": "180Nm",
      "Speed": "0-3,600 RPM",
      "Battery": "2.0Ah Li-Ion"
    }
  },
  {
    id: 16,
    name: "Multi-Tool Oscillating Saw",
    price: 94.99,
    originalPrice: 129.99,
    image: "https://images.unsplash.com/photo-1602052793312-b99c2a9ee797?w=400",
    rating: 4.6,
    reviews: 312,
    category: "Power Tools",
    stock: 14,
    isOnSale: true,
    description: "Versatile oscillating multi-tool for cutting, sanding, and scraping.",
    specifications: {
      "Power": "300W",
      "Oscillations": "20,000 OPM",
      "Accessories": "15 pieces",
      "Variable Speed": "Yes"
    }
  }
];

export const orders: Order[] = [
  {
    id: "ORD-5514234",
    customer: "Muhammad Ahmed Khan",
    products: "Professional Cordless Drill, Screwdriver Set",
    totalPrice: 164.98,
    status: "Delivered",
    date: "2025-12-08",
    address: "House 42, Street 15, F-7/2, Islamabad, Pakistan"
  },
  {
    id: "ORD-5514235",
    customer: "Fatima Ali Shahid",
    products: "Electric Lawn Mower",
    totalPrice: 299.99,
    status: "Shipped",
    date: "2025-12-09",
    address: "Flat 203, Block A, Gulberg III, Lahore, Pakistan"
  },
  {
    id: "ORD-5514236",
    customer: "Abdullah bin Rashid",
    products: "Heavy Duty Chainsaw, High Pressure Washer",
    totalPrice: 439.98,
    status: "Pending",
    date: "2025-12-10",
    address: "Villa 18, DHA Phase 6, Karachi, Pakistan"
  },
  {
    id: "ORD-5514237",
    customer: "Ayesha Malik",
    products: "Garden Tools Starter Kit, Paint Brush Set",
    totalPrice: 124.98,
    status: "Pending",
    date: "2025-12-11",
    address: "House 125, Street 5, Bahria Town, Rawalpindi, Pakistan"
  },
  {
    id: "ORD-5514238",
    customer: "Omar Hassan Al-Farsi",
    products: "Professional Cordless Drill",
    totalPrice: 129.99,
    status: "Delivered",
    date: "2025-12-11",
    address: "Apartment 502, Emaar Towers, Clifton, Karachi, Pakistan"
  },
  {
    id: "ORD-5514239",
    customer: "Zainab Hussain",
    products: "High Pressure Washer, Adjustable Wrench Set",
    totalPrice: 229.98,
    status: "Shipped",
    date: "2025-12-10",
    address: "Plot 45, Sector G-10/4, Islamabad, Pakistan"
  },
  {
    id: "ORD-5514240",
    customer: "Ahmed bin Abdullah",
    products: "Workshop Tool Cabinet",
    totalPrice: 449.99,
    status: "Delivered",
    date: "2025-12-09",
    address: "House 78, Model Town, Lahore, Pakistan"
  },
  {
    id: "ORD-5514241",
    customer: "Mariam Khalid",
    products: "Circular Saw Blade Set, Professional Toolbox",
    totalPrice: 149.98,
    status: "Pending",
    date: "2025-12-11",
    address: "Flat 12, Block C, Askari 11, Lahore, Pakistan"
  }
];

export const categories = [
  { name: "Drills", icon: "Drill", image: "https://images.unsplash.com/photo-1743610350670-db2f1cc54620?w=200" },
  { name: "Chainsaws", icon: "Axe", image: "https://images.unsplash.com/photo-1642005581880-3536a680febf?w=200" },
  { name: "Garden Tools", icon: "Flower2", image: "https://images.unsplash.com/photo-1764442680289-8b380211e65f?w=200" },
  { name: "Lawn Mowers", icon: "Leaf", image: "https://images.unsplash.com/photo-1723811898182-aff0c2eca53f?w=200" },
  { name: "Pressure Washers", icon: "Droplets", image: "https://images.unsplash.com/photo-1592365559101-19adfefdf294?w=200" },
  { name: "Screwdrivers", icon: "Wrench", image: "https://images.unsplash.com/photo-1668854191199-959886e118db?w=200" }
];