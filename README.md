<div align="center">

<br/>

```
███████╗ ██████╗ ██████╗ ██████╗ ██╗███████╗██████╗  ██████╗ ███████╗ █████╗ ██████╗ ██╗     ███████╗███████╗
██╔════╝██╔════╝██╔═══██╗██╔══██╗██║██╔════╝██╔══██╗██╔═══██╗██╔════╝██╔══██╗██╔══██╗██║     ██╔════╝██╔════╝
█████╗  ██║     ██║   ██║██║  ██║██║███████╗██████╔╝██║   ██║███████╗███████║██████╔╝██║     █████╗  ███████╗
██╔══╝  ██║     ██║   ██║██║  ██║██║╚════██║██╔═══╝ ██║   ██║╚════██║██╔══██║██╔══██╗██║     ██╔══╝  ╚════██║
███████╗╚██████╗╚██████╔╝██████╔╝██║███████║██║     ╚██████╔╝███████║██║  ██║██████╔╝███████╗███████╗███████║
╚══════╝ ╚═════╝ ╚═════╝ ╚═════╝ ╚═╝╚══════╝╚═╝      ╚═════╝ ╚══════╝╚═╝  ╚═╝╚═════╝ ╚══════╝╚══════╝╚══════╝
```

**Sustainable Packaging. Delivered.**

<br/>
A full-stack e-commerce web application for sustainable disposable food utensils. Built as a Final Year Project for the BS Computer Science program with Node.js, Express, MongoDB, and Vanilla JavaScript.Demonstrating end-to-end web development with a REST API, cloud database, and multi-page frontend.
<br/>
<br/>


![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)

<br/>

> **Final Year Project** — A full-stack e-commerce web application for eco-friendly disposable products,
> built for restaurants, food businesses, and everyday consumers in Pakistan.

**[View Live Website](https://AMAN-X12.github.io/ecodisposables/ecodisposables_fixed/frontend/Home.html)**

<br/>

---

</div>

## About the Project

EcoDisposables is a full-stack e-commerce platform that connects businesses and individuals with high-quality, sustainable disposable products — cups, plates, spoons, lunch boxes, straws, and tissue paper.

Built as a final year project, this application demonstrates a complete web development workflow: from database design and REST APIs to a polished multi-page frontend with user authentication and a live shopping cart.

The goal is straightforward — make it easy for businesses to move away from single-use plastic and switch to eco-friendly alternatives through one clean, modern online store.

<br/>

---

## Features

| Feature | Description |
|---|---|
| Product Catalogue | Dynamic product listing fetched live from MongoDB |
| User Authentication | Sign up and login with client-side form validation |
| Shopping Cart | Add to cart, view item quantities and grand totals per user |
| Multi-page Frontend | Home, Products, About, Contact, Returns, and Cart pages |
| RESTful API | Clean Express backend with modular route structure |
| Cloud Database | MongoDB Atlas with Mongoose schemas |
| Deployment Ready | Configured for Vercel (backend) and Netlify (frontend) |

<br/>

---

## Project Structure

```
EcoDisposables/
│
├── frontend/
│   ├── Home.html                 # Landing page
│   ├── Product.html              # Products listing — API connected
│   ├── Form.html                 # Sign up page
│   ├── Login.html                # Sign in page
│   ├── cart.html                 # Shopping cart
│   ├── about us.html             # About page
│   ├── contact.html              # Contact page
│   ├── returns.html              # Returns policy
│   │
│   ├── config.js                 # API base URL — update before deploying
│   ├── shared.css                # Global stylesheet for all pages
│   ├── products.js               # Fetches and renders products
│   ├── cart-frontend.js          # Fetches and renders cart
│   ├── auth-frontend.js          # Signup form logic
│   ├── Login.js                  # Login form logic
│   └── main.js                   # Shared navigation and search
│
└── backend/
    ├── index.js                  # Application entry point
    ├── seed.js                   # Seeds sample products into MongoDB
    ├── vercel.json               # Vercel deployment configuration
    ├── .env                      # Environment variables — local only
    │
    ├── models/
    │   ├── user.js               # User schema
    │   ├── product.js            # Product schema
    │   └── Cart.js               # Cart schema
    │
    └── routes/
        ├── auth.js               # POST /api/auth/signup and /login
        ├── products.js           # GET  /api/products
        └── cart.js               # GET and POST /api/cart
```

<br/>

---

## Tech Stack

### Frontend
- HTML5, CSS3, Vanilla JavaScript
- Google Fonts — Playfair Display + Raleway
- Font Awesome 6

### Backend
- Node.js + Express.js
- Mongoose ODM
- CORS, dotenv

### Database and Hosting
- MongoDB Atlas
- Vercel — backend API
- Netlify — frontend static hosting

<br/>

---

## Running Locally

### Prerequisites

- [Node.js](https://nodejs.org/) installed
- A [MongoDB Atlas](https://www.mongodb.com/atlas) account (free tier is sufficient)

### 1. Clone the repository

```bash
git clone https://github.com/your-username/ecodisposables.git
cd ecodisposables
```

### 2. Configure the backend

```bash
cd backend
```

Create a `.env` file in the `backend` folder:

```env
MONGODB_URI=your_mongodb_atlas_connection_string
PORT=3000
```

Install dependencies and start the server:

```bash
npm install
npm start
```

Expected output:
```
Server running on port 3000
MongoDB Connected
```

### 3. Seed the database

Open a second terminal in the `backend` folder and run:

```bash
node seed.js
```

This inserts all 6 products into the database. Only needs to be run once.

### 4. Open the frontend

Navigate to the `frontend` folder and open `Home.html` in your browser. The site will automatically connect to `localhost:3000`.

<br/>

---

## Deployment

### Backend — Vercel

1. Push this repository to GitHub
2. Go to [vercel.com](https://vercel.com) and import the repository
3. Set the **Root Directory** to `backend`
4. Add the environment variable: `MONGODB_URI` with your Atlas connection string
5. Deploy and copy the generated URL

### Frontend — Netlify

1. Open `frontend/config.js` and replace the placeholder with your Vercel URL:

```js
: "https://your-backend.vercel.app";
```

2. Go to [netlify.com](https://netlify.com), drag and drop the `frontend/` folder
3. Your site is live immediately with a shareable URL

> Since both local and deployed backends connect to the same MongoDB Atlas cluster, seeding the database locally is sufficient — data will be available on the deployed version without any extra steps.

<br/>

---

## API Reference

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/products` | Retrieve all products |
| POST | `/api/auth/signup` | Register a new user |
| POST | `/api/auth/login` | Authenticate user and return userId |
| GET | `/api/cart?userId=` | Retrieve cart for a specific user |
| POST | `/api/cart` | Add a product to the user's cart |

<br/>

---

## Pages

| Page | File | Description |
|------|------|-------------|
| Home | `Home.html` | Hero banner, product categories, promotional section |
| Products | `Product.html` | Full product grid loaded from the API |
| Sign Up | `Form.html` | Registration form with validation |
| Sign In | `Login.html` | Login form with error feedback |
| Cart | `cart.html` | User's cart with line totals and grand total |
| About | `about us.html` | Brand story and values |
| Contact | `contact.html` | Contact form |
| Returns | `returns.html` | Returns and refund policy |

<br/>

---



<br/>

---

<div align="center">

Built with care for a greener planet.

</div>
