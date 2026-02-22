// ========================================
// Nordic Luxury - Product Data
// ========================================

const products = [
  // Sofas
  {
    id: 1,
    name: "Oslo Modular Sofa",
    category: "sofa",
    price: 209999,
    originalPrice: 249999,
    rating: 4.8,
    reviews: 124,
    badge: "Best Seller",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&h=600&fit=crop",
    description: "Luxurious modular sofa with premium fabric upholstery"
  },
  {
    id: 2,
    name: "Copenhagen L-Shaped Sofa",
    category: "sofa",
    price: 274999,
    originalPrice: null,
    rating: 4.9,
    reviews: 89,
    badge: null,
    image: "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=600&h=600&fit=crop",
    description: "Spacious L-shaped sofa perfect for modern living"
  },
  {
    id: 3,
    name: "Nordic Velvet Sofa",
    category: "sofa",
    price: 159999,
    originalPrice: 189999,
    rating: 4.7,
    reviews: 156,
    badge: "Sale",
    image: "https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=600&h=600&fit=crop",
    description: "Elegant velvet sofa with gold accents"
  },
  {
    id: 4,
    name: "Minimalist 2-Seater",
    category: "sofa",
    price: 134999,
    originalPrice: null,
    rating: 4.6,
    reviews: 78,
    badge: null,
    image: "https://images.unsplash.com/photo-1550254478-ead40cc54513?w=600&h=600&fit=crop",
    description: "Clean-lined 2-seater for small spaces"
  },

  // Chairs
  {
    id: 5,
    name: "Aarhus Accent Chair",
    category: "chair",
    price: 69999,
    originalPrice: 89999,
    rating: 4.9,
    reviews: 203,
    badge: "Popular",
    image: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=600&h=600&fit=crop",
    description: "Scandinavian accent chair with oak legs"
  },
  {
    id: 6,
    name: "Bergen Lounge Chair",
    category: "chair",
    price: 99999,
    originalPrice: null,
    rating: 4.8,
    reviews: 167,
    badge: null,
    image: "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=600&h=600&fit=crop",
    description: "Mid-century modern lounge chair"
  },
  {
    id: 7,
    name: "Stockholm Armchair",
    category: "chair",
    price: 54999,
    originalPrice: null,
    rating: 4.7,
    reviews: 92,
    badge: null,
    image: "https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=600&h=600&fit=crop",
    description: "Compact armchair for any room"
  },
  {
    id: 8,
    name: "Hygge Reading Chair",
    category: "chair",
    price: 74999,
    originalPrice: 89999,
    rating: 4.9,
    reviews: 134,
    badge: "New",
    image: "https://images.unsplash.com/photo-1503602642458-232111445657?w=600&h=600&fit=crop",
    description: "Cozy reading chair with cushion"
  },

  // Tables
  {
    id: 9,
    name: "Oslo Coffee Table",
    category: "table",
    price: 49999,
    originalPrice: null,
    rating: 4.8,
    reviews: 89,
    badge: null,
    image: "https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?w=600&h=600&fit=crop",
    description: "Natural oak coffee table with storage"
  },
  {
    id: 10,
    name: "Nordic Dining Table",
    category: "table",
    price: 124999,
    originalPrice: 149999,
    rating: 4.9,
    reviews: 112,
    badge: "Sale",
    image: "https://images.unsplash.com/photo-1617806118233-18e1de247200?w=600&h=600&fit=crop",
    description: "Solid oak dining table seats 6-8"
  },
  {
    id: 11,
    name: "Stockholm Side Table",
    category: "table",
    price: 19999,
    originalPrice: null,
    rating: 4.6,
    reviews: 67,
    badge: null,
    image: "https://images.unsplash.com/photo-1499933374294-4584851497cc?w=600&h=600&fit=crop",
    description: "Minimalist side table in walnut"
  },
  {
    id: 12,
    name: "Copenhagen Console",
    category: "table",
    price: 69999,
    originalPrice: null,
    rating: 4.7,
    reviews: 45,
    badge: null,
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&h=600&fit=crop",
    description: "Elegant console table for entryway"
  },

  // Beds
  {
    id: 13,
    name: "Nordic Platform Bed",
    category: "bed",
    price: 159999,
    originalPrice: 189999,
    rating: 4.9,
    reviews: 178,
    badge: "Best Value",
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=600&h=600&fit=crop",
    description: "King size platform bed with headboard"
  },
  {
    id: 14,
    name: "Stockholm Upholstered Bed",
    category: "bed",
    price: 184999,
    originalPrice: null,
    rating: 4.8,
    reviews: 145,
    badge: null,
    image: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=600&h=600&fit=crop",
    description: "Luxurious upholstered bed in linen"
  },
  {
    id: 15,
    name: "Minimalist Double Bed",
    category: "bed",
    price: 109999,
    originalPrice: null,
    rating: 4.7,
    reviews: 98,
    badge: null,
    image: "https://images.unsplash.com/photo-1588046130717-0eb0c9a3ba15?w=600&h=600&fit=crop",
    description: "Clean modern design with solid wood frame"
  },
  {
    id: 16,
    name: "Hygge Storage Bed",
    category: "bed",
    price: 209999,
    originalPrice: 249999,
    rating: 4.9,
    reviews: 212,
    badge: "Popular",
    image: "https://images.unsplash.com/photo-1540518614846-7eded433c457?w=600&h=600&fit=crop",
    description: "Queen bed with built-in storage"
  }
];

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
  module.exports = products;
}
