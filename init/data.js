const sampleListings = [
  {
    title: "Organic Cotton T-Shirt",
    description: "Soft, breathable T-shirt made from 100% organic cotton.",
    image: {
      url: "https://i.pinimg.com/originals/a1/84/8a/a1848ac059d6c29c27712bf31bb0c1f3.jpg",
      filename: "tshirt.jpg"
    },
    price: 200,
    category: "clothing"
  },
  {
    title: "Recycled Denim Jeans",
    description: "Stylish jeans made from post-consumer recycled denim.",
    image: {
      url: "https://img.freepik.com/free-photo/blue-jeans-fabric-details_150588-32.jpg",
      filename: "jeans.jpg"
    },
    price: 300,
    category: "clothing"
  },
  {
    title: "Bamboo Cutting Board",
    description: "Eco-friendly and durable cutting board made from bamboo.",
    image: {
      url: "https://th.bing.com/th/id/OIP.B5Kh2lLCJ3dv9RA1sRC9XgHaEy?w=278&h=180&c=7&r=0&o=5&dpr=1.3&pid=1.7",
      filename: "cuttingboard.jpg"
    },
    price: 100,
    category: "home"
  },
  {
    title: "Upcycled Wooden Stool",
    description: "Handcrafted stool from reclaimed wood.",
    image: {
      url: "https://ii2.pepperfry.com/media/catalog/product/h/a/1100x1210/harrington-sheesham-wood-bar-stool-in-rustic-teak-finish-by-woodsworth-harrington-sheesham-wood-bar--3y6s9l.jpg",
      filename: "stool.jpg"
    },
    price: 100,
    category: "home"
  },
  {
    title: "Bamboo Toothbrush",
    description: "Biodegradable toothbrush with soft bristles.",
    image: {
      url: "https://aparnasherbal.in/wp-content/uploads/2024/11/Bamboo-tooth-brush1.webp",
      filename: "toothbrush.jpg"
    },
    price: 50,
    category: "care"
  },
  {
    title: "Shampoo Bar - Citrus",
    description: "Zero-waste shampoo bar with refreshing citrus scent.",
    image: {
      url: "https://thumbs.dreamstime.com/b/indian-ayurvedic-soap-handmade-herbs-103338560.jpg",
      filename: "shampoobar.jpg"
    },
    price: 100,
    category: "care"
  },
  {
    title: "Reusable Water Bottle",
    description: "Stainless steel bottle that keeps drinks cold for 24 hours.",
    image: {
      url: "https://naturalbabymama.com/wp-content/uploads/2021/05/Stainless-Steel-Water-Bottles.jpg",
      filename: "waterbottle.jpg"
    },
    price: 120,
    category: "home"
  },
  {
    title: "Beeswax Food Wraps",
    description: "Set of 3 reusable food wraps to replace plastic wrap.",
    image: {
      url: "https://greenstingertrading.com/cdn/shop/products/51_iJ_PGFKL.jpg?v=1594245404&width=1100",
      filename: "beeswaxwraps.jpg"
    },
    price: 15,
    category: "food"
  },
  {
    title: "Natural Lip Balm",
    description: "Moisturizing lip balm with shea butter and essential oils.",
    image: {
      url: "https://theayurvedaexperience.com/cdn/shop/products/iyulips-100-natural-ayurvedic-lip-balms-lip-balm-iyura-857262_1200x.jpg?v=1669133078",
      filename: "lipbalm.jpg"
    },
    price: 50,
    category: "beauty"
  },
  {
    title: "Vegan Face Moisturizer",
    description: "Plant-based, cruelty-free daily face cream.",
    image: {
      url: "https://tse3.mm.bing.net/th/id/OIP.U11oVQldi9xWdzOY5a7sVAHaHr?rs=1&pid=ImgDetMain&o=7&rm=3",
      filename: "moisturizer.jpg"
    },
    price: 30,
    category: "beauty"
  },
  {
    title: "Organic Baby Onesie",
    description: "GOTS-certified cotton onesie for newborns.",
    image: {
      url: "https://cdn.shopify.com/s/files/1/2382/7111/products/illhavethebreastplease3_2048x2048.jpg?v=1572972519",
      filename: "onesie.jpg"
    },
    price: 12,
    category: "Baby"
  },
  {
    title: "Wooden Baby Teether",
    description: "Handmade teether made from untreated maple wood.",
    image: {
      url: "https://th.bing.com/th/id/OIP.hTXfK5qKNeVYVJLfILNWhAHaHa?w=189&h=189&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3",
      filename: "teether.jpg"
    },
    price: 10,
    category: "Baby"
  },
  {
    title: "Recycled Paper Notebook",
    description: "Notebook made from 100% post-consumer recycled paper.",
    image: {
      url: "https://img.freepik.com/premium-photo/notebook-table_640852-1695.jpg",
      filename: "notebook.jpg"
    },
    price: 8,
    category: "office"
  },
  {
    title: "Plant-Based Ink Pen Set",
    description: "Eco-friendly pens made from biodegradable materials.",
    image: {
      url: "https://tse2.mm.bing.net/th/id/OIP.-WThfn9aSgHUeMdi6PlMEAHaHa?rs=1&pid=ImgDetMain&o=7&rm=3",
      filename: "penset.jpg"
    },
    price: 6,
    category: "office"
  },
  {
    title: "Solar Phone Charger",
    description: "Portable solar-powered charger for your devices.",
    image: {
      url: "https://tse3.mm.bing.net/th/id/OIP.fDWuBQdZhJ9OUBPJyowMygHaHa?rs=1&pid=ImgDetMain&o=7&rm=3",
      filename: "solarcharger.jpg"
    },
    price: 35,
    category: "tech"
  },
  {
    title: "Recycled Plastic Phone Case",
    description: "Durable phone case made from ocean plastic.",
    image: {
      url: "https://tse2.mm.bing.net/th/id/OIP.vtwlk-Bsgb72emgDLgKp7AHaFs?rs=1&pid=ImgDetMain&o=7&rm=3",
      filename: "phonecase.jpg"
    },
    price: 20,
    category: "tech"
  },
  {
    title: "Organic Trail Mix",
    description: "Healthy snack mix with nuts, seeds, and dried fruit.",
    image: {
      url: "https://nuts.com/images/auto/510x340/assets/3b9f9bb2f52c7277.jpg",
      filename: "trailmix.jpg"
    },
    price: 7,
    category: "food"
  },
  {
    title: "Fair-Trade Coffee Beans",
    description: "Sustainably sourced, medium roast Arabica beans.",
    image: {
      url: "https://th.bing.com/th/id/OIP.UgFHtbwt1bvtQrxZjawzIwHaE7?w=224&h=180&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3",
      filename: "coffee.jpg"
    },
    price: 14,
    category: "food"
  },
  {
    title: "Herb Garden Starter Kit",
    description: "Grow your own basil, mint, and parsley at home.",
    image: {
      url: "https://images-na.ssl-images-amazon.com/images/I/81J%2Ba63Z9uL.jpg",
      filename: "herbgarden.jpg"
    },
    price: 25,
    category: "garden"
  },
  {
    title: "Compost Bin - Countertop",
    description: "Odor-free compost bin for kitchen food scraps.",
    image: {
      url: "https://images-na.ssl-images-amazon.com/images/I/41tC3bk9%2BMS.jpg",
      filename: "compostbin.jpg"
    },
    price: 30,
    category: "garden"
  },
  {
    title: "Linen Summer Dress",
    description: "Breathable and stylish dress made from natural linen.",
    image: {
      url: "https://i.pinimg.com/originals/5f/f4/2b/5ff42b5fb21c5dbd8dae1a0a5b0da5bb.jpg",
      filename: "linendress.jpg"
    },
    price: 50,
    category: "clothing"
  },
  {
    title: "Recycled Glass Vase",
    description: "Hand-blown vase made from 100% recycled glass.",
    image: {
      url: "https://th.bing.com/th/id/OIP.YJg4wt08PkR3Ad-9oahQJgHaE7?w=291&h=194&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3",
      filename: "glassvase.jpg"
    },
    price: 28,
    category: "home"
  },
  {
    title: "Natural Deodorant Stick",
    description: "Aluminum-free deodorant with lavender scent.",
    image: {
      url: "https://www.redbudsuds.com/cdn/shop/products/ZWM1_grande.png?v=1679139183",
      filename: "deodorant.jpg"
    },
    price: 10,
    category: "care"
  },
  {
    title: "Reusable Grocery Bags",
    description: "Set of 5 foldable, washable grocery bags.",
    image: {
      url: "https://trashbackwards.com/wp-content/uploads/2021/03/Multi-Pocket-Canvas-Grocery-Tote.jpg",
      filename: "grocerybags.jpg"
    },
    price: 16,
    category: "home"
  },
  {
    title: "Natural Mascara",
    description: "Lengthening mascara made with organic ingredients.",
    image: {
      url: "https://th.bing.com/th/id/OIP.1fMGHrh1VN3-ci_PLBm2xAHaHF?w=195&h=187&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3",
      filename: "mascara.jpg"
    },
    price: 18,
    category: "beauty"
  }
];


module.exports = { data: sampleListings };