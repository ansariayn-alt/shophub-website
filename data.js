// Product Data for ShopHub
// All prices are in INR

const products = [
    // Example products (IDs 1-22 remain same as before)
    {
        id: 1,
        name: "Wireless Bluetooth Headphones",
        category: "electronics",
        price: 2400,
        originalPrice: 5500,
        rating: 4.5,
        reviews: 234,
        image: "https://img.thecdn.in/381726/XUNDD-D002-Wireless-Headphones-Over-Ear-Bluetooth-53-Headset-Foldable-Design-1-1747656179057.webp?width=600&format=webp",
        images: [
            "https://img.thecdn.in/381726/XUNDD-D002-Wireless-Headphones-Over-Ear-Bluetooth-53-Headset-Foldable-Design-1-1747656179057.webp?width=600&format=webp",
            "https://rukminim2.flixcart.com/image/2880/2880/xif0q/headphone/5/r/m/p9-bluetooth-headphones-stylish-wireless-gaming-headset-with-bt5-original-imahf4pmy92e7xvx.jpeg?q=90",
            "https://rukminim2.flixcart.com/image/2880/2880/xif0q/headphone/d/g/e/p9-wireless-bluetooth-headphones-over-ear-with-noise-reduction-original-imahgmehtxdredzg.jpeg?q=90",
            "https://rukminim2.flixcart.com/image/2880/2880/xif0q/headphone/x/4/q/p9-wireless-bluetooth-headphones-over-ear-with-noise-reduction-original-imahgmehetzeemyz.jpeg?q=90"
        ],
        description: "Premium wireless headphones with active noise cancellation, 30-hour battery life, and superior sound quality. Perfect for music lovers and professionals.",
        features: [
            "Active Noise Cancellation (ANC)",
            "30-hour battery life",
            "Bluetooth 5.0 connectivity",
            "Premium leather ear cushions",
            "Foldable design with carrying case"
        ],
        inStock: true,
        badge: "Sale"
    },
    {
        id: 2,
        name: "Smartwatch Fitness Tracker",
        category: "electronics",
        price: 750,
        originalPrice: 2000,
        rating: 4.8,
        reviews: 567,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=500&fit=crop",
        images: [
            "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=500&fit=crop",
            "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=500&h=500&fit=crop",
            "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=500&h=500&fit=crop",
            "https://images.unsplash.com/photo-1434494878577-86c23bcb06b9?w=500&h=500&fit=crop"
        ],
        description: "Advanced fitness tracking with heart rate monitoring, GPS, and water resistance. Track your workouts, sleep, and daily activity.",
        features: [
            "Heart rate & sleep monitoring",
            "Built-in GPS tracking",
            "5ATM water resistant",
            "7-day battery life",
            "100+ workout modes"
        ],
        inStock: true,
        badge: "New"
    },
    

    // Add remaining original 20 products (IDs 3-22), ensure price in INR

    // New products (IDs 23-57, example subset)
    {
        id: 3,
        name: "Gaming Mechanical Keyboard",
        category: "electronics",
        price: 3500,
        originalPrice: 8705,
        rating: 4.7,
        reviews: 320,
        image: "https://m.media-amazon.com/images/I/51Qnb9swJvL._SX679_.jpg",
        images: [
            "https://m.media-amazon.com/images/I/51Qnb9swJvL._SX679_.jpg",
            "https://m.media-amazon.com/images/I/61fHfFTkdCL._SX679_.jpg",
            "https://m.media-amazon.com/images/I/61GYSt6hLLL._SX679_.jpg"
        ],
        description: "RGB backlit mechanical keyboard with tactile switches for gaming enthusiasts.",
        features: [
            "Cherry MX switches",
            "RGB lighting with effects",
            "Anti-ghosting keys",
            "USB-C connectivity",
            "Durable aluminum frame"
        ],
        inStock: true,
        badge: "Sale"
    },
    {
        id: 4,
        name: "Designer Leather Handbag",
        category: "fashion",
        price: 1000,
        originalPrice: 2500,
        rating: 4.6,
        reviews: 180,
        image: "https://m.media-amazon.com/images/I/71sfFUN7orL._AC_SX679_.jpg",
        images: [
            "https://m.media-amazon.com/images/I/71sfFUN7orL._AC_SX679_.jpg",
            "https://m.media-amazon.com/images/I/415iZFOAQkS._AC_.jpg",
            "https://m.media-amazon.com/images/I/71ru2+icrlL._AC_SX679_.jpg"
        ],
        description: "Elegant leather handbag with multiple compartments and timeless design.",
        features: [
            "Genuine leather material",
            "Adjustable shoulder strap",
            "Interior pockets",
            "Magnetic closure",
            "Water-resistant coating"
        ],
        inStock: true,
        badge: "New"
    },
    {
        id: 5,
        name: "Modern Floor Lamp",
        category: "home",
        price: 1287,
        originalPrice: 3900,
        rating: 4.4,
        reviews: 95,
        image: "https://m.media-amazon.com/images/I/61Co1Z-XZ8L._SL1500_.jpg",
        images: [
            "https://m.media-amazon.com/images/I/61Co1Z-XZ8L._SL1500_.jpg",
            "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=500",
            "https://images.unsplash.com/photo-1540932239986-30128078f3c5?w=500"
        ],
        description: "Contemporary floor lamp with adjustable height and warm LED lighting.",
        features: [
            "Adjustable height up to 6ft",
            "Energy-efficient LED bulb",
            "Touch dimmer control",
            "Stable metal base",
            "Modern minimalist design"
        ],
        inStock: true,
        badge: null
    },
    {
        id: 6,
        name: "Yoga Resistance Bands Set",
        category: "sports",
        price: 400,
        originalPrice: 800,
        rating: 4.5,
        reviews: 210,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS9dtvEOSrnoOH8FBJ8tTZpfnRL2I-KvFO8DA&s",
        images: [
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS9dtvEOSrnoOH8FBJ8tTZpfnRL2I-KvFO8DA&s",
            "https://5.imimg.com/data5/GLADMIN/Default/2023/5/312284587/DI/BS/YS/2457433/pull-up-resistance-bands.jpg",
            "https://www.fitnessconcept.com.my/media/wysiwyg/workout-chart.jpg"
        ],
        description: "Complete set of resistance bands for strength training and yoga exercises.",
        features: [
            "5 resistance levels",
            "Latex-free material",
            "Includes door anchor",
            "Portable carrying bag",
            "Exercise guide included"
        ],
        inStock: true,
        badge: "Popular"
    },
    {
        id: 7,
        name: "Luxury Perfume Set",
        category: "beauty",
        price: 925,
        originalPrice: 1200,
        rating: 4.8,
        reviews: 150,
        image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=500",
        images: [
            "https://images.unsplash.com/photo-1541643600914-78b084683601?w=500",
            "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=500",
            "https://images.unsplash.com/photo-1563170351-be82bc888aa4?w=500"
        ],
        description: "Exclusive perfume set with floral and oriental scents for everyday elegance.",
        features: [
            "3 signature fragrances",
            "Long-lasting formula",
            "Elegant packaging",
            "Suitable for all skin types",
            "Travel-friendly sizes"
        ],
        inStock: true,
        badge: "Sale"
    },

    {
        id: 8,
        name: "Nike Air Zoom Pegasus 38",
        category: "fashion",
        price: 11200,
        originalPrice: 12999,
        rating: 4.6,
        reviews: 340,
        image: "https://m.media-amazon.com/images/I/81Xtywhb0dL._SX625_.jpg",
        images: [
            "https://m.media-amazon.com/images/I/81Xtywhb0dL._SX625_.jpg",
            "https://m.media-amazon.com/images/I/816TuOWGbDL._SY695_.jpg"
        ],
        description: "High performance running shoes with responsive cushioning and sleek design.",
        features: [
            "Breathable mesh upper",
            "Responsive foam midsole",
            "Rubber outsole for traction",
            "Available in multiple sizes",
            "Lightweight design"
        ],
        inStock: true,
        badge: "New"
    },
    {
        id: 9,
        name: "Berserk Deluxe Volume 1",
        category: "Books",
        price: 2599,
        originalPrice: 12999,
        rating: 4.6,
        reviews: 340,
        image: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcScUfkS5DWlYua9pmqPgqpOzP1G1eb1QW-jZKdZZAaMqLtwmyinmIBDYnu6qn8fNmhlEci20blgAtGZrr1pQIVLglNb-t6OjRq-v8AlE9A-sbJn7YdUeNgDFDU",
        images: [
            "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcScUfkS5DWlYua9pmqPgqpOzP1G1eb1QW-jZKdZZAaMqLtwmyinmIBDYnu6qn8fNmhlEci20blgAtGZrr1pQIVLglNb-t6OjRq-v8AlE9A-sbJn7YdUeNgDFDU",
            "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcQOey3FOydf2_2klPdlk2FOxFVHA7bbDfZxxjY32wx_ukZhztmM5BZ3uh1psNjYwC9IR5T1aomUwKjQYJ3DkyiguTfMdtaqXHgTek9bVUg"
        ],
        description: "Beserk Manga Deluxe Edition is a rare berserk Manga series.",
        features: [
            "Berserk is a dark fantasy manga series created by Kentaro Miura, first published in 1988. The story follows Guts, a tragic antihero known as the Black Swordsman, who battles his way through a brutal and unforgiving world filled with demons, knights, and moral complexities."
        ],
        inStock: true,
        badge: "New"
    },
    // ================= ELECTRONICS =================
{
    id: 10,
    name: "Apple iPhone 15 (128GB)",
    category: "electronics",
    price: 79999,
    originalPrice: 89999,
    rating: 4.8,
    reviews: 1250,
    image: "https://m.media-amazon.com/images/I/317Qba-nyrL._SX342_SY445_QL70_FMwebp_.jpg",
    images: [
        "https://m.media-amazon.com/images/I/317Qba-nyrL._SX342_SY445_QL70_FMwebp_.jpg",
        "https://m.media-amazon.com/images/I/81pgJQgd4wL._SX679_.jpg",
        "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500"
    ],
    description: "Latest iPhone 15 with powerful A16 chip and dynamic island.",
    features: [
        "6.1-inch Super Retina XDR display",
        "48MP main camera",
        "A16 Bionic chip"
    ],
    inStock: true,
    badge: "Hot"
},

{
    id: 11,
    name: "Samsung 55\" 4K Smart TV",
    category: "electronics",
    price: 45999,
    originalPrice: 59999,
    rating: 4.6,
    reviews: 860,
    image: "https://m.media-amazon.com/images/I/41Mw2OWmjoL._SX300_SY300_QL70_FMwebp_.jpg",
    images: [
        "https://m.media-amazon.com/images/I/41Mw2OWmjoL._SX300_SY300_QL70_FMwebp_.jpg",
        "https://m.media-amazon.com/images/I/814aemdxFaL._SX466_.jpg"
    ],
    description: "Ultra HD 4K Smart TV with vibrant colors and streaming apps.",
    features: [
        "4K UHD Resolution",
        "HDR10+ Support",
        "Built-in Netflix & YouTube"
    ],
    inStock: true,
    badge: "Sale"
},

// ================= FASHION =================
{
    id: 12,
    name: "Men's Casual Denim Jacket",
    category: "fashion",
    price: 1999,
    originalPrice: 3499,
    rating: 4.3,
    reviews: 410,
    image: "https://m.media-amazon.com/images/I/619xMvtqClL._SY741_.jpg",
    images: [
        "https://m.media-amazon.com/images/I/619xMvtqClL._SY741_.jpg",
        "https://m.media-amazon.com/images/I/81IWea1qhjL._SY741_.jpg"
    ],
    description: "Stylish slim-fit denim jacket for everyday wear.",
    features: [
        "100% Cotton",
        "Comfort fit",
        "Machine washable"
    ],
    inStock: true,
    badge: "Trending"
},

{
    id: 13,
    name: "Women's Handbag (Leather)",
    category: "fashion",
    price: 2499,
    originalPrice: 3999,
    rating: 4.5,
    reviews: 620,
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500",
    images: [
        "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500"
    ],
    description: "Premium leather handbag with spacious compartments.",
    features: [
        "Genuine leather",
        "Adjustable strap",
        "Multiple pockets"
    ],
    inStock: true,
    badge: "New"
},

// ================= HOME =================
{
    id: 14,
    name: "Modern Table Lamp",
    category: "home",
    price: 1499,
    originalPrice: 2499,
    rating: 4.4,
    reviews: 200,
    image: "https://m.media-amazon.com/images/I/71xomxwBxNL._SX385_.jpg",
    images: [
        "https://m.media-amazon.com/images/I/71xomxwBxNL._SX385_.jpg"
    ],
    description: "Minimalist table lamp for bedroom and living room.",
    features: [
        "Energy efficient LED",
        "Modern design",
        "Durable material"
    ],
    inStock: true,
    badge: "Sale"
},

// ================= SPORTS =================
{
    id: 15,
    name: "Cricket Bat (English Willow)",
    category: "sports",
    price: 5999,
    originalPrice: 7999,
    rating: 4.7,
    reviews: 540,
    image: "https://m.media-amazon.com/images/I/417rkeK4KiL._SY300_SX300_QL70_FMwebp_.jpg",
    images: [
        "https://m.media-amazon.com/images/I/417rkeK4KiL._SY300_SX300_QL70_FMwebp_.jpg"
    ],
    description: "Professional English Willow cricket bat.",
    features: [
        "Lightweight",
        "Premium wood",
        "Comfort grip handle"
    ],
    inStock: true,
    badge: "Best Seller"
},

// ================= BEAUTY =================
{
    id: 16,
    name: "Lakme 9 to 5 Primer + Matte Foundation",
    category: "beauty",
    price: 499,
    originalPrice: 650,
    rating: 4.5,
    reviews: 980,
    image: "https://m.media-amazon.com/images/I/411-mgt0-LL._SY300_SX300_QL70_FMwebp_.jpg",
    images: [
        "https://m.media-amazon.com/images/I/411-mgt0-LL._SY300_SX300_QL70_FMwebp_.jpg"
    ],
    description: "Long-lasting matte finish foundation with primer.",
    features: [
        "SPF 20",
        "Oil-free formula",
        "12-hour stay"
    ],
    inStock: true,
    badge: "Popular"
},

// ================= BOOKS =================
{
    id: 17,
    name: "Rich Dad Poor Dad",
    category: "books",
    price: 399,
    originalPrice: 599,
    rating: 4.6,
    reviews: 1500,
    image: "https://m.media-amazon.com/images/I/71HJj3XmheL._SY425_.jpg",
    images: [
        "https://m.media-amazon.com/images/I/71HJj3XmheL._SY425_.jpg"
    ],
    description: "Personal finance book by Robert Kiyosaki.",
    features: [
        "Financial education",
        "Investment mindset",
        "Best-selling book"
    ],
    inStock: true,
    badge: "Best Seller"
},
{
    id: 18,
    name: "Noise Smart Watch Pro",
    category: "electronics",
    price: 3499,
    originalPrice: 5999,
    rating: 4.4,
    reviews: 720,
    image: "https://m.media-amazon.com/images/I/41G6CScpXHL._SY300_SX300_QL70_FMwebp_.jpg",
    images: [
        "https://m.media-amazon.com/images/I/41G6CScpXHL._SY300_SX300_QL70_FMwebp_.jpgs"
    ],
    description: "Advanced smartwatch with fitness tracking features.",
    features: [
        "Heart rate monitor",
        "1.8\" HD display",
        "7 days battery backup"
    ],
    inStock: true,
    badge: "Trending"
},

{
    id: 19,
    name: "Sony Wireless Headphones",
    category: "electronics",
    price: 8999,
    originalPrice: 12999,
    rating: 4.7,
    reviews: 940,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
    images: [
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
    ],
    description: "Premium over-ear wireless headphones.",
    features: [
        "Noise cancellation",
        "30-hour battery",
        "Deep bass sound"
    ],
    inStock: true,
    badge: "Best Seller"
},
{
    id: 20,
    name: "Men's Running Shoes",
    category: "fashion",
    price: 2299,
    originalPrice: 3999,
    rating: 4.5,
    reviews: 530,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500",
    images: [
        "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
    ],
    description: "Lightweight breathable running shoes.",
    features: [
        "Comfort sole",
        "Sweat resistant",
        "Durable grip"
    ],
    inStock: true,
    badge: "Hot"
},

{
    id: 21,
    name: "Women's Floral Kurti",
    category: "fashion",
    price: 1199,
    originalPrice: 1999,
    rating: 4.3,
    reviews: 410,
    image: "https://m.media-amazon.com/images/I/51hVXRYSMSL._SY741_.jpg",
    images: [
        "https://m.media-amazon.com/images/I/51hVXRYSMSL._SY741_.jpg",
        "https://m.media-amazon.com/images/I/611Ov2MJxvL._SY741_.jpg"
    ],
    description: "Comfortable cotton floral kurti.",
    features: [
        "100% Cotton",
        "Traditional design",
        "Soft fabric"
    ],
    inStock: true,
    badge: "New"
},
{
    id: 22,
    name: "Wall Clock Modern Design",
    category: "home",
    price: 999,
    originalPrice: 1799,
    rating: 4.2,
    reviews: 190,
    image: "https://m.media-amazon.com/images/I/31xjoU648zL._SY300_SX300_QL70_FMwebp_.jpg",
    images: [
        "https://m.media-amazon.com/images/I/31xjoU648zL._SY300_SX300_QL70_FMwebp_.jpg",
        "https://m.media-amazon.com/images/I/61MinFIubJL._SY879_.jpg",
        "https://m.media-amazon.com/images/I/51iTQnsJi4L._SY879_.jpg"
    ],
    description: "Stylish modern wall clock.",
    features: [
        "Silent movement",
        "Battery operated",
        "Premium finish"
    ],
    inStock: true,
    badge: "Sale"
},

{
    id: 23,
    name: "Wooden Study Table",
    category: "home",
    price: 5999,
    originalPrice: 8999,
    rating: 4.6,
    reviews: 310,
    image: "https://m.media-amazon.com/images/I/51WHRf8I7YL._SY300_SX300_QL70_FMwebp_.jpg",
    images: [
        "https://m.media-amazon.com/images/I/51WHRf8I7YL._SY300_SX300_QL70_FMwebp_.jpg",
        "https://m.media-amazon.com/images/I/513xlqXLPwL._SY879_.jpg"
    ],
    description: "Spacious wooden study table for home office.",
    features: [
        "Solid wood",
        "Spacious drawers",
        "Modern look"
    ],
    inStock: true,
    badge: "Best Seller"
},
{
    id: 24,
    name: "Football (Size 5)",
    category: "sports",
    price: 899,
    originalPrice: 1299,
    rating: 4.4,
    reviews: 275,
    image: "https://m.media-amazon.com/images/I/41wxs9TFaGL._SY300_SX300_QL70_FMwebp_.jpg",
    images: [
        "https://m.media-amazon.com/images/I/41wxs9TFaGL._SY300_SX300_QL70_FMwebp_.jpg",
        "https://images.unsplash.com/photo-1517927033932-b3d18e61fb3a?w=500"
    ],
    description: "Professional quality football.",
    features: [
        "Durable material",
        "Water resistant",
        "Perfect for outdoor play"
    ],
    inStock: true,
    badge: "Popular"
},

{
    id: 25,
    name: "Yoga Mat Premium",
    category: "sports",
    price: 699,
    originalPrice: 1199,
    rating: 4.5,
    reviews: 350,
    image: "https://images.unsplash.com/photo-1599447421416-3414500d18a5?w=500",
    images: [
        "https://images.unsplash.com/photo-1599447421416-3414500d18a5?w=500"
    ],
    description: "Non-slip yoga mat for exercise and meditation.",
    features: [
        "Eco-friendly",
        "Anti-skid",
        "Lightweight"
    ],
    inStock: true,
    badge: "Hot"
},
{
    id: 26,
    name: "Maybelline Mascara",
    category: "beauty",
    price: 399,
    originalPrice: 599,
    rating: 4.6,
    reviews: 840,
    image: "https://m.media-amazon.com/images/I/51PQhsaEcLL._SX466_.jpg",
    images: [
        "https://m.media-amazon.com/images/I/51PQhsaEcLL._SX466_.jpg"
    ],
    description: "Volumizing waterproof mascara.",
    features: [
        "Waterproof",
        "Long-lasting",
        "Easy to apply"
    ],
    inStock: true,
    badge: "Best Seller"
},

{
    id: 27,
    name: "Vitamin C Face Serum",
    category: "beauty",
    price: 599,
    originalPrice: 999,
    rating: 4.5,
    reviews: 620,
    image: "https://m.media-amazon.com/images/I/31eaaiu67lL._SY300_SX300_QL70_FMwebp_.jpg",
    images: [
        "https://m.media-amazon.com/images/I/31eaaiu67lL._SY300_SX300_QL70_FMwebp_.jpg",
        "https://m.media-amazon.com/images/I/51JtSQ5VCXL._SL1080_.jpg"
    ],
    description: "Brightening Vitamin C serum for glowing skin.",
    features: [
        "Dermatologically tested",
        "Suitable for all skin types",
        "Paraben free"
    ],
    inStock: true,
    badge: "Trending"
},
{
    id: 28,
    name: "Atomic Habits",
    category: "books",
    price: 499,
    originalPrice: 799,
    rating: 4.8,
    reviews: 2000,
    image: "https://m.media-amazon.com/images/I/817HaeblezL._SY466_.jpg",
    images: [
        "https://m.media-amazon.com/images/I/817HaeblezL._SY466_.jpg"
    ],
    description: "Self-improvement book by James Clear.",
    features: [
        "Habit building strategies",
        "Science-based techniques",
        "Best selling book"
    ],
    inStock: true,
    badge: "Best Seller"
},

{
    id: 29,
    name: "The Alchemist",
    category: "books",
    price: 299,
    originalPrice: 499,
    rating: 4.7,
    reviews: 1800,
    image: "https://m.media-amazon.com/images/I/617lxveUjYL._SL1500_.jpg",
    images: [
        "https://m.media-amazon.com/images/I/617lxveUjYL._SL1500_.jpg"
    ],
    description: "Inspirational novel by Paulo Coelho.",
    features: [
        "Fiction",
        "Motivational story",
        "Worldwide bestseller"
    ],
    inStock: true,
    badge: "Popular"
}


 
    // Continue adding products 28-57 similarly
];

// Helper Functions
function getAllProducts() {
    return products;
}

function getProductById(id) {
    return products.find(product => product.id === parseInt(id));
}

function getProductsByCategory(category) {
    if (!category || category === 'all') return products;
    return products.filter(p => p.category === category);
}

function getFeaturedProducts() {
    return products.slice(0, 6);
}

function getRelatedProducts(productId, category) {
    const related = products.filter(p => p.category === category && p.id !== parseInt(productId));
    return related.sort(() => 0.5 - Math.random()).slice(0, 4);
}
