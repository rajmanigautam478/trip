import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiPhone, FiMapPin, FiSend } from 'react-icons/fi';

const Contact = () => {
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });

    const contactInfo = [
        { icon: <FiPhone size={32} />, title: 'Phone', content: '+1 (555) 123-4567', color: 'from-blue-500 to-cyan-500' },
        { icon: <FiMail size={32} />, title: 'Email', content: 'hello@trawwel.com', color: 'from-purple-500 to-pink-500' },
        { icon: <FiMapPin size={32} />, title: 'Location', content: '123 Travel Street, NYC', color: 'from-green-500 to-emerald-500' }
    ];

    return (
        <div className="w-full pt-20 min-h-screen bg-white relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl"></div>

            {/* Hero Section */}
            <div className="w-full py-24 relative z-10">
                <div className="w-full px-4 sm:px-6 lg:px-8">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-6xl md:text-7xl font-black text-gray-900 mb-8 text-center"
                    >
                        Get In <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Touch</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-2xl text-gray-600 text-center max-w-3xl mx-auto"
                    >
                        We'd love to hear from you. Send us a message and we'll respond as soon as possible.
                    </motion.p>
                </div>
            </div>

            {/* Contact Info Cards */}
            <div className="w-full px-4 sm:px-6 lg:px-8 py-20 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto mb-20">
                    {contactInfo.map((info, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            whileHover={{ y: -10 }}
                            className="bg-white border border-gray-200 rounded-2xl p-8 text-center shadow-lg"
                        >
                            <motion.div
                                whileHover={{ scale: 1.15, rotate: 10 }}
                                className={`w-20 h-20 bg-gradient-to-br ${info.color} text-white rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg`}
                            >
                                {info.icon}
                            </motion.div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-4">{info.title}</h3>
                            <p className="text-gray-600 text-lg">{info.content}</p>
                        </motion.div>
                    ))}
                </div>

                {/* Contact Form */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="max-w-2xl mx-auto bg-white border border-gray-200 rounded-3xl shadow-xl p-12 relative overflow-hidden"
                >
                    {/* Background Pattern */}
                    <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-bl from-primary/5 to-transparent rounded-bl-full"></div>

                    <h2 className="text-4xl font-black text-gray-900 mb-12 text-center relative z-10">Send us a Message</h2>

                    <form className="space-y-8 relative z-10">
                        {/* Name Field */}
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                        >
                            <label htmlFor="name" className="block text-lg font-bold text-gray-900 mb-3">Your Name</label>
                            <input
                                type="text"
                                id="name"
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                className="w-full px-6 py-4 border-2 border-gray-200 rounded-xl focus:border-primary focus:outline-none transition-colors text-gray-900 font-medium"
                                placeholder="John Doe"
                            />
                        </motion.div>

                        {/* Email Field */}
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                        >
                            <label htmlFor="email" className="block text-lg font-bold text-gray-900 mb-3">Email Address</label>
                            <input
                                type="email"
                                id="email"
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                className="w-full px-6 py-4 border-2 border-gray-200 rounded-xl focus:border-primary focus:outline-none transition-colors text-gray-900 font-medium"
                                placeholder="you@example.com"
                            />
                        </motion.div>

                        {/* Message Field */}
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.3 }}
                        >
                            <label htmlFor="message" className="block text-lg font-bold text-gray-900 mb-3">Message</label>
                            <textarea
                                id="message"
                                rows="6"
                                value={formData.message}
                                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                className="w-full px-6 py-4 border-2 border-gray-200 rounded-xl focus:border-primary focus:outline-none transition-colors text-gray-900 font-medium resize-none"
                                placeholder="Tell us how we can help..."
                            ></textarea>
                        </motion.div>

                        {/* Submit Button */}
                        <motion.button
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.4 }}
                            whileHover={{ scale: 1.05, boxShadow: '0 20px 40px rgba(15, 23, 42, 0.2)' }}
                            whileTap={{ scale: 0.95 }}
                            type="submit"
                            className="w-full flex items-center justify-center gap-3 py-4 px-8 bg-gradient-to-r from-primary to-secondary text-white font-bold text-lg rounded-xl hover:shadow-xl transition-all"
                        >
                            <FiSend size={24} />
                            Send Message
                        </motion.button>
                    </form>
                </motion.div>
            </div>
        </div>
    );
};

export default Contact;
