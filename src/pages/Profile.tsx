import React from 'react';
import { Mail, Phone, MapPin, Award, Star, Briefcase, ChevronRight } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import './Profile.css';

export const Profile: React.FC = () => {
    return (
        <div className="rn-profile-page">
            {/* Page Header */}
            <div className="rn-page-header bg-navy text-white text-center">
                <div className="container">
                    <h1 className="rn-page-title">Meet the Founder</h1>
                    <p className="rn-page-subtitle text-gray-300">
                        A decade of excellence in connecting clients with India's most prestigious properties.
                    </p>
                </div>
            </div>

            <div className="container rn-profile-layout">
                {/* Main Profile Image & Actions */}
                <div className="rn-profile-sidebar">
                    <div className="rn-profile-image-wrap">
                        <img
                            src="https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                            alt="Vikram Singh"
                            className="rn-profile-image"
                        />
                    </div>

                    <Card padding="md" className="rn-profile-contact-card">
                        <h3 className="text-xl font-heading text-navy mb-4 border-b pb-2">Direct Contact</h3>

                        <div className="flex flex-col gap-3">
                            <a href="tel:+919876543210" className="flex items-center gap-3 text-gray-600 hover:text-navy transition">
                                <Phone size={18} className="text-gold" /> +91 98765 43210
                            </a>
                            <a href="mailto:vikram@realnestpro.in" className="flex items-center gap-3 text-gray-600 hover:text-navy transition">
                                <Mail size={18} className="text-gold" /> vikram@realnestpro.in
                            </a>
                            <div className="flex items-center gap-3 text-gray-600">
                                <MapPin size={18} className="text-gold" /> Connaught Place, New Delhi
                            </div>
                        </div>

                        <Button style={{ backgroundColor: '#25D366', color: 'white', border: 'none' }} fullWidth className="mt-6">
                            Chat on WhatsApp
                        </Button>
                    </Card>
                </div>

                {/* Main Profile Info */}
                <div className="rn-profile-content">
                    <div className="mb-8">
                        <h2 className="text-4xl font-heading text-navy mb-2">Vikram Singh</h2>
                        <span className="text-xl text-gold block mb-6">Principal Broker & Luxury Specialist</span>

                        <div className="prose text-gray-600 leading-relaxed">
                            <p>
                                With over 15 years of dedicated experience in the Indian luxury real estate market, Vikram Singh has established himself as the premier advisor for distinguished clients seeking exceptional properties in Delhi NCR, Mumbai, and beyond.
                            </p>
                            <br />
                            <p>
                                His profound understanding of market dynamics, coupled with an extensive elite network, ensures that his clients gain access to the most exclusive, often off-market, opportunities. Vikram is renowned for his unwavering commitment to discretion, integrity, and unparalleled service.
                            </p>
                        </div>
                    </div>

                    {/* Stats Grid */}
                    <div className="rn-profile-stats mb-10">
                        <div className="rn-stat-box flex flex-col items-center justify-center p-6 bg-white border border-gray-100 rounded-xl shadow-sm">
                            <Award className="text-gold mb-2" size={32} />
                            <strong className="text-3xl text-navy font-heading">₹500Cr+</strong>
                            <span className="text-sm text-gray-500">Career Volume</span>
                        </div>
                        <div className="rn-stat-box flex flex-col items-center justify-center p-6 bg-white border border-gray-100 rounded-xl shadow-sm">
                            <Briefcase className="text-gold mb-2" size={32} />
                            <strong className="text-3xl text-navy font-heading">15+</strong>
                            <span className="text-sm text-gray-500">Years Experience</span>
                        </div>
                        <div className="rn-stat-box flex flex-col items-center justify-center p-6 bg-white border border-gray-100 rounded-xl shadow-sm">
                            <Star className="text-gold mb-2" size={32} />
                            <strong className="text-3xl text-navy font-heading">200+</strong>
                            <span className="text-sm text-gray-500">Happy Families</span>
                        </div>
                    </div>

                    <div className="mb-10">
                        <h3 className="text-2xl font-heading text-navy mb-6">Areas of Expertise</h3>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="flex items-center gap-2 text-gray-600"><ChevronRight size={18} className="text-gold" /> Ultra-Luxury Villas</div>
                            <div className="flex items-center gap-2 text-gray-600"><ChevronRight size={18} className="text-gold" /> High-Rise Penthouses</div>
                            <div className="flex items-center gap-2 text-gray-600"><ChevronRight size={18} className="text-gold" /> Commercial Investments</div>
                            <div className="flex items-center gap-2 text-gray-600"><ChevronRight size={18} className="text-gold" /> Off-Market Acquisitions</div>
                            <div className="flex items-center gap-2 text-gray-600"><ChevronRight size={18} className="text-gold" /> NRI Real Estate Services</div>
                            <div className="flex items-center gap-2 text-gray-600"><ChevronRight size={18} className="text-gold" /> Joint Ventures</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
