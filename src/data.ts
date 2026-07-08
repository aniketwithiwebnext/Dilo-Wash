import { Product, Coupon, FAQItem } from "./types";

export const CATEGORIES = [
  "All",
  "Crunchy Savouries",
  "Spicy Mixes",
  "Traditional Snacks",
  "Festive Specials",
  "Mild & Salty"
];

export const SAMPLE_PRODUCTS: Product[] = [
  {
    id: "masala-peanuts",
    name: "Premium Masala Peanuts",
    category: "Crunchy Savouries",
    price: 6.99,
    weight: "250g",
    spiceLevel: "Medium",
    ingredients: ["Peanuts", "Chickpea Flour", "Rice Flour", "Chili Powder", "Turmeric Powder", "Asafoetida", "Refined Sunflower Oil", "Salt", "Amchur (Mango Powder)"],
    nutritionalHighlights: ["High Protein", "Gluten Free Friendly", "Source of Healthy Fats"],
    nutritionFacts: [
      { label: "Calories", value: "160 (per 30g)" },
      { label: "Total Fat", value: "11g (14% DV)" },
      { label: "Saturated Fat", value: "1.5g (8% DV)" },
      { label: "Trans Fat", value: "0g" },
      { label: "Cholesterol", value: "0mg" },
      { label: "Sodium", value: "180mg (8% DV)" },
      { label: "Total Carbohydrates", value: "8g (3% DV)" },
      { label: "Dietary Fiber", value: "2g (7% DV)" },
      { label: "Total Sugars", value: "1g" },
      { label: "Protein", value: "7g" }
    ],
    description: "Our Premium Masala Peanuts are roasted to perfection and coated in a spicy, crunchy chickpea flour crust. Infused with a handcrafted blend of authentic Indian spices including chili, amchur, and black salt, this snack delivers an irresistible crunch in every bite. Perfectly paired with evening chai or as a flavorful companion to your gatherings across Canada.",
    images: [
      "https://images.unsplash.com/photo-1569562211093-4ed0d0758f12?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1599599810769-bcde5a160d32?auto=format&fit=crop&w=800&q=80"
    ],
    rating: 4.8,
    reviewCount: 34,
    stock: 45,
    isBestSeller: true,
    reviews: [
      { id: "r1", userName: "Aarav Sharma", rating: 5, date: "2026-06-15", comment: "The perfect spice level! Reminds me of the local tea shops in Mumbai. Will buy again.", verified: true },
      { id: "r2", userName: "Sarah Tremblay", rating: 4, date: "2026-06-20", comment: "Super crunchy and flavorful. Great snack to share with friends during game night.", verified: true },
      { id: "r3", userName: "Gurpreet Singh", rating: 5, date: "2026-07-02", comment: "Freshly packed, peanuts are of premium quality. Highly recommended!", verified: true }
    ]
  },
  {
    id: "banana-chips",
    name: "Kerala Style Banana Chips",
    category: "Mild & Salty",
    price: 7.49,
    weight: "200g",
    spiceLevel: "None",
    ingredients: ["Raw Nendran Bananas", "Pure Coconut Oil", "Turmeric Powder", "Salt"],
    nutritionalHighlights: ["Fried in Pure Coconut Oil", "No Preservatives", "Naturally Vegan"],
    nutritionFacts: [
      { label: "Calories", value: "150 (per 30g)" },
      { label: "Total Fat", value: "9g (12% DV)" },
      { label: "Saturated Fat", value: "7g (35% DV)" },
      { label: "Sodium", value: "120mg (5% DV)" },
      { label: "Total Carbohydrates", value: "18g (6% DV)" },
      { label: "Dietary Fiber", value: "1.5g (5% DV)" },
      { label: "Protein", value: "1g" }
    ],
    description: "Authentic, wafer-thin raw banana chips prepared with premium Nendran bananas sourced freshly and fried in 100% pure cold-pressed coconut oil. Highlighted with a touch of turmeric and sea salt, these chips carry the heritage of South India straight to your Canadian doorstep. Crisp, golden, and exceptionally pure.",
    images: [
      "https://images.unsplash.com/photo-1566478989037-eec170784d0b?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1618083707368-b3823daa2726?auto=format&fit=crop&w=800&q=80"
    ],
    rating: 4.9,
    reviewCount: 52,
    stock: 60,
    isBestSeller: true,
    reviews: [
      { id: "b1", userName: "Meera Nair", rating: 5, date: "2026-06-11", comment: "True Kerala taste. The coconut oil smell is fantastic. Unbelievable crunch!", verified: true },
      { id: "b2", userName: "John D.", rating: 5, date: "2026-06-28", comment: "My kids absolutely love these. Not greasy at all compared to other brands.", verified: true }
    ]
  },
  {
    id: "murukku",
    name: "Butter Murukku (Chakli style)",
    category: "Traditional Snacks",
    price: 5.99,
    weight: "250g",
    spiceLevel: "Mild",
    ingredients: ["Rice Flour", "Roasted Bengal Gram Flour", "Unsalted Butter", "Sesame Seeds", "Cumin Seeds", "Asafoetida", "Refined Oil", "Salt"],
    nutritionalHighlights: ["Rich Butter Aroma", "Gluten Free Friendly", "Melts in Your Mouth"],
    nutritionFacts: [
      { label: "Calories", value: "140 (per 30g)" },
      { label: "Total Fat", value: "8g (10% DV)" },
      { label: "Saturated Fat", value: "2.5g (13% DV)" },
      { label: "Sodium", value: "160mg (7% DV)" },
      { label: "Total Carbohydrates", value: "16g (6% DV)" },
      { label: "Protein", value: "2g" }
    ],
    description: "Butter Murukku is an elegant, melt-in-your-mouth snack made from premium rice flour blended with golden butter, cumin, and white sesame seeds. Deep fried gently to a beautiful pale cream color, it is incredibly brittle, crisp, and mildly savory. Ideal for festive times or a luxurious evening crunch with family.",
    images: [
      "https://images.unsplash.com/photo-1601050690597-df056fb4ce78?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1626132647523-66f5bf380027?auto=format&fit=crop&w=800&q=80"
    ],
    rating: 4.7,
    reviewCount: 29,
    stock: 35,
    reviews: [
      { id: "m1", userName: "Deepak Patel", rating: 5, date: "2026-06-05", comment: "Very light and buttery! Perfect balance of salt and sesame notes.", verified: true },
      { id: "m2", userName: "Elena K.", rating: 4, date: "2026-06-18", comment: "Incredibly crispy. Extremely addictive snack with my afternoon tea.", verified: false }
    ]
  },
  {
    id: "mixture",
    name: "Special South Indian Mixture",
    category: "Spicy Mixes",
    price: 6.99,
    weight: "300g",
    spiceLevel: "Medium",
    ingredients: ["Chickpea Flour", "Rice Flour", "Roasted Peanuts", "Cashews", "Fried Curry Leaves", "Roasted Bengal Gram", "Flattened Rice (Poha)", "Spices", "Salt", "Oil"],
    nutritionalHighlights: ["Rich in Cashews & Peanuts", "Multi-textural Blend", "Authentic Herb Infusion"],
    nutritionFacts: [
      { label: "Calories", value: "155 (per 30g)" },
      { label: "Total Fat", value: "10g (13% DV)" },
      { label: "Saturated Fat", value: "1.8g (9% DV)" },
      { label: "Sodium", value: "190mg (8% DV)" },
      { label: "Total Carbohydrates", value: "14g (5% DV)" },
      { label: "Protein", value: "3.5g" }
    ],
    description: "The ultimate medley of Indian finger food! Our Special South Indian Mixture is a highly aromatic combination of savory sev, spicy boondi, crunchies, crispy curry leaves, fried poha, golden roasted peanuts, and rich cashew halves. Finished with a dynamic dusting of salt, chili, and asafoetida. It is a multi-layered crunch fiesta.",
    images: [
      "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1626132647523-66f5bf380027?auto=format&fit=crop&w=800&q=80"
    ],
    rating: 4.8,
    reviewCount: 48,
    stock: 50,
    isBestSeller: true,
    reviews: [
      { id: "mx1", userName: "Ramachandran S.", rating: 5, date: "2026-06-25", comment: "Super fresh, cashew nuts are generous in size. Excellent spices and no greasy taste.", verified: true },
      { id: "mx2", userName: "Anjali Gupta", rating: 4, date: "2026-07-01", comment: "Perfect for snack bowls. Authentic taste just like what we get back home.", verified: true }
    ]
  },
  {
    id: "aloo-bhujia",
    name: "Classic Crispy Aloo Bhujia",
    category: "Crunchy Savouries",
    price: 5.49,
    weight: "250g",
    spiceLevel: "Medium",
    ingredients: ["Dehydrated Potato Flakes", "Gram Flour", "Moth Dal Flour", "Mint Powder", "Dry Mango Powder", "Chili Powder", "Spices", "Refined Oil", "Salt"],
    nutritionalHighlights: ["Infused with Cool Mint", "Crisp Fine Texture", "Aromatic Spices"],
    nutritionFacts: [
      { label: "Calories", value: "165 (per 30g)" },
      { label: "Total Fat", value: "12g (15% DV)" },
      { label: "Saturated Fat", value: "2.2g (11% DV)" },
      { label: "Sodium", value: "210mg (9% DV)" },
      { label: "Total Carbohydrates", value: "12g (4% DV)" },
      { label: "Protein", value: "2.5g" }
    ],
    description: "Thin, fine, and golden potato-and-chickpea flour noodles spiced with dried mint, tangy amchur, ginger, and spicy red chili. This Classic Aloo Bhujia offers an explosive tang and melt-in-mouth crispiness. An absolute favorite for all age groups, perfect as a standalone treat or as a crunchy topping over salads and street food.",
    images: [
      "https://images.unsplash.com/photo-1622484211148-716598e04041?auto=format&fit=crop&w=800&q=80"
    ],
    rating: 4.6,
    reviewCount: 19,
    stock: 40,
    reviews: [
      { id: "ab1", userName: "Varun Malhotra", rating: 5, date: "2026-06-03", comment: "The mint undertone is fantastic! Tastes extremely fresh and crispy.", verified: true }
    ]
  },
  {
    id: "sev",
    name: "Golden Omapodi Sev",
    category: "Mild & Salty",
    price: 4.99,
    weight: "200g",
    spiceLevel: "Mild",
    ingredients: ["Chickpea Flour (Gram Flour)", "Ajwain (Omam) Extract", "Turmeric Powder", "Refined Sunflower Oil", "Asafoetida", "Salt"],
    nutritionalHighlights: ["Easy Digestion with Ajwain", "Very Low Spice", "Vegan Approved"],
    nutritionFacts: [
      { label: "Calories", value: "135 (per 30g)" },
      { label: "Total Fat", value: "8g (10% DV)" },
      { label: "Saturated Fat", value: "1.2g (6% DV)" },
      { label: "Sodium", value: "140mg (6% DV)" },
      { label: "Total Carbohydrates", value: "13g (5% DV)" },
      { label: "Protein", value: "3g" }
    ],
    description: "Classic fine-spun noodles of pure chickpea flour, flavored intensely with real ajwain (carom seeds) herbal extract. Highly digestive and incredibly delicate, our Omapodi Sev is favored as a soothing tea-time treat. Its gentle herbal note makes it ideal for children and those who prefer a low-heat, high-flavor snack.",
    images: [
      "https://images.unsplash.com/photo-1517244683807-7ae58e2b152b?auto=format&fit=crop&w=800&q=80"
    ],
    rating: 4.5,
    reviewCount: 15,
    stock: 25,
    reviews: [
      { id: "s1", userName: "Kavitha R.", rating: 5, date: "2026-05-22", comment: "Superb for the throat and digestive system. Light, golden, and high quality.", verified: true }
    ]
  },
  {
    id: "chakli",
    name: "Spicy Rice Chakli",
    category: "Traditional Snacks",
    price: 6.49,
    weight: "220g",
    spiceLevel: "Spicy",
    ingredients: ["Rice Flour", "Black Gram Flour (Urad)", "Chili Powder", "White Sesame", "Carom Seeds", "Ghee (Clarified Butter)", "Oil", "Salt"],
    nutritionalHighlights: ["Authentic Maharashtrian Style", "Loaded with Toasted Sesame", "Super Crispy Texture"],
    nutritionFacts: [
      { label: "Calories", value: "145 (per 30g)" },
      { label: "Total Fat", value: "9g (12% DV)" },
      { label: "Saturated Fat", value: "2.8g (14% DV)" },
      { label: "Sodium", value: "175mg (8% DV)" },
      { label: "Total Carbohydrates", value: "15g (5% DV)" },
      { label: "Protein", value: "2g" }
    ],
    description: "Traditional concentric-circle rice crackers made using parboiled rice flour and roasted urad dal flour. Kneaded with high-quality ghee, toasted sesame seeds, carom, and deep red hot chilies, then hand-shaped and crisp-fried. This snack has a beautiful spine-like crunch and robust, fiery South Asian taste profile.",
    images: [
      "https://images.unsplash.com/photo-1601050690597-df056fb4ce78?auto=format&fit=crop&w=800&q=80"
    ],
    rating: 4.8,
    reviewCount: 38,
    stock: 30,
    isNewArrival: true,
    reviews: [
      { id: "ch1", userName: "Rohit Deshmukh", rating: 5, date: "2026-06-30", comment: "Excellent crunch and rich ghee flavor! Nice and spicy, just the way my grandma makes it.", verified: true }
    ]
  },
  {
    id: "khakhra",
    name: "Whole Wheat Methi Khakhra",
    category: "Traditional Snacks",
    price: 5.99,
    weight: "250g (8 pcs)",
    spiceLevel: "Mild",
    ingredients: ["Whole Wheat Flour", "Dehydrated Fenugreek Leaves (Methi)", "Turmeric Powder", "Refined Sunflower Oil", "Spices", "Salt"],
    nutritionalHighlights: ["Roasted, Not Fried", "Low Fat & High Fiber", "Whole Wheat Goodness"],
    nutritionFacts: [
      { label: "Calories", value: "110 (per 30g)" },
      { label: "Total Fat", value: "3.5g (5% DV)" },
      { label: "Saturated Fat", value: "0.5g (3% DV)" },
      { label: "Sodium", value: "130mg (6% DV)" },
      { label: "Total Carbohydrates", value: "17g (6% DV)" },
      { label: "Dietary Fiber", value: "3g (11% DV)" },
      { label: "Protein", value: "3g" }
    ],
    description: "A popular, crispy, healthy flatbread snack crafted from whole wheat flour, blended with handpicked sun-dried fenugreek leaves (methi) and roasted on a flat iron pan with micro-drops of oil. Perfectly roasted to a crisp sheet of paper thickness, it serves as a light, high-fiber, low-calorie snack.",
    images: [
      "https://images.unsplash.com/photo-1541532713592-79a0317b6b77?auto=format&fit=crop&w=800&q=80"
    ],
    rating: 4.7,
    reviewCount: 21,
    stock: 18,
    reviews: [
      { id: "k1", userName: "Bhavna Patel", rating: 5, date: "2026-06-12", comment: "Extremely crisp, taste of methi is very genuine. Excellent choice for clean diet lovers.", verified: true }
    ]
  },
  {
    id: "kaju-mixture",
    name: "Royal Cashew (Kaju) Mixture",
    category: "Festive Specials",
    price: 9.99,
    weight: "250g",
    spiceLevel: "Mild",
    ingredients: ["Split Cashews", "Premium Raisins", "Chickpea Flour", "Rice Flour", "Chooda (Pressed Rice)", "Almonds", "Saffron Dust", "Pure Ghee", "Spices", "Salt"],
    nutritionalHighlights: ["Rich in Premium Cashews & Almonds", "Touch of Real Saffron", "Rich Ghee Aroma"],
    nutritionFacts: [
      { label: "Calories", value: "170 (per 30g)" },
      { label: "Total Fat", value: "13g (17% DV)" },
      { label: "Saturated Fat", value: "3g (15% DV)" },
      { label: "Sodium", value: "110mg (5% DV)" },
      { label: "Total Carbohydrates", value: "11g (4% DV)" },
      { label: "Protein", value: "4g" }
    ],
    description: "Our crowning jewel! The Royal Kaju Mixture is a luxury snacks collection featuring jumbo golden cashew splits, sliced almonds, sweet Kishmish raisins, and light crispy sweet-and-salty gram flour strands. Roasted carefully in pure cow ghee and finished with a pinch of real organic saffron dust. Created for high festivals and gifting.",
    images: [
      "https://images.unsplash.com/photo-1599599810769-bcde5a160d32?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=800&q=80"
    ],
    rating: 5.0,
    reviewCount: 61,
    stock: 22,
    isBestSeller: true,
    isNewArrival: true,
    reviews: [
      { id: "kj1", userName: "Rajesh K.", rating: 5, date: "2026-07-04", comment: "Unbelievable quality. Worth every single cent! Cashews are big, crunchy and roasted beautifully in ghee.", verified: true },
      { id: "kj2", userName: "Jaspreet Kaur", rating: 5, date: "2026-07-06", comment: "Bought this as a gift for my sister in Toronto, she was absolutely blown away. Highly premium packaging!", verified: true }
    ]
  },
  {
    id: "ribbon-pakoda",
    name: "Crispy Ribbon Pakoda",
    category: "Traditional Snacks",
    price: 5.99,
    weight: "250g",
    spiceLevel: "Medium",
    ingredients: ["Rice Flour", "Besan (Gram Flour)", "Chili Powder", "Asafoetida (Hing)", "Refined oil", "Cumin Seeds", "Butter", "Salt"],
    nutritionalHighlights: ["Golden Flat Ribbons", "Extremely Brittle & Fun", "Bold Garlic/Hing Notes"],
    nutritionFacts: [
      { label: "Calories", value: "148 (per 30g)" },
      { label: "Total Fat", value: "9g (12% DV)" },
      { label: "Saturated Fat", value: "1.8g (9% DV)" },
      { label: "Sodium", value: "170mg (7% DV)" },
      { label: "Total Carbohydrates", value: "14g (5% DV)" },
      { label: "Protein", value: "2.5g" }
    ],
    description: "Also known as Ola Pakoda, these are ribbon-like, crunchy flat strips of rice flour and chickpea flour dough spiked with freshly grounded red chili paste, cumin, and strong asafoetida. Deep fried to a lovely golden brown, these flat noodles have an ultra-light, brittle crunch which is a classic snack favorite during festivals like Diwali.",
    images: [
      "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=800&q=80"
    ],
    rating: 4.7,
    reviewCount: 18,
    stock: 20,
    reviews: [
      { id: "rp1", userName: "Srinivasan K.", rating: 5, date: "2026-06-19", comment: "Very tasty and extremely crispy. Perfect with a strong cup of filter coffee.", verified: true }
    ]
  }
];

