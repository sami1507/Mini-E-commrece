const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('../models/Product');

dotenv.config();

const sampleProducts = [
  {
    name: 'Wireless Bluetooth Headphones',
    description: 'Premium noise-cancelling headphones with 30-hour battery life. Crystal clear sound quality and comfortable design for all-day wear.',
    price: 79.99,
    originalPrice: 129.99,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500',
    stock: 45,
    rating: 4.5,
    numReviews: 128,
    featured: true,
    tags: ['wireless', 'audio', 'bluetooth']
  },
  {
    name: 'Smart Watch Pro',
    description: 'Advanced fitness tracking, heart rate monitoring, and smartphone notifications. Water-resistant with 7-day battery life.',
    price: 199.99,
    originalPrice: 299.99,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500',
    stock: 32,
    rating: 4.7,
    numReviews: 89,
    featured: true,
    tags: ['smartwatch', 'fitness', 'wearable']
  },
  {
    name: 'Organic Cotton T-Shirt',
    description: 'Soft, breathable 100% organic cotton t-shirt. Available in multiple colors. Perfect for everyday wear.',
    price: 24.99,
    originalPrice: 34.99,
    category: 'Clothing',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500',
    stock: 120,
    rating: 4.3,
    numReviews: 256,
    featured: false,
    tags: ['organic', 'cotton', 'casual']
  },
  {
    name: 'Modern Coffee Maker',
    description: 'Programmable coffee maker with thermal carafe. Brews perfect coffee every time with auto-shutoff feature.',
    price: 89.99,
    category: 'Home & Garden',
    image: 'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=500',
    stock: 28,
    rating: 4.6,
    numReviews: 74,
    featured: false,
    tags: ['coffee', 'kitchen', 'appliance']
  },
  {
    name: 'Yoga Mat Premium',
    description: 'Extra thick non-slip yoga mat with carrying strap. Eco-friendly material, perfect for all types of yoga and exercises.',
    price: 34.99,
    originalPrice: 49.99,
    category: 'Sports',
    image: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=500',
    stock: 67,
    rating: 4.8,
    numReviews: 142,
    featured: true,
    tags: ['yoga', 'fitness', 'exercise']
  },
  {
    name: 'The Art of Programming',
    description: 'Comprehensive guide to modern programming practices. Perfect for beginners and intermediate developers.',
    price: 39.99,
    category: 'Books',
    image: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=500',
    stock: 95,
    rating: 4.9,
    numReviews: 203,
    featured: false,
    tags: ['programming', 'education', 'technology']
  },
  {
    name: 'Portable Bluetooth Speaker',
    description: 'Waterproof portable speaker with 360° sound. 12-hour battery life and built-in microphone for calls.',
    price: 49.99,
    originalPrice: 79.99,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500',
    stock: 54,
    rating: 4.4,
    numReviews: 167,
    featured: true,
    tags: ['speaker', 'bluetooth', 'portable']
  },
  {
    name: 'Designer Sunglasses',
    description: 'UV400 protection polarized sunglasses. Stylish design with durable frame and scratch-resistant lenses.',
    price: 59.99,
    originalPrice: 99.99,
    category: 'Clothing',
    image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500',
    stock: 41,
    rating: 4.2,
    numReviews: 88,
    featured: false,
    tags: ['sunglasses', 'fashion', 'accessories']
  },
  {
    name: 'LED Desk Lamp',
    description: 'Adjustable LED desk lamp with touch control and USB charging port. Energy-efficient with multiple brightness levels.',
    price: 29.99,
    category: 'Home & Garden',
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500',
    stock: 73,
    rating: 4.5,
    numReviews: 112,
    featured: false,
    tags: ['lamp', 'led', 'desk']
  },
  {
    name: 'Stainless Steel Water Bottle',
    description: 'Insulated water bottle keeps drinks cold for 24 hours or hot for 12 hours. BPA-free and leak-proof design.',
    price: 19.99,
    originalPrice: 29.99,
    category: 'Sports',
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500',
    stock: 156,
    rating: 4.7,
    numReviews: 298,
    featured: true,
    tags: ['bottle', 'hydration', 'insulated']
  },
  {
    name: 'Wireless Gaming Mouse',
    description: 'High-precision gaming mouse with customizable RGB lighting. 16000 DPI sensor and programmable buttons.',
    price: 69.99,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500',
    stock: 38,
    rating: 4.6,
    numReviews: 156,
    featured: false,
    tags: ['gaming', 'mouse', 'wireless']
  },
  {
    name: 'Aromatherapy Diffuser',
    description: 'Ultrasonic essential oil diffuser with LED lights. Quiet operation and auto-shutoff for safety.',
    price: 24.99,
    category: 'Home & Garden',
    image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=500',
    stock: 89,
    rating: 4.4,
    numReviews: 134,
    featured: false,
    tags: ['aromatherapy', 'diffuser', 'wellness']
  }
];

const seedProducts = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ MongoDB Connected');

    // Clear existing products
    await Product.deleteMany();
    console.log('🗑️  Cleared existing products');

    // Insert sample products
    await Product.insertMany(sampleProducts);
    console.log('✅ Sample products added successfully');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
};

seedProducts();
