# DeskCraft (OmniStore)

A React e-commerce storefront for desk setup essentials: lamps, organisers, mats, notebooks and more. Built during the **SkillMe Internship Program** as a 4-week project, growing a little each week.

> This is a practice store. There are no real payments or orders.

**Live demo:** https://omnistore-mu.vercel.app

## Week 2: Shopping Cart and Search with State

- Working shopping cart built with the `useState` hook
- "Add to cart" on every product: adding the same item again raises its quantity instead of creating a duplicate row
- Slide-in cart drawer with quantity +/- controls, remove buttons, per-item subtotals and a live total
- Reducing a quantity to 0 removes the item
- Header cart count updates instantly
- Free-delivery progress bar based on the cart total
- Live search box (controlled input) with a clear button and a "No products found" state
- Category filter chips that work together with search (stretch goal)
- Sort dropdown (price low to high, high to low, A to Z)
- "In bag" badges on cards and an "Added to bag" toast
- Cart and filter state is never mutated: every update returns a new array
- Totals and counts are derived values, calculated with `reduce()` on every render and never stored in state

### Screenshots

**Cart drawer**

![Cart drawer](screenshots/week2-cart.png)

**Category chips and sorting**

![Filters and sort](screenshots/week2-filters.png)

**Mobile**

![Mobile cart](screenshots/week2-mobile.png)

**Code**

![Code view](screenshots/week2-code.png)

## Week 1: Product Grid with Components and Props

- Vite + React project set up from scratch
- Reusable components: `Header`, `ProductCard`, `ProductGrid` and `Footer`
- Product data kept in a local file (`src/data/products.js`) and rendered with `.map()` and unique `key` props
- Every card gets its content through props, with no hard-coded product text
- Responsive CSS Grid layout (4 columns on desktop, down to 2 on phones)
- Stretch goals done: a `Footer` component and a "Sale" badge for products marked `onSale`

### Screenshots

![Desktop hero](screenshots/desktop.png)

![Desktop product grid](screenshots/desktop-grid.png)

![Mobile view](screenshots/mobile.png)

![Code view](screenshots/code.png)

## Tech stack

- React
- Vite
- CSS (Grid, custom properties, responsive media queries)
- Google Fonts (Inter and Barlow Condensed)
- Deployed on Vercel

## Project structure

    src/
      components/
        Header.jsx
        ProductCard.jsx
        ProductGrid.jsx
        Cart.jsx
        Footer.jsx
      data/
        products.js
      App.jsx
      App.css
      index.css
    public/
      images/

## Run it locally

    git clone https://github.com/Aditya-Madne07/omnistore.git
    cd omnistore
    npm install
    npm run dev

## What I learned

- Breaking a page into small, reusable components
- Passing data and functions from parent to child with props
- Storing changing data with `useState` and lifting state up to a shared parent
- Updating state immutably with `map`, `filter` and the spread operator
- Calculating derived values like totals instead of storing them
- Building controlled inputs for search and sort

## Roadmap

- [x] Week 1: Product grid, components and props
- [x] Week 2: Shopping cart and search with state
- [ ] Week 3: Real products from an API, detail pages and routing
- [ ] Week 4: Global cart with Context, validated checkout and deployment

## Author

**Aditya Bhagwan Madne**  
B.Tech student, Ramdeobaba University, Nagpur  
GitHub: [@Aditya-Madne07](https://github.com/Aditya-Madne07)