import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Header() {
    const { cartCount, openCart } = useCart();

    return (
        <>
            <div className="announcement">
                <span>Free delivery over ₹999</span>
                <span className="announcement-mid">Considered gear for your desk</span>
                <span>Dispatch within 24 hours</span>
            </div>

            <header className="header" id="top">
                <div className="header-inner">
                    <Link to="/" className="logo">
                        <span className="logo-mark">D</span>
                        DeskCraft<span className="logo-dot">.</span>
                    </Link>

                    <nav className="nav">
                        <Link to="/?category=All#products">Shop all</Link>
                        <Link to="/?category=Home%20Decoration#products">Decor</Link>
                        <Link to="/?category=Mobile%20Accessories#products">Accessories</Link>
                        <Link to="/?category=Laptops#products">Laptops</Link>
                        <Link to="/?category=Furniture#products">Furniture</Link>
                    </nav>

                    <button className="bag" onClick={openCart} aria-label="Open bag">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M6 7h12l-1 13H7L6 7z" />
                            <path d="M9 7a3 3 0 0 1 6 0" />
                        </svg>
                        <span>Bag</span>
                        <span className="cart-count" key={cartCount}>{cartCount}</span>
                    </button>
                </div>
            </header>
        </>
    );
}

export default Header;