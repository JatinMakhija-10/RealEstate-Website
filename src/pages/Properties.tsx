import React, { useState } from 'react';
import { Search, MapPin, Grid as GridIcon, List as ListIcon, Filter, SlidersHorizontal, Heart, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Input } from '../components/ui/Input';
import './Properties.css';

// Mock Data
const PROPERTIES = [
    {
        id: 1,
        title: 'Modern Architecture Villa',
        location: 'Golf Course Road, Gurgaon',
        price: '₹12.5 Cr',
        beds: 5,
        baths: 6,
        area: '6,200 sq ft',
        type: 'Villa',
        status: 'For Sale',
        image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    },
    {
        id: 2,
        title: 'Luxury Apartment with Sea View',
        location: 'Worli, South Mumbai',
        price: '₹8.2 Cr',
        beds: 3,
        baths: 3,
        area: '2,800 sq ft',
        type: 'Flat / Apartment',
        status: 'For Sale',
        image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    },
    {
        id: 3,
        title: 'Premium Independent House',
        location: 'Vasant Vihar, New Delhi',
        price: '₹35 Cr',
        beds: 6,
        baths: 7,
        area: '800 sq yds',
        type: 'Independent House',
        status: 'New',
        image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    },
    {
        id: 4,
        title: 'Spacious Builder Floor',
        location: 'Def Col, New Delhi',
        price: '₹6.5 Cr',
        beds: 4,
        baths: 4,
        area: '3,200 sq ft',
        type: 'Builder Floor',
        status: 'Price Drop',
        image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    },
    {
        id: 5,
        title: 'Contemporary Farmhouse',
        location: 'Chattarpur, New Delhi',
        price: '₹18 Cr',
        beds: 5,
        baths: 6,
        area: '2.5 Acres',
        type: 'Farmhouse',
        status: 'For Sale',
        image: 'https://images.unsplash.com/photo-1510798831971-661eb04b3739?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    },
    {
        id: 6,
        title: 'High-rise Luxury Apartment',
        location: 'Koramangala, Bangalore',
        price: '₹4.8 Cr',
        beds: 4,
        baths: 4,
        area: '3,800 sq ft',
        type: 'Flat / Apartment',
        status: 'For Sale',
        image: 'https://images.unsplash.com/photo-1449844908441-8829872d2607?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    }
];

export const Properties: React.FC = () => {
    const [viewMode, setViewMode] = useState<'grid' | 'map'>('grid');
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    return (
        <div className="rn-properties-page">
            {/* Page Header */}
            <div className="rn-page-header bg-navy text-white">
                <div className="container">
                    <h1 className="rn-page-title">Discover Properties</h1>
                    <p className="rn-page-subtitle text-gray-300">
                        Browse our exclusive collection of luxury real estate listings.
                    </p>
                </div>
            </div>

            <div className="container rn-properties-layout">
                {/* Mobile Filter Toggle */}
                <div className="rn-mobile-filter-toggle">
                    <Button
                        variant="outline"
                        leftIcon={<Filter size={18} />}
                        onClick={() => setIsSidebarOpen(true)}
                        fullWidth
                    >
                        Filters
                    </Button>
                </div>

                {/* Filter Sidebar */}
                <aside className={`rn-filter-sidebar ${isSidebarOpen ? 'rn-filter-sidebar--open' : ''}`}>
                    <div className="rn-filter-sidebar__header">
                        <h3>Filters</h3>
                        <button className="rn-close-btn" onClick={() => setIsSidebarOpen(false)}>×</button>
                    </div>

                    <div className="rn-filter-group">
                        <label>Location</label>
                        <Input placeholder="Enter city or locality" leftIcon={<MapPin size={16} />} />
                    </div>

                    <div className="rn-filter-group">
                        <label>Property Status</label>
                        <div className="rn-filter-chips">
                            <span className="rn-chip rn-chip--active">Buy</span>
                            <span className="rn-chip">Rent</span>
                            <span className="rn-chip">Commercial</span>
                        </div>
                    </div>

                    <div className="rn-filter-group">
                        <label>Budget (₹)</label>
                        <div className="rn-price-inputs">
                            <Input placeholder="Min" type="number" />
                            <span>-</span>
                            <Input placeholder="Max" type="number" />
                        </div>
                    </div>

                    <div className="rn-filter-group">
                        <label>Property Type</label>
                        <select className="rn-select">
                            <option>All Types</option>
                            <option>Flat / Apartment</option>
                            <option>Independent House</option>
                            <option>Builder Floor</option>
                            <option>Plot / Land</option>
                            <option>Commercial</option>
                        </select>
                    </div>

                    <div className="rn-filter-group">
                        <label>Bedrooms</label>
                        <div className="rn-filter-chips">
                            <span className="rn-chip">Any</span>
                            <span className="rn-chip">1+</span>
                            <span className="rn-chip">2+</span>
                            <span className="rn-chip">3+</span>
                            <span className="rn-chip rn-chip--active">4+</span>
                        </div>
                    </div>

                    <Button variant="primary" fullWidth className="mt-6">
                        Apply Filters
                    </Button>
                </aside>

                {/* Main Content */}
                <div className="rn-properties-main">
                    {/* Controls Bar */}
                    <div className="rn-properties-controls">
                        <div className="rn-results-count">
                            Showing <strong>{PROPERTIES.length}</strong> luxurious homes
                        </div>

                        <div className="rn-controls-actions">
                            <div className="rn-sort">
                                <span className="text-gray-500">Sort by:</span>
                                <select className="rn-select rn-select--inline">
                                    <option>Featured</option>
                                    <option>Newest First</option>
                                    <option>Price: Low to High</option>
                                    <option>Price: High to Low</option>
                                </select>
                            </div>

                            <div className="rn-view-toggle">
                                <button
                                    className={`rn-view-btn ${viewMode === 'grid' ? 'active' : ''}`}
                                    onClick={() => setViewMode('grid')}
                                    aria-label="Grid view"
                                >
                                    <GridIcon size={18} />
                                </button>
                                <button
                                    className={`rn-view-btn ${viewMode === 'map' ? 'active' : ''}`}
                                    onClick={() => setViewMode('map')}
                                    aria-label="Map view"
                                >
                                    <MapPin size={18} />
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Properties Grid */}
                    <div className={`rn-properties-grid ${viewMode === 'map' ? 'rn-properties-grid--compact' : ''}`}>
                        {PROPERTIES.map((property, idx) => (
                            <Card key={property.id} padding="none" hoverEffect className={`rn-property-card animate-fade-in-up delay-${(idx % 3 + 1) * 100}`}>
                                <div className="rn-property-card__image-wrap">
                                    <img src={property.image} alt={property.title} className="rn-property-card__image" />
                                    <div className="rn-property-card__badges">
                                        <Badge variant={property.status === 'New' ? 'success' : 'primary'}>
                                            {property.status}
                                        </Badge>
                                    </div>
                                    <button className="rn-property-card__fav">
                                        <Heart size={20} />
                                    </button>
                                    <div className="rn-property-card__price">{property.price}</div>
                                </div>

                                <div className="rn-property-card__content">
                                    <h3 className="rn-property-card__title">{property.title}</h3>
                                    <div className="rn-property-card__location">
                                        <MapPin size={16} /> {property.location}
                                    </div>

                                    <div className="rn-property-card__features">
                                        <div className="rn-feature">
                                            <strong>{property.beds}</strong> Beds
                                        </div>
                                        <div className="rn-feature-divider"></div>
                                        <div className="rn-feature">
                                            <strong>{property.baths}</strong> Baths
                                        </div>
                                        <div className="rn-feature-divider"></div>
                                        <div className="rn-feature">
                                            <strong>{property.area}</strong>
                                        </div>
                                    </div>
                                </div>
                            </Card>
                        ))}
                    </div>

                    {/* Pagination */}
                    <div className="rn-pagination">
                        <Button variant="outline" leftIcon={<ChevronLeft size={16} />}>Previous</Button>
                        <div className="rn-pagination__pages">
                            <button className="rn-page-btn active">1</button>
                            <button className="rn-page-btn">2</button>
                            <button className="rn-page-btn">3</button>
                            <span className="rn-page-dots">...</span>
                            <button className="rn-page-btn">10</button>
                        </div>
                        <Button variant="outline" rightIcon={<ChevronRight size={16} />}>Next</Button>
                    </div>
                </div>
            </div>
        </div>
    );
};
