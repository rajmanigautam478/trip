import React from 'react';
import DestinationsComponent from '../components/Destinations';

const Destinations = () => {
    return (
        <div className="pt-16">
            <div className="bg-gray-50 py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h1 className="text-4xl font-bold text-gray-900 mb-8 text-center pt-8">Explore Our Destinations</h1>
                    <p className="text-gray-600 text-center max-w-2xl mx-auto mb-12">
                        Discover a wide range of breathtaking locations we have hand-picked for your perfect vacation.
                    </p>
                </div>
            </div>
            <DestinationsComponent />
        </div>
    );
};

export default Destinations;
