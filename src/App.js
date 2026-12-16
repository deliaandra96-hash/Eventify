
import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from'./components/Footer';

import Home from'./pages/Home';
import Events from './pages/Events';
import Favorites from './pages/Favorites';
import { FavoritesProvider } from './context/FavoritesContext';
import {CartProvider} from "./context/CartContext";
import Cart from "./pages/Cart";

// Componenta principala a aplicatiei
function App() {
  return (

    <CartProvider>

    {/* Gestionam lista de evenimentefavorite */}

    <FavoritesProvider>
     {/* BrowserRoute permite navigarea intre pagini fara reincarcarea site-ului */}
    <BrowserRouter>

    <div className="App">
      {/* Afisam meniul principal */}
      <Header />

      {/* Zona in care vor fi afisate paginile */}
      <main>
        {/* Definim rutele aplicatiei */}

         <Routes>

          <Route path='/' element={<Home />} />
          <Route path='/events' element={<Events />} />
          <Route path='/favorites' element={<Favorites />} />
          <Route path='/cart' element={<Cart />} />

         </Routes>

      </main>

      <Footer />
      
    </div>

    </BrowserRouter>
    </FavoritesProvider>
    </CartProvider>
  );
}

export default App;
