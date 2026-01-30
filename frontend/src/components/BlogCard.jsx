import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const BlogCard = ({ blog, index }) => {
    const formatDate = (date) => {
        return new Date(date).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ y: -8 }}
            className="card group cursor-pointer"
        >
            <Link to={`/blog/${blog._id}`}>
                <div className="relative overflow-hidden h-48">
                    <motion.img
                        whileHover={{ scale: 1.1 }}
                        transition={{ duration: 0.6 }}
                        src={blog.image}
                        alt={blog.title}
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute top-3 right-3">
                        <span className="bg-sand-dark text-white px-3 py-1 rounded-full text-xs font-medium">
                            {blog.category}
                        </span>
                    </div>
                </div>

                <div className="p-5">
                    <h3 className="text-xl font-display font-semibold text-brown-dark mb-2 line-clamp-2 group-hover:text-sand-dark transition-colors">
                        {blog.title}
                    </h3>
                    <p className="text-sm text-brown-dark/70 line-clamp-2 mb-4">
                        {blog.content}
                    </p>
                    <div className="flex items-center justify-between text-xs text-brown-dark/60">
                        <span className="font-medium">{blog.author?.name}</span>
                        <span>{formatDate(blog.createdAt)}</span>
                    </div>
                </div>
            </Link>
        </motion.div>
    );
};

export default BlogCard;