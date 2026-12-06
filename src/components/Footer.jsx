function Footer() {
    return (
        <footer className="footer">
            <div className="footer-inner">
                <div className="footer-top">
                    <div>
                        <div className="logo logo-light">
                            <span className="logo-mark">D</span>
                            DeskCraft<span className="logo-dot">.</span>
                        </div>
                        <p className="footer-tagline">
                            Considered gear for your desk.
                            <br />
                            Calm, tidy, built to last.
                        </p>
                    </div>

                    <div className="footer-cols">
                        <div>
                            <h4>Shop</h4>
                            <a href="#products">All products</a>
                            <a href="#products">Lighting</a>
                            <a href="#products">Organisers</a>
                            <a href="#products">Notebooks</a>
                        </div>
                        <div>
                            <h4>Help</h4>
                            <a href="#top">Shipping and returns</a>
                            <a href="#top">FAQs</a>
                            <a href="#top">Contact us</a>
                        </div>
                        <div>
                            <h4>Studio</h4>
                            <span>Nagpur, India</span>
                            <span>Mon to Sat, 10 am to 6 pm</span>
                        </div>
                    </div>
                </div>

                <div className="footer-bottom">
                    <span>© 2026 DeskCraft. Built by Aditya Madne.</span>
                    <span>A practice store made during the SkillMe internship</span>
                </div>
            </div>
        </footer>
    );
}

export default Footer;