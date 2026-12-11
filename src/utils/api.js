export const API = "https://dummyjson.com";

// The API prices are in dollars. This is a display conversion for the store.
export const USD_TO_INR = 85;

// Categories that fit a desk setup store
const DESK_CATEGORIES = [
    "home-decoration",
    "mobile-accessories",
    "laptops",
    "tablets",
    "furniture",
];

export const prettify = (slug) =>
    slug
        .split("-")
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");

// Turns an API product into the shape our cards and cart already use
export function normalizeProduct(p) {
    return {
        id: p.id,
        title: p.title,
        price: Math.round(p.price * USD_TO_INR),
        category: prettify(p.category),
        categorySlug: p.category,
        tagline: p.brand || "DeskCraft pick",
        image: p.thumbnail,
        onSale: (p.discountPercentage || 0) >= 10,
        discount: Math.round(p.discountPercentage || 0),
        rating: p.rating,
        stock: p.stock,
    };
}

export async function fetchDeskProducts() {
    const fields =
        "title,price,category,thumbnail,rating,discountPercentage,stock,brand";
    const res = await fetch(`${API}/products?limit=100&select=${fields}`);

    // fetch only fails on network errors, so check the HTTP status ourselves
    if (!res.ok) throw new Error(`Server replied with ${res.status}`);

    const data = await res.json();
    const all = data.products.map(normalizeProduct);
    const desk = all.filter((p) => DESK_CATEGORIES.includes(p.categorySlug));

    return desk.length >= 8 ? desk : all;
}