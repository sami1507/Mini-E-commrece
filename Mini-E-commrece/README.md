# 🛍️ ShopHub - Mini e-Commerce Platform (2026)

A modern, full-stack e-commerce platform built with **React** and **Node.js** featuring authentication, product management, and a beautiful shopping cart experience.

![Tech Stack](https://img.shields.io/badge/React-18.2-blue)
![Node.js](https://img.shields.io/badge/Node.js-Express-green)
![MongoDB](https://img.shields.io/badge/MongoDB-Database-brightgreen)
![JWT](https://img.shields.io/badge/Auth-JWT-orange)

## ✨ Features

### 🎨 Beautiful Modern UI
- **Premium Design System** with gradient colors and smooth animations
- **Responsive Layout** - Works perfectly on desktop, tablet, and mobile
- **Glass Morphism Effects** - Frosted glass cards and modern aesthetics
- **Smooth Transitions** - 60 FPS animations with cubic-bezier easing
- **Dark Mode Ready** - Clean, accessible color palette

### 🔐 Authentication & Security
- **JWT-based Authentication** - Secure token-based auth
- **Password Hashing** - bcryptjs encryption
- **Protected Routes** - Middleware-based route protection
- **User Profiles** - Account initials in the navigation bar
- **Role-based Access** - Admin and user roles

### 🛒 Shopping Experience
- **Product Catalog** - Browse 500+ products across 9 categories
- **Advanced Filtering** - Filter by category, price, rating, featured
- **Smart Search** - Real-time product search
- **Shopping Cart** - Add, remove, update quantities
- **Persistent Cart** - LocalStorage cart persistence
- **Checkout Flow** - Authenticated order recording with stock checks and retry protection

### 📦 Product Management
- **CRUD Operations** - Full product management (Admin)
- **Image Support** - Product images with Unsplash integration
- **Stock Management** - Real-time inventory tracking
- **Ratings & Reviews** - 5-star rating system
- **Discount System** - Original price vs sale price
- **Categories** - 9 product categories

### 🚀 Performance
- **Fast API** - Optimized Express.js backend
- **Pagination** - Efficient data loading
- **Caching** - Smart data caching strategies
- **Lazy Loading** - Component-level code splitting
- **Optimized Images** - Fast image loading

## 🏗️ Tech Stack

### Frontend
- **React 18.2** - Modern UI library
- **React Router 6** - Client-side routing
- **Axios** - HTTP client
- **React Icons** - Beautiful icon library
- **React Toastify** - Toast notifications
- **CSS3** - Custom styling with CSS variables

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - ODM for MongoDB
- **JWT** - JSON Web Tokens
- **bcryptjs** - Password hashing
- **CORS** - Cross-origin resource sharing

## 📁 Project Structure

```
windsurf-project-8/
├── backend/
│   ├── config/
│   │   └── db.js                 # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js     # Auth logic
│   │   └── productController.js  # Product logic
│   ├── middleware/
│   │   └── auth.js               # JWT middleware
│   ├── models/
│   │   ├── User.js               # User schema
│   │   └── Product.js            # Product schema
│   ├── routes/
│   │   ├── auth.js               # Auth routes
│   │   └── products.js           # Product routes
│   ├── seeders/
│   │   └── products.js           # Sample data
│   ├── .env                      # Environment variables
│   ├── server.js                 # Express server
│   └── package.json
│
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.js         # Navigation bar
│   │   │   ├── Navbar.css
│   │   │   ├── ProductCard.js    # Product card
│   │   │   └── ProductCard.css
│   │   ├── context/
│   │   │   ├── AuthContext.js    # Auth state
│   │   │   └── CartContext.js    # Cart state
│   │   ├── pages/
│   │   │   ├── Home.js           # Landing page
│   │   │   ├── Home.css
│   │   │   ├── Products.js       # Product listing
│   │   │   ├── Products.css
│   │   │   ├── Login.js          # Login page
│   │   │   ├── Register.js       # Signup page
│   │   │   ├── Auth.css
│   │   │   ├── Cart.js           # Shopping cart
│   │   │   └── Cart.css
│   │   ├── App.js                # Main app
│   │   ├── index.js              # Entry point
│   │   └── index.css             # Global styles
│   └── package.json
│
└── README.md
```

## 🚀 Quick Start

### Prerequisites
- **Node.js** (v16 or higher)
- **MongoDB replica set** with transaction support
- **npm** or **yarn**

### 1️⃣ Clone & Install

```bash
# Clone the repository
cd Mini-E-commrece

# Install backend dependencies
cd backend
npm ci

# Install frontend dependencies
cd ../frontend
npm ci
```

### 2️⃣ Configure Environment

Create `backend/.env` file locally and set a unique random JWT signing secret:
```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/ecommerce?replicaSet=rs0
JWT_SECRET=
NODE_ENV=development
```

### 3️⃣ Start MongoDB

```bash
# On an empty local development database only
mongod --replSet rs0 --bind_ip 127.0.0.1
# In another terminal, once per new local replica set
mongosh --eval "rs.initiate()"
```

### Checkout verification and rollback

Use Node 24 and the two committed lock files. Set `REACT_APP_API_URL` to the backend origin before building the frontend with `npm run build`. In production set `FRONTEND_ORIGIN` to the exact HTTPS storefront origin and use `NODE_ENV=production`. Keep secrets in the backend only.

- Run `node --test tests/orders.test.js` in backend with `TEST_MONGODB_URI` set to `mongodb://127.0.0.1:27017/shoptest?directConnection=true` on a disposable replica set. The test creates fixtures and exercises conflicting buyers, retries, stale prices and receipt ownership.
- Before rollout, back up the database, check existing product prices have cent precision and stock is in whole units. On a staging copy start the API and verify the unique compound index on `orders` for `owner` and `key` before allowing writes. No existing products are rewritten at startup.
- Register a test buyer, refresh a filled cart and submit. Verify one order via authenticated `GET /api/orders`, one stock decrement and the correct total including 10% tax. Replaying the same key and body must return the same receipt. A conflict must leave the cart intact. No funds are collected.
- To roll back, suspend checkout, keep orders and stock together, restore the last verified application builds and reconcile receipts before reopening. Never enable the earlier simulated checkout. Restore a backup to an isolated database first if reconciliation is required.

### 4️⃣ Seed Database (Optional, empty test databases only)

```bash
# From backend directory
cd backend
node seeders/products.js
```

This will add 12 sample products to your database.

### 5️⃣ Run the Application

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
# Server runs on http://localhost:5000
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
# App runs on http://localhost:3000
```

### 6️⃣ Open in Browser

Navigate to **http://localhost:3000**

## 🎯 Usage Guide

### For Users

1. **Browse Products**
   - Visit homepage to see featured products
   - Click "Products" to see full catalog
   - Use filters to find specific items

2. **Create Account**
   - Click "Sign Up" in navbar
   - Fill in name, email, password
   - Auto-login after registration

3. **Add to Cart**
   - Click shopping cart icon on product cards
   - Adjust quantities in cart
   - Remove unwanted items

4. **Checkout**
   - Review cart summary
   - Click "Proceed to Checkout"
   - Wait for a receipt ID. A network failure leaves the cart available for retry.

### For Admins

Create admin user manually in MongoDB:
```javascript
// In MongoDB shell or Compass
db.users.updateOne(
  { email: "admin@example.com" },
  { $set: { role: "admin" } }
)
```

Admin features:
- Create new products
- Update product details
- Delete products
- Manage inventory

## 🔌 API Endpoints

### Authentication
```
POST   /api/auth/register    # Register new user
POST   /api/auth/login       # Login user
GET    /api/auth/me          # Get current user (protected)
```

### Products
```
GET    /api/products              # Get all products (with filters)
GET    /api/products/:id          # Get single product
POST   /api/products              # Create product (admin)
PUT    /api/products/:id          # Update product (admin)
DELETE /api/products/:id          # Delete product (admin)
GET    /api/products/categories   # Get all categories
```

### Query Parameters
```
?category=Electronics    # Filter by category
?search=headphones      # Search products
?sort=price-asc         # Sort by price (asc/desc)
?featured=true          # Featured products only
?limit=20               # Limit results
?page=1                 # Pagination
```

## 🎨 Design System

### Color Palette
```css
--primary: #4F46E5        /* Indigo */
--primary-dark: #4338CA   /* Dark Indigo */
--primary-light: #6366F1  /* Light Indigo */
--secondary: #10B981      /* Emerald */
--danger: #EF4444         /* Red */
--warning: #F59E0B        /* Amber */
--dark: #1F2937           /* Gray 800 */
--gray: #6B7280           /* Gray 500 */
--light-gray: #F3F4F6     /* Gray 100 */
```

### Typography
- **Font Family:** Inter (Google Fonts)
- **Sizes:** 12px - 56px
- **Weights:** 300, 400, 500, 600, 700, 800

### Components
- Gradient buttons with hover effects
- Card components with shadows
- Badge system (success, danger, warning, primary)
- Form controls with focus states
- Responsive grid system

## 📱 Responsive Breakpoints

```css
Desktop:  > 968px
Tablet:   768px - 968px
Mobile:   < 768px
```

## 🔒 Security Features

- **Password Hashing** - bcryptjs with salt rounds
- **JWT Tokens** - 30-day expiration
- **HTTP-only Cookies** - Secure token storage (optional)
- **CORS Protection** - Configured origins
- **Input Validation** - express-validator
- **MongoDB Injection Protection** - Mongoose sanitization

## 🚀 Deployment

### Backend (Heroku/Railway/Render)

1. Set environment variables
2. Update CORS origin to production URL
3. Deploy with `npm start`

### Frontend (Netlify/Vercel)

1. Update API URLs to production backend
2. Build: `npm run build`
3. Deploy `build` folder

### Database (MongoDB Atlas)

1. Create cluster on MongoDB Atlas
2. Update `MONGODB_URI` in `.env`
3. Whitelist IP addresses

## 🛠️ Development Scripts

### Backend
```bash
npm start       # Start server
npm run dev     # Start with nodemon (auto-reload)
```

### Frontend
```bash
npm start       # Start dev server
npm run build   # Build for production
npm test        # Run tests
```

## 📊 Sample Data

The seeder includes 12 products:
- **Electronics:** Headphones, Smart Watch, Speaker, Gaming Mouse
- **Clothing:** T-Shirt, Sunglasses
- **Home & Garden:** Coffee Maker, LED Lamp, Diffuser
- **Sports:** Yoga Mat, Water Bottle
- **Books:** Programming Book

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

## 📝 License

MIT License - feel free to use this project for learning or commercial purposes.

## 🎉 Features Roadmap

- [ ] Product reviews and ratings
- [ ] Wishlist functionality
- [ ] Order history
- [ ] Payment integration (Stripe)
- [ ] Email notifications
- [ ] Product recommendations
- [ ] Admin dashboard
- [ ] Analytics

## 💡 Tips

- Use **MongoDB Compass** for easy database management
- Install **React DevTools** for debugging
- Use **Postman** to test API endpoints
- Check browser console for errors
- Clear localStorage if cart issues occur

## 🐛 Troubleshooting

**MongoDB Connection Error:**
- Ensure MongoDB is running
- Check connection string in `.env`

**CORS Error:**
- Update CORS origin in `server.js`
- Check frontend API URL

**Port Already in Use:**
- Change PORT in `.env`
- Kill process using the port

**Cart Not Persisting:**
- Check localStorage in browser
- Clear cache and reload

## 📞 Support

For issues or questions:
- Check existing issues on GitHub
- Create new issue with details
- Include error messages and screenshots

---

**Built with ❤️ using React + Node.js in 2026**

🌟 Star this repo if you found it helpful!
