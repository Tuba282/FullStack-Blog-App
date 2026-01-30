<<<<<<< HEAD
# Modern Full-Stack Blog Application 📝

A beautiful, modern blog application built with the MERN stack featuring authentication, blog management, search/filtering, and user favorites.

## 🎨 Design Features

- **Color Palette**: 
  - Background: `#DFD9DB`
  - Primary: `#A7846B`
  - Secondary: `#D1BAAE`
  - Text: `#473329`

- **Smooth Animations**: Powered by Framer Motion
- **Clean & Minimal UI**: Professional design inspired by SmartVibes
- **Fully Responsive**: Mobile, tablet, and desktop optimized
- **Smart Notifications**: Real-time feedback with react-hot-toast

## 🚀 Features

### Authentication
- ✅ User registration and login
- ✅ JWT-based authentication
- ✅ Protected routes
- ✅ Persistent sessions

### Blog Management
- ✅ Create, read, update, delete blogs
- ✅ Rich content with images (Cloudinary)
- ✅ Category-based organization
- ✅ Author information and timestamps
- ✅ Ownership-based authorization

### Search & Filter
- ✅ Real-time search by title/content
- ✅ Category filtering
- ✅ Combined search and filter

### Favorites
- ✅ Add/remove blogs from favorites
- ✅ Personal favorites collection
- ✅ Can't favorite own blogs

### User Experience
- ✅ Smooth page transitions
- ✅ Hover effects on cards
- ✅ Loading states
- ✅ Confirmation modals
- ✅ Success/error notifications

## 🛠 Tech Stack

### Frontend
- **React** (Vite) - UI library
- **React Router** - Navigation
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **Axios** - API calls
- **react-hot-toast** - Notifications

### Backend
- **Node.js** - Runtime
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **Cloudinary** - Image storage
- **bcryptjs** - Password hashing

## 📦 Installation

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or Atlas)
- Cloudinary account (for image uploads)

### 1. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the backend directory:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/blog-app
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
NODE_ENV=development

# Cloudinary Configuration
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

