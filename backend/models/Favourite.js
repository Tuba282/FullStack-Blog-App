import mongoose from 'mongoose';

const favouriteSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  blog: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Blog',
    required: true
  }
}, {
  timestamps: true
});

favouriteSchema.index({ user: 1, blog: 1 }, { unique: true });

export default mongoose.model('Favourite', favouriteSchema);