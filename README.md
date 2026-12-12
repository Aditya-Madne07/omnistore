# DeskCraft (OmniStore)

A React e-commerce storefront for desk setup essentials. Built during the **SkillMe Internship Program** as a 4-week project, growing a little each week.

> This is a practice store. There are no real payments or orders. Product data comes from the free DummyJSON API.

**Live demo:** https://omnistore-mu.vercel.app

## Week 3: Real Products, Detail Pages and Routing

- Products fetched from the DummyJSON API with `fetch` inside `useEffect`
- Shimmering skeleton cards while loading, and an error state with a "Try again" button
- `res.ok` checked before parsing, so HTTP errors show a message instead of a blank screen
- Client-side routing with React Router: `/` for the shop, `/product/:id` for details, and a 404 page for unknown URLs
- Detail page built with `useParams`: image gallery, rating, discount and original price, stock status, shipping and warranty info, and customer reviews
- "You may also like" row fetched by category
- Header category links that filter the shop using URL query parameters (`useSearchParams`)
- Sticky add-to-bag bar on mobile, smooth page transitions and scroll-to-top on navigation
- The Week 2 cart works on every page, and refreshing a detail page on the live site still works (SPA rewrite in `vercel.json`)

### Screenshots

**Shop with API products**

![Shop grid](screenshots/week3-grid.png)

**Product detail page**

![Product detail](screenshots/week3-detail.png)

**Reviews and related products**

![Related products](screenshots/week3-related.png)

**Loading skeletons**

![Loading state](screenshots/week3-loading.png)

**Error state with retry**

![Error state](screenshots/week3-error.png)

**404 page**

![404 page](screenshots/week3-404.png)

**Mobile with sticky bar**

![Mobile detail](screenshots/week3-mobile.png)

## Week 2: Shopping Cart and Search with State

- Working cart with `useState`: adding the same item raises its quantity instead of duplicating it
- Slide-in cart drawer with quantity controls, remove buttons, subtotals and a live total
- Free-delivery progress bar, "In bag" badges and an "Added to bag" toast
- Live search (controlled input), category chips and a sort dropdown
- State is never mutated, and totals are derived values calculated with `reduce()`

## Week 1: Product Grid with Components and Props

- Vite + React project with reusable `Header`, `ProductCard`, `ProductGrid` and `Footer` components
- Data rendered with `.map()` and unique keys, passed to cards through props
- Responsive CSS Grid layout and a "Sale" badge

## Tech stack

- React and Vite
- React Router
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
      pages/
        ProductDetail.jsx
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

- Fetching data with `useEffect`, and why the dependency array matters (a missing one causes an infinite loop)
- Handling loading, error and not-found states, and checking `response.ok`
- Client-side routing with `Routes`, `Route`, `Link`, `useParams` and `useSearchParams`
- Cleaning up effects so an old request never overwrites a newer one
- Keeping an app working across pages by lifting state to the top

## Roadmap

- [x] Week 1: Product grid, components and props
- [x] Week 2: Shopping cart and search with state
- [x] Week 3: Real products from an API, detail pages and routing
- [ ] Week 4: Global cart with Context, validated checkout and deployment

## Author

**Aditya Bhagwan Madne**  
B.Tech student, Ramdeobaba University, Nagpur  
GitHub: [@Aditya-Madne07](https://github.com/Aditya-Madne07)