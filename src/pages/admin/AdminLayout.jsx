import React from 'react';
import { NavLink, Outlet, Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { FiHome, FiMap, FiUsers, FiCalendar, FiLogOut } from 'react-icons/fi';

const AdminLayout = () => {
    const { user, logout } = useAuth();

    if (!user || user.role !== 'admin') {
        return <Navigate to="/login" replace />;
    }

    return (
        <div className="flex h-screen bg-gray-100">
            {/* Sidebar */}
            <div className="w-64 bg-gray-900 text-white flex flex-col">
                <div className="p-6 border-b border-gray-800">
                    <h2 className="text-2xl font-bold">Admin Panel</h2>
                </div>
                <nav className="flex-1 p-4 space-y-2">
                    <NavLink
                        to="/admin"
                        end
                        className={({ isActive }) =>
                            `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${isActive ? 'bg-primary text-white' : 'text-gray-400 hover:bg-gray-800 hover:text-white'}`
                        }
                    >
                        <FiHome size={20} />
                        <span>Dashboard</span>
                    </NavLink>
                    <NavLink
                        to="/admin/tours"
                        className={({ isActive }) =>
                            `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${isActive ? 'bg-primary text-white' : 'text-gray-400 hover:bg-gray-800 hover:text-white'}`
                        }
                    >
                        <FiMap size={20} />
                        <span>Tours</span>
                    </NavLink>
                    <NavLink
                        to="/admin/bookings"
                        className={({ isActive }) =>
                            `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${isActive ? 'bg-primary text-white' : 'text-gray-400 hover:bg-gray-800 hover:text-white'}`
                        }
                    >
                        <FiCalendar size={20} />
                        <span>Bookings</span>
                    </NavLink>
                    <NavLink
                        to="/admin/users"
                        className={({ isActive }) =>
                            `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${isActive ? 'bg-primary text-white' : 'text-gray-400 hover:bg-gray-800 hover:text-white'}`
                        }
                    >
                        <FiUsers size={20} />
                        <span>Users</span>
                    </NavLink>
                </nav>
                <div className="p-4 border-t border-gray-800">
                    <button
                        onClick={logout}
                        className="flex items-center gap-3 px-4 py-3 text-red-500 hover:bg-gray-800 hover:text-red-400 rounded-lg w-full transition-colors"
                    >
                        <FiLogOut size={20} />
                        <span>Logout</span>
                    </button>
                    <div className="mt-4 px-4 text-xs text-gray-500">
                        Logged in as {user.email}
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

export default AdminLayout;
