import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiClock, FiMapPin, FiDollarSign, FiArrowRight, FiStar, FiFilter, FiX } from 'react-icons/fi';

const tours = [
    {
        id: 1,
        title: 'European Grand Tour',
        duration: '14 Days',
        price: '$2,499',
        rating: 4.8,
        location: 'Europe',
        image: 'https://images.unsplash.com/photo-1471306224500-6d0d218be372?auto=format&fit=crop&q=80',
        category: 'cultural'
    },
    {
        id: 2,
        title: 'Asian Adventure',
        duration: '10 Days',
        price: '$1,899',
        rating: 4.7,
        location: 'Asia',
        image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&q=80',
        category: 'adventure'
    },
    {
        id: 3,
        title: 'Island Hopping',
        duration: '7 Days',
        price: '$1,299',
        rating: 4.9,
        location: 'Caribbean',
        image: 'https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?auto=format&fit=crop&q=80',
        category: 'beach'
    },
    {
        id: 4,
        title: 'Safari Expedition',
        duration: '9 Days',
        price: '$3,199',
        rating: 4.6,
        location: 'Africa',
        image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&q=80',
        category: 'wildlife'
    },
    {
        id: 5,
        title: 'Inca Trail Trek',
        duration: '6 Days',
        price: '$1,599',
        rating: 4.9,
        location: 'Peru',
        image: 'https://images.unsplash.com/photo-1587595431973-160d0d94add1?auto=format&fit=crop&q=80',
        category: 'adventure'
    },
    {
        id: 6,
        title: 'Great Barrier Reef',
        duration: '5 Days',
        price: '$1,399',
        rating: 4.8,
        location: 'Australia',
        image: 'https://images.unsplash.com/photo-1582967788606-a171f1080ca8?auto=format&fit=crop&q=80',
        category: 'beach'
    },
    {
        id: 7,
        title: 'Santorini Escape',
        duration: '8 Days',
        price: '$2,199',
        rating: 4.7,
        location: 'Greece',
        image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&q=80',
        category: 'cultural'
    },
    {
        id: 8,
        title: 'Kyoto Cultural Tour',
        duration: '11 Days',
        price: '$2,699',
        rating: 4.9,
        location: 'Japan',
        image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&q=80',
        category: 'cultural'
    },
];

const Tours = () => {
    const [filter, setFilter] = useState('all');
    const [sortBy, setSortBy] = useState('popularity');

    const categories = ['all', 'adventure', 'beach', 'cultural', 'wildlife'];

    const filteredTours = filter === 'all' 
        ? tours 
        : tours.filter(tour => tour.category === filter);

    const sortedTours = [...filteredTours].sort((a, b) => {
        if (sortBy === 'price-low') return parseInt(a.price) - parseInt(b.price);
        if (sortBy === 'price-high') return parseInt(b.price) - parseInt(a.price);
        if (sortBy === 'rating') return b.rating - a.rating;
        return 0;
    });

    return (
        <div className="pt-20 min-h-screen bg-gradient-to-b from-gray-50 to-white">
            {/* Header */}
            <div className="bg-gradient-to-r from-primary to-secondary text-white py-12">
                <div className="max-w-7xl mx-auto px-4">
                    <motion.h1 initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl md:text-5xl font-bold mb-4">
                        Explore Our Tours
                    </motion.h1>
                    <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="text-lg opacity-90">
                        Choose from {tours.length} amazing destinations around the world
                    </motion.p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                {/* Filters and Sort */}
                <div className="mb-8 space-y-4">
                    <div className="flex flex-wrap gap-3 items-center">
                        <FiFilter size={20} className="text-gray-600" />
                        {categories.map(cat => (
                            <button
                                key={cat}
                                onClick={() => setFilter(cat)}
                                className={`px-4 py-2 rounded-full font-medium transition-all capitalize ${
                                    filter === cat
                                        ? 'bg-primary text-white shadow-lg'
                                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                                }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>

                    <div className="flex flex-wrap gap-4 items-center">
                        <label className="font-semibold text-gray-700">Sort by:</label>
                        <select
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value)}
                            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                        >
                            <option value="popularity">Popularity</option>
                            <option value="price-low">Price: Low to High</option>
                            <option value="price-high">Price: High to Low</option>
                            <option value="rating">Highest Rating</option>
                        </select>
                    </div>
                </div>

                {/* Tours Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {sortedTours.map((tour, idx) => (
                        <motion.div
                            key={tour.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group"
                        >
                            {/* Tour Image */}
                            <div className="relative h-48 overflow-hidden bg-gray-200">
                                <img
                                    src={tour.image}
                                    alt={tour.title}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                                />
                                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-2 rounded-full flex items-center gap-1">
                                    <FiStar className="text-yellow-400 fill-yellow-400" size={16} />
                                    <span className="font-bold text-gray-900">{tour.rating}</span>
                                </div>
                            </div>

                            {/* Tour Info */}
                            <div className="p-6">
                                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary transition-colors">
                                    {tour.title}
                                </h3>

                                <div className="space-y-2 text-gray-600 mb-6 text-sm">
                                    <div className="flex items-center gap-2">
                                        <FiMapPin size={16} className="text-primary flex-shrink-0" />
                                        <span>{tour.location}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <FiClock size={16} className="text-primary flex-shrink-0" />
                                        <span>{tour.duration}</span>
                                    </div>
                                </div>

                                <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                                    <div>
                                        <p className="text-xs text-gray-500 mb-1">Starting from</p>
                                        <p className="text-2xl font-bold text-primary">{tour.price}</p>
                                    </div>
                                    <Link
                                        to={`/checkout/${tour.id}`}
                                        className="bg-gradient-to-r from-primary to-secondary text-white p-3 rounded-full hover:shadow-lg transition-all"
                                    >
                                        <FiArrowRight size={20} />
                                    </Link>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {sortedTours.length === 0 && (
                    <div className="text-center py-12">
                        <p className="text-xl text-gray-600">No tours found in this category.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Tours;
