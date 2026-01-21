import React from 'react';
import { NavLink, Outlet, Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { FiHome, FiMap, FiLogOut } from 'react-icons/fi';

const VendorLayout = () => {
    const { user, logout } = useAuth();

    if (!user || user.role !== 'vendor') {
        return <Navigate to="/login" replace />;
    }

    return (
        <div className="flex h-screen bg-gray-100">
            {/* Sidebar */}
            <div className="w-64 bg-indigo-900 text-white flex flex-col">
                <div className="p-6 border-b border-indigo-800">
                    <h2 className="text-2xl font-bold">Vendor Portal</h2>
                </div>
                <nav className="flex-1 p-4 space-y-2">
                    <NavLink
                        to="/vendor"
                        end
                        className={({ isActive }) =>
                            `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${isActive ? 'bg-indigo-700 text-white' : 'text-indigo-200 hover:bg-indigo-800 hover:text-white'}`
                        }
                    >
                        <FiHome size={20} />
                        <span>Dashboard</span>
                    </NavLink>
                    <NavLink
                        to="/vendor/my-tours"
                        className={({ isActive }) =>
                            `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${isActive ? 'bg-indigo-700 text-white' : 'text-indigo-200 hover:bg-indigo-800 hover:text-white'}`
                        }
                    >
                        <FiMap size={20} />
                        <span>My Tours</span>
                    </NavLink>
                </nav>
                <div className="p-4 border-t border-indigo-800">
                    <button
                        onClick={logout}
                        className="flex items-center gap-3 px-4 py-3 text-red-300 hover:bg-indigo-800 hover:text-red-200 rounded-lg w-full transition-colors"
                    >
                        <FiLogOut size={20} />
                        <span>Logout</span>
                    </button>
                    <div className="mt-4 px-4 text-xs text-indigo-300">
                        {user.email} (Vendor)
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 overflow-auto">
                <Outlet />
            </div>
        </div>
    );
};

export default VendorLayout;
