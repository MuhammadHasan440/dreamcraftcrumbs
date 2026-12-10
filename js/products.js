/**
 * Dream World Crafts & Crumbs — Product Catalog Data
 * All products, categories, prices, variations, and imagery.
 */

window.DW_PRODUCTS = [
  // Jewelry & Accessories
  {
    id: 'glass-bracelets',
    name: 'Glass Bracelets',
    category: 'Jewelry & Accessories',
    categorySlug: 'jewelry',
    price: 5.00,
    priceDisplay: '$5.00',
    rating: 4.9,
    reviews: 34,
    badge: 'Popular',
    image: 'assets/products/glass-bracelets.jpg',
    gallery: [
      'assets/products/glass-bracelets.jpg',
      'assets/products/crackle-bracelet.jpg'
    ],
    description: 'Hand-strung shimmering glass bead bracelets crafted for everyday sparkle and effortless layering.',
    variations: [
      { label: 'Lavender Mist', price: 5.00 },
      { label: 'Rose Quartz', price: 5.00 },
      { label: 'Royal Amethyst', price: 5.00 }
    ]
  },
  {
    id: 'handmade-earrings',
    name: 'Handmade Earrings',
    category: 'Jewelry & Accessories',
    categorySlug: 'jewelry',
    price: 7.00,
    maxPrice: 10.00,
    priceDisplay: '$7.00 – $10.00',
    rating: 4.8,
    reviews: 28,
    badge: 'Handmade',
    image: 'assets/products/nail-art-set.jpg',
    description: 'Lightweight, hypoallergenic handmade earrings with dreamy charms and dainty crystal accents.',
    variations: [
      { label: 'Dainty Studs', price: 7.00 },
      { label: 'Crystal Drops', price: 8.50 },
      { label: 'Statement Hoops', price: 10.00 }
    ]
  },
  {
    id: 'gemstone-rings',
    name: 'Gemstone Rings',
    category: 'Jewelry & Accessories',
    categorySlug: 'jewelry',
    price: 5.00,
    maxPrice: 12.00,
    priceDisplay: '$5.00 – $12.00',
    rating: 5.0,
    reviews: 41,
    badge: 'Best Seller',
    image: 'assets/products/gemstone-ring.jpg',
    description: 'Wire-wrapped natural gemstone rings handcrafted with silver-tone tarnish-resistant wire.',
    variations: [
      { label: 'Smoky Quartz (Simple)', price: 5.00 },
      { label: 'Amethyst Swirl', price: 8.50 },
      { label: 'Moonstone Crown', price: 12.00 }
    ]
  },
  {
    id: 'charm-keychains',
    name: 'Charm Keychains',
    category: 'Jewelry & Accessories',
    categorySlug: 'jewelry',
    price: 4.50,
    priceDisplay: '$4.50',
    rating: 4.9,
    reviews: 52,
    badge: 'Best Seller',
    image: 'assets/products/glass-bracelets.jpg',
    gallery: [
      'assets/products/glass-bracelets.jpg',
      'assets/products/crackle-bracelet.jpg'
    ],
    description: 'Intricate beaded and evil-eye charm keychains to dress up your keys, purse, or backpack.',
    variations: [
      { label: 'Ruby & Evil Eye', price: 4.50 },
      { label: 'Amethyst & Star', price: 4.50 }
    ]
  },
  {
    id: 'handmade-necklaces',
    name: 'Handmade Necklaces',
    category: 'Jewelry & Accessories',
    categorySlug: 'jewelry',
    price: 9.00,
    priceDisplay: '$9.00',
    rating: 4.8,
    reviews: 19,
    badge: 'New',
    image: 'assets/products/gemstone-ring.jpg',
    description: 'Delicate beaded and pendant necklaces designed to add a whimsical touch to any outfit.',
    variations: [
      { label: '16" Choker', price: 9.00 },
      { label: '18" Princess', price: 9.00 }
    ]
  },

  // Beauty & Lip Gloss
  {
    id: 'dreamy-lip-gloss',
    name: 'Dreamy Lip Gloss',
    category: 'Beauty & Lip Gloss',
    categorySlug: 'beauty',
    price: 3.00,
    priceDisplay: '$3.00',
    rating: 5.0,
    reviews: 67,
    badge: 'Best Seller',
    image: 'assets/products/candy-lip-gloss.jpg',
    gallery: [
      'assets/products/candy-lip-gloss.jpg',
      'assets/products/popsicle-lip-gloss.jpg',
      'assets/products/honeypot-lip-gloss.jpg',
      'assets/products/iced-drink-red-gloss.jpg',
      'assets/products/iced-drink-gloss.jpg',
      'assets/products/gloss-pens.jpg'
    ],
    description: 'Nourishing, non-sticky handmade lip gloss infused with vitamin E, sweet berry scent, and subtle shimmer.',
    variations: [
      { label: 'Berry Candy', price: 3.00 },
      { label: 'Blueberry Ice', price: 3.00 },
      { label: 'Clear Sparkle', price: 3.00 }
    ]
  },

  // Bags & Purses
  {
    id: 'handmade-wallets',
    name: 'Handmade Wallets',
    category: 'Bags & Purses',
    categorySlug: 'bags',
    price: 11.00,
    priceDisplay: '$11.00',
    rating: 4.7,
    reviews: 15,
    badge: 'Crafted',
    image: 'assets/products/crochet-shawl.jpg',
    description: 'Compact, durable handmade wallets with card slots and snap closures in vibrant boutique patterns.',
    variations: [
      { label: 'Lavender Patchwork', price: 11.00 },
      { label: 'Midnight Floral', price: 11.00 }
    ]
  },
  {
    id: 'boutique-purses',
    name: 'Boutique Purses',
    category: 'Bags & Purses',
    categorySlug: 'bags',
    price: 15.00,
    maxPrice: 50.00,
    priceDisplay: '$15.00 – $50.00',
    rating: 4.9,
    reviews: 23,
    badge: 'Limited',
    image: 'assets/products/beaded-purse.jpg',
    description: 'Hand-crocheted and sewn boutique purses ranging from cute mini crossbodies to spacious everyday totes.',
    variations: [
      { label: 'Mini Crossbody', price: 15.00 },
      { label: 'Medium Shoulder Bag', price: 32.00 },
      { label: 'Luxury Artisan Tote', price: 50.00 }
    ]
  },

  // Candles & Fragrances
  {
    id: 'jar-candles',
    name: 'Jar Candles',
    category: 'Candles & Fragrances',
    categorySlug: 'candles',
    price: 3.50,
    maxPrice: 35.00,
    priceDisplay: '$3.50 – $35.00',
    rating: 4.9,
    reviews: 44,
    badge: 'Best Seller',
    image: 'assets/products/jar-candle.jpg',
    description: 'Hand-poured soy blend jar candles with long-lasting, cozy boutique fragrances.',
    variations: [
      { label: 'Mini Votive (2 oz)', price: 3.50 },
      { label: 'Classic Jar (8 oz)', price: 16.00 },
      { label: 'Luxury 3-Wick (16 oz)', price: 35.00 }
    ]
  },
  {
    id: 'candle-melts',
    name: 'Candle Melts',
    category: 'Candles & Fragrances',
    categorySlug: 'candles',
    price: 5.00,
    priceDisplay: '$5.00',
    rating: 4.8,
    reviews: 31,
    badge: 'Cozy',
    image: 'assets/products/cloud-candle.jpg',
    description: 'Richly scented wax melts shaped like dreamy clouds and stars for your favorite wax warmer.',
    variations: [
      { label: 'Berry Cloud', price: 5.00 },
      { label: 'Vanilla Lavender', price: 5.00 }
    ]
  },

  // Handmade Soaps
  {
    id: 'goat-milk-soap',
    name: 'Goat Milk Soap Bars',
    category: 'Handmade Soaps',
    categorySlug: 'soaps',
    price: 7.50,
    priceDisplay: '$7.50',
    rating: 5.0,
    reviews: 39,
    badge: 'Natural',
    image: 'assets/products/mint-soap-bar.jpg',
    description: 'Creamy, ultra-moisturizing goat milk soap bars crafted in small batches with skin-loving botanicals.',
    variations: [
      { label: 'Fresh Mint & Eucalyptus', price: 7.50 },
      { label: 'Lavender Oat', price: 7.50 }
    ]
  },
  {
    id: 'thin-soap-bars',
    name: 'Thin Soap Bars',
    category: 'Handmade Soaps',
    categorySlug: 'soaps',
    price: 3.00,
    priceDisplay: '$3.00',
    rating: 4.7,
    reviews: 22,
    badge: 'Value',
    image: 'assets/products/mint-soap-bar.jpg',
    description: 'Slim, travel-friendly handmade soap bars perfect for guest bathrooms or trying new scents.',
    variations: [
      { label: 'Sweet Pea', price: 3.00 },
      { label: 'Citrus Mint', price: 3.00 }
    ]
  },
  {
    id: 'mini-hand-soap',
    name: 'Mini Hand Soap',
    category: 'Handmade Soaps',
    categorySlug: 'soaps',
    price: 2.00,
    priceDisplay: '$2.00',
    rating: 4.8,
    reviews: 27,
    badge: 'Giftable',
    image: 'assets/products/mint-soap-bar.jpg',
    description: 'Adorable mini hand soaps ideal for party favors, gift baskets, and on-the-go freshness.',
    variations: [
      { label: 'Single Mini Bar', price: 2.00 }
    ]
  },

  // Crochet Collection
  {
    id: 'crochet-beanies',
    name: 'Crochet Beanies',
    category: 'Crochet Collection',
    categorySlug: 'crochet',
    price: 10.00,
    priceDisplay: '$10.00',
    rating: 4.9,
    reviews: 30,
    badge: 'Cozy',
    image: 'assets/products/beaded-purse.jpg',
    description: 'Soft, warm, hand-crocheted beanies with a comfortable stretch fit for chilly days.',
    variations: [
      { label: 'Snow White', price: 10.00 },
      { label: 'Royal Purple', price: 10.00 }
    ]
  },
  {
    id: 'crochet-plushies',
    name: 'Crochet Plushies',
    category: 'Crochet Collection',
    categorySlug: 'crochet',
    price: 1.00,
    maxPrice: 20.00,
    priceDisplay: '$1.00 – $20.00',
    rating: 5.0,
    reviews: 84,
    badge: 'Best Seller',
    image: 'assets/products/plushie-axolotl.jpg',
    gallery: [
      'assets/products/plushie-axolotl.jpg',
      'assets/products/plushie-penguin.jpg',
      'assets/products/plushie-mushroom.jpg',
      'assets/products/plushie-octopus.jpg',
      'assets/products/plushie-cat.jpg',
      'assets/products/plushie-spider.jpg'
    ],
    description: 'Squishy, ultra-soft chenille crochet plushies handmade with love—from mini pocket friends to jumbo axolotls.',
    variations: [
      { label: 'Mini Pocket Critter', price: 1.00 },
      { label: 'Mushroom / Penguin Buddy', price: 10.00 },
      { label: 'Jumbo Purple Axolotl', price: 20.00 }
    ]
  },
  {
    id: 'crochet-shawls',
    name: 'Crochet Shawls',
    category: 'Crochet Collection',
    categorySlug: 'crochet',
    price: 10.00,
    maxPrice: 20.00,
    priceDisplay: '$10.00 – $20.00',
    rating: 4.9,
    reviews: 25,
    badge: 'Artisan',
    image: 'assets/products/crochet-shawl.jpg',
    description: 'Vibrant, hand-crocheted triangle shawls with rich color gradients and delicate shell-stitch texture.',
    variations: [
      { label: 'Petite Scarfette', price: 10.00 },
      { label: 'Full Rainbow Wrap', price: 20.00 }
    ]
  }
];
