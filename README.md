# DeskCraft (OmniStore)

A React e-commerce storefront for desk setup essentials: lamps, organisers, mats, notebooks and more. Built during the **SkillMe Internship Program** as a 4-week project, growing a little each week.

> This is a practice store. There are no real payments or orders.
**Live demo:** https://omnistore-mu.vercel.app

## Week 1: Product Grid with Components and Props

- Vite + React project set up from scratch
- Reusable components: `Header`, `ProductCard`, `ProductGrid` and `Footer`
- Product data kept in a local file (`src/data/products.js`) and rendered with `.map()` and unique `key` props
- Every card gets its content through props, with no hard-coded product text
- Responsive CSS Grid layout (4 columns on desktop, down to 2 on phones)
- Stretch goals done: a `Footer` component and a "Sale" badge for products marked `onSale`

## Screenshots

**Desktop: hero**

![Desktop hero](screenshots/desktop.png)

**Desktop: product grid**

![Desktop product grid](screenshots/desktop-grid.png)

**Mobile**

![Mobile view](screenshots/mobile.png)

**Code structure**

![Code view](screenshots/code.png)

## Tech stack

- React
- Vite
- CSS (Grid, custom properties, responsive media queries)
- Google Fonts (Inter and Barlow Condensed)

## Project structure

    src/
      components/
        Header.jsx
        ProductCard.jsx
        ProductGrid.jsx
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

The app starts on a local development server, and the terminal shows the address to open.
## What I learned

- Breaking a page into small, reusable components
- Passing data from parent to child with props
- Rendering lists with `.map()` and why keys matter
- Designing a consistent layout with CSS Grid and CSS variables

## Roadmap

- [x] Week 1: Product grid, components and props
- [ ] Week 2: Shopping cart and search with state
- [ ] Week 3: Real products from an API, detail pages and routing
- [ ] Week 4: Global cart with Context, validated checkout and deployment

## Author

**Aditya Bhagwan Madne**  
B.Tech student, Ramdeobaba University, Nagpur  
GitHub: [@Aditya-Madne07](https://github.com/Aditya-Madne07)