export const COUPONS: Coupon[] = [
  { code: "DILOWASH10", discountType: "percentage", value: 10, description: "Get 10% off your entire purchase" },
  { code: "WELCOME5", discountType: "fixed", value: 5.00, minPurchase: 30, description: "Get $5 off on orders over $30" },
  { code: "FREESHIP", discountType: "fixed", value: 0.00, description: "Free shipping on any order" },
  { code: "FESTIVE20", discountType: "percentage", value: 20, minPurchase: 60, description: "Save 20% on massive snack orders above $60!" }
];

export const FAQS: FAQItem[] = [
  {
    id: "f1",
    category: "Shipping & Delivery",
    question: "Do you ship across Canada?",
    answer: "Yes! We ship our delicious Indian snacks to all provinces and territories across Canada, including Ontario, British Columbia, Alberta, Quebec, Nova Scotia, and beyond."
  },
  {
    id: "f2",
    category: "Shipping & Delivery",
    question: "How much does shipping cost?",
    answer: "We offer a flat shipping rate of $8.99 CAD across Canada. Shipping is completely FREE for all orders over $49 CAD!"
  },
  {
    id: "f3",
    category: "Shipping & Delivery",
    question: "How long will my order take to arrive?",
    answer: "Orders are processed within 1-2 business days. Delivery times vary between 2-4 business days for Ontario and Quebec, and 4-7 business days for other provinces."
  },
  {
    id: "f4",
    category: "Quality & Packaging",
    question: "How do you ensure the freshness of snacks?",
    answer: "All Dilo Wash snacks are freshly prepared in small batches and heat-sealed in multi-layered moisture-resistant laminate bags with nitrogen flushing. This ensures they stay fresh, crunchy, and tasting just like home for months."
  },
  {
    id: "f5",
    category: "Dietary & Allergen Info",
    question: "Are your products gluten-free or vegan?",
    answer: "Many of our traditional snacks are naturally vegan and made from rice or chickpea flour (gluten-free friendly). Please check the specific product pages for lists of ingredients and nutritional highlights."
  },
  {
    id: "f6",
    category: "Returns & Exchanges",
    question: "What is your return policy?",
    answer: "Due to the perishable nature of food items, we cannot accept physical returns. However, if any item arrives damaged or you are unsatisfied with its quality, contact us at venkicdr@gmail.com or 647-513-2247 within 7 days of delivery, and we will happily send a replacement or refund."
  }
];
