import React from 'react';
import { Building2, Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';
import './Footer.css';

export const Footer: React.FC = () => {
    return (
        <footer className="rn-footer">
            <div className="container">
                <div className="rn-footer__grid">
                    {/* Brand Info */}
                    <div className="rn-footer__brand">
                        <a href="/" className="rn-footer__logo">
                            <Building2 className="rn-footer__logo-icon" />
                            <span className="rn-footer__logo-text">RealNest <span>Pro</span></span>
                        </a>
                        <p className="rn-footer__desc">
                            Your premium destination for buying, selling, and renting extraordinary properties worldwide.
                        </p>
                        <div className="rn-footer__socials">
                            <a href="#" aria-label="Facebook"><Facebook size={20} /></a>
                            <a href="#" aria-label="Twitter"><Twitter size={20} /></a>
                            <a href="#" aria-label="Instagram"><Instagram size={20} /></a>
                            <a href="#" aria-label="LinkedIn"><Linkedin size={20} /></a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="rn-footer__links">
                        <h4 className="rn-footer__title">Quick Links</h4>
                        <ul>
                            <li><a href="#">Properties for Sale</a></li>
                            <li><a href="#">Properties for Rent</a></li>
                            <li><a href="#">Commercial Real Estate</a></li>
                            <li><a href="#">Home Valuation</a></li>
                            <li><a href="#">Our Agents</a></li>
                        </ul>
                    </div>

                    {/* Support */}
                    <div className="rn-footer__links">
                        <h4 className="rn-footer__title">Support</h4>
                        <ul>
                            <li><a href="#">Help Center</a></li>
                            <li><a href="#">Terms of Service</a></li>
                            <li><a href="#">Privacy Policy</a></li>
                            <li><a href="#">Cookie Policy</a></li>
                            <li><a href="#">Sitemap</a></li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div className="rn-footer__contact">
                        <h4 className="rn-footer__title">Contact Us</h4>
                        <ul className="rn-footer__contact-list">
                            <li>
                                <MapPin size={18} className="rn-footer__contact-icon" />
                                <span>123 Luxury Ave, Suite 500<br />Beverly Hills, CA 90210</span>
                            </li>
                            <li>
                                <Phone size={18} className="rn-footer__contact-icon" />
                                <span>+1 (800) 123-4567</span>
                            </li>
                            <li>
                                <Mail size={18} className="rn-footer__contact-icon" />
                                <span>contact@realnestpro.com</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="rn-footer__bottom">
                    <p>&copy; {new Date().getFullYear()} RealNest Pro. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};
