import React from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { FaShoppingCart, FaUserCircle } from "react-icons/fa";

const Header = ({ cartCount }) => {
    const { user, logout, isBuyer, isSeller } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    const getDashboardLink = () => {
        if (isBuyer) return "/buyer-dashboard";
        if (isSeller) return "/seller-dashboard";
        return "/";
    };

    return (
        <header className="bg-white shadow-md sticky top-0 z-50">
            <div className="container mx-auto px-4 py-4 flex justify-between items-center">
                <Link to="/" className="text-2xl font-bold text-gray-800">
                    Art Gallery
                </Link>
                <nav className="hidden md:flex items-center space-x-6">
                    <NavLink to="/" className={({ isActive }) => isActive ? "text-indigo-600 font-semibold" : "text-gray-600 hover:text-indigo-600"}>Home</NavLink>
                    <NavLink to="/shop" className={({ isActive }) => isActive ? "text-indigo-600 font-semibold" : "text-gray-600 hover:text-indigo-600"}>Shop</NavLink>
                    <NavLink to="/orders" className={({ isActive }) => isActive ? "text-indigo-600 font-semibold" : "text-gray-600 hover:text-indigo-600"}>Orders</NavLink>
                    <NavLink to="/profile" className={({ isActive }) => isActive ? "text-indigo-600 font-semibold" : "text-gray-600 hover:text-indigo-600"}>Profile</NavLink>
                    <NavLink to="/contact" className={({ isActive }) => isActive ? "text-indigo-600 font-semibold" : "text-gray-600 hover:text-indigo-600"}>Contact</NavLink>
                    <NavLink to="/about" className={({ isActive }) => isActive ? "text-indigo-600 font-semibold" : "text-gray-600 hover:text-indigo-600"}>About</NavLink>
                </nav>
                <div className="flex items-center space-x-4">
                    <Link to="/cart" className="relative text-gray-600 hover:text-indigo-600">
                        <FaShoppingCart size={24} />
                        {cartCount > 0 && (
                            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">{cartCount}</span>
                        )}
                    </Link>
                    {user ? (
                        <div className="relative group">
                            <button className="flex items-center space-x-2 text-gray-600 hover:text-indigo-600">
                                <FaUserCircle size={24} />
                                <span className='hidden sm:inline'>{user.name}</span>
                            </button>
                            <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                                <Link to={getDashboardLink()} className="block px-4 py-2 text-sm text-gray-700 hover:bg-indigo-50">Dashboard</Link>
                                <Link to="/profile" className="block px-4 py-2 text-sm text-gray-700 hover:bg-indigo-50">Profile</Link>
                                <button onClick={handleLogout} className="w-full text-left block px-4 py-2 text-sm text-gray-700 hover:bg-indigo-50">Logout</button>
                            </div>
                        </div>
                    ) : (
                        <Link to="/login" className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-md hover:bg-indigo-700">
                            Login
                        </Link>
                    )}
                </div>
            </div>
        </header>
    );
};

export default Header;