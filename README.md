# 📱 React Native Learning Project

A React Native mobile application built while learning and practicing modern mobile development.

## 📚 Tutorial Reference

This project was created by following this tutorial: [RoadsideCoder](https://youtu.be/WSppuT4A09Y?si=_VS3piNV1W2-p9lj)

## 💡 About The Project

This project was built to improve my React Native development skills by creating a real-world application. It helped me learn and practice:

- React Native & Expo
- Navigation & Routing
- User Authentication
- State Management
- API Integration
- Mobile UI Design
- File Structure and Components
- App Deployment Basics

## 🛠 Tech Stack

- **Framework:** React Native, Expo, Expo Router
- **Language:** TypeScript / JavaScript
- **Styling:** NativeWind / Tailwind CSS
- **Authentication:** Clerk
- **State Management:** Zustand
- **DB:** Supabase

## ✨ Features

- 🔐 User Authentication (Protected Screens)
- 📱 Responsive Mobile UI
- 🗺️ Seamless Navigation System
- 🖼️ Image Upload Functionality
- 🔌 API Integration
- 🧩 Reusable Components

## Troubleshooting & Project Health

Check Project Health (Expo Doctor):
If you run into dependency mismatches, package errors, or misconfigurations, use Expo Doctor to diagnose and fix issues automatically.

```Bash
npx expo doctor
```

Tip: You can also run npx expo install --fix if Doctor finds mismatched dependency versions.

## 🚀 Installation

Clone the repository and install dependencies:

```bash
git clone https://github.com/IPrincemishra/RN-Kribb.git
cd RN-Kribb
npm install
```

## 🏗️ Build APK Locally Without Android Studio

You can build a React Native / Expo APK completely from the Command Line Interface (CLI) without needing the heavy Android Studio application.

### Requirements

Install these tools manually on your system:

- Node.js
- JDK 17
- Android Command Line Tools
- Gradle (optional)

### Step 1: Install JDK 17

Download and install JDK 17 from [Adoptium](https://adoptium.net).

After installation, verify it in your terminal:

```bash
java -version
javac -version
```

### Step 2: Install Android Command Line Tools

Download the tools from the [Android Developer Site](https://developer.android.com/studio#command-tools) and extract the folder.

1. Create a path on your drive, for example: `C:\Android\cmdline-tools`
2. Inside it, create a folder named `latest`.
3. Move the extracted files into the `latest` folder.

Your final structure should look like this:

```text
C:\Android
 └── cmdline-tools
     └── latest
           ├── bin
           ├── lib
           └── ...
```

### Step 3: Set Environment Variables

Open your system's environment variable settings and add these new **System Variables**:

- **ANDROID_HOME**: `C:\Android`
- **JAVA_HOME**: `C:\Program Files\Java\jdk-17` *(Check your specific installation path)*

### Step 4: Add PATH Variables

Add the following paths to your system's `Path` variable:

```text
C:\Android\cmdline-tools\latest\bin
C:\Android\platform-tools
C:\Program Files\Java\jdk-17\bin
```

### Step 5: Install Android SDK Packages

Open your command prompt and accept the SDK licenses:

```bash
sdkmanager --licenses
```

Then, install the required packages:

```bash
sdkmanager "platform-tools" "platforms;android-35" "build-tools;35.0.0"
```

### Step 6: Generate Native Android Folder

If you are using Expo, generate the native directories:

```bash
npx expo prebuild
```

*Note: This creates the `android` folder in your project directory.*

### Step 7: Build the APK

Navigate into the newly created android folder:

```bash
cd android
```

**To build a Debug APK:**

```bash
./gradlew assembleDebug
```

**To build a Release APK:**

```bash
./gradlew assembleRelease
```

### 📁 APK Locations

Once the build finishes, you can find your generated APKs here:

- **Debug APK:** `android/app/build/outputs/apk/debug/app-debug.apk`
- **Release APK:** `android/app/build/outputs/apk/release/app-release.apk`

## 🎯 Advantages of a CLI Build

- No heavy Android Studio UI needed.
- Lightweight setup, perfect for low-end PCs.
- Faster workflow with full terminal control.
- Great for automation and scripting.

**Important Notes:**

- The first build may take a while because Gradle needs to download dependencies.
- An internet connection is only strictly required during this initial dependency download.
- Subsequent APK generations will be significantly faster.
