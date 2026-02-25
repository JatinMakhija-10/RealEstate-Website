import React from 'react';
import './Home.css';
import { Button } from '../components/ui/Button';

export const Home: React.FC = () => {
    return (
        <div className="rn-home">
            {/* Hero Section */}
            <section className="rn-hero">
                <div className="rn-hero__bg">
                    <img
                        src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
                        alt="Luxury Home"
                        className="rn-hero__bg-img animate-reveal"
                    />
                    <div className="rn-hero__overlay"></div>
                </div>

                <div className="container rn-hero__content">
                    <h1 className="rn-hero__title animate-fade-in-up">
                        Find Your Dream <br />
                        <span className="text-gold">Home in India</span>
                    </h1>
                    <p className="rn-hero__subtitle animate-fade-in-up delay-100">
                        Partner with a trusted advisor for premium real estate across top Indian locations.
                    </p>

                    <div className="rn-hero__search-bar glass animate-fade-in-up delay-200">
                        <div className="rn-hero__search-input">
                            <label>Location</label>
                            <input type="text" placeholder="City, Locality, or Pincode" />
                        </div>
                        <div className="rn-hero__search-input">
                            <label>Property Type</label>
                            <select>
                                <option>Any Type</option>
                                <option>Flat / Apartment</option>
                                <option>Independent House</option>
                                <option>Builder Floor</option>
                                <option>Plot / Land</option>
                                <option>Commercial Space</option>
                            </select>
                        </div>
                        <div className="rn-hero__search-input">
                            <label>Budget</label>
                            <select>
                                <option>Any Budget</option>
                                <option>₹50 Lacs - ₹1 Cr</option>
                                <option>₹1 Cr - ₹3 Cr</option>
                                <option>₹3 Cr - ₹5 Cr</option>
                                <option>₹5 Cr+</option>
                            </select>
                        </div>
                        <Button variant="primary" size="lg" className="rn-hero__search-btn">
                            Search
                        </Button>
                    </div>
                </div>
            </section>

            {/* Featured Section Placeholder */}
            <section className="container" style={{ padding: '6rem 2rem', textAlign: 'center' }}>
                <h2>Featured Listings</h2>
                <p style={{ color: 'var(--c-text-muted)', marginTop: '1rem' }}>Coming soon...</p>
            </section>
        </div>
    );
};
