import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Building2 } from 'lucide-react';
import { Button } from '../ui/Button';
import './Navbar.css';

export const Navbar: React.FC = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navClasses = `rn-navbar ${isScrolled ? 'rn-navbar--scrolled' : ''}`;

    return (
        <header className={navClasses}>
            <div className="container rn-navbar__container">
                {/* Logo */}
                <a href="/" className="rn-navbar__logo group">
                    <Building2 className="rn-navbar__logo-icon" />
                    <span className="rn-navbar__logo-text">RealNest <span className="rn-navbar__logo-pro">Pro</span></span>
                </a>

                {/* Desktop Nav */}
                <nav className="rn-navbar__desktop-nav">
                    <ul className="rn-navbar__nav-list">
                        <li><Link to="/" className="rn-navbar__nav-link rn-navbar__nav-link--active">Home</Link></li>
                        <li><Link to="/properties" className="rn-navbar__nav-link">Buy</Link></li>
                        <li><Link to="/properties" className="rn-navbar__nav-link">Rent</Link></li>
                        <li><Link to="/valuation" className="rn-navbar__nav-link">Valuation</Link></li>
                        <li><Link to="/profile" className="rn-navbar__nav-link">Founder Profile</Link></li>
                    </ul>
                </nav>

                {/* Desktop Actions */}
                <div className="rn-navbar__actions">
                    <Button variant="ghost" className="rn-navbar__login-btn">Log In</Button>
                    <Button style={{ backgroundColor: '#25D366', color: 'white', border: 'none' }}>WhatsApp Us</Button>
                </div>

                {/* Mobile Menu Toggle */}
                <button
                    className="rn-navbar__mobile-toggle"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    aria-label="Toggle menu"
                >
                    {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Nav Drawer */}
            <div className={`rn-navbar__mobile-drawer ${isMobileMenuOpen ? 'rn-navbar__mobile-drawer--open' : ''}`}>
                <nav className="rn-navbar__mobile-nav">
                    <ul className="rn-navbar__mobile-list">
                        <li><Link to="/" className="rn-navbar__mobile-link">Home</Link></li>
                        <li><Link to="/properties" className="rn-navbar__mobile-link">Buy</Link></li>
                        <li><Link to="/properties" className="rn-navbar__mobile-link">Rent</Link></li>
                        <li><Link to="/valuation" className="rn-navbar__mobile-link">Valuation</Link></li>
                        <li><Link to="/profile" className="rn-navbar__mobile-link">Founder Profile</Link></li>
                    </ul>
                    <div className="rn-navbar__mobile-actions">
                        <Button variant="outline" fullWidth className="mb-2">Log In</Button>
                        <Button style={{ backgroundColor: '#25D366', color: 'white', border: 'none' }} fullWidth>WhatsApp Us</Button>
                    </div>
                </nav>
            </div>
        </header>
    );
};
