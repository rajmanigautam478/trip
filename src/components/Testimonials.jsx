import React from 'react';
import { FiStar, FiMessageCircle } from 'react-icons/fi';
import { FaQuoteLeft } from 'react-icons/fa';
import { motion } from 'framer-motion';

const testimonials = [
    {
        id: 1,
        name: 'Sarah Johnson',
        role: 'Travel Enthusiast',
        image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80',
        content: 'The best travel agency I have ever used. Everything was perfectly organized from start to finish. Highly recommended!',
        rating: 5,
        destination: 'Europe Tour'
    },
    {
        id: 2,
        name: 'Michael Chen',
        role: 'Adventure Seeker',
        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80',
        content: 'Incredible experience! The Safari Expedition was a dream come true. Professional guides and amazing accommodations.',
        rating: 5,
        destination: 'African Safari'
    },
    {
        id: 3,
        name: 'Emily Davis',
        role: 'Family Traveler',
        image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80',
        content: 'We had a wonderful family vacation in Europe. The itinerary was well-paced and kid-friendly. Thank you Trawwel!',
        rating: 4,
        destination: 'Family Europe'
    }
];

const Testimonials = () => {
    return (
        <div className="w-full py-24 bg-gradient-to-b from-white via-gray-50 to-white relative overflow-hidden">
            {/* Background Decorations */}
            <div className="absolute top-10 right-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl"></div>
            <div className="absolute bottom-10 left-10 w-72 h-72 bg-secondary/5 rounded-full blur-3xl"></div>

            <div className="w-full px-4 sm:px-6 lg:px-8 relative z-10">
                {/* Header */}
                <div className="text-center mb-20">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="inline-block mb-4"
                    >
                        <span className="px-4 py-2 bg-secondary/10 rounded-full text-secondary text-sm font-bold">💬 Testimonials</span>
                    </motion.div>

                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-5xl md:text-6xl font-black text-gray-900 mb-6"
                    >
                        What <span className="bg-gradient-to-r from-secondary to-primary bg-clip-text text-transparent">Travelers Say</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-xl text-gray-600 max-w-2xl mx-auto"
                    >
                        Real experiences from real travelers. See why thousands choose Trawwel.
                    </motion.p>
                </div>

                {/* Testimonials Grid - Full Width */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-full mb-12">
                    {testimonials.map((testimonial, index) => (
                        <motion.div
                            key={testimonial.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ y: -8, boxShadow: '0 25px 50px rgba(0,0,0,0.15)' }}
                            className="bg-white border border-gray-200 rounded-2xl p-8 shadow-lg transition-all duration-300 relative overflow-hidden group"
                        >
                            {/* Background Pattern */}
                            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-primary/5 to-transparent rounded-bl-full"></div>

                            {/* Quote Icon */}
                            <motion.div
                                className="text-primary/20 mb-4"
                                whileHover={{ scale: 1.2 }}
                            >
                                <FaQuoteLeft size={40} />
                            </motion.div>

                            {/* Stars */}
                            <div className="flex items-center gap-1 mb-6">
                                {[...Array(5)].map((_, i) => (
                                    <motion.div
                                        key={i}
                                        whileHover={{ scale: 1.2 }}
                                        animate={i < testimonial.rating ? { scale: [1, 1.2, 1] } : {}}
                                        transition={{ delay: i * 0.1 }}
                                    >
                                        <FiStar
                                            key={i}
                                            className={i < testimonial.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}
                                            size={20}
                                        />
                                    </motion.div>
                                ))}
                                <span className="text-sm text-gray-600 ml-2 font-semibold">{testimonial.rating}.0</span>
                            </div>

                            {/* Testimonial Text */}
                            <motion.p
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                className="text-gray-700 italic leading-relaxed mb-8 text-lg"
                            >
                                "{testimonial.content}"
                            </motion.p>

                            {/* Destination Badge */}
                            <motion.div
                                whileHover={{ scale: 1.05 }}
                                className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-xs font-bold mb-6"
                            >
                                ✈️ {testimonial.destination}
                            </motion.div>

                            {/* Author Info */}
                            <div className="flex items-center gap-4 pt-6 border-t border-gray-200">
                                <motion.img
                                    whileHover={{ scale: 1.1 }}
                                    src={testimonial.image}
                                    alt={testimonial.name}
                                    className="w-14 h-14 rounded-full object-cover border-2 border-primary/20"
                                />
                                <div>
                                    <h4 className="font-bold text-gray-900 text-lg">{testimonial.name}</h4>
                                    <p className="text-sm text-gray-600">{testimonial.role}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* CTA Section */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="bg-gradient-to-r from-primary to-secondary rounded-3xl p-12 text-center text-white"
                >
                    <FiMessageCircle className="text-white mx-auto mb-4" size={40} />
                    <h3 className="text-3xl font-bold mb-4">Share Your Experience</h3>
                    <p className="text-lg opacity-90 mb-8">We'd love to hear about your travels with Trawwel</p>
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="bg-white text-primary px-8 py-4 rounded-full font-bold text-lg hover:shadow-xl transition-all"
                    >
                        Write a Review ⭐
                    </motion.button>
                </motion.div>
            </div>
        </div>
    );
};

export default Testimonials;
