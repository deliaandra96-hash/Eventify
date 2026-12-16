import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useFavorites } from '../context/FavoritesContext';
import './Header.css';
import { useCart } from "../context/CartContext";
import { ShoppingCart } from 'lucide-react';

// Componenta Header reprezinta meniul principal al aplicatiei
function Header() {

    //State pentru a controla afisarea meniului pe mobil
    const [isDisplayed, setItsDisplayed] = useState(false);
    const { favorites } = useFavorites();
    const { cartItems } = useCart();
    const cartCount = cartItems.reduce((total, item) => total + (item.quantity || 1), 0);

    //Functia care deschide sau inchide meniul
    function handleMenuClick() {
        setItsDisplayed(prevIsDisplayed => !prevIsDisplayed);
    }




    return (
        <header className='Header'>

            {isDisplayed && (
                <button 
                className='menu-back-drop'
                aria-label='Close menu'
                onClick={() => setItsDisplayed(false)} 
                />
            )}
            <nav className='nav'>

                {/* Link catre pagina principala */}
                <Link to="/" className='p-3'>
                    Eventify
                </Link>



                {/* Butonul pt deschiderea meniului */}
                <button className="hamburger-btn"
                    onClick={handleMenuClick}
                    aria-label="Toggle navigation menu"
                    aria-expanded={isDisplayed}
                >
                    {isDisplayed ? "X" : "☰"}
                </button>

                {/* Link-urile catre paginile aplicatiei */}
                <ul className={`custom-dropdown-menu ${isDisplayed ? "is-open" : "" }`}>
                    <li>
                        <Link to='/' className='p-3 text-light' onClick={ () => setItsDisplayed(false)}>
                            Home
                        </Link>
                    </li>

                    <li>
                        <Link to='/events' className='p-3 text-light' onClick={ () => setItsDisplayed(false)}>
                            Events
                        </Link>
                    </li>

                    <li>
                        <Link to="/favorites" className="p-3 text-light favorites-link" onClick={() =>setItsDisplayed(false)}>
                            Favorites
                            <span className="favorites-icon">♡</span>

                            {favorites.length > 0 && (
                                <span className="favorites-badge">
                                    {favorites.length}
                                </span>

                            )}
                        </Link>
                    </li>

                    <li>
                        <Link to="/cart" className='p-3 text-light cart-link' onClick={() =>setItsDisplayed(false)}>
                            <ShoppingCart size={22} />
                            {cartCount > 0 && (
                                <span className='cart-badge'>
                                    {cartCount}
                                </span>
                            )}
                        </Link>
                    </li>

                </ul>

            </nav>
        </header>
    );
}

export default Header;