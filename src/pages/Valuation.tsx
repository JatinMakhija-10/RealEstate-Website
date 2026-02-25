import React from 'react';
import { Home, DollarSign, TrendingUp, CheckCircle2 } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Card } from '../components/ui/Card';
import './Valuation.css';

export const Valuation: React.FC = () => {
    return (
        <div className="rn-val-page">
            {/* Hero Section */}
            <section className="rn-val-hero text-center text-white">
                <div className="rn-val-hero__bg">
                    <img
                        src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80"
                        alt="Valuation Background"
                        className="rn-val-hero__img opacity-30"
                    />
                </div>
                <div className="container rn-val-hero__content">
                    <h1 className="rn-val-title mb-4">What's Your Home Worth?</h1>
                    <p className="rn-val-subtitle mb-8 text-gray-300 mx-auto">
                        Get an instant, data-driven estimate of your property's value based on real-time market trends.
                    </p>

                    <div className="rn-val-search glass">
                        <Input
                            placeholder="Enter your home address"
                            leftIcon={<Home size={20} />}
                            fullWidth
                            className="rn-val-input"
                        />
                        <Button variant="primary" size="lg" className="rn-val-btn w-full md:w-auto mt-4 md:mt-0">
                            Get Valuation
                        </Button>
                    </div>
                </div>
            </section>

            {/* How it Works */}
            <section className="rn-val-steps section-padding bg-gray-50">
                <div className="container">
                    <h2 className="text-center font-heading text-3xl md:text-4xl text-navy mb-12">
                        Smart Valuation, <span className="text-gold">Simplified</span>
                    </h2>

                    <div className="rn-val-steps-grid">
                        <Card padding="lg" hoverEffect className="text-center border-none shadow-sm">
                            <div className="mx-auto w-16 h-16 rounded-full bg-gold/10 text-gold flex items-center justify-center mb-6">
                                <Home size={32} />
                            </div>
                            <h3 className="text-xl font-heading text-navy mb-3">1. Enter Address</h3>
                            <p className="text-gray-500 text-sm">
                                Provide your property location so our AI can analyze local comps and market shifts.
                            </p>
                        </Card>

                        <Card padding="lg" hoverEffect className="text-center border-none shadow-sm">
                            <div className="mx-auto w-16 h-16 rounded-full bg-navy/10 text-navy flex items-center justify-center mb-6">
                                <TrendingUp size={32} />
                            </div>
                            <h3 className="text-xl font-heading text-navy mb-3">2. Market Analysis</h3>
                            <p className="text-gray-500 text-sm">
                                We review deeply modeled data comparing recent sales and neighborhood demand.
                            </p>
                        </Card>

                        <Card padding="lg" hoverEffect className="text-center border-none shadow-sm">
                            <div className="mx-auto w-16 h-16 rounded-full bg-green-500/10 text-green-500 flex items-center justify-center mb-6">
                                <DollarSign size={32} />
                            </div>
                            <h3 className="text-xl font-heading text-navy mb-3">3. Instant Estimate</h3>
                            <p className="text-gray-500 text-sm">
                                Get a comprehensive breakdown of your home's estimated value and rental yield.
                            </p>
                        </Card>
                    </div>
                </div>
            </section>

            {/* Trust Section */}
            <section className="rn-val-trust section-padding bg-white">
                <div className="container">
                    <div className="rn-val-trust-grid">
                        <div className="rn-val-trust-content">
                            <h2 className="font-heading text-3xl md:text-4xl text-navy mb-6">
                                Why trust RealNest Pro?
                            </h2>
                            <ul className="rn-val-list space-y-4 mb-8">
                                <li className="flex items-start gap-3">
                                    <CheckCircle2 className="text-gold mt-1" size={20} />
                                    <div>
                                        <strong className="block text-navy">Bank-Grade Accuracy</strong>
                                        <span className="text-sm text-gray-500">Our algorithms process millions of data points daily.</span>
                                    </div>
                                </li>
                                <li className="flex items-start gap-3">
                                    <CheckCircle2 className="text-gold mt-1" size={20} />
                                    <div>
                                        <strong className="block text-navy">100% Free & Confidential</strong>
                                        <span className="text-sm text-gray-500">Your data is never shared. The valuation is yours to keep.</span>
                                    </div>
                                </li>
                                <li className="flex items-start gap-3">
                                    <CheckCircle2 className="text-gold mt-1" size={20} />
                                    <div>
                                        <strong className="block text-navy">Expert Agent Review</strong>
                                        <span className="text-sm text-gray-500">Optionally connect with a specialist for a verified appraisal.</span>
                                    </div>
                                </li>
                            </ul>
                            <Button variant="outline" size="lg">Speak with an Agent</Button>
                        </div>

                        <div className="rn-val-trust-image relative">
                            <img
                                src="https://images.unsplash.com/photo-1556156653-e5a7c69cc263?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                                alt="Agent Consulting"
                                className="rounded-2xl shadow-xl z-10 relative"
                            />
                            <div className="absolute -bottom-6 -left-6 w-full h-full border-2 border-gold rounded-2xl -z-10"></div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};
