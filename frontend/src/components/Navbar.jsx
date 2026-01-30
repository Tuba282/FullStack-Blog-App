import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const Navbar = () => {
    const { user, logout, isAuthenticated } = useAuth();
    const location = useLocation();

    const handleLogout = () => {
        logout();
        toast.success('Logged out successfully');
    };

    const navLinks = [
        { path: '/', label: 'Home' },
        { path: '/blogs', label: 'All Blogs' },
        ...(isAuthenticated ? [{ path: '/favourites', label: 'My Favourites' }] : [])
    ];

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            className="bg-white shadow-sm border-b border-sand-medium/30 sticky top-0 z-50"
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    <Link to="/">
                        <motion.h1
                            whileHover={{ scale: 1.05 }}
                            className="text-2xl font-display font-bold text-sand-dark"
                        >
                            ModernBlog
                        </motion.h1>
                    </Link>

                    <div className="flex items-center gap-6">
                        {navLinks.map((link) => (
                            <Link key={link.path} to={link.path}>
                                <motion.span
                                    whileHover={{ y: -2 }}
                                    className={`text-sm font-medium transition-colors ${location.pathname === link.path
                                            ? 'text-sand-dark'
                                            : 'text-brown-dark hover:text-sand-dark'
                                        }`}
                                >
                                    {link.label}
                                </motion.span>
                            </Link>
                        ))}

                        {isAuthenticated ? (
                            <>
                                <Link to="/write">
                                    <motion.button
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        className="btn-primary text-sm"
                                    >
                                        Write Blog
                                    </motion.button>
                                </Link>
                                <div className="flex items-center gap-3">
                                    <span className="text-sm text-brown-dark">{user.name}</span>
                                    <motion.button
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        onClick={handleLogout}
                                        className="text-sm text-sand-dark hover:text-brown-dark font-medium"
                                    >
                                        Logout
                                    </motion.button>
                                </div>
                            </>
                        ) : (
                            <div className="flex gap-3">
                                <Link to="/login">
                                    <motion.button
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        className="btn-secondary text-sm"
                                    >
                                        Login
                                    </motion.button>
                                </Link>
                                <Link to="/register">
                                    <motion.button
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        className="btn-primary text-sm"
                                    >
                                        Register
                                    </motion.button>
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </motion.nav>
    );
};

export default Navbar;