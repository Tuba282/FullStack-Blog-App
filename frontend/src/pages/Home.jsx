import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import api from '../utils/api';
import BlogCard from '../components/BlogCard';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';

const Home = () => {
    const [blogs, setBlogs] = useState([]);
    const [loading, setLoading] = useState(true);
    const { isAuthenticated } = useAuth();

    useEffect(() => {
        fetchBlogs();
    }, []);

    const fetchBlogs = async () => {
        try {
            const response = await api.get('/blogs');
            setBlogs(response.data.slice(0, 6));
        } catch (error) {
            toast.error('Failed to load blogs');
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-sand-dark"></div>
            </div>
        );
    }

    return (
        <div className="min-h-screen">
            {/* Hero Section */}
            <motion.section
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="bg-gradient-to-br from-sand-light to-sand-medium py-20"
            >
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <motion.h1
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="text-5xl md:text-6xl font-display font-bold text-brown-dark mb-6"
                    >
                        Welcome to ModernBlog
                    </motion.h1>
                    <motion.p
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.4 }}
                        className="text-lg text-brown-dark/80 mb-8 max-w-2xl mx-auto"
                    >
                        Discover inspiring stories, insights, and ideas from talented writers around the world
                    </motion.p>
                    {isAuthenticated && (
                        <motion.div
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.6 }}
                        >
                            <Link to="/write">
                                <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="btn-primary text-lg"
                                >
                                    Start Writing
                                </motion.button>
                            </Link>
                        </motion.div>
                    )}
                </div>
            </motion.section>

            {/* Latest Blogs */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="flex justify-between items-center mb-10"
                >
                    <h2 className="text-3xl font-display font-bold text-brown-dark">Latest Blogs</h2>
                    <Link to="/blogs">
                        <motion.button
                            whileHover={{ x: 5 }}
                            className="text-sand-dark hover:text-brown-dark font-medium"
                        >
                            View All →
                        </motion.button>
                    </Link>
                </motion.div>

                {blogs.length === 0 ? (
                    <div className="text-center py-20">
                        <p className="text-brown-dark/60">No blogs yet. Be the first to write one!</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {blogs.map((blog, index) => (
                            <BlogCard key={blog._id} blog={blog} index={index} />
                        ))}
                    </div>
                )}
            </section>
        </div>
    );
};

export default Home;