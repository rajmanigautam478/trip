import React from 'react';
import { motion } from 'framer-motion';
import { FiAward, FiUsers, FiGlobe, FiHeart } from 'react-icons/fi';

const About = () => {
    return (
        <div className="w-full pt-20 min-h-screen bg-white">
            {/* Hero Section */}
            <div className="w-full py-24 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl"></div>

                <div className="w-full px-4 sm:px-6 lg:px-8 relative z-10">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-6xl md:text-7xl font-black text-gray-900 mb-8 text-center"
                    >
                        About <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Trawwel</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-2xl text-gray-600 text-center max-w-3xl mx-auto"
                    >
                        Changing the way people explore the world
                    </motion.p>
                </div>
            </div>

            {/* Main Content */}
            <div className="w-full px-4 sm:px-6 lg:px-8 py-24">
                <div className="max-w-3xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="prose prose-lg max-w-none"
                    >
                        <div className="space-y-8 text-lg text-gray-700 leading-relaxed">
                            <motion.p
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                transition={{ delay: 0.1 }}
                            >
                                Welcome to <span className="font-bold text-primary">Trawwel</span>, your number one source for all things travel. We're dedicated to giving you the very best of travel experiences, with a focus on dependability, customer service, and uniqueness.
                            </motion.p>
                            <motion.p
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                transition={{ delay: 0.2 }}
                            >
                                Founded in 2024, Trawwel has come a long way from its beginnings. When we first started out, our passion for "Travel for everyone" drove us to quit our day jobs and do tons of research, so that Trawwel can offer you the world's most advanced travel booking platform.
                            </motion.p>
                            <motion.p
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                transition={{ delay: 0.3 }}
                            >
                                We hope you enjoy our products as much as we enjoy offering them to you. If you have any questions or comments, please don't hesitate to contact us.
                            </motion.p>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Meet Our Founder Section */}
            <div className="w-full py-24 bg-gradient-to-b from-gray-50 via-white to-gray-50 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl"></div>

                <div className="w-full px-4 sm:px-6 lg:px-8 relative z-10">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-5xl md:text-6xl font-black text-gray-900 mb-20 text-center"
                    >
                        Meet Our <span className="bg-gradient-to-r from-secondary to-primary bg-clip-text text-transparent">Founder</span>
                    </motion.h2>

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-16 bg-white border border-gray-200 rounded-3xl p-8 md:p-16 shadow-xl"
                    >
                        {/* Image */}
                        <motion.div
                            whileHover={{ scale: 1.05 }}
                            className="w-full md:w-1/3 flex-shrink-0"
                        >
                            <img
                                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80"
                                alt="Founder"
                                className="w-full h-96 object-cover rounded-2xl shadow-xl"
                            />
                        </motion.div>

                        {/* Content */}
                        <div className="w-full md:w-2/3 space-y-8">
                            <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.2 }}>
                                <h3 className="text-4xl font-black text-gray-900 mb-2">James Anderson</h3>
                                <p className="text-xl bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent font-bold">Founder & CEO</p>
                            </motion.div>

                            <motion.p
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                transition={{ delay: 0.3 }}
                                className="text-gray-700 text-lg leading-relaxed italic"
                            >
                                "Traveling isn't just about seeing new places; it's about the people you meet and the memories you create. I started Trawwel with a simple mission: to make the world accessible to everyone. We believe that every journey should be an unforgettable adventure."
                            </motion.p>

                            {/* Stats */}
                            <motion.div
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                transition={{ delay: 0.4 }}
                                className="grid grid-cols-2 gap-8 pt-8 border-t border-gray-200"
                            >
                                <div className="text-center">
                                    <p className="text-4xl font-black text-primary mb-2">10+</p>
                                    <p className="text-gray-600 font-semibold">Years Experience</p>
                                </div>
                                <div className="text-center">
                                    <p className="text-4xl font-black text-secondary mb-2">50k+</p>
                                    <p className="text-gray-600 font-semibold">Happy Travelers</p>
                                </div>
                            </motion.div>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Core Values Section */}
            <div className="w-full py-24 px-4 sm:px-6 lg:px-8">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-5xl md:text-6xl font-black text-gray-900 mb-20 text-center"
                >
                    Our <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Core Values</span>
                </motion.h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-full">
                    {[
                        { icon: <FiGlobe size={40} />, title: 'Global Vision', desc: 'We dream big and think globally.' },
                        { icon: <FiUsers size={40} />, title: 'Community', desc: 'Building trust with travelers.' },
                        { icon: <FiHeart size={40} />, title: 'Passion', desc: 'Love for travel & adventure.' },
                        { icon: <FiAward size={40} />, title: 'Excellence', desc: 'Best service always.' }
                    ].map((value, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            whileHover={{ y: -10 }}
                            className="bg-gradient-to-br from-gray-50 to-white border border-gray-200 rounded-2xl p-8 text-center shadow-lg"
                        >
                            <motion.div
                                whileHover={{ scale: 1.2, rotate: 10 }}
                                className="w-20 h-20 bg-gradient-to-br from-primary to-secondary text-white rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg"
                            >
                                {value.icon}
                            </motion.div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-3">{value.title}</h3>
                            <p className="text-gray-600">{value.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default About;
