import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Cart() {
    const { cartItems, removeFromCart, updateQuantity } = useCart();

    //Formatam data evenimentului
    function formatDate(date) {
        if (!date) return "Date not available";
        const parsedDate = new Date(date);
        if (Number.isNaN(parsedDate.getTime())) {
            return "Date not available";
        }
        return parsedDate.toLocaleString();
    }
    return (
        <main className="cart-page">
            <h1>Shopping Cart</h1>
            {cartItems.length === 0 ? (
                <div className="empty-cart">
                    <h2>Your cart is empty</h2>
                    <p>You haven't added any events to your cart yet.</p>
                    <Link to="/events">Discover events</Link>
                </div>
            ) : (
                <div className="cart-items">
                    {cartItems.map((event) => (
                        <article className="cart-item" key={event.id}>
                            {event.image && (
                                <img src={event.image} alt={event.title} className="cart-item-image"
                                />
                            )}

                            <div className="cart-item-info">
                                <h2>{event.title}</h2>
                                <p>
                                    <strong>Date:/</strong>
                                    {formatDate(event.start)}
                                </p>
                                <p>
                                    <strong> Location: </strong>
                                    {" "}
                                    {event.venue || event.city || "Not available"}
                                </p>
                                <p>
                                    <strong>Category:</strong>
                                    {" "}
                                    {event.category || "Not available"}
                                </p>
                                <p>
                                    <strong>Price:</strong>
                                    {" "}
                                    {event.price || "See official event page"}
                                </p>

                                <div className="cart-quantity">
                                    <button type="button" onClick={() =>
                                        updateQuantity(event.id, (event.quantity || 1) - 1)
                                    }
                                        disabled={(event.quantity ||1 ) <= 1 }
                                    >
                                        -
                                    </button>

                                 <span>{event.quantity || 1 }</span>
                                 <button type="button" onClick={() => updateQuantity(event.id,(event.quantity || 1) +1)}
                                 > 
                                         +
                                    </button>   
                                </div>

                                <button type="button" className="remove-cart-item" onClick={() =>
                                    removeFromCart(event.id)}
                                    >
                                        Remove from cart
                                    </button>

                            </div>
                        </article>
                    ))}
                </div>
            )}
        </main>
    );
}

export default Cart;