# 🚀 SocialConnect Setup Guide

This guide will help you set up the SocialConnect social media application on your Windows system.

## Prerequisites

Before starting, you need to install the following software:

### 1. Node.js and npm
- **Download:** [https://nodejs.org](https://nodejs.org)
- **Version:** LTS (Long Term Support) version
- **Installation:** Download the Windows Installer (.msi) and follow the setup wizard
- **Verification:** Open Command Prompt and run:
  ```bash
  node --version
  npm --version
  ```

### 2. MongoDB
- **Download:** [https://www.mongodb.com/try/download/community](https://www.mongodb.com/try/download/community)
- **Installation:** Download the MSI installer and choose "Complete" installation
- **Service:** Install MongoDB as a Windows Service (it will start automatically)
- **Verification:** MongoDB should be accessible at `mongodb://localhost:27017`

## Quick Setup (Automated)

### Option 1: Use the Setup Script
1. Double-click `setup.bat` to automatically install all dependencies
2. Follow the on-screen instructions

### Option 2: Manual Setup
Follow the steps below if you prefer manual installation.

## Manual Setup Steps

### Step 1: Install Backend Dependencies
```bash
# Open Command Prompt in the project directory
npm install
```

### Step 2: Install Frontend Dependencies
```bash
# Navigate to client directory
cd client
npm install
cd ..
```

### Step 3: Configure Environment Variables
The `.env` file is already created with default values:

```env
MONGODB_URI=mongodb://localhost:27017/socialmedia
JWT_SECRET=your_super_secret_jwt_key_here_make_it_long_and_random
CLIENT_URL=http://localhost:3000
PORT=5000
NODE_ENV=development
```

**Important:** Change the `JWT_SECRET` to a secure random string for production use.

### Step 4: Start the Application

#### Option A: Use the Start Script
Double-click `start.bat` to start both servers automatically.

#### Option B: Manual Start
```bash
# Terminal 1 - Backend
npm run server

# Terminal 2 - Frontend
cd client
npm start
```

## Accessing the Application

- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:5000
- **Database:** MongoDB running on localhost:27017

## First Time Usage

1. **Open your browser** and go to http://localhost:3000
2. **Register a new account** by clicking "Create a new account"
3. **Fill in your details** and create your account
4. **Start using the app:**
   - Create posts with text, images, and videos
   - Share stories that disappear in 24 hours
   - Message other users in real-time
   - Follow other users and see their content

## Troubleshooting

### Common Issues

#### 1. "npm is not recognized"
- **Solution:** Node.js is not installed or not in PATH
- **Fix:** Install Node.js from [nodejs.org](https://nodejs.org) and restart Command Prompt

#### 2. MongoDB Connection Error
- **Solution:** MongoDB is not running
- **Fix:** 
  - Open Services (services.msc)
  - Find "MongoDB" service
  - Start the service if it's not running
  - Or restart your computer

#### 3. Port Already in Use
- **Solution:** Another application is using port 3000 or 5000
- **Fix:** 
  - Close other applications using these ports
  - Or change the ports in `.env` file

#### 4. CORS Errors
- **Solution:** Frontend and backend URLs don't match
- **Fix:** Check that `CLIENT_URL` in `.env` matches your frontend URL

### Getting Help

If you encounter issues:
1. Check the console for error messages
2. Verify all prerequisites are installed
3. Make sure MongoDB is running
4. Check that ports 3000 and 5000 are available
5. Review the README.md for additional information

## Development Tips

### Hot Reload
- The frontend automatically reloads when you make changes
- The backend restarts when you modify server files (if using nodemon)

### Database Management
- Use MongoDB Compass for a GUI to view your data
- Connect to `mongodb://localhost:27017/socialmedia`

### API Testing
- Use Postman or similar tools to test API endpoints
- Base URL: http://localhost:5000/api

## Next Steps

Once everything is running:
1. Explore the application features
2. Create test accounts and data
3. Customize the UI and functionality
4. Deploy to production when ready

## Production Deployment

For production deployment:
1. Set up a production MongoDB database
2. Configure proper environment variables
3. Use a process manager like PM2
4. Set up reverse proxy (nginx)
5. Configure SSL certificates
6. Set up monitoring and logging

---

**Happy Coding! 🚀**

For more detailed information, check the main README.md file.
