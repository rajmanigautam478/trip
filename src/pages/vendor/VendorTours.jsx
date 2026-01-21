import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import { FiPlus, FiTrash2 } from 'react-icons/fi';

const VendorTours = () => {
    const { tours, deleteTour, addTour } = useData();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [newTour, setNewTour] = useState({
        title: '',
        location: '',
        duration: '',
        price: '',
        rating: 5,
        image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80'
    });

    // In a real app, we would only show tours belonging to this vendor
    // For mock, we'll show all or just say "My Tours"

    return (
        <div className="p-8">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold text-gray-900">My Tours</h1>
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors"
                >
                    <FiPlus />
                    Create New Tour
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {tours.map(tour => (
                    <div key={tour.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden group hover:shadow-md transition-shadow">
                        <div className="h-48 overflow-hidden relative">
                            <img src={tour.image} alt={tour.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                            <div className="absolute top-2 right-2 flex gap-1">
                                <button className="bg-white/90 p-2 rounded-full text-indigo-600 hover:text-indigo-800 text-xs font-bold">
                                    Edit
                                </button>
                                <button
                                    onClick={() => deleteTour(tour.id)}
                                    className="bg-white/90 p-2 rounded-full text-red-500 hover:text-red-700 hover:bg-red-50"
                                >
                                    <FiTrash2 />
                                </button>
                            </div>
                        </div>
                        <div className="p-4">
                            <h3 className="font-bold text-lg mb-1">{tour.title}</h3>
                            <div className="flex justify-between text-sm text-gray-500">
                                <span>{tour.location}</span>
                                <span className="text-indigo-600 font-bold">{tour.price}</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Reuse Admin modal logic here ideally, but keeping it simple for now */}
            {isModalOpen && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-xl p-8 max-w-md w-full m-4">
                        <h2 className="text-2xl font-bold mb-6">Create New Tour</h2>
                        <form onSubmit={(e) => {
                            e.preventDefault();
                            addTour(newTour);
                            setIsModalOpen(false);
                        }} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                                <input
                                    type="text"
                                    required
                                    className="w-full border rounded-lg px-4 py-2"
                                    value={newTour.title}
                                    onChange={e => setNewTour({ ...newTour, title: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Price</label>
                                <input
                                    type="text"
                                    required
                                    className="w-full border rounded-lg px-4 py-2"
                                    value={newTour.price}
                                    onChange={e => setNewTour({ ...newTour, price: e.target.value })}
                                />
                            </div>
                            <div className="flex gap-4 mt-8">
                                <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 px-4 py-2 border rounded-lg">Cancel</button>
                                <button type="submit" className="flex-1 px-4 py-2 bg-indigo-600 text-white rounded-lg">Create</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default VendorTours;
