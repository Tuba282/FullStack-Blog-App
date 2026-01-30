import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import api from '../utils/api';
import BlogCard from '../components/BlogCard';
import toast from 'react-hot-toast';

const MyFavourites = () => {
    const [favourites, setFavourites] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchFavourites();
    }, []);

    const fetchFavourites = async () => {
        try {
            const response = await api.get('/favourites');
            setFavourites(response.data);
        } catch (error) {
            toast.error('Failed to load favourites');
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
        <div className="min-h-screen py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-4xl font-display font-bold text-brown-dark mb-8"
                >
                    My Favourite Blogs
                </motion.h1>

                {favourites.length === 0 ? (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-center py-20"
                    >
                        <p className="text-brown-dark/60 text-lg mb-4">
                            You haven't added any blogs to your favourites yet.
                        </p>
                        <p className="text-brown-dark/60">
                            Start exploring and add blogs you love! ❤️
                        </p>
                    </motion.div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {favourites.map((blog, index) => (
                            <BlogCard key={blog._id} blog={blog} index={index} />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default MyFavourites;