**To get Cloudinary credentials:**
1. Go to [cloudinary.com](https://cloudinary.com)
2. Sign up for a free account
3. Go to Dashboard
4. Copy your Cloud Name, API Key, and API Secret

Start the backend server:
```bash
npm run dev
```

Backend will run on http://localhost:5000

### 2. Frontend Setup

```bash
cd frontend
npm install
```

Start the frontend:
```bash
npm run dev
```

Frontend will run on http://localhost:3000

## 📁 Project Structure

```
blog-app/
├── backend/
│   ├── config/
│   │   ├── db.js              # MongoDB connection
│   │   └── cloudinary.js      # Cloudinary setup
│   ├── middleware/
│   │   └── auth.js            # JWT authentication
│   ├── models/
│   │   ├── User.js            # User schema
│   │   ├── Blog.js            # Blog schema
│   │   └── Favourite.js       # Favourite schema
│   ├── routes/
│   │   ├── auth.js            # Auth routes
│   │   ├── blogs.js           # Blog CRUD routes
│   │   └── favourites.js      # Favourite routes
│   ├── .env.example           # Environment template
│   ├── package.json
│   └── server.js              # Entry point
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.jsx         # Navigation bar
    │   │   ├── BlogCard.jsx       # Blog card component
    │   │   └── ProtectedRoute.jsx # Route guard
    │   ├── context/
    │   │   └── AuthContext.jsx    # Auth state management
    │   ├── pages/
    │   │   ├── Home.jsx           # Landing page
    │   │   ├── Login.jsx          # Login page
    │   │   ├── Register.jsx       # Registration page
    │   │   ├── BlogList.jsx       # All blogs with filters
    │   │   ├── BlogDetail.jsx     # Single blog view
    │   │   ├── WriteBlog.jsx      # Create blog
    │   │   ├── EditBlog.jsx       # Edit blog
    │   │   └── MyFavourites.jsx   # User favorites
    │   ├── utils/
    │   │   └── api.js             # Axios configuration
    │   ├── App.jsx                # Main app component
    │   ├── main.jsx               # Entry point
    │   └── index.css              # Global styles
    ├── index.html
    ├── package.json
    ├── tailwind.config.js
    ├── postcss.config.js
    └── vite.config.js
```

## 🔑 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)

### Blogs
- `GET /api/blogs` - Get all blogs (with optional search/filter)
- `GET /api/blogs/:id` - Get single blog
- `POST /api/blogs` - Create blog (protected)
- `PUT /api/blogs/:id` - Update blog (protected, owner only)
- `DELETE /api/blogs/:id` - Delete blog (protected, owner only)

### Favourites
- `GET /api/favourites` - Get user's favourites (protected)
- `GET /api/favourites/check/:blogId` - Check if blog is favourited (protected)
- `POST /api/favourites/:blogId` - Add to favourites (protected)
- `DELETE /api/favourites/:blogId` - Remove from favourites (protected)

## 🎯 Usage Guide

### As a Guest
1. Browse blogs on the home page
2. View all blogs with search and filter
3. Read full blog content
4. Register to unlock full features

### As a Registered User
1. **Create Account**: Sign up with name, email, and password
2. **Login**: Access your account
3. **Write Blog**: 
   - Click "Write Blog" in navbar
   - Add title, category, content, and image
   - Publish your blog
4. **Edit Blog**: Click "Edit" on your own blogs
5. **Delete Blog**: Click "Delete" with confirmation
6. **Add Favorites**: Click ❤️ on blogs you like
7. **View Favorites**: Access "My Favourites" page

## 🎨 Customization

### Colors
Edit `tailwind.config.js`:
```javascript
colors: {
  'sand-light': '#DFD9DB',
  'sand-dark': '#A7846B',
  'sand-medium': '#D1BAAE',
  'brown-dark': '#473329',
}
```

### Fonts
Change in `tailwind.config.js` and update Google Fonts in `index.html`

### Categories
Edit the categories array in:
- `frontend/src/pages/WriteBlog.jsx`
- `frontend/src/pages/EditBlog.jsx`
- `frontend/src/pages/BlogList.jsx`
- `backend/models/Blog.js`

## 🔒 Security Features

- Password hashing with bcryptjs
- JWT token authentication
- Protected API routes
- Ownership verification for edit/delete
- Input validation
- CORS enabled

## 🚦 Development Tips

1. **Start MongoDB**: Make sure MongoDB is running
2. **Environment Variables**: Always check .env is properly configured
3. **Cloudinary**: Test image upload with a sample image
4. **Hot Reload**: Both frontend and backend support hot reload
5. **Error Handling**: Check browser console and terminal for errors

## 📱 Responsive Breakpoints

- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## 🎬 Animation Details

- **Page Transitions**: Fade in with slide up
- **Card Hover**: Smooth lift effect with scale
- **Buttons**: Scale on hover and tap
- **Modals**: Fade in background with scale content
- **Loading**: Smooth spinner animation

## 🐛 Troubleshooting

### Backend Issues
- **MongoDB Connection**: Check if MongoDB is running
- **Port 5000**: Ensure port is not in use
- **Cloudinary**: Verify credentials in .env

### Frontend Issues
- **API Calls**: Check if backend is running on port 5000
- **Images**: Ensure Cloudinary is configured
- **Login**: Clear localStorage if having auth issues

### Common Fixes
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install

# Clear browser cache and localStorage
# Open DevTools > Application > Clear storage
```

## 📄 License

This project is open source and available for personal and commercial use.

---

Built with ❤️ using MERN Stack
=======
# Mern_Blog_App ibrar rar
A full-stack blog platform built with MongoDB, Express.js, React, and Node.js where authenticated users can create, edit, and delete blog posts with images, titles, and rich content. All blogs are displayed on a central page. It includes an admin dashboard with full access to manage users, blogs, and view individual blog histories.
>>>>>>> c5abf72a8d34f884fe299076cd09dad9c96606c8
