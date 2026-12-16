import { Link } from 'react-router-dom';
import './Footer.css';

function Footer() {
    return (
        <footer className="footer">
            <div className="footer-container">

                <div className="footer-brand">
                    <h2>Eventify<span>.</span></h2>
                    <p>
                        Discover amazing events, explore new experiences
                        and create unforgettable memories across Europe.
                    </p>
                </div>

                <div className="footer-links">
                    <h3>Quick Links</h3>
                    <Link to="/">Home</Link>
                    <Link to="/events">Events</Link>
                    <Link to="/favorites">Favorites</Link>
                    <Link to="/cart">My Cart</Link>
                </div>

                <div className="footer-contact">
                    <h3>Explore More</h3>
                    <p>Discover concerts, festivals and cultural events.</p>
                    <Link to="/events" className="footer-explore">
                        Explore Events
                    </Link>
                </div>

            </div>

            <div className="footer-bottom">
                <p>© 2026 Eventify. All rights reserved.</p>
            </div>
        </footer>
    );
}

export default Footer