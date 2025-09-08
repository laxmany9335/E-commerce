
# E-commerce Backend API

A complete Node.js Express backend for an e-commerce application with JWT authentication, product management, and cart functionality.

## Features

- **Authentication**: JWT-based user registration and login
- **Product Management**: CRUD operations with filtering, sorting, and pagination
- **Shopping Cart**: Persistent cart functionality with add/remove/update operations
- **Security**: Password hashing, input validation, error handling
- **Database**: MongoDB with Mongoose ODM

## Quick Start

### Prerequisites
- Node.js (v16+)
- MongoDB (local or cloud)
- npm or yarn

### Installation

1. Clone and navigate to the project:
```bash
git clone <your-repo>
cd ecommerce-backend
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
Create a `.env` file in the root directory with the following:
```
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ecommerce
JWT_SECRET=your_super_secret_jwt_key_here
JWT_EXPIRE=24h
BCRYPT_SALT_ROUNDS=12
```

4. Seed the database (optional):
```bash
npm run seed
```

5. Start the server:
```bash
# Development
npm run dev

# Production
npm start
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile (protected)
- `PUT /api/auth/profile` - Update user profile (protected)

### Products
- `GET /api/products` - Get all products with filters
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create product (admin only)
- `PUT /api/products/:id` - Update product (admin only)
- `DELETE /api/products/:id` - Delete product (admin only)

### Cart
- `GET /api/cart` - Get user's cart (protected)
- `POST /api/cart/add` - Add item to cart (protected)
- `PUT /api/cart/update/:productId` - Update item quantity (protected)
- `DELETE /api/cart/remove/:productId` - Remove item from cart (protected)
- `DELETE /api/cart/clear` - Clear entire cart (protected)

## Product Filtering

Query parameters for `/api/products`:
- `category` - Filter by category
- `minPrice` / `maxPrice` - Price range
- `minRating` - Minimum rating
- `sort` - Sort by: `price-asc`, `price-desc`, `rating-desc`, `newest`
- `page` / `limit` - Pagination
- `search` - Text search in title and description

Example:
```
GET /api/products?category=electronics&minPrice=50&maxPrice=200&sort=price-desc&page=1&limit=10
```

## Authentication

Include JWT token in requests:
```
Authorization: Bearer <your-jwt-token>
```

## Default Users

After seeding:
- **Admin**: admin@example.com / admin123
- **User**: john@example.com / password123

## Testing with Postman

1. Register a new user or login with default credentials
2. Copy the JWT token from the response
3. Add the token to the Authorization header for protected routes
4. Test all endpoints according to the documentation

## Deployment

The application is ready for deployment on platforms like:
- Heroku
- Railway
- Vercel (serverless)
- DigitalOcean
- AWS

Make sure to:
1. Set environment variables on your hosting platform
2. Use MongoDB Atlas for production database
3. Update CORS settings if needed

## Project Structure

```
backend/
├── controllers/     # Route handlers
├── middleware/      # Custom middleware
├── models/         # Database models
├── routes/         # Route definitions
├── utils/          # Utility functions
├── server.js       # Main server file
├── package.json    # Dependencies
└── README.md       # This file
```