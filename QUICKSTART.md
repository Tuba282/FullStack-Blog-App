# Quick Start Guide 🚀

Get your blog application up and running in 5 minutes!

## Step 1: Install Dependencies

### Backend

```bash
cd backend
npm install
```

### Frontend

```bash
cd frontend
npm install
```

## Step 2: Set Up Environment Variables

Create `backend/.env`:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/blog-app
JWT_SECRET=my_super_secret_key_12345
NODE_ENV=development

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

### Get Cloudinary Credentials:

1. Go to https://cloudinary.com
2. Sign up (it's free!)
3. Dashboard → Copy credentials
4. Paste in .env file

## Step 3: Start MongoDB

### Option A: Local MongoDB

```bash
mongod
```

### Option B: MongoDB Atlas (Cloud)

1. Create free cluster at https://mongodb.com/cloud/atlas
2. Get connection string
3. Replace MONGODB_URI in .env

## Step 4: Start the Application

### Terminal 1 (Backend):

```bash
cd backend
npm run dev
```

✅ Backend running on http://localhost:5000

### Terminal 2 (Frontend):

```bash
cd frontend
npm run dev
```

✅ Frontend running on http://localhost:3000

## Step 5: Test the Application

1. Open browser: http://localhost:3000
2. Click "Register" to create an account
3. Login with your credentials
4. Click "Write Blog" to create your first blog!

## Common Issues & Quick Fixes

### Issue: MongoDB connection error

**Fix**: Make sure MongoDB is running

```bash
# Check if MongoDB is running
ps aux | grep mongod

# Start MongoDB (if not running)
mongod
```

### Issue: Port 5000 already in use

**Fix**: Change PORT in backend/.env to 5001 or kill the process

```bash
# Find process using port 5000
lsof -ti:5000

# Kill the process
kill -9 <PID>
```

### Issue: Cloudinary upload fails

**Fix**: Double-check your Cloudinary credentials in .env

### Issue: Can't login after registration

**Fix**: Clear browser localStorage

```javascript
// In browser console:
localStorage.clear();
```

## Testing Checklist

- [ ] Can register a new user
- [ ] Can login with credentials
- [ ] Can create a blog with image
- [ ] Can view blog list
- [ ] Can search blogs
- [ ] Can filter by category
- [ ] Can edit own blog
- [ ] Can delete own blog
- [ ] Can add blog to favorites
- [ ] Can view favorites page

## Next Steps

1. Customize colors in `frontend/tailwind.config.js`
2. Add more categories in blog models
3. Deploy to production (see deployment guide)
4. Add more features!

## Need Help?

- Check the main README.md for detailed documentation
- Review the troubleshooting section
- Check browser console for errors
- Check terminal logs for backend errors

---

Happy Blogging! 📝✨
