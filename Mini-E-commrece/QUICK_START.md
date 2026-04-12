# 🚀 Quick Start Guide - ShopHub e-Commerce

## ⚡ Get Running in 5 Minutes

### Step 1: Install Dependencies

```bash
# Backend
cd backend
npm install

# Frontend (new terminal)
cd frontend
npm install
```

### Step 2: Start MongoDB

**Option A - Local MongoDB:**
```bash
mongod
```

**Option B - MongoDB Atlas (Cloud):**
1. Go to https://www.mongodb.com/cloud/atlas
2. Create free cluster
3. Get connection string
4. Update `backend/.env` with your connection string

### Step 3: Seed Sample Products (Optional)

```bash
cd backend
node seeders/products.js
```

This adds 12 beautiful sample products to your database.

### Step 4: Start Backend Server

```bash
cd backend
npm run dev
```

✅ Backend running on http://localhost:5000

### Step 5: Start Frontend App

```bash
# New terminal
cd frontend
npm start
```

✅ Frontend running on http://localhost:3000

### Step 6: Explore the App! 🎉

1. **Browse Products** - Homepage shows featured items
2. **Sign Up** - Create an account (top right)
3. **Add to Cart** - Click cart icon on products
4. **Checkout** - Complete your order

## 🎯 Test Credentials

Create your own account or manually add admin:

```javascript
// In MongoDB shell
db.users.updateOne(
  { email: "your@email.com" },
  { $set: { role: "admin" } }
)
```

## 📦 What You Get

✅ **Backend API** (Node.js + Express + MongoDB)
- JWT authentication
- User registration/login
- Product CRUD operations
- Advanced filtering & search
- Admin role management

✅ **Frontend App** (React 18)
- Beautiful modern UI with gradients
- Responsive design (mobile-ready)
- Shopping cart with persistence
- User authentication
- Product catalog with filters
- Smooth animations

✅ **Features**
- 🔐 Secure authentication (JWT + bcrypt)
- 🛒 Full shopping cart functionality
- 🔍 Search & filter products
- 📱 Mobile responsive
- 🎨 Premium UI/UX design
- 💾 LocalStorage cart persistence
- 🏷️ Category filtering
- ⭐ Product ratings
- 💰 Discount system

## 🛠️ Tech Stack

**Frontend:** React, React Router, Axios, React Icons, React Toastify
**Backend:** Node.js, Express, MongoDB, Mongoose, JWT, bcryptjs
**Database:** MongoDB (local or Atlas)

## 📁 Key Files

```
backend/
├── server.js              # Main server
├── models/User.js         # User schema
├── models/Product.js      # Product schema
├── controllers/           # Business logic
├── routes/                # API routes
└── seeders/products.js    # Sample data

frontend/
├── src/App.js             # Main app
├── src/pages/             # All pages
├── src/components/        # Reusable components
└── src/context/           # Auth & Cart state
```

## 🎨 Design Highlights

- **Gradient System** - Beautiful blue → purple gradients
- **Glass Morphism** - Frosted glass effects
- **Smooth Animations** - 60 FPS transitions
- **Modern Typography** - Inter font family
- **Responsive Grid** - Auto-fit layouts
- **Premium Cards** - Shadow & hover effects

## 🚨 Troubleshooting

**MongoDB won't connect?**
- Check if MongoDB is running: `mongod`
- Verify connection string in `.env`

**Port 5000 already in use?**
- Change PORT in `backend/.env`
- Or kill the process using port 5000

**Cart not saving?**
- Check browser localStorage
- Clear cache and reload

**CORS errors?**
- Backend CORS is set to `http://localhost:3000`
- Update if using different port

## 🎯 Next Steps

1. ✅ Customize the design colors
2. ✅ Add more products via seeder
3. ✅ Implement payment integration (Stripe)
4. ✅ Add order history
5. ✅ Build admin dashboard
6. ✅ Deploy to production

## 📚 API Endpoints

```
POST   /api/auth/register       # Sign up
POST   /api/auth/login          # Sign in
GET    /api/auth/me             # Get user

GET    /api/products            # All products
GET    /api/products/:id        # Single product
POST   /api/products            # Create (admin)
PUT    /api/products/:id        # Update (admin)
DELETE /api/products/:id        # Delete (admin)
```

## 💡 Pro Tips

- Use **MongoDB Compass** for visual database management
- Install **React DevTools** browser extension
- Test API with **Postman** or **Thunder Client**
- Check browser console for errors
- Use `npm run dev` for auto-reload during development

---

**Need Help?** Check the main README.md for detailed documentation!

Happy coding! 🚀
