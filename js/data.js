// ============================================================
// Rachael Grocery Store Ltd. — Product Data
// All prices stored in NGN (Nigerian Naira)
// Images: place your photo in images/products/ with the
//         exact filename shown below, e.g. ofada-rice.jpg
// ============================================================

const PRODUCTS = [

  // ── GRAINS & FLOURS ───────────────────────────────────────
  {
    id: 1,
    name: "Ofada Rice",
    category: "grains",
    subcategory: "rice",
    priceNGN: 4500,
    originalPriceNGN: null,
    discount: 0,
    rating: 4.9,
    reviewCount: 218,
    badge: "Bestseller",
    // 📸 Replace with your photo: images/products/ofada-rice.jpg
    images: ["images/products/ofada-rice.jpg"],
    placeholderEmoji: "🌾",
    description: "Authentic Nigerian Ofada rice — a short-grain, locally grown variety with a distinctive nutty aroma. Packed with nutrients and best enjoyed with Ofada stew or Designer sauce.",
    features: ["Locally Grown", "Stone-Free", "Rich Nutty Aroma", "High in Fibre", "Per 1kg"],
    sizes: ["1kg", "2kg", "5kg", "10kg"],
    inStock: true,
    tags: ["ofada rice", "rice", "local rice", "grains", "nigerian"]
  },
  {
    id: 2,
    name: "Ijebu Garri",
    category: "grains",
    subcategory: "garri",
    priceNGN: 2200,
    originalPriceNGN: 2800,
    discount: 21,
    rating: 4.9,
    reviewCount: 445,
    badge: "Bestseller",
    // 📸 Replace with your photo: images/products/ijebu-garri.jpg
    images: ["images/products/ijebu-garri.jpg"],
    placeholderEmoji: "🥣",
    description: "Premium Ijebu garri — fine, dry, and delightfully sour. Perfect for soaking with cold water, groundnut and sugar, or for making eba. Sourced fresh from trusted processors.",
    features: ["Authentic Ijebu Variety", "Fine Texture", "Naturally Sour", "Stone-Free", "Per 1kg"],
    sizes: ["1kg", "2kg", "5kg", "10kg"],
    inStock: true,
    tags: ["garri", "ijebu garri", "eba", "grains", "nigerian"]
  },
  {
    id: 3,
    name: "Plantain / Yam Flour (Amala)",
    category: "grains",
    subcategory: "flour",
    priceNGN: 3000,
    originalPriceNGN: null,
    discount: 0,
    rating: 4.8,
    reviewCount: 312,
    badge: null,
    // 📸 Replace with your photo: images/products/plantain-yam-flour.jpg
    images: ["images/products/plantain-yam-flour.jpg"],
    placeholderEmoji: "🥔",
    description: "Rich, smooth plantain and yam flour — perfect for making swallow. Produces a soft, dark amala that pairs beautifully with ewedu, gbegiri, or egusi soup.",
    features: ["Smooth Fine Texture", "Rich Dark Colour", "Quick-Cook", "No Preservatives", "Per 1kg"],
    sizes: ["1kg", "2kg", "5kg"],
    inStock: true,
    tags: ["amala", "yam flour", "plantain flour", "swallow", "grains"]
  },
  {
    id: 4,
    name: "Beans Flour (Ewa Powder)",
    category: "grains",
    subcategory: "flour",
    priceNGN: 3500,
    originalPriceNGN: null,
    discount: 0,
    rating: 4.7,
    reviewCount: 178,
    badge: "New",
    // 📸 Replace with your photo: images/products/beans-flour.jpg
    images: ["images/products/beans-flour.jpg"],
    placeholderEmoji: "🫘",
    description: "Finely milled beans flour — ideal for making moi moi, akara, gbegiri soup, and bean porridge without the hassle of peeling and blending whole beans.",
    features: ["Pre-Peeled & Milled", "Smooth Fine Powder", "Saves Time", "High in Protein", "Per 1kg"],
    sizes: ["500g", "1kg", "2kg"],
    inStock: true,
    tags: ["beans flour", "ewa powder", "moi moi", "akara", "grains"]
  },
  {
    id: 5,
    name: "Cassava Flour (Pupuru)",
    category: "grains",
    subcategory: "flour",
    priceNGN: 2800,
    originalPriceNGN: null,
    discount: 0,
    rating: 4.8,
    reviewCount: 203,
    badge: null,
    // 📸 Replace with your photo: images/products/cassava-flour-pupuru.jpg
    images: ["images/products/cassava-flour-pupuru.jpg"],
    placeholderEmoji: "🌿",
    description: "Traditional cassava flour (Pupuru) — a staple of Ondo and Ekiti cuisine. Makes an elastic, smooth swallow with a mild fermented flavour. Perfect with vegetable or banga soups.",
    features: ["Traditional Fermented Style", "Elastic Swallow", "Authentic Taste", "No Additives", "Per 1kg"],
    sizes: ["1kg", "2kg", "5kg"],
    inStock: true,
    tags: ["pupuru", "cassava flour", "swallow", "grains", "ondo"]
  },

  // ── OILS & CONDIMENTS ─────────────────────────────────────
  {
    id: 6,
    name: "Unadulterated Palm Oil",
    category: "oils",
    subcategory: "palm oil",
    priceNGN: 5500,
    originalPriceNGN: 6500,
    discount: 15,
    rating: 5.0,
    reviewCount: 521,
    badge: "Sale",
    // 📸 Replace with your photo: images/products/palm-oil.jpg
    images: ["images/products/palm-oil.jpg"],
    placeholderEmoji: "🫙",
    description: "Pure, unadulterated red palm oil — deep orange-red in colour, rich in vitamin E and antioxidants. Sourced directly from trusted mills with no bleaching or adulteration. The taste difference is unmistakeable.",
    features: ["100% Pure & Unadulterated", "Deep Red Colour", "Rich in Vitamin E", "Cold-Pressed", "Per 1 Litre"],
    sizes: ["500ml", "1 Litre", "2 Litres", "5 Litres"],
    inStock: true,
    tags: ["palm oil", "red oil", "unadulterated", "oils", "cooking"]
  },
  {
    id: 7,
    name: "Banga Paste (Ofe Akwu)",
    category: "oils",
    subcategory: "paste",
    priceNGN: 2500,
    originalPriceNGN: null,
    discount: 0,
    rating: 4.8,
    reviewCount: 289,
    badge: null,
    // 📸 Replace with your photo: images/products/banga-paste.jpg
    images: ["images/products/banga-paste.jpg"],
    placeholderEmoji: "🥘",
    description: "Ready-made banga (palm nut) paste — extracted, spiced, and packed fresh. Makes cooking banga soup and ofe akwu quick and easy without the long extraction process.",
    features: ["Ready-to-Cook", "Freshly Extracted", "Naturally Spiced", "No Artificial Colours", "Per Pack"],
    sizes: ["250g", "500g", "1kg"],
    inStock: true,
    tags: ["banga paste", "ofe akwu", "palm nut", "soup", "oils"]
  },

  // ── SPICES & SEASONINGS ───────────────────────────────────
  {
    id: 8,
    name: "Crayfish Powder",
    category: "spices",
    subcategory: "seafood seasoning",
    priceNGN: 3500,
    originalPriceNGN: 4000,
    discount: 12,
    rating: 4.9,
    reviewCount: 634,
    badge: "Sale",
    // 📸 Replace with your photo: images/products/crayfish-powder.jpg
    images: ["images/products/crayfish-powder.jpg"],
    placeholderEmoji: "🦐",
    description: "Premium sun-dried and powdered crayfish — the secret ingredient in virtually every Nigerian soup and stew. Adds a deep, savoury umami flavour that no bouillon cube can replicate.",
    features: ["Sun-Dried & Ground Fresh", "No Fillers", "Intense Flavour", "High in Protein", "Per 200g"],
    sizes: ["100g", "200g", "500g"],
    inStock: true,
    tags: ["crayfish", "crayfish powder", "seasoning", "spices", "soup"]
  },
  {
    id: 9,
    name: "Cameroon Pepper",
    category: "spices",
    subcategory: "pepper",
    priceNGN: 2800,
    originalPriceNGN: null,
    discount: 0,
    rating: 4.8,
    reviewCount: 317,
    badge: "New",
    // 📸 Replace with your photo: images/products/cameroon-pepper.jpg
    images: ["images/products/cameroon-pepper.jpg"],
    placeholderEmoji: "🌶️",
    description: "Authentic Cameroon pepper — a smoky, woody, and mildly hot spice essential for Nigerian soups, pepper soup, suya spice, and grilled meats. Adds a unique depth of flavour.",
    features: ["Authentic Variety", "Smoky & Woody Aroma", "Freshly Ground", "No Additives", "Per 200g"],
    sizes: ["100g", "200g", "500g"],
    inStock: true,
    tags: ["cameroon pepper", "pepper", "spices", "soup", "suya"]
  },
  {
    id: 10,
    name: "Chilli Pepper (Dried & Ground)",
    category: "spices",
    subcategory: "pepper",
    priceNGN: 1800,
    originalPriceNGN: null,
    discount: 0,
    rating: 4.7,
    reviewCount: 258,
    badge: null,
    // 📸 Replace with your photo: images/products/chilli-pepper.jpg
    images: ["images/products/chilli-pepper.jpg"],
    placeholderEmoji: "🌶️",
    description: "Fiery dried and ground chilli pepper — perfect for adding heat to soups, stews, jollof rice, and marinades. Sourced from premium varieties and ground without fillers.",
    features: ["Fiery & Aromatic", "Pure Ground Chilli", "No Fillers", "Freshly Processed", "Per 200g"],
    sizes: ["100g", "200g", "500g"],
    inStock: true,
    tags: ["chilli pepper", "pepper", "spices", "hot", "soup"]
  },
  {
    id: 11,
    name: "Ginger Powder",
    category: "spices",
    subcategory: "roots & powders",
    priceNGN: 2200,
    originalPriceNGN: null,
    discount: 0,
    rating: 4.8,
    reviewCount: 193,
    badge: null,
    // 📸 Replace with your photo: images/products/ginger-powder.jpg
    images: ["images/products/ginger-powder.jpg"],
    placeholderEmoji: "🫚",
    description: "Pure, aromatic ground ginger — warm and slightly spicy. Essential for zobo drinks, Nigerian pepper soups, cakes, teas, and herbal remedies. Freshly dried and ground.",
    features: ["100% Pure Ginger", "Freshly Dried & Ground", "Warm Aroma", "Medicinal & Culinary Use", "Per 200g"],
    sizes: ["100g", "200g", "500g"],
    inStock: true,
    tags: ["ginger powder", "ginger", "spices", "zobo", "herbal"]
  },

  // ── SEAFOOD ───────────────────────────────────────────────
  {
    id: 12,
    name: "Smoked Catfish (Eja Aro)",
    category: "seafood",
    subcategory: "smoked fish",
    priceNGN: 4000,
    originalPriceNGN: 5000,
    discount: 20,
    rating: 4.9,
    reviewCount: 489,
    badge: "Sale",
    // 📸 Replace with your photo: images/products/smoked-catfish.jpg
    images: ["images/products/smoked-catfish.jpg"],
    placeholderEmoji: "🐟",
    description: "Premium smoked catfish — cleaned, properly dried and wood-smoked for an intense flavour. An essential ingredient in egusi, okra, banga, and efo riro soups.",
    features: ["Wood-Smoked", "Properly Cleaned", "Intense Flavour", "Long Shelf Life", "Per Pack (500g)"],
    sizes: ["250g", "500g", "1kg"],
    inStock: true,
    tags: ["smoked catfish", "eja aro", "fish", "seafood", "smoked"]
  },
  {
    id: 13,
    name: "Fresh / Roasted Snail",
    category: "seafood",
    subcategory: "snail",
    priceNGN: 5500,
    originalPriceNGN: null,
    discount: 0,
    rating: 4.9,
    reviewCount: 167,
    badge: "New",
    // 📸 Replace with your photo: images/products/snail.jpg
    images: ["images/products/snail.jpg"],
    placeholderEmoji: "🐌",
    description: "Fresh and roasted snail (igbin) — a Nigerian delicacy prized for its protein content and distinctive taste. Perfect as a sauce topping, in pepper soup, or as a grilled snack.",
    features: ["Fresh & Roasted Available", "High in Protein", "Cleaned & Ready", "Nigerian Delicacy", "Per Pack"],
    sizes: ["Fresh (per 6)", "Roasted (per 6)", "Fresh (per 12)"],
    inStock: true,
    tags: ["snail", "igbin", "fresh snail", "roasted snail", "seafood"]
  },

  // ── SNACKS & BEVERAGES ────────────────────────────────────
  {
    id: 14,
    name: "Fruity Zobo Drink",
    category: "snacks",
    subcategory: "drinks",
    priceNGN: 1500,
    originalPriceNGN: null,
    discount: 0,
    rating: 4.9,
    reviewCount: 562,
    badge: "Bestseller",
    // 📸 Replace with your photo: images/products/fruity-zobo.jpg
    images: ["images/products/fruity-zobo.jpg"],
    placeholderEmoji: "🍹",
    description: "Homemade Fruity Zobo — brewed from premium dried hibiscus petals with fresh pineapple, ginger, cloves, and citrus. No artificial colouring or preservatives. Refreshing chilled.",
    features: ["Hibiscus & Real Fruit", "No Artificial Colours", "No Preservatives", "Served Chilled", "Per 1 Litre"],
    sizes: ["500ml", "1 Litre", "2 Litres"],
    inStock: true,
    tags: ["zobo", "fruity zobo", "hibiscus drink", "beverages", "drinks"]
  },
  {
    id: 15,
    name: "Groundnut (Roasted Peanuts)",
    category: "snacks",
    subcategory: "nuts",
    priceNGN: 1800,
    originalPriceNGN: null,
    discount: 0,
    rating: 4.8,
    reviewCount: 374,
    badge: null,
    // 📸 Replace with your photo: images/products/groundnut.jpg
    images: ["images/products/groundnut.jpg"],
    placeholderEmoji: "🥜",
    description: "Freshly dry-roasted groundnuts (peanuts) — crunchy, lightly salted, and full of natural flavour. A classic Nigerian snack, great with garri soaking, ogi, or cold drinks.",
    features: ["Freshly Roasted", "Lightly Salted", "High in Protein", "No Preservatives", "Per 500g"],
    sizes: ["250g", "500g", "1kg"],
    inStock: true,
    tags: ["groundnut", "peanuts", "roasted", "snacks", "nigerian"]
  },
  {
    id: 16,
    name: "Kuli-Kuli",
    category: "snacks",
    subcategory: "traditional snacks",
    priceNGN: 1200,
    originalPriceNGN: null,
    discount: 0,
    rating: 4.8,
    reviewCount: 287,
    badge: null,
    // 📸 Replace with your photo: images/products/kuli-kuli.jpg
    images: ["images/products/kuli-kuli.jpg"],
    placeholderEmoji: "🤎",
    description: "Authentic kuli-kuli — a crunchy Northern Nigerian snack made from groundnut paste, seasoned with spices and fried to perfection. Addictively crispy and full of flavour.",
    features: ["Traditional Northern Recipe", "Crunchy Texture", "Made from Pure Groundnut", "No Preservatives", "Per Pack"],
    sizes: ["200g", "500g"],
    inStock: true,
    tags: ["kuli-kuli", "groundnut snack", "northern nigeria", "snacks", "traditional"]
  },
  {
    id: 17,
    name: "Plantain Chips",
    category: "snacks",
    subcategory: "chips",
    priceNGN: 1500,
    originalPriceNGN: 2000,
    discount: 25,
    rating: 4.9,
    reviewCount: 498,
    badge: "Sale",
    // 📸 Replace with your photo: images/products/plantain-chips.jpg
    images: ["images/products/plantain-chips.jpg"],
    placeholderEmoji: "🍌",
    description: "Crispy plantain chips — thinly sliced and fried to a perfect golden crunch. Available in savoury and spiced options. A popular Nigerian snack for all ages.",
    features: ["Thinly Sliced", "Perfectly Crispy", "Savoury & Spiced Options", "No Artificial Flavours", "Per Pack"],
    sizes: ["150g", "300g", "500g"],
    inStock: true,
    tags: ["plantain chips", "chips", "snacks", "plantain", "crunchy"]
  },
  {
    id: 18,
    name: "Creamy Chin Chin",
    category: "snacks",
    subcategory: "traditional snacks",
    priceNGN: 1800,
    originalPriceNGN: 2200,
    discount: 18,
    rating: 5.0,
    reviewCount: 611,
    badge: "Bestseller",
    // 📸 Replace with your photo: images/products/creamy-chinchin.jpg
    images: ["images/products/creamy-chinchin.jpg"],
    placeholderEmoji: "✨",
    description: "Rachael's famous creamy chin chin — buttery, perfectly sweet, and melt-in-your-mouth crispy. Made in small batches with real butter, milk, and natural vanilla. Our most requested product.",
    features: ["Made with Real Butter & Milk", "Melt-in-Mouth Texture", "Small Batch Recipe", "No Artificial Colours", "Per Pack"],
    sizes: ["250g", "500g", "1kg"],
    inStock: true,
    tags: ["chin chin", "chinchin", "creamy", "snacks", "baked goods"]
  }
];

