import React, { useState } from 'react';
import santorini from '../assets/santorini.png';
import kyoto from '../assets/kyoto.png';
import bali from '../assets/bali.png';
import { motion } from 'framer-motion';
import { FiMapPin, FiStar, FiArrowRight } from 'react-icons/fi';

const destinations = [
    {
        id: 1,
        name: 'Santorini, Greece',
        image: santorini,
        price: '$1,299',
        rating: 4.9,
        reviews: 328,
        description: 'Experience the white-washed buildings and stunning sunsets.',
        tags: ['Romantic', 'Scenic', 'Luxury'],
    },
    {
        id: 2,
        name: 'Kyoto, Japan',
        image: kyoto,
        price: '$1,599',
        rating: 4.8,
        reviews: 456,
        description: 'Immerse yourself in ancient traditions and cherry blossoms.',
        tags: ['Cultural', 'Historic', 'Adventure'],
    },
    {
        id: 3,
        name: 'Bali, Indonesia',
        image: bali,
        price: '$899',
        rating: 4.7,
        reviews: 512,
        description: 'Relax in luxury villas surrounded by lush tropical jungles.',
        tags: ['Beach', 'Relaxation', 'Nature'],
    },
];

const Destinations = () => {
    const [hoveredId, setHoveredId] = useState(null);

    return (
        <section className="py-24 bg-gradient-to-b from-white via-gray-50 to-white relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                {/* Header */}
                <div className="text-center mb-20">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="inline-block mb-4"
                    >
                        <span className="px-4 py-2 bg-primary/10 rounded-full text-primary text-sm font-semibold">🌍 Destinations</span>
                    </motion.div>

                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="text-4xl md:text-5xl font-bold text-gray-900 mb-4"
                    >
                        Popular Destinations
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="text-gray-600 max-w-2xl mx-auto text-lg"
                    >
                        Explore our top-rated locations selected for the ultimate travel experience.
                    </motion.p>
                </div>

                {/* Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {destinations.map((dest, index) => (
                        <motion.div
                            key={dest.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.15 }}
                            onMouseEnter={() => setHoveredId(dest.id)}
                            onMouseLeave={() => setHoveredId(null)}
                            className="group h-full"
                        >
                            <motion.div
                                whileHover={{ y: -12 }}
                                className="bg-white rounded-3xl shadow-lg hover:shadow-2xl overflow-hidden cursor-pointer h-full transition-all duration-300 border border-gray-100"
                            >
                                {/* Image Container */}
                                <div className="relative h-72 overflow-hidden bg-gray-200">
                                    <motion.img
                                        src={dest.image}
                                        alt={dest.name}
                                        className="w-full h-full object-cover transition-transform duration-700"
                                        animate={hoveredId === dest.id ? { scale: 1.1 } : { scale: 1 }}
                                    />
                                    
                                    {/* Gradient Overlay */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                                    {/* Price Badge */}
                                    <motion.div 
                                        className="absolute top-4 right-4 bg-gradient-to-r from-primary to-secondary text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg"
                                    >
                                        {dest.price}
                                    </motion.div>

                                    {/* Rating Badge */}
                                    <motion.div
                                        className="absolute bottom-4 left-4 bg-white/95 backdrop-blur px-3 py-2 rounded-full flex items-center gap-2 shadow-md"
                                        whileHover={{ scale: 1.1 }}
                                    >
                                        <FiStar className="text-yellow-500 fill-yellow-500" size={16} />
                                        <span className="font-bold text-gray-900">{dest.rating}</span>
                                        <span className="text-gray-600 text-xs">({dest.reviews})</span>
                                    </motion.div>
                                </div>

                                {/* Content */}
                                <div className="p-6 flex flex-col h-full">
                                    <h3 className="text-2xl font-bold text-gray-900 mb-2 group-hover:text-primary transition-colors">
                                        {dest.name}
                                    </h3>
                                    <p className="text-gray-600 text-sm mb-6 flex-grow">{dest.description}</p>

                                    {/* Tags */}
                                    <div className="flex flex-wrap gap-2 mb-6">
                                        {dest.tags.map((tag) => (
                                            <span
                                                key={tag}
                                                className="px-3 py-1 bg-primary/10 text-primary text-xs font-semibold rounded-full"
                                            >
                                                {tag}
                                            </span>
                                        ))}
                                    </div>

                                    {/* CTA Button */}
                                    <motion.button
                                        whileHover={{ x: 5 }}
                                        className="w-full bg-gradient-to-r from-primary to-secondary text-white py-3 rounded-lg font-semibold flex items-center justify-center gap-2 hover:shadow-lg transition-all"
                                    >
                                        Explore <FiArrowRight />
                                    </motion.button>
                                </div>
                            </motion.div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Destinations;
