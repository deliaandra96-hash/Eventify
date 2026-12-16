import './App.css';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';

import Header from './components/Header';
import Footer from './components/Footer';

import Home from './pages/Home';
import Events from './pages/Events';
import Favorites from './pages/Favorites';
import Cart from './pages/Cart';

import { FavoritesProvider } from './context/FavoritesContext';
import { CartProvider } from './context/CartContext';

// Definim rutele aplicatiei
const router = createBrowserRouter([
    {
        path: '/',
        element: (
            <>
                <Header />
                <Home />
                <Footer />
            </>
        )
    },
    {
        path: '/events',
        element: (
            <>
                <Header />
                <Events />
                <Footer />
            </>
        )
    },
    {
        path: '/favorites',
        element: (
            <>
                <Header />
                <Favorites />
                <Footer />
            </>
        )
    },
    {
        path: '/cart',
        element: (
            <>
                <Header />
                <Cart />
                <Footer />
            </>
        )
    }
]);

function App() {
    return (
        <CartProvider>
            <FavoritesProvider>
                <RouterProvider router={router} />
            </FavoritesProvider>
        </CartProvider>
    );
}

export default App;