// ── Categories ────────────────────────────────────────────────
const CATEGORIES = [
  { id: "all",      name: "All Products",       icon: "🛒" },
  { id: "grains",   name: "Grains & Flours",    icon: "🌾" },
  { id: "oils",     name: "Oils & Pastes",       icon: "🫙" },
  { id: "spices",   name: "Spices & Seasonings", icon: "🌶️" },
  { id: "seafood",  name: "Seafood",             icon: "🐟" },
  { id: "snacks",   name: "Snacks & Drinks",     icon: "🍿" }
];

// ── Hero Slides ───────────────────────────────────────────────
const HERO_SLIDES = [
  {
    title: "Authentic\nNigerian\nFoodstuffs",
    subtitle: "Welcome to Rachael's",
    description: "From Ofada rice and pure palm oil to creamy chin chin — quality you can taste, sourced from trusted local suppliers",
    cta: "Shop Now",
    link: "shop.html",
    image: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=1400&q=90"
  },
  {
    title: "Pure &\nUnadulterated\nPalm Oil",
    subtitle: "No Compromise",
    description: "Deep red, cold-pressed palm oil — sourced directly from trusted mills. The real thing, nothing added.",
    cta: "Shop Oils",
    link: "shop.html?category=oils",
    image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=1400&q=90"
  },
  {
    title: "Zobo,\nChips &\nChin Chin",
    subtitle: "Our Famous Snacks",
    description: "Homemade with love — fruity zobo, crispy plantain chips, and our legendary creamy chin chin",
    cta: "Shop Snacks",
    link: "shop.html?category=snacks",
    image: "https://images.unsplash.com/photo-1559181567-c3190ca9959b?w=1400&q=90"
  }
];

// ── Testimonials ──────────────────────────────────────────────
const TESTIMONIALS = [
  {
    name: "Mrs. Adaeze O.",
    location: "Lagos Island",
    rating: 5,
    text: "The palm oil from Rachael's is the real deal — deep red, no adulteration. I've been buying here for 6 months and the quality is always consistent!",
    avatar: "A"
  },
  {
    name: "Blessing N.",
    location: "Abuja",
    rating: 5,
    text: "I order the creamy chin chin every week — my children fight over it! The zobo is also amazing. God bless Rachael, she's doing it right.",
    avatar: "B"
  },
  {
    name: "Emmanuel K.",
    location: "Port Harcourt",
    rating: 5,
    text: "Best crayfish powder I've ever bought — the aroma alone tells you it's quality. My egusi soup has never tasted better. Highly recommended!",
    avatar: "E"
  }
];

if (typeof module !== 'undefined') {
  module.exports = { PRODUCTS, CATEGORIES, HERO_SLIDES, TESTIMONIALS };
}
