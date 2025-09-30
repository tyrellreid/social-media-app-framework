# SocialConnect - Social Media Application

A modern, full-stack social media application that combines the best features of Facebook, Instagram, and Snapchat. Built with React, Node.js, Express, and MongoDB.

## 🚀 Features

### Core Social Media Features
- **User Authentication & Registration** - Secure JWT-based authentication
- **User Profiles** - Customizable profiles with cover photos and bio
- **News Feed** - Facebook-style feed with posts, likes, comments, and shares
- **Stories** - Instagram-style disappearing stories (24-hour expiry)
- **Real-time Messaging** - Snapchat-style instant messaging with Socket.io
- **Media Upload** - Photo and video upload support
- **Search** - Find users, posts, and stories
- **Follow System** - Follow/unfollow other users
- **Real-time Notifications** - Live updates for likes, comments, and messages

### Technical Features
- **Responsive Design** - Mobile-first, works on all devices
- **Real-time Updates** - Live messaging and notifications
- **Image Optimization** - Automatic image resizing and optimization
- **Security** - Rate limiting, input validation, and secure authentication
- **Modern UI** - Beautiful, intuitive interface with smooth animations
- **Performance** - Optimized queries and lazy loading

## 🛠️ Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication
- **Socket.io** - Real-time communication
- **Multer** - File upload handling
- **Bcrypt** - Password hashing
- **Express Validator** - Input validation

### Frontend
- **React 18** - UI library
- **React Router** - Client-side routing
- **React Query** - Data fetching and caching
- **Axios** - HTTP client
- **Framer Motion** - Animations
- **Lucide React** - Icons
- **React Hot Toast** - Notifications
- **Date-fns** - Date utilities

## 📦 Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (v4.4 or higher)
- npm or yarn

### Backend Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd social-media-application
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Configuration**
   Create a `.env` file in the root directory:
   ```env
   MONGODB_URI=mongodb://localhost:27017/socialmedia
   JWT_SECRET=your_jwt_secret_key_here
   CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
   CLOUDINARY_API_KEY=your_cloudinary_api_key
   CLOUDINARY_API_SECRET=your_cloudinary_api_secret
   CLIENT_URL=http://localhost:3000
   PORT=5000
   ```

4. **Start MongoDB**
   Make sure MongoDB is running on your system.

5. **Start the backend server**
   ```bash
   npm run server
   ```

### Frontend Setup

1. **Navigate to client directory**
   ```bash
   cd client
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

## 🚀 Quick Start

1. **Start both servers**
   ```bash
   # Terminal 1 - Backend
   npm run server
   
   # Terminal 2 - Frontend
   cd client && npm start
   ```

2. **Register a new account**
   - Go to `http://localhost:3000/register`
   - Fill in your details and create an account

3. **Start using the app**
   - Create posts with text, images, and videos
   - Share stories that disappear in 24 hours
   - Message other users in real-time
   - Follow other users and see their content

## 📱 Usage

### Creating Posts
1. Click on "What's on your mind?" in the home feed
2. Add text, images, or videos
3. Set privacy settings (Public, Friends, Private)
4. Add location and tags
5. Click "Post"

### Sharing Stories
1. Click the "Create Story" button
2. Upload a photo or video
3. Add text overlay if desired
4. Set privacy settings
5. Your story will be visible for 24 hours

### Messaging
1. Go to the Messages page
2. Select a conversation or start a new one
3. Type your message and press Enter
4. Messages are delivered in real-time

### Following Users
1. Search for users in the search bar
2. Visit their profile
3. Click "Follow" to see their posts in your feed

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user
- `POST /api/auth/logout` - Logout user

### Users
- `GET /api/users/:userId` - Get user profile
- `PUT /api/users/profile` - Update user profile
- `POST /api/users/:userId/follow` - Follow/unfollow user
- `GET /api/users/search/:query` - Search users

### Posts
- `POST /api/posts` - Create new post
- `GET /api/posts/feed` - Get feed posts
- `POST /api/posts/:postId/like` - Like/unlike post
- `POST /api/posts/:postId/comment` - Add comment
- `DELETE /api/posts/:postId` - Delete post

### Stories
- `POST /api/stories` - Create new story
- `GET /api/stories/feed` - Get stories feed
- `POST /api/stories/:storyId/view` - View story
- `POST /api/stories/:storyId/react` - React to story

### Messages
- `POST /api/messages/send` - Send message
- `GET /api/messages/conversations` - Get conversations
- `GET /api/messages/conversation/:userId` - Get conversation

## 🎨 Customization

### Styling
The app uses Tailwind CSS for styling. You can customize the appearance by modifying the CSS classes in the components.

### Themes
The app supports light/dark mode. You can implement theme switching by adding a theme context and updating the CSS classes.

### Adding Features
The modular architecture makes it easy to add new features:
1. Create new components in the appropriate directory
2. Add new API routes in the backend
3. Update the database schema if needed
4. Add new pages and navigation

## 🔒 Security Features

- **JWT Authentication** - Secure token-based authentication
- **Password Hashing** - Bcrypt for secure password storage
- **Input Validation** - Server-side validation for all inputs
- **Rate Limiting** - Protection against brute force attacks
- **CORS Configuration** - Proper cross-origin resource sharing
- **Helmet** - Security headers for Express

## 🚀 Deployment

### Backend Deployment (Heroku)
1. Create a Heroku app
2. Set environment variables in Heroku dashboard
3. Connect your GitHub repository
4. Deploy automatically on push

### Frontend Deployment (Netlify/Vercel)
1. Build the React app: `npm run build`
2. Deploy the build folder to your hosting service
3. Set environment variables for API endpoints

### Database (MongoDB Atlas)
1. Create a MongoDB Atlas account
2. Create a new cluster
3. Get the connection string
4. Update the MONGODB_URI in your environment variables

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit your changes: `git commit -m 'Add feature'`
4. Push to the branch: `git push origin feature-name`
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🐛 Troubleshooting

### Common Issues

1. **MongoDB Connection Error**
   - Ensure MongoDB is running
   - Check the connection string in .env
   - Verify MongoDB is accessible

2. **CORS Errors**
   - Check CLIENT_URL in .env
   - Ensure frontend and backend URLs match

3. **File Upload Issues**
   - Check Cloudinary configuration
   - Verify file size limits
   - Ensure proper file types

4. **Socket.io Connection Issues**
   - Check Socket.io configuration
   - Verify CORS settings
   - Check network connectivity

## 📞 Support

If you encounter any issues or have questions:
1. Check the troubleshooting section
2. Search existing issues
3. Create a new issue with detailed information

## 🎯 Future Enhancements

- [ ] Video calling functionality
- [ ] Live streaming
- [ ] Advanced search filters
- [ ] Push notifications
- [ ] Mobile app (React Native)
- [ ] AI-powered content recommendations
- [ ] Group messaging
- [ ] Event creation and management
- [ ] Marketplace integration
- [ ] Advanced analytics dashboard

---

**Happy Coding! 🚀**
