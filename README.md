# Kehv - The Hacker Dev Portfolio App

A modern, cyberpunk-themed portfolio mobile application built with React and Capacitor.

## 🚀 Features

- **Mobile-First Design**: Optimized for Android devices
- **Cyberpunk Aesthetic**: Dark theme with neon green accents
- **Progressive Web App**: Works offline and can be installed
- **Responsive Layout**: Adapts to all screen sizes
- **Smooth Animations**: Powered by Framer Motion
- **Modern Tech Stack**: React, Tailwind CSS, Capacitor

## 📱 Download APK

The latest APK is automatically built and available in the [Releases](../../releases) section.

## 🛠️ Development Setup

### Prerequisites
- Node.js (v16 or higher)
- Android Studio (for APK building)
- Java Development Kit (JDK) 8+

### Installation
```bash
# Clone the repository
git clone <your-repo-url>
cd kehv-portfolio

# Install frontend dependencies
cd frontend
npm install

# Install additional Capacitor plugins
npm install @capacitor/status-bar @capacitor/keyboard @capacitor/haptics @capacitor/device

# Build the web app
npm run build

# Sync with Capacitor
npx cap sync android
```

### Development Commands
```bash
# Start development server
npm start

# Build for production
npm run build

# Run on Android device/emulator
npm run android

# Build APK
npm run android:build

# Build release APK
npm run android:release
```

## 📦 Building APK

### Automated Build (GitHub Actions)
1. Push code to GitHub
2. GitHub Actions automatically builds APK
3. Download from Releases section

### Manual Build
```bash
cd frontend
npm run build
npx cap sync android
cd android
./gradlew assembleDebug
```

APK location: `frontend/android/app/build/outputs/apk/debug/app-debug.apk`

## 🏗️ Project Structure

```
kehv-portfolio/
├── frontend/                 # React frontend
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── App.js          # Main app component
│   │   └── index.js        # Entry point
│   ├── android/            # Android Capacitor project
│   ├── public/             # Static assets
│   └── package.json        # Frontend dependencies
├── backend/                # FastAPI backend
│   ├── server.py          # Main server file
│   └── requirements.txt   # Python dependencies
└── BUILD_INSTRUCTIONS.md  # Detailed build guide
```

## 🎨 Design Features

- **Cyberpunk Theme**: Dark backgrounds with neon green (#22c55e) accents
- **Terminal Aesthetics**: Monospace fonts and command-line inspired UI
- **Glitch Effects**: CSS animations for authentic hacker feel
- **Mobile Optimized**: Touch-friendly interface with proper spacing
- **PWA Ready**: Installable with offline capabilities

## 🔧 Tech Stack

### Frontend
- **React 19**: Modern React with hooks
- **Tailwind CSS**: Utility-first CSS framework
- **Framer Motion**: Smooth animations
- **Capacitor**: Native mobile app wrapper
- **Lucide React**: Modern icon library

### Backend
- **FastAPI**: Modern Python web framework
- **MongoDB**: NoSQL database
- **Uvicorn**: ASGI server

### Mobile
- **Capacitor**: Cross-platform native runtime
- **Android SDK**: Android app building
- **PWA**: Progressive Web App features

## 📱 Mobile Features

- **Splash Screen**: Custom loading screen with branding
- **Status Bar**: Styled to match app theme
- **Keyboard Handling**: Proper input handling
- **Haptic Feedback**: Native touch feedback
- **Device Integration**: Access to device features

## 🚀 Deployment

### GitHub Actions
Automated APK building on every push to main branch.

### Manual Deployment
1. Build web app: `npm run build`
2. Sync Capacitor: `npx cap sync android`
3. Build APK: `cd android && ./gradlew assembleDebug`

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Developer

**Kehv** - Student | Engineer | Ethical Hacker

*"I code like a poet, hack like a storm, and build like I was born in the shell."*

---

For detailed build instructions, see [BUILD_INSTRUCTIONS.md](BUILD_INSTRUCTIONS.md)