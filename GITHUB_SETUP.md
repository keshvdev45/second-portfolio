# GitHub Repository Setup Guide

Follow these steps to push your Kehv portfolio app to GitHub and enable automatic APK building.

## Step 1: Create GitHub Repository

1. **Go to GitHub.com** and sign in to your account
2. **Click the "+" icon** in the top right corner
3. **Select "New repository"**
4. **Fill in repository details:**
   - Repository name: `kehv-portfolio` (or your preferred name)
   - Description: `Kehv - The Hacker Dev Portfolio Mobile App`
   - Set to **Public** (so GitHub Actions can run for free)
   - **Don't** initialize with README (we already have one)

## Step 2: Push Code to GitHub

Open terminal/command prompt in your project directory and run:

```bash
# Initialize git repository (if not already done)
git init

# Add all files
git add .

# Create initial commit
git commit -m "Initial commit: Kehv portfolio mobile app"

# Add your GitHub repository as remote
git remote add origin https://github.com/YOUR_USERNAME/kehv-portfolio.git

# Push to GitHub
git push -u origin main
```

**Replace `YOUR_USERNAME` with your actual GitHub username!**

## Step 3: Verify GitHub Actions

1. **Go to your repository** on GitHub
2. **Click the "Actions" tab**
3. **You should see** a workflow running called "Build Android APK"
4. **Wait for it to complete** (usually takes 5-10 minutes)

## Step 4: Download Your APK

Once the GitHub Action completes:

1. **Go to the "Releases" section** of your repository
2. **Click on the latest release**
3. **Download the APK file** (`kehv-app.apk`)
4. **Install on your Android device**

## Alternative: Manual Commands

If you prefer using Git commands step by step:

```bash
# Check current status
git status

# Add specific files (if you don't want to add everything)
git add frontend/ backend/ *.md

# Check what will be committed
git status

# Commit with a message
git commit -m "Add Kehv portfolio mobile app with Android build support"

# Add remote repository
git remote add origin https://github.com/YOUR_USERNAME/REPO_NAME.git

# Push to main branch
git push -u origin main
```

## Troubleshooting

### If you get authentication errors:
1. **Use Personal Access Token** instead of password
2. **Generate token** at: GitHub Settings > Developer settings > Personal access tokens
3. **Use token as password** when prompted

### If repository already exists:
```bash
# If you need to force push (be careful!)
git push -f origin main
```

### If you want to change repository name:
1. **Go to repository Settings** on GitHub
2. **Scroll down to "Repository name"**
3. **Change and confirm**

## What Happens Next?

1. **Automatic Builds**: Every time you push code, GitHub will build a new APK
2. **Releases**: New releases will be created automatically
3. **Download Links**: You'll always have the latest APK available
4. **Version Control**: All your code changes will be tracked

## Repository Structure After Push

Your GitHub repository will contain:
- ✅ Complete React frontend with mobile optimizations
- ✅ FastAPI backend
- ✅ Android Capacitor configuration
- ✅ GitHub Actions for automatic APK building
- ✅ Comprehensive documentation
- ✅ Mobile app assets and configuration

## Next Steps

1. **Push the code** using the commands above
2. **Wait for the build** to complete
3. **Download your APK** from Releases
4. **Install and test** on your Android device
5. **Share the download link** with others!

Need help? Check the build logs in the Actions tab if anything goes wrong.