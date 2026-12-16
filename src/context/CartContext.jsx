
import {createContext, useContext, useState, useEffect} from "react";

//Contextul global pt gestionarea cosului de bilete
const CartContext = createContext();

//Provider-ul gestioneaza produsele adaugate in cos
export function CartProvider({ children }) {
    const [cartItems, setCartItems] = useState(() => {
        const savedCart = localStorage.getItem("eventify-cart");
        return savedCart ? JSON.parse(savedCart) : [];
    });

//Salvam cosul in localStorage
useEffect(() => {
    localStorage.setItem("eventify-cart", JSON.stringify(cartItems));
}, [cartItems]) ;

// Adăugăm un eveniment în coș sau mărim cantitatea.
const addToCart = (event) => {
  setCartItems((prev) => {
    const existingItem = prev.find((item) => item.id === event.id);

    if (existingItem) {
      return prev.map((item) =>
        item.id === event.id
          ? { ...item, quantity: (item.quantity || 1) + 1 }
          : item
      );
    }

    return [...prev, { ...event, quantity: 1 }];
  });
};



//Eliminam un eveniment din cos
const removeFromCart = (eventId) => {
    setCartItems((prev) => 
    prev.filter((item) => item.id !== eventId));
};

//Modificam numarul de bilete
const updateQuantity = (eventId, quantity) => {
    if (quantity < 1 ) 
        return;
    setCartItems((prev) =>
    prev.map((item) =>
    item.id === eventId ? {...item, quantity} : item ));
};

return (
    <CartContext.Provider value = {{
        cartItems, 
        addToCart, 
        removeFromCart, 
        updateQuantity}}
        >
            {children}
        </CartContext.Provider>
);
}

//Hook pt accesarea cosului din comp.
export function useCart() {
    return useContext(CartContext);
}