import React from 'react';
import { FaPlane, FaHotel, FaGlobe, FaHeadset } from 'react-icons/fa';
import { motion } from 'framer-motion';

const features = [
    {
        icon: <FaPlane className="text-4xl text-primary" />,
        title: 'Easy Booking',
        description: 'Book your dream destination with just a few clicks.',
        color: 'from-blue-500 to-cyan-500',
    },
    {
        icon: <FaHotel className="text-4xl text-primary" />,
        title: 'Luxury Hotels',
        description: 'Stay in the finest accommodations across the globe.',
        color: 'from-purple-500 to-pink-500',
    },
    {
        icon: <FaGlobe className="text-4xl text-primary" />,
        title: 'Global Guides',
        description: 'Expert local guides to help you explore every corner.',
        color: 'from-green-500 to-emerald-500',
    },
    {
        icon: <FaHeadset className="text-4xl text-primary" />,
        title: '24/7 Support',
        description: 'We are here to help you anytime, anywhere during your trip.',
        color: 'from-red-500 to-orange-500',
    },
];

const Features = () => {
    return (
        <section className="w-full py-24 bg-gradient-to-b from-gray-50 via-white to-gray-50 relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl"></div>

            <div className="w-full px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-20">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="inline-block mb-4"
                    >
                        <span className="px-4 py-2 bg-primary/10 rounded-full text-primary text-sm font-bold">⭐ Key Features</span>
                    </motion.div>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-5xl md:text-6xl font-black text-gray-900 mb-6"
                    >
                        Why <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Travel Smart</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-xl text-gray-600 max-w-2xl mx-auto"
                    >
                        We provide the best travel experience with top-notch services and support.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-full">
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            whileHover={{ y: -10, boxShadow: '0 25px 50px rgba(0,0,0,0.1)' }}
                            className="bg-white border border-gray-200 p-8 rounded-2xl shadow-lg transition-all duration-300 text-center group relative overflow-hidden"
                        >
                            {/* Gradient Background */}
                            <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl ${feature.color} opacity-5 rounded-bl-full`}></div>

                            {/* Icon Container */}
                            <motion.div
                                whileHover={{ scale: 1.15, rotate: 10 }}
                                className={`inline-flex items-center justify-center w-24 h-24 rounded-2xl bg-gradient-to-br ${feature.color} text-white mb-6 shadow-lg`}
                            >
                                {feature.icon}
                            </motion.div>

                            {/* Title */}
                            <h3 className="text-2xl font-bold text-gray-900 mb-4">{feature.title}</h3>

                            {/* Description */}
                            <p className="text-gray-600 leading-relaxed">{feature.description}</p>

                            {/* Bottom Accent */}
                            <motion.div
                                className={`h-1 w-16 bg-gradient-to-r ${feature.color} mx-auto mt-6`}
                                initial={{ width: 0 }}
                                whileHover={{ width: 64 }}
                                transition={{ duration: 0.3 }}
                            ></motion.div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Features;
