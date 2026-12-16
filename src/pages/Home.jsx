import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

// Componenta pentru pagina principala a aplicatiei
function Home() {
    return (

        <div className='home-page'>

            {/* Hero Section */}
            <section className='hero'>
                <img src='/images/hero-concert.jpg' alt="Live concert" className='hero-images'/>
                    <div className='hero-content'>
                        <h1>Discover Events. Create Memories.</h1>
                        <p>Find concerts, festivals and cultural events across Europe.</p>
                        <Link to="/events" className='hero-button'>Explore Events</Link>

                    </div>
            </section>

            {/* Categories Section */}
            <section className='categories'>
                <h2>Explore Categories</h2>
    
                <div className='category-container'>
                    <div className='category-card'>
                        <img src='/images/category-concert.jpg' alt='Concert' />
                        <h3>Concerts</h3>
                    </div>

                    <div className='category-card'>
                        <img src='/images/category-festival.jpg' alt='Festival'/>
                        <h3>Festival</h3>
                    </div>

                    <div className='category-card'>
                        <img src='/images/category-culture.jpg' alt='Cultural event' />
                        <h3>Cultural Events</h3>
                    </div>

                </div>
            </section>

            {/* Final Section */}
            <section className='home-cta'>
                <h2>Your next unforgettable experience starts here.</h2>
                <Link to="/events" className='hero-button'>Discover Events</Link>
            </section>

        </div>

    );
}

// Export compenenta pt a o folisi in App.js
export default Home;