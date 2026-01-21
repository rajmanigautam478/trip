import React from 'react';
import { motion } from 'framer-motion';
import { FiArrowRight, FiMapPin, FiClock, FiUsers } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import Destinations from '../components/Destinations';
import WhyChooseUs from '../components/WhyChooseUs';
import Testimonials from '../components/Testimonials';
import FAQ from './FAQ';

const Home = () => {
    const featuredTours = [
        { id: 1, title: 'European Adventure', location: 'Europe', duration: '14 Days', price: '$2,499', image: '🌍' },
        { id: 2, title: 'Asian Exploration', location: 'Asia', duration: '10 Days', price: '$1,899', image: '🏯' },
        { id: 3, title: 'Caribbean Paradise', location: 'Caribbean', duration: '7 Days', price: '$1,299', image: '🏝️' },
    ];

    return (
        <>
            <Hero />
            
            {/* Featured Tours Section */}
            <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
                <div className="max-w-7xl mx-auto px-4">
                    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} className="text-center mb-16">
                        <h2 className="text-4xl font-bold text-gray-900 mb-4">Featured Tours</h2>
                        <p className="text-xl text-gray-600">Discover our most popular destinations</p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {featuredTours.map((tour, idx) => (
                            <motion.div
                                key={tour.id}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.2 }}
                                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
                            >
                                <div className="text-6xl h-48 flex items-center justify-center bg-gradient-to-br from-primary/20 to-secondary/20">
                                    {tour.image}
                                </div>
                                <div className="p-6">
                                    <h3 className="text-2xl font-bold text-gray-900 mb-3">{tour.title}</h3>
                                    <div className="space-y-2 text-gray-600 mb-6">
                                        <div className="flex items-center gap-2">
                                            <FiMapPin size={18} className="text-primary" />
                                            <span>{tour.location}</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <FiClock size={18} className="text-primary" />
                                            <span>{tour.duration}</span>
                                        </div>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <span className="text-2xl font-bold text-primary">{tour.price}</span>
                                        <Link to="/tours" className="bg-primary hover:bg-primary-hover text-white p-3 rounded-full transition-colors">
                                            <FiArrowRight size={20} />
                                        </Link>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} className="text-center mt-12">
                        <Link to="/tours" className="inline-flex items-center gap-3 bg-gradient-to-r from-primary to-secondary text-white px-8 py-4 rounded-full font-bold hover:shadow-lg transition-all">
                            View All Tours
                            <FiArrowRight size={20} />
                        </Link>
                    </motion.div>
                </div>
            </section>

            <Destinations />
            <WhyChooseUs />
            <Testimonials />
            <FAQ />
        </>
    );
};

export default Home;
