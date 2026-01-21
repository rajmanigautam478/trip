import React from 'react';
import { FaArrowRight } from 'react-icons/fa';
import heroBg from '../assets/hero_bg.png';
import { motion } from 'framer-motion';

const Hero = () => {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
                delayChildren: 0.3,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.8, ease: 'easeOut' },
        },
    };

    return (
        <div
            className="relative h-screen w-full bg-cover bg-center overflow-hidden"
            style={{ backgroundImage: `url(${heroBg})` }}
        >
            {/* Animated Overlay */}
            <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1 }}
                className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-black/60"
            ></motion.div>

            {/* Floating Elements */}
            <motion.div 
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 6, repeat: Infinity }}
                className="absolute top-20 left-10 w-32 h-32 bg-primary/20 rounded-full blur-3xl"
            ></motion.div>
            <motion.div 
                animate={{ y: [0, 20, 0] }}
                transition={{ duration: 8, repeat: Infinity }}
                className="absolute bottom-20 right-10 w-40 h-40 bg-secondary/20 rounded-full blur-3xl"
            ></motion.div>

            <motion.div
                className="relative z-10 h-full flex flex-col justify-center items-center text-center px-4"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
            >
                {/* Subtitle */}
                <motion.div variants={itemVariants} className="mb-6">
                    <span className="inline-block px-6 py-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-primary text-sm font-semibold">
                        ✨ Welcome to Trawwel
                    </span>
                </motion.div>

                {/* Main Heading */}
                <motion.h1
                    variants={itemVariants}
                    className="text-white text-5xl md:text-7xl lg:text-8xl font-black bg-clip-text text-transparent bg-gradient-to-r from-white via-blue-200 to-primary drop-shadow-2xl mb-6 leading-tight"
                >
                    Explore the Unseen
                </motion.h1>

                {/* Description */}
                <motion.p
                    variants={itemVariants}
                    className="text-gray-200 text-lg md:text-xl lg:text-2xl mb-10 max-w-3xl font-light leading-relaxed"
                >
                    Discover breathtaking destinations and create unforgettable memories with our premium travel experiences.
                </motion.p>

                {/* Buttons */}
                <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-6 items-center justify-center">
                    <motion.button
                        whileHover={{ scale: 1.05, boxShadow: '0 20px 40px rgba(14, 165, 233, 0.4)' }}
                        whileTap={{ scale: 0.95 }}
                        className="bg-gradient-to-r from-primary to-secondary hover:from-primary-hover hover:to-secondary-hover text-white px-10 py-4 rounded-full text-lg font-bold flex items-center gap-3 shadow-2xl transition-all"
                    >
                        Plan Your Trip <FaArrowRight className="animate-pulse" />
                    </motion.button>
                    
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="border-2 border-white text-white hover:bg-white/10 px-10 py-4 rounded-full text-lg font-bold backdrop-blur-sm transition-all"
                    >
                        Learn More
                    </motion.button>
                </motion.div>

                {/* Stats */}
                <motion.div 
                    variants={itemVariants}
                    className="grid grid-cols-3 gap-8 mt-16"
                >
                    {[
                        { label: 'Destinations', value: '150+' },
                        { label: 'Happy Travelers', value: '10K+' },
                        { label: 'Tours', value: '200+' }
                    ].map((stat, idx) => (
                        <motion.div
                            key={idx}
                            whileHover={{ y: -5 }}
                            className="bg-white/10 backdrop-blur-md border border-white/20 rounded-lg p-4 hover:bg-white/20 transition-all"
                        >
                            <p className="text-primary text-2xl font-bold">{stat.value}</p>
                            <p className="text-gray-300 text-sm">{stat.label}</p>
                        </motion.div>
                    ))}
                </motion.div>
            </motion.div>

            {/* Scroll Indicator */}
            <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-20"
            >
                <div className="text-white text-center">
                    <p className="text-sm mb-2">Scroll to explore</p>
                    <div className="w-6 h-10 border-2 border-white rounded-full flex items-start justify-center p-2">
                        <motion.div
                            animate={{ y: [0, 8, 0] }}
                            transition={{ duration: 2, repeat: Infinity }}
                            className="w-1 h-2 bg-white rounded-full"
                        ></motion.div>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default Hero;
