# React Native Mobile App Starter with NX

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![npm version](https://img.shields.io/npm/v/nx-react-native-cli.svg?style=flat)](https://www.npmjs.com/package/nx-react-native-cli)

## 📦 Introduction

A comprehensive React Native mobile application starter kit built with Nx workspace. This package provides a carefully curated set of tools and libraries to streamline your mobile app development process with React Native 0.89.1 and the New Architecture.

## Version tracks

New workspaces default to Nx 24.1.1 and React Native 0.89.1. Nx 24's React Native
generator still uses older native defaults; the starter overlays the 0.89.1
native entry points and toolchain and uses Nx's inferred targets. The modern
Android template uses SDK 37, Build Tools 37.0.0, NDK 28.2.13676358 and JDK 21.

Older Nx versions still use the legacy starter via `--nx-version`. The modern
and legacy tracks use separate dependency pins and templates; generating a new
project does not migrate an existing app. The modern template does not apply the
legacy Metro 0.83 patch. Nx 24.1.1 still declares an optional React Native
peer range below 0.85, so the npm workspace includes a targeted override for
`@nx/react-native` rather than disabling peer checks globally.

To build a disposable Android debug APK from a checkout of this CLI:

```sh
npm ci
npm run build
CLI="$(pwd)/lib/index.cjs"
cd "$(mktemp -d)"
node "$CLI" create android-smoke com.example.androidsmoke --package-manager npm --setup-pm npm --bare
cd android-smoke/apps/mobile
cp .env.template .env
cd android
./gradlew :app:assembleDevDebug
```

`--bare` skips signing setup, renaming and asset/finalization steps. Run the
non-bare flow separately when validating the final application ID, native
assets and signing on a device.

## 🛠 Usage

### Create Command

Create a new Nx workspace with React Native:

**Interactive mode** (omit parameters to get prompts):
```bash
npx nx-react-native-cli@latest create
```

OR

```bash
npx nx-react-native-cli@latest create [workspace_name] [bundle_id]
```

**Options:**
- `--fresh` - Create without copying template files
- `--nx-version <version>` - Specify Nx version (default: 24.1.1)
- `--package-manager <pm>` - Package manager to use: yarn or npm (default: yarn)
- `--skip-install` - Skip package install
- `--skip-configs` - Skip prettier, eslint, and husky configs

**Examples:**
```bash
npx nx-react-native-cli@latest create MyApp com.company.myapp
npx nx-react-native-cli@latest create MyApp com.company.myapp --skip-configs
npx nx-react-native-cli@latest create MyApp com.company.myapp --package-manager npm
```

### Add Command

Add React Native to an existing Nx workspace:

**Interactive mode** (omit parameters to get prompts):
```bash
cd my-existing-workspace
npx nx-react-native-cli@latest add
```

OR

```bash
npx nx-react-native-cli@latest add [app_name] [bundle_id]
```


**Options:**
- `--fresh` - Add without copying template files
- `--package-manager <pm>` - Package manager to use: yarn or npm (default: yarn)
- `--skip-install` - Skip package install
- `--skip-configs` - Skip prettier, eslint, and husky configs

**Note:** Automatically detects NX version from workspace package.json

**Examples:**
```bash
cd my-existing-workspace
npx nx-react-native-cli@latest add MyApp com.company.myapp
npx nx-react-native-cli@latest add MyApp com.company.myapp --skip-configs
npx nx-react-native-cli@latest add MyApp com.company.myapp --package-manager npm
```

## 🚀 Features

### Core Technologies
- **Yarn**: Fast, reliable, and secure dependency management
- **React Native 0.89.1**: Modern template default with React 19.3
- **TypeScript**: Strongly typed JavaScript for better code quality
- **Nx Workspace**: Powerful monorepo tooling for scalable development
- **TailwindCSS via TWRNC**: Utility-first CSS framework for fast UI development

### UI & Animation
- **React Native Reanimated**: Powerful animations for smooth user experiences
- **React Native Gesture Handler**: Fluid gesture-based interactions
- **React Native SVG**: SVG support for vector graphics
- **@shopify/react-native-skia**: High-performance 2D graphics
- **@gorhom/bottom-sheet**: Customizable bottom sheet component

### Navigation
- **React Navigation v7**: Complete navigation solution with native stack, material top tabs, and stack navigators

### State Management
- **Zustand**: Simple, fast state management
- **Jotai**: Primitive and flexible state management
- **React Query (TanStack Query)**: Data fetching and server state management
- **React Hook Form**: Performant, flexible form handling

### Storage & Persistence
- **React Native MMKV**: High-performance key-value storage
- **TanStack Query Persistence**: Persist and rehydrate query cache

### Data Validation
- **Zod**: TypeScript-first schema validation
- **@hookform/resolvers**: Connect Zod with React Hook Form

### Developer Experience
- **ESLint & Prettier**: Code quality and formatting
- **Jest & Testing Library**: Comprehensive testing setup
- **Husky**: Git hooks for code quality
- **Fastlane**: Automated deployment for iOS and Android

## 🚀 Getting Started

### Running the Application

To get started with development, follow these simple commands:

```bash
# Start the Metro bundler
yarn serve:mobile

# Build and run on Android
yarn android

# Open the iOS project in Xcode for building and running
yarn xcode
```

These commands will help you:
- `serve:mobile`: Start the Metro bundler which compiles your JavaScript code
- `android`: Build and install the app on an Android device or emulator
- `xcode`: Open the iOS project in Xcode where you can build and run on iOS simulators or physical devices

## 📄 License

MIT
 
## 🙏 Acknowledgements

This project uses various open-source libraries and tools. We're grateful to the maintainers and contributors of these projects.
