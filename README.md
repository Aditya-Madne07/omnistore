# DeskCraft (OmniStore)

A React e-commerce storefront for desk setup essentials. Built during the **SkillMe Internship Program** as a 4-week project, growing a little each week.

> This is a practice store. There are no real payments or orders. Product data comes from the free DummyJSON API.

**Live demo:** https://omnistore-mu.vercel.app

## Week 4: Global Cart with Context and Checkout

- Cart moved into **React Context** (`CartContext` and `CartProvider`) with a `useCart()` hook, so no component receives cart data or functions through props
- Cart saved to **localStorage** and loaded with a lazy `useState`, so it survives a page refresh
- `/checkout` page with a controlled form for name, phone, address and pincode
- Validation on submit: required fields, a 10-digit phone number and a 6-digit pincode, with an error message next to each field
- Live order summary with a coupon field (`SKILLME10` gives 10% off) and a delivery fee that is free above ₹999
- A valid order clears the cart and shows an "Order placed" page with a generated order number and an estimated delivery date (no real payment)
- Deployed on Vercel, with a rewrite so refreshing any route works

### Screenshots

**Validation errors**

![Validation](screenshots/week4-validation.png)

**Checkout with coupon**

![Checkout](screenshots/week4-checkout.png)

**Order placed**

![Order placed](screenshots/week4-order.png)

**Cart drawer**

![Cart](screenshots/week4-cart.png)

## Week 3: Real Products, Detail Pages and Routing

- Products fetched from the DummyJSON API with `fetch` inside `useEffect`, with skeleton loaders and an error state with "Try again"
- React Router: `/`, `/product/:id` and a 404 page
- Detail page with gallery, rating, discount, stock, reviews and a "You may also like" row
- Category links that filter the shop through URL query parameters

## Week 2: Shopping Cart and Search with State

- Cart with `useState`, quantity controls, remove buttons, a live total and a free-delivery bar
- Live search, category chips, sorting, "In bag" badges and an "Added to bag" toast

## Week 1: Product Grid with Components and Props

- Reusable `Header`, `ProductCard`, `ProductGrid` and `Footer` components rendered with `.map()` and keys

## Tech stack

- React and Vite
- React Router
- React Context and localStorage
- DummyJSON API
- CSS (Grid, custom properties, animations, responsive media queries)
- Deployed on Vercel

## Project structure

    src/
      components/
        Header.jsx
        ProductCard.jsx
        ProductGrid.jsx
        ProductSkeleton.jsx
        Cart.jsx
        Footer.jsx
      context/
        CartContext.jsx
      pages/
        ProductDetail.jsx
        Checkout.jsx
        OrderPlaced.jsx
        NotFound.jsx
      utils/
        api.js
      App.jsx
      App.css
      main.jsx
    vercel.json

## Run it locally

    git clone https://github.com/Aditya-Madne07/omnistore.git
    cd omnistore
    npm install
    npm run dev

## What I learned

- Sharing state across pages with `createContext` and `useContext`, and why it beats passing props down several levels
- Saving state with `useEffect` and reading it back with a lazy `useState` initialiser
- Building a controlled form and validating it with clear, field-level errors
- Deriving values (totals, discount, delivery) instead of storing them
- Deploying a single-page app and making routes survive a refresh

## Roadmap

- [x] Week 1: Product grid, components and props
- [x] Week 2: Shopping cart and search with state
- [x] Week 3: Real products from an API, detail pages and routing
- [x] Week 4: Global cart with Context, validated checkout and deployment

## Author

**Aditya Bhagwan Madne**  
B.Tech student, Ramdeobaba University, Nagpur  
GitHub: [@Aditya-Madne07](https://github.com/Aditya-Madne07)