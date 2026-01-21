import React from 'react';
import { FiShield, FiHeart, FiHeadphones, FiAward, FiCheck } from 'react-icons/fi';
import { motion } from 'framer-motion';

const features = [
    {
        icon: <FiAward size={40} />,
        title: 'Best Price Guarantee',
        description: 'We ensure you get the best prices for your dream destinations.',
        color: 'from-blue-500 to-cyan-500',
        bgColor: 'bg-blue-50'
    },
    {
        icon: <FiShield size={40} />,
        title: 'Safe & Secure',
        description: 'Your safety is our top priority. Verified partners and secure bookings.',
        color: 'from-green-500 to-emerald-500',
        bgColor: 'bg-green-50'
    },
    {
        icon: <FiHeadphones size={40} />,
        title: '24/7 Support',
        description: 'Our dedicated team is available round the clock to assist you.',
        color: 'from-purple-500 to-pink-500',
        bgColor: 'bg-purple-50'
    },
    {
        icon: <FiHeart size={40} />,
        title: 'Curated Experiences',
        description: 'Handpicked destinations and activities for unforgettable memories.',
        color: 'from-red-500 to-pink-500',
        bgColor: 'bg-red-50'
    }
];

const WhyChooseUs = () => {
    return (
        <div className="w-full py-24 bg-gradient-to-b from-gray-50 via-white to-gray-50 relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl"></div>

            <div className="w-full px-4 sm:px-6 lg:px-8 relative z-10">
                {/* Header */}
                <div className="text-center mb-20">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="inline-block mb-4"
                    >
                        <span className="px-4 py-2 bg-primary/10 rounded-full text-primary text-sm font-bold">✨ Why Choose Trawwel</span>
                    </motion.div>

                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-5xl md:text-6xl font-black text-gray-900 mb-6"
                    >
                        Why Travelers <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Love Us</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-xl text-gray-600 max-w-2xl mx-auto"
                    >
                        We are committed to providing you with the best travel experience possible. Here's why thousands choose us.
                    </motion.p>
                </div>

                {/* Features Grid - Full Width */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-full">
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ y: -10, boxShadow: '0 25px 50px rgba(0,0,0,0.1)' }}
                            className={`${feature.bgColor} border border-gray-200 p-8 rounded-2xl text-center group cursor-pointer transition-all duration-300`}
                        >
                            {/* Icon Container */}
                            <motion.div
                                whileHover={{ scale: 1.1, rotate: 5 }}
                                className={`w-20 h-20 bg-gradient-to-br ${feature.color} text-white rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg`}
                            >
                                {feature.icon}
                            </motion.div>

                            {/* Title */}
                            <h3 className="text-2xl font-bold text-gray-900 mb-4">{feature.title}</h3>

                            {/* Description */}
                            <p className="text-gray-600 leading-relaxed mb-6">{feature.description}</p>

                            {/* Check Mark */}
                            <motion.div
                                whileHover={{ scale: 1.1 }}
                                className="flex items-center justify-center gap-2 text-primary font-semibold"
                            >
                                <FiCheck size={20} />
                                <span>Verified & Trusted</span>
                            </motion.div>
                        </motion.div>
                    ))}
                </div>

                {/* Stats Section */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20"
                >
                    {[
                        { value: '10K+', label: 'Happy Travelers', icon: '😊' },
                        { value: '150+', label: 'Destinations', icon: '🌍' },
                        { value: '99.8%', label: 'Satisfaction Rate', icon: '⭐' }
                    ].map((stat, idx) => (
                        <motion.div
                            key={idx}
                            whileHover={{ scale: 1.05 }}
                            className="bg-white border border-gray-200 p-8 rounded-2xl text-center shadow-lg"
                        >
                            <p className="text-5xl mb-4">{stat.icon}</p>
                            <p className="text-4xl font-black text-primary mb-2">{stat.value}</p>
                            <p className="text-gray-600 font-semibold">{stat.label}</p>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </div>
    );
};

export default WhyChooseUs;
