import React from 'react';
import { MapPin, BedDouble, Bath, Square, Calendar, Heart, Share2, Phone, Mail, CheckCircle2 } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Input } from '../components/ui/Input';
import './PropertyDetail.css';

export const PropertyDetail: React.FC = () => {
    return (
        <div className="rn-property-detail bg-gray-50 pb-24">
            {/* Header Gallery */}
            <div className="rn-gallery">
                <div className="rn-gallery__main">
                    <img src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" alt="Main View" />
                </div>
                <div className="rn-gallery__thumbnails">
                    <img src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" alt="Pool" />
                    <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" alt="Kitchen" />
                    <img src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" alt="Living Room" />
                    <div className="rn-gallery__more">
                        <span>+12 Photos</span>
                    </div>
                </div>
            </div>

            <div className="container rn-detail-layout">
                {/* Main Content */}
                <div className="rn-detail-main">
                    <div className="flex justify-between items-start mb-6">
                        <div>
                            <div className="flex items-center gap-3 mb-2">
                                <Badge variant="success">For Sale</Badge>
                                <span className="text-gray-500 text-sm flex items-center gap-1"><Calendar size={14} /> Listed 2 days ago</span>
                            </div>
                            <h1 className="text-3xl md:text-4xl font-heading text-navy mb-2">Modern Architecture Villa</h1>
                            <p className="flex items-center gap-2 text-gray-500"><MapPin size={18} /> Golf Course Road, Sector 54, Gurgaon</p>
                        </div>
                        <div className="text-right">
                            <div className="text-4xl font-heading text-navy font-bold">₹12.5 Cr</div>
                            <p className="text-gray-500 mt-1">₹20,161 / sq ft</p>
                        </div>
                    </div>

                    <div className="rn-detail-stats glass-dark text-white rounded-xl p-6 mb-8 flex justify-between">
                        <div className="text-center">
                            <BedDouble className="mx-auto mb-2 text-gold" size={24} />
                            <strong className="block text-xl">5</strong>
                            <span className="text-sm text-gray-300">Beds</span>
                        </div>
                        <div className="w-px bg-white/20"></div>
                        <div className="text-center">
                            <Bath className="mx-auto mb-2 text-gold" size={24} />
                            <strong className="block text-xl">6</strong>
                            <span className="text-sm text-gray-300">Baths</span>
                        </div>
                        <div className="w-px bg-white/20"></div>
                        <div className="text-center">
                            <Square className="mx-auto mb-2 text-gold" size={24} />
                            <strong className="block text-xl">6,200</strong>
                            <span className="text-sm text-gray-300">Sq Ft</span>
                        </div>
                        <div className="w-px bg-white/20"></div>
                        <div className="text-center">
                            <CheckCircle2 className="mx-auto mb-2 text-gold" size={24} />
                            <strong className="block text-xl">Villa</strong>
                            <span className="text-sm text-gray-300">Type</span>
                        </div>
                    </div>

                    <div className="mb-10">
                        <h2 className="text-2xl font-heading text-navy mb-4">About this Property</h2>
                        <div className="prose text-gray-600 leading-relaxed">
                            <p>
                                An architectural masterpiece located in the highly coveted enclave of Golf Course Road.
                                This stunning contemporary villa offers unparalleled luxury and sophistication, featuring seamless
                                indoor-outdoor living, panoramic city views, and state-of-the-art smart home technology.
                            </p>
                            <br />
                            <p>
                                The open-concept main floor features soaring 14-foot ceilings, automated doors,
                                and a chef's kitchen clad in Italian marble with top-of-the-line appliances. The primary suite
                                is a true sanctuary with a private terrace, dual walk-in closets, and a spa-like bathroom
                                featuring a soaking tub and oversized steam shower.
                            </p>
                        </div>
                    </div>

                    <div className="mb-10">
                        <h2 className="text-2xl font-heading text-navy mb-4">Amenities</h2>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-gray-600">
                            <div className="flex items-center gap-2"><CheckCircle2 size={16} className="text-gold" /> Infinity Pool</div>
                            <div className="flex items-center gap-2"><CheckCircle2 size={16} className="text-gold" /> Home Theater</div>
                            <div className="flex items-center gap-2"><CheckCircle2 size={16} className="text-gold" /> Wine Cellar</div>
                            <div className="flex items-center gap-2"><CheckCircle2 size={16} className="text-gold" /> Smart Home System</div>
                            <div className="flex items-center gap-2"><CheckCircle2 size={16} className="text-gold" /> 4-Car Garage</div>
                            <div className="flex items-center gap-2"><CheckCircle2 size={16} className="text-gold" /> Outdoor Kitchen</div>
                        </div>
                    </div>
                </div>

                {/* Sidebar */}
                <div className="rn-detail-sidebar">
                    <Card padding="lg" className="sticky top-24">
                        <h3 className="text-xl font-heading text-navy mb-6 border-b pb-4">Contact Agent</h3>

                        <div className="flex items-center gap-4 mb-6">
                            <img
                                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
                                alt="Agent"
                                className="w-16 h-16 rounded-full object-cover"
                            />
                            <div>
                                <strong className="block text-navy text-lg">Priya Sharma</strong>
                                <span className="text-gray-500 text-sm">Principal Founder</span>
                            </div>
                        </div>

                        <div className="flex flex-col gap-2 mb-6">
                            <div className="flex gap-2 w-full">
                                <Button variant="outline" fullWidth leftIcon={<Phone size={16} />}>Call</Button>
                                <Button variant="outline" fullWidth leftIcon={<Mail size={16} />}>Email</Button>
                            </div>
                            <Button style={{ backgroundColor: '#25D366', color: 'white', border: 'none' }} fullWidth >
                                WhatsApp
                            </Button>
                        </div>

                        <form className="flex flex-col gap-4">
                            <Input placeholder="Your Name" />
                            <Input placeholder="Your Email" type="email" />
                            <Input placeholder="Your Phone" type="tel" />
                            <textarea
                                className="rn-input"
                                style={{ height: '100px', paddingTop: '0.5rem' }}
                                placeholder="I am interested in this property..."
                            ></textarea>
                            <Button variant="primary" fullWidth className="mt-2">Request Tour</Button>
                        </form>

                        <div className="flex gap-4 mt-6 pt-4 border-t">
                            <button className="flex-1 flex items-center justify-center gap-2 text-gray-500 hover:text-navy transition">
                                <Heart size={18} /> Save
                            </button>
                            <button className="flex-1 flex items-center justify-center gap-2 text-gray-500 hover:text-navy transition">
                                <Share2 size={18} /> Share
                            </button>
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
};
