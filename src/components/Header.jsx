function Header({ cartCount = 0, onCartClick }) {
    return (
        <>
            <div className="announcement">
                <span>Free delivery over ₹999</span>
                <span className="announcement-mid">Considered gear for your desk</span>
                <span>Dispatch within 24 hours</span>
            </div>

            <header className="header" id="top">
                <div className="header-inner">
                    <a href="#top" className="logo">
                        <span className="logo-mark">D</span>
                        DeskCraft<span className="logo-dot">.</span>
                    </a>

                    <nav className="nav">
                        <a href="#products">Shop all</a>
                        <a href="#products">Lighting</a>
                        <a href="#products">Organisers</a>
                        <a href="#products">Notebooks</a>
                        <a href="#products">Plants</a>
                    </nav>

                    <button className="bag" onClick={onCartClick} aria-label="Open bag">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M6 7h12l-1 13H7L6 7z" />
                            <path d="M9 7a3 3 0 0 1 6 0" />
                        </svg>
                        <span>Bag</span>
                        <span className="cart-count">{cartCount}</span>
                    </button>
                </div>
            </header>
        </>
    );
}

export default Header;