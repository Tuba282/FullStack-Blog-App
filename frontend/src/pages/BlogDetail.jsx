import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import api from '../utils/api';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const BlogDetail = () => {
    const { id } = useParams();
    const { user, isAuthenticated } = useAuth();
    const navigate = useNavigate();
    const [blog, setBlog] = useState(null);
    const [loading, setLoading] = useState(true);
    const [isFavourite, setIsFavourite] = useState(false);
    const [showDeleteModal, setShowDeleteModal] = useState(false);

    useEffect(() => {
        fetchBlog();
        if (isAuthenticated) {
            checkFavourite();
        }
    }, [id, isAuthenticated]);

    const fetchBlog = async () => {
        try {
            const response = await api.get(`/blogs/${id}`);
            setBlog(response.data);
        } catch (error) {
            toast.error('Failed to load blog');
            navigate('/blogs');
        } finally {
            setLoading(false);
        }
    };

    const checkFavourite = async () => {
        try {
            const response = await api.get(`/favourites/check/${id}`);
            setIsFavourite(response.data.isFavourite);
        } catch (error) {
            console.error('Failed to check favourite status');
        }
    };

    const toggleFavourite = async () => {
        if (!isAuthenticated) {
            toast.error('Please login to add favourites');
            return;
        }

        try {
            if (isFavourite) {
                await api.delete(`/favourites/${id}`);
                setIsFavourite(false);
                toast.success('Removed from favourites');
            } else {
                await api.post(`/favourites/${id}`);
                setIsFavourite(true);
                toast.success('Added to favourites');
            }
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to update favourites');
        }
    };

    const handleDelete = async () => {
        try {
            await api.delete(`/blogs/${id}`);
            toast.success('Blog deleted successfully');
            navigate('/blogs');
        } catch (error) {
            toast.error('Failed to delete blog');
        }
    };

    const formatDate = (date) => {
        return new Date(date).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-sand-dark"></div>
            </div>
        );
    }

    if (!blog) return null;

    const isOwner = user && blog.author._id === user.id;

    return (
        <div className="min-h-screen py-12">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    {/* Category and Favourite */}
                    <div className="flex justify-between items-center mb-6">
                        <span className="bg-sand-dark text-white px-4 py-2 rounded-full text-sm font-medium">
                            {blog.category}
                        </span>
                        {isAuthenticated && !isOwner && (
                            <motion.button
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                                onClick={toggleFavourite}
                                className="text-3xl"
                            >
                                {isFavourite ? '❤️' : '🤍'}
                            </motion.button>
                        )}
                    </div>

                    {/* Title */}
                    <h1 className="text-4xl md:text-5xl font-display font-bold text-brown-dark mb-4">
                        {blog.title}
                    </h1>

                    {/* Author and Date */}
                    <div className="flex items-center justify-between mb-8 text-brown-dark/70">
                        <div>
                            <p className="font-medium">{blog.author.name}</p>
                            <p className="text-sm">{formatDate(blog.createdAt)}</p>
                        </div>

                        {/* Edit and Delete Buttons for Owner */}
                        {isOwner && (
                            <div className="flex gap-3">
                                <Link to={`/edit/${blog._id}`}>
                                    <motion.button
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        className="btn-secondary text-sm"
                                    >
                                        Edit
                                    </motion.button>
                                </Link>
                                <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    onClick={() => setShowDeleteModal(true)}
                                    className="bg-red-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-red-600"
                                >
                                    Delete
                                </motion.button>
                            </div>
                        )}
                    </div>

                    {/* Featured Image */}
                    <motion.img
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2 }}
                        src={blog.image}
                        alt={blog.title}
                        className="w-full h-96 object-cover rounded-xl mb-8"
                    />

                    {/* Content */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.4 }}
                        className="prose prose-lg max-w-none"
                    >
                        <p className="text-brown-dark whitespace-pre-wrap leading-relaxed">
                            {blog.content}
                        </p>
                    </motion.div>
                </motion.div>
            </div>

            {/* Delete Confirmation Modal */}
            {showDeleteModal && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4"
                    onClick={() => setShowDeleteModal(false)}
                >
                    <motion.div
                        initial={{ scale: 0.9 }}
                        animate={{ scale: 1 }}
                        onClick={(e) => e.stopPropagation()}
                        className="bg-white rounded-xl p-8 max-w-md w-full"
                    >
                        <h3 className="text-2xl font-display font-bold text-brown-dark mb-4">
                            Delete Blog?
                        </h3>
                        <p className="text-brown-dark/70 mb-6">
                            Are you sure you want to delete this blog? This action cannot be undone.
                        </p>
                        <div className="flex gap-3">
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={handleDelete}
                                className="bg-red-500 text-white px-6 py-3 rounded-lg font-medium flex-1 hover:bg-red-600"
                            >
                                Delete
                            </motion.button>
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => setShowDeleteModal(false)}
                                className="btn-secondary flex-1"
                            >
                                Cancel
                            </motion.button>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </div>
    );
};

export default BlogDetail;