import { Link } from "react-router-dom";

function NotFound({ message = "The page you're looking for doesn't exist." }) {
    return (
        <section className="notfound page">
            <p className="notfound-code">404</p>
            <h2 className="section-title">Nothing here</h2>
            <p>{message}</p>
            <Link to="/" className="btn">
                Back to the shop
            </Link>
        </section>
    );
}

export default NotFound;