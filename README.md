# ShopSphere – MERN E-Commerce Capstone

## Stack
React + Vite frontend, Node.js + Express REST API, MongoDB + Mongoose, JWT authentication and bcrypt password hashing.

## Features
- Customer registration/login, JWT-protected routes and admin/customer authorization
- Product catalogue, search, category filtering, sorting and admin product CRUD
- Persistent cart and wishlist
- Checkout with clearly labelled mock payment (no real card data)
- Customer order history and order status
- Admin statistics, inventory and order management

## Run locally
1. Install Node.js 18+ and MongoDB, or create a MongoDB Atlas database.
2. Copy `server/.env.example` to `server/.env`; set `MONGO_URI` and a long random `JWT_SECRET`.
3. From the project root run `npm install` and `npm run install:all`.
4. Seed products with `npm run seed --prefix server`.
5. Run `npm run dev`.
6. Open the Vite URL shown in the terminal (usually http://localhost:5173).

## Admin setup
Register a normal user first. In MongoDB Compass, open the `users` collection and change that user's `role` field to `admin`. Admin registration is deliberately not public.

## API routes
- POST `/api/auth/register`, POST `/api/auth/login`, GET `/api/auth/me`, PUT `/api/auth/profile`
- GET `/api/products`, GET `/api/products/:id`, POST/PUT/DELETE `/api/products` (admin)
- GET/POST `/api/cart`, PATCH/DELETE `/api/cart/:productId`
- GET/POST/DELETE `/api/wishlist`
- POST `/api/orders`, GET `/api/orders/my`, GET `/api/orders` (admin), PATCH `/api/orders/:id/status` (admin)
- GET `/api/admin/stats` (admin)

## Notes
Mock payment is for demonstration only. It is not a payment gateway. Review and test all code before academic submission, customize the app, and accurately disclose assistance according to your institution's rules. The included original UI starter is a client-side demonstration; connect it to these API endpoints during integration.
