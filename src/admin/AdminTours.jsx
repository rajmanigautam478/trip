import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import { FiPlus, FiTrash2, FiEdit2 } from 'react-icons/fi';

const AdminTours = () => {
    const { tours, deleteTour, addTour } = useData();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [newTour, setNewTour] = useState({
        title: '',
        location: '',
        duration: '',
        price: '',
        rating: 5,
        image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&q=80'
    });

    const handleDelete = (id) => {
        if (window.confirm('Are you sure you want to delete this tour?')) {
            deleteTour(id);
        }
    };

    const handleAdd = (e) => {
        e.preventDefault();
        addTour(newTour);
        setIsModalOpen(false);
        setNewTour({
            title: '',
            location: '',
            duration: '',
            price: '',
            rating: 5,
            image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&q=80'
        });
    };

    return (
        <div className="p-8">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold text-gray-900">Manage Tours</h1>
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary-hover transition-colors"
                >
                    <FiPlus />
                    Add New Tour
                </button>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <table className="w-full text-left">
                    <thead>
                        <tr className="bg-gray-50 text-gray-500 text-sm border-b border-gray-200">
                            <th className="py-4 px-6">Image</th>
                            <th className="py-4 px-6">Tour Name</th>
                            <th className="py-4 px-6">Location</th>
                            <th className="py-4 px-6">Price</th>
                            <th className="py-4 px-6">Duration</th>
                            <th className="py-4 px-6 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {tours.map(tour => (
                            <tr key={tour.id} className="border-b last:border-0 border-gray-100 hover:bg-gray-50">
                                <td className="py-4 px-6">
                                    <img src={tour.image} alt={tour.title} className="w-16 h-12 object-cover rounded-md" />
                                </td>
                                <td className="py-4 px-6 font-medium text-gray-900">{tour.title}</td>
                                <td className="py-4 px-6 text-gray-600">{tour.location}</td>
                                <td className="py-4 px-6 font-medium text-gray-900">{tour.price}</td>
                                <td className="py-4 px-6 text-gray-600">{tour.duration}</td>
                                <td className="py-4 px-6 text-right">
                                    <button
                                        onClick={() => handleDelete(tour.id)}
                                        className="text-red-500 hover:text-red-700 p-2 hover:bg-red-50 rounded-full transition-colors"
                                    >
                                        <FiTrash2 size={18} />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Add Tour Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-xl p-8 max-w-md w-full m-4">
                        <h2 className="text-2xl font-bold mb-6">Add New Tour</h2>
                        <form onSubmit={handleAdd} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                                <input
                                    type="text"
                                    required
                                    className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-primary focus:border-primary outline-none"
                                    value={newTour.title}
                                    onChange={e => setNewTour({ ...newTour, title: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                                <input
                                    type="text"
                                    required
                                    className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-primary focus:border-primary outline-none"
                                    value={newTour.location}
                                    onChange={e => setNewTour({ ...newTour, location: e.target.value })}
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Price</label>
                                    <input
                                        type="text"
                                        required
                                        placeholder="$1,000"
                                        className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-primary focus:border-primary outline-none"
                                        value={newTour.price}
                                        onChange={e => setNewTour({ ...newTour, price: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Duration</label>
                                    <input
                                        type="text"
                                        required
                                        placeholder="5 Days"
                                        className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-primary focus:border-primary outline-none"
                                        value={newTour.duration}
                                        onChange={e => setNewTour({ ...newTour, duration: e.target.value })}
                                    />
                                </div>
                            </div>
                            <div className="flex gap-4 mt-8">
                                <button
                                    type="button"
                                    onClick={() => setIsModalOpen(false)}
                                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 font-medium"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="flex-1 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-hover font-medium"
                                >
                                    Add Tour
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminTours;
