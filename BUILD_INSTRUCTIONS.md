# Building Kehv Mobile App - Complete Guide

## Prerequisites
1. **Node.js** (v16 or higher)
2. **Android Studio** with Android SDK
3. **Java Development Kit (JDK)** 8 or higher

## Step-by-Step Build Process

### 1. Install Android Studio
- Download from: https://developer.android.com/studio
- Install Android SDK (API level 33 or higher)
- Set up Android Virtual Device (AVD) for testing

### 2. Set Environment Variables
Add these to your system PATH:
```bash
export ANDROID_HOME=$HOME/Android/Sdk
export PATH=$PATH:$ANDROID_HOME/tools
export PATH=$PATH:$ANDROID_HOME/platform-tools
```

### 3. Clone and Setup Project
```bash
# Clone your repository
git clone <your-repo-url>
cd <your-project>

# Install dependencies
cd frontend
npm install

# Install Capacitor CLI globally
npm install -g @capacitor/cli

# Build the web app
npm run build

# Sync with Capacitor
npx cap sync android
```

### 4. Build APK
```bash
# Open in Android Studio
npx cap open android

# Or build from command line
cd android
./gradlew assembleDebug
```

### 5. Find Your APK
The APK will be generated at:
```
frontend/android/app/build/outputs/apk/debug/app-debug.apk
```

## Alternative: Online Build Services

### 1. GitHub Actions (Recommended)
I can set up automated APK building using GitHub Actions:
- Push code to GitHub
- Automatic APK generation on every commit
- Download APK from GitHub Releases

### 2. Capacitor Cloud Build
- Use Ionic's cloud build service
- Requires Ionic account
- Automated builds and distribution

### 3. Expo Application Services (EAS)
- Alternative cloud build platform
- Good for React Native apps

## Quick Local Test
If you have Android Studio installed:
```bash
cd frontend
npm run build
npx cap run android
```

This will build and run the app on a connected device or emulator.

## Troubleshooting

### Common Issues:
1. **Gradle Build Failed**: Update Android SDK and build tools
2. **Java Version**: Ensure JDK 8+ is installed
3. **SDK Path**: Verify ANDROID_HOME is set correctly
4. **Permissions**: Enable USB debugging on Android device

### Debug Commands:
```bash
# Check Capacitor configuration
npx cap doctor

# Clean and rebuild
cd android
./gradlew clean
./gradlew assembleDebug
```

## App Signing (For Production)
1. Generate keystore:
```bash
keytool -genkey -v -keystore kehv-release-key.keystore -alias kehv -keyalg RSA -keysize 2048 -validity 10000
```

2. Configure in `android/app/build.gradle`
3. Build signed APK:
```bash
./gradlew assembleRelease
```

## Distribution Options
1. **Direct APK**: Share the APK file directly
2. **Google Play Store**: Upload to Play Console
3. **Alternative Stores**: Amazon Appstore, Samsung Galaxy Store
4. **Enterprise**: Internal distribution

Need help with any specific step? Let me know!