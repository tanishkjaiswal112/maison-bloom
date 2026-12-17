/* ==========================================================================
   MAISON BLOOM — Boutique Product Catalogue, Categories & Editorial Content
   ========================================================================== */
(function (global) {
  'use strict';

  var CATEGORIES = [
    { id: 'All', name: 'All Blooms', subtitle: 'Our complete seasonal atelier edit' },
    { id: 'Roses', name: 'Roses', subtitle: 'Long-stem Ecuadorian & garden roses' },
    { id: 'Tulips', name: 'Tulips', subtitle: 'Imported Dutch & French morning tulips' },
    { id: 'Lilies', name: 'Lilies', subtitle: 'Fragrant Casablanca & Asiatic lilies' },
    { id: 'Sunflowers', name: 'Sunflowers', subtitle: 'Sunlit golden blooms with eucalyptus' },
    { id: 'Orchids', name: 'Orchids', subtitle: 'Sculptural Phalaenopsis & keepsake boxes' },
    { id: 'Mixed Bouquets', name: 'Mixed Bouquets', subtitle: 'Hand-tied Parisian botanical medleys' },
    { id: 'Luxury Collection', name: 'Luxury Collection', subtitle: 'Signature velvet hatboxes & rare stems' },
    { id: 'Birthday Flowers', name: 'Birthday Flowers', subtitle: 'Joyful curated gifts for milestones' },
    { id: 'Anniversary Flowers', name: 'Anniversary Flowers', subtitle: 'Romantic compositions for lasting love' }
  ];

  var PRODUCTS = [
    {
      id: 'crimson-velvet-roses',
      name: 'Crimson Velvet Roses',
      price: 2890,
      category: 'Roses',
      categories: ['Roses', 'Anniversary Flowers'],
      flowerType: 'Red Roses',
      fallbackKey: 'red-roses',
      image: 'assets/images/red-roses.jpg',
      shortDesc: '24 long-stem deep crimson roses hand-tied in cream linen with forest silk ribbon.',
      fullDesc: 'An iconic Maison Bloom signature. Twenty-four velvety long-stem Ecuadorian red roses are carefully de-thorned, conditioned in mineral flower food, and wrapped in breathable cream Belgian linen paper finished with a deep forest-green satin bow.',
      availableQty: 18,
      featured: true,
      bestSeller: true,
      newArrival: false,
      details: {
        stems: '24 Grade-A Crimson Velvet Roses & Ruscus Foliage',
        fragrance: 'Classic rich tea-rose aroma',
        presentation: 'Cream linen wrap & deep green satin ribbon',
        longevity: '7 to 10 days with fresh cool water daily',
        dimensions: 'Approx. 55 cm height × 36 cm width'
      }
    },
    {
      id: 'blush-peony-roses',
      name: 'Blush Peony Roses',
      price: 3250,
      category: 'Roses',
      categories: ['Roses', 'Birthday Flowers'],
      flowerType: 'Pink Roses',
      fallbackKey: 'pink-roses',
      image: 'assets/images/pink-roses.jpg',
      shortDesc: 'Soft blush O’Hara garden roses paired with fragrant silver-dollar eucalyptus.',
      fullDesc: 'Inspired by morning light in Provence, this lush bouquet showcases ruffled blush pink O’Hara garden roses prized for their peony-like petal density and intoxicating citrus-rose scent, cradled in sheer cream tissue and blush silk ribbon.',
      availableQty: 14,
      featured: true,
      bestSeller: false,
      newArrival: true,
      details: {
        stems: '18 Blush O’Hara Garden Roses & Silver Eucalyptus',
        fragrance: 'Sweet citrus & damask rose notes',
        presentation: 'Sheer cream tissue & blush pink silk ribbon',
        longevity: '6 to 9 days in cool shade',
        dimensions: 'Approx. 48 cm height × 34 cm width'
      }
    },
    {
      id: 'alabaster-heritage-roses',
      name: 'Alabaster Heritage Roses',
      price: 2990,
      category: 'Roses',
      categories: ['Roses', 'Luxury Collection'],
      flowerType: 'White Roses',
      fallbackKey: 'white-roses',
      image: 'assets/images/white-roses.jpg',
      shortDesc: 'Pure ivory Vendela roses intertwined with olive branches in matte linen wrap.',
      fullDesc: 'Understated architectural elegance. Crisp alabaster and warm ivory Vendela roses are paired with silvery olive branches for a serene European monochrome composition suited to refined interiors and heartfelt celebrations.',
      availableQty: 12,
      featured: true,
      bestSeller: false,
      newArrival: false,
      details: {
        stems: '20 Ivory Vendela Roses & Mediterranean Olive Branches',
        fragrance: 'Subtle clean herbal & white petal',
        presentation: 'Matte off-white linen paper & taupe ribbon',
        longevity: '8 to 10 days',
        dimensions: 'Approx. 50 cm height × 34 cm width'
      }
    },
    {
      id: 'dutch-morning-tulips',
      name: 'Dutch Morning Tulips',
      price: 2450,
      category: 'Tulips',
      categories: ['Tulips', 'Birthday Flowers'],
      flowerType: 'Tulips',
      fallbackKey: 'tulips',
      image: 'assets/images/tulips.jpg',
      shortDesc: 'Pastel blush, cream, and coral French tulips presented in a fluted glass vase.',
      fullDesc: 'Air-flown fresh from heritage growers, our pastel French tulips softly curve toward sunlight after arriving in your home. Delivered hydrated in a reusable fluted clear glass vase for effortless tablescape styling.',
      availableQty: 11,
      featured: false,
      bestSeller: false,
      newArrival: true,
      details: {
        stems: '20 Assorted Pastel Dutch & French Tulips',
        fragrance: 'Delicate crisp spring botanical',
        presentation: 'Complimentary fluted glass vase included',
        longevity: '5 to 8 days (tulips continue growing in vase)',
        dimensions: 'Approx. 42 cm height × 28 cm width'
      }
    },
    {
      id: 'solstice-golden-sunflowers',
      name: 'Solstice Golden Sunflowers',
      price: 1890,
      category: 'Sunflowers',
      categories: ['Sunflowers', 'Birthday Flowers'],
      flowerType: 'Sunflowers',
      fallbackKey: 'sunflowers',
      image: 'assets/images/sunflowers.jpg',
      shortDesc: 'Radiant golden sunflowers brightened with wild chamomile and sage eucalyptus.',
      fullDesc: 'A joyful burst of Mediterranean sunshine tailored with Parisian restraint. Velvety-centered golden sunflowers are balanced by airy white chamomile sprigs and muted sage eucalyptus, wrapped in natural Belgian linen.',
      availableQty: 22,
      featured: false,
      bestSeller: true,
      newArrival: false,
      details: {
        stems: '8 Large Sunflowers, Chamomile & Eucalyptus',
        fragrance: 'Warm meadow & crisp eucalyptus',
        presentation: 'Natural linen wrap & soft brown silk tie',
        longevity: '7 to 12 days',
        dimensions: 'Approx. 52 cm height × 36 cm width'
      }
    },
    {
      id: 'casablanca-stargazer-lilies',
      name: 'Casablanca Stargazer Lilies',
      price: 3150,
      category: 'Lilies',
      categories: ['Lilies', 'Luxury Collection'],
      flowerType: 'Lilies',
      fallbackKey: 'lilies',
      image: 'assets/images/lilies.jpg',
      shortDesc: 'Sculptural pure white Casablanca Oriental lilies in an alabaster ceramic cylinder.',
      fullDesc: 'Selected in tight bud and first bloom so you enjoy every stage of opening, our Casablanca Oriental lilies unfurl dramatic snowy petals and fill an entire room with serene evening fragrance.',
      availableQty: 9,
      featured: false,
      bestSeller: true,
      newArrival: false,
      details: {
        stems: '6 Multi-Bud Casablanca Oriental Lily Stems (18+ blooms)',
        fragrance: 'Rich, opulent honeyed white lily perfume',
        presentation: 'Matte alabaster stoneware cylinder vase',
        longevity: '10 to 14 days',
        dimensions: 'Approx. 62 cm height × 38 cm width'
      }
    },
    {
      id: 'imperial-phalaenopsis-orchid',
      name: 'Imperial Phalaenopsis Orchid',
      price: 4490,
      category: 'Orchids',
      categories: ['Orchids', 'Luxury Collection'],
      flowerType: 'Orchids',
      fallbackKey: 'orchids',
      image: 'assets/images/orchids.jpg',
      shortDesc: 'Double-stem cascading white and blush moth orchid potted in stoneware with moss.',
      fullDesc: 'A living botanical sculpture that graces consoles and dining tables for months. Two graceful arching stems of snowy Phalaenopsis orchids with soft blush throats are nestled in fresh sheet moss inside an artisanal stoneware planter.',
      availableQty: 7,
      featured: true,
      bestSeller: false,
      newArrival: false,
      details: {
        stems: '2 Blooming Phalaenopsis Orchid Spikes (Living Plant)',
        fragrance: 'Unscented, hypoallergenic botanical',
        presentation: 'Handmade matte cream stoneware planter & moss',
        longevity: '6 to 10 weeks in bloom; re-blooms seasonally',
        dimensions: 'Approx. 64 cm height × 32 cm width'
      }
    },
    {
      id: 'antique-mauve-carnations',
      name: 'Antique Mauve Carnations',
      price: 1650,
      category: 'Mixed Bouquets',
      categories: ['Mixed Bouquets', 'Birthday Flowers'],
      flowerType: 'Carnations',
      fallbackKey: 'carnations',
      image: 'assets/images/carnations.jpg',
      shortDesc: 'Heirloom ruffled carnations in dusty mauve and blush tones with sage fern fronds.',
      fullDesc: 'Rediscover the understated romance of heirloom carnations. Hand-selected in coveted antique mauve, dusty rose, and champagne shades, these ruffled blooms offer remarkable longevity and soft textural depth.',
      availableQty: 24,
      featured: false,
      bestSeller: false,
      newArrival: false,
      details: {
        stems: '25 Heirloom Mauve & Blush Carnations with Ferns',
        fragrance: 'Soft warm clove-blossom spice',
        presentation: 'Cream linen wrap & velvet taupe ribbon',
        longevity: '12 to 16 days',
        dimensions: 'Approx. 44 cm height × 32 cm width'
      }
    },
    {
      id: 'provence-cloud-hydrangeas',
      name: 'Provence Cloud Hydrangeas',
      price: 3690,
      category: 'Mixed Bouquets',
      categories: ['Mixed Bouquets', 'Luxury Collection'],
      flowerType: 'Hydrangeas',
      fallbackKey: 'hydrangeas',
      image: 'assets/images/hydrangeas.jpg',
      shortDesc: 'Voluminous sky-blue, lavender, and cream French hydrangeas in a ribbed apothecary vase.',
      fullDesc: 'Cloud-like clusters of French heirloom hydrangeas create effortless coastal-European volume. Hydrated in our signature ribbed glass apothecary vessel to preserve their crisp, dewy petal structure.',
      availableQty: 10,
      featured: false,
      bestSeller: false,
      newArrival: true,
      details: {
        stems: '7 Oversized French Hydrangea Heads & Seasonal Foliage',
        fragrance: 'Fresh clean morning rain',
        presentation: 'Ribbed clear glass apothecary vase included',
        longevity: '7 to 10 days with daily misting',
        dimensions: 'Approx. 44 cm height × 40 cm width'
      }
    },
    {
      id: 'jardin-parisien-medley',
      name: 'Jardin Parisien Medley',
      price: 2750,
      category: 'Mixed Bouquets',
      categories: ['Mixed Bouquets', 'Birthday Flowers'],
      flowerType: 'Mixed Flower Bouquets',
      fallbackKey: 'mixed-bouquet',
      image: 'assets/images/mixed-bouquet.jpg',
      shortDesc: 'Pastel garden roses, coral ranunculus, lisianthus, and eucalyptus in cotton paper.',
      fullDesc: 'Our master florists’ daily celebration of seasonal texture. Soft blush roses dance alongside fluttery coral ranunculus, cream lisianthus, and dainty waxflower, wrapped in tailored cotton paper with sage ribbon.',
      availableQty: 16,
      featured: true,
      bestSeller: true,
      newArrival: false,
      details: {
        stems: '22 Seasonal Stems (Roses, Ranunculus, Lisianthus, Waxflower)',
        fragrance: 'Light garden floral bouquet',
        presentation: 'Cream cotton paper & sage green silk ribbon',
        longevity: '6 to 9 days',
        dimensions: 'Approx. 46 cm height × 35 cm width'
      }
    },
    {
      id: 'le-grand-chateau-hatbox',
      name: 'Le Grand Château Hatbox',
      price: 6490,
      category: 'Luxury Collection',
      categories: ['Luxury Collection', 'Anniversary Flowers'],
      flowerType: 'Luxury Flower Arrangements',
      fallbackKey: 'luxury-arrangement',
      image: 'assets/images/luxury-arrangement.jpg',
      shortDesc: 'Signature cream velvet hatbox overflowing with peonies, champagne roses, and orchids.',
      fullDesc: 'Maison Bloom’s flagship couture arrangement. Designed inside a keepsake cylindrical cream velvet hatbox with concealed hydration foam, uniting blush peonies, champagne roses, white phalaenopsis orchids, and trailing eucalyptus.',
      availableQty: 5,
      featured: true,
      bestSeller: true,
      newArrival: false,
      details: {
        stems: '35+ Luxury Stems (Peonies, Orchids, Champagne & Blush Roses)',
        fragrance: 'Layered luxury garden rose & sweet peony',
        presentation: 'Reusable cream velvet Maison Bloom hatbox',
        longevity: '7 to 10 days (keep foam lightly moist)',
        dimensions: 'Approx. 42 cm height × 42 cm diameter'
      }
    },
    {
      id: 'celebration-confetti-posy',
      name: 'Celebration Confetti Posy',
      price: 2290,
      category: 'Birthday Flowers',
      categories: ['Birthday Flowers', 'Mixed Bouquets'],
      flowerType: 'Birthday Bouquets',
      fallbackKey: 'birthday-bouquet',
      image: 'assets/images/birthday-bouquet.jpg',
      shortDesc: 'Peach Juliet roses, pastel pink tulips, and chamomile tied with a champagne bow.',
      fullDesc: 'Created to make every birthday morning unforgettable. Warm apricot-peach Juliet garden roses meet pastel pink tulips and joyful chamomile daisies inside blush linen wrapping.',
      availableQty: 19,
      featured: false,
      bestSeller: true,
      newArrival: false,
      details: {
        stems: '18 Stems (Juliet Roses, Tulips, Chamomile, Eucalyptus)',
        fragrance: 'Bright fruity-sweet rose & chamomile',
        presentation: 'Blush linen wrap & champagne satin bow',
        longevity: '6 to 8 days',
        dimensions: 'Approx. 42 cm height × 32 cm width'
      }
    },
    {
      id: 'eternal-devotion-bouquet',
      name: 'Eternal Devotion Bouquet',
      price: 4250,
      category: 'Anniversary Flowers',
      categories: ['Anniversary Flowers', 'Roses'],
      flowerType: 'Anniversary Bouquets',
      fallbackKey: 'anniversary-bouquet',
      image: 'assets/images/anniversary-bouquet.jpg',
      shortDesc: 'Burgundy and blush roses cloud-kissed with white gypsophila and deep green silk.',
      fullDesc: 'A poetic study in romance. Deep burgundy-red and pale blush roses are woven with delicate white gypsophila clouds and glossy ruscus foliage, celebrating anniversaries and unforgettable proposals.',
      availableQty: 11,
      featured: true,
      bestSeller: false,
      newArrival: false,
      details: {
        stems: '28 Stems (Burgundy & Blush Roses, Gypsophila, Ruscus)',
        fragrance: 'Velvet red rose & soft powder',
        presentation: 'Ivory cotton paper & deep green silk ribbon',
        longevity: '7 to 10 days',
        dimensions: 'Approx. 54 cm height × 38 cm width'
      }
    },
    {
      id: 'marie-antoinette-peonies',
      name: 'Marie Antoinette Peonies',
      price: 4890,
      category: 'Luxury Collection',
      categories: ['Luxury Collection', 'Anniversary Flowers'],
      flowerType: 'Luxury Flower Arrangements',
      fallbackKey: 'pink-roses',
      image: 'assets/images/peony-luxe.jpg',
      shortDesc: 'Lush blush Sarah Bernhardt peonies arranged in a matte pale sage ceramic vase.',
      fullDesc: 'Available in limited seasonal harvest, these prized double-petal Sarah Bernhardt peonies open from marble-sized blush buds into opulent silk clouds inside a minimalist pale sage ceramic vessel.',
      availableQty: 6,
      featured: false,
      bestSeller: false,
      newArrival: true,
      details: {
        stems: '12 Grade-A Sarah Bernhardt Peonies',
        fragrance: 'Delicate sweet honey-peony scent',
        presentation: 'Matte pale sage ceramic vase included',
        longevity: '5 to 7 days',
        dimensions: 'Approx. 40 cm height × 34 cm width'
      }
    },
    {
      id: 'saffron-coral-lilies',
      name: 'Saffron & Coral Lilies',
      price: 2590,
      category: 'Lilies',
      categories: ['Lilies', 'Birthday Flowers'],
      flowerType: 'Lilies',
      fallbackKey: 'lilies',
      image: 'assets/images/sunset-lilies.jpg',
      shortDesc: 'Warm apricot, coral, and champagne Asiatic lilies in a smoked taupe glass vase.',
      fullDesc: 'Warm sunset tones bring quiet luxury to sunlit living rooms. Scent-free Asiatic lilies in apricot, soft coral, and champagne hues paired with fresh olive foliage.',
      availableQty: 13,
      featured: false,
      bestSeller: false,
      newArrival: true,
      details: {
        stems: '10 Multi-Bloom Asiatic Lily Stems & Olive Foliage',
        fragrance: 'Very light, gentle botanical',
        presentation: 'Smoked taupe glass vase included',
        longevity: '8 to 12 days',
        dimensions: 'Approx. 52 cm height × 34 cm width'
      }
    },
    {
      id: 'vanda-rose-atelier-box',
      name: 'Vanda & Rose Atelier Box',
      price: 5950,
      category: 'Orchids',
      categories: ['Orchids', 'Luxury Collection', 'Anniversary Flowers'],
      flowerType: 'Orchids',
      fallbackKey: 'orchids',
      image: 'assets/images/ivory-orchid-box.jpg',
      shortDesc: 'Keepsake blush suede presentation box filled with white orchids and champagne roses.',
      fullDesc: 'Architectural luxury packaged for unforgettable gifting. A structured square blush suede keepsake box brimming with pristine white Phalaenopsis blooms, champagne Vendela roses, and eucalyptus buds.',
      availableQty: 8,
      featured: false,
      bestSeller: false,
      newArrival: true,
      details: {
        stems: '28 Couture Stems (Orchid Blooms, Champagne Roses, Eucalyptus)',
        fragrance: 'Soft champagne rose',
        presentation: 'Square blush suede Maison Bloom keepsake box',
        longevity: '7 to 9 days',
        dimensions: 'Approx. 30 cm × 30 cm × 28 cm'
      }
    }
  ];

  var FEATURED_COLLECTIONS = [
    {
      title: 'Signature Roses',
      subtitle: 'Ecuadorian & Garden Varieties',
      category: 'Roses',
      image: 'assets/images/pink-roses.jpg',
      fallbackKey: 'pink-roses'
    },
    {
      title: 'The Couture Hatboxes',
      subtitle: 'Sculptural Luxury Arrangements',
      category: 'Luxury Collection',
      image: 'assets/images/luxury-arrangement.jpg',
      fallbackKey: 'luxury-arrangement'
    },
    {
      title: 'Botanical Orchids',
      subtitle: 'Living Stoneware & Keepsakes',
      category: 'Orchids',
      image: 'assets/images/orchids.jpg',
      fallbackKey: 'orchids'
    },
    {
      title: 'Parisian Medleys',
      subtitle: 'Seasonal Hand-Tied Bouquets',
      category: 'Mixed Bouquets',
      image: 'assets/images/mixed-bouquet.jpg',
      fallbackKey: 'mixed-bouquet'
    }
  ];

  var REVIEWS = [
    {
      quote: '“The Le Grand Château Hatbox arrived in Mumbai looking straight out of a Parisian editorial. Every petal was crisp, hydrated, and unforgettable.”',
      author: 'Meera Kapoor',
      city: 'Mumbai · Anniversary Order'
    },
    {
      quote: '“I ordered the Blush Peony Roses for my sister’s birthday. The linen wrapping, handwritten card, and rose fragrance felt genuinely luxurious.”',
      author: 'Rohan Malhotra',
      city: 'New Delhi · Birthday Gifting'
    },
    {
      quote: '“My Imperial Phalaenopsis Orchid is still blooming six weeks later. Maison Bloom understands understated elegance better than anyone.”',
      author: 'Kavya Nair',
      city: 'Bengaluru · Atelier Collector'
    }
  ];

  var INDIAN_STATES = [
    'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
    'Delhi NCR', 'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand',
    'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur',
    'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab', 'Rajasthan',
    'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura', 'Uttar Pradesh',
    'Uttarakhand', 'West Bengal', 'Chandigarh', 'Puducherry'
  ];

  global.MaisonData = {
    CATEGORIES: CATEGORIES,
    PRODUCTS: PRODUCTS,
    FEATURED_COLLECTIONS: FEATURED_COLLECTIONS,
    REVIEWS: REVIEWS,
    INDIAN_STATES: INDIAN_STATES
  };
})(window);
