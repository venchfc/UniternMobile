# UniternMobile - React Native Expo App with ASP.NET Backend

A mobile application built with React Native Expo featuring a bottom tab navigation with four main sections: Home, Tasks, Resume AI, and Profile. The app uses a white background with maroon outline color theme and connects to an ASP.NET Web API backend.

## Features

- **Bottom Tab Navigation**: Four main tabs - Home, Tasks, Resume AI, Profile
- **Color Theme**: White background with maroon (#800000) outlines
- **ASP.NET Backend**: RESTful API with endpoints for tasks, profile, and resume management
- **Cross-Platform**: Runs on iOS, Android, and Web

## Project Structure

```
UniternMobile/
├── UniternMobile/                 # React Native Expo app
│   ├── src/
│   │   ├── components/            # Reusable components
│   │   │   └── BottomTabNavigator.tsx
│   │   ├── constants/             # App constants and themes
│   │   │   └── Colors.ts
│   │   ├── screens/               # Screen components
│   │   │   ├── HomeScreen.tsx
│   │   │   ├── TasksScreen.tsx
│   │   │   ├── ResumeAIScreen.tsx
│   │   │   └── ProfileScreen.tsx
│   │   └── services/              # API services
│   │       └── ApiService.ts
│   ├── App.tsx                    # Main app component
│   └── package.json
└── UniternMobileAPI/              # ASP.NET Web API
    ├── Controllers/               # API controllers
    │   ├── TasksController.cs
    │   ├── ProfileController.cs
    │   └── ResumeController.cs
    ├── Models/                    # Data models
    │   └── Models.cs
    └── Program.cs                 # App configuration
```

## Getting Started

### Prerequisites

- Node.js (v18 or later)
- .NET 9.0 SDK or later
- Expo CLI: `npm install -g @expo/cli`
- Mobile device or emulator for testing

### Setup Instructions

#### 1. Backend Setup (ASP.NET Web API)

```bash
# Navigate to the API directory
cd UniternMobileAPI

# Restore dependencies
dotnet restore

# Build the project
dotnet build

# Run the API (will start on https://localhost:7030)
dotnet run
```

The API will be available at `https://localhost:7030` with Swagger documentation at `https://localhost:7030/swagger`

#### 2. Mobile App Setup (React Native Expo)

```bash
# Navigate to the mobile app directory
cd UniternMobile

# Install dependencies
npm install

# Start the development server
npm start
```

#### 3. Update API Configuration

In `src/services/ApiService.ts`, update the `API_BASE_URL` if your ASP.NET API is running on a different port:

```typescript
export const API_BASE_URL = 'https://localhost:7030/api'; // Update this URL
```

#### 4. Run the Mobile App

- **iOS**: Press `i` in the terminal or scan the QR code with your iPhone camera
- **Android**: Press `a` in the terminal or scan the QR code with the Expo Go app
- **Web**: Press `w` in the terminal to open in browser

## API Endpoints

### Tasks
- `GET /api/tasks` - Get all tasks
- `GET /api/tasks/{id}` - Get specific task
- `POST /api/tasks` - Create new task
- `PUT /api/tasks/{id}` - Update task
- `DELETE /api/tasks/{id}` - Delete task

### Profile
- `GET /api/profile` - Get user profile
- `PUT /api/profile` - Update user profile

### Resume
- `GET /api/resume` - Get resume data
- `PUT /api/resume` - Update resume
- `POST /api/resume/analyze` - Analyze resume with AI
- `POST /api/resume/suggestions` - Get job suggestions

## Color Theme

The app uses the following color scheme:

- **Primary (Maroon)**: `#800000`
- **Background**: `#FFFFFF` (White)
- **Tab Bar Active**: `#800000`
- **Tab Bar Inactive**: `#CCCCCC`
- **Border**: `#800000`
- **Text**: `#333333`

## Development

### Mobile App Development

- Screens are located in `src/screens/`
- The navigation is configured in `src/components/BottomTabNavigator.tsx`
- Colors are defined in `src/constants/Colors.ts`
- API services are in `src/services/ApiService.ts`

### Backend Development

- Controllers are in `Controllers/` directory
- Models are defined in `Models/Models.cs`
- CORS is configured to allow requests from the mobile app

## Troubleshooting

### Common Issues

1. **API Connection Issues**: 
   - Ensure the ASP.NET API is running on the correct port
   - Update the `API_BASE_URL` in `ApiService.ts`
   - Check CORS configuration in the API

2. **Mobile App Won't Start**:
   - Clear node modules: `rm -rf node_modules && npm install`
   - Clear Expo cache: `npx expo start --clear`

3. **Network Requests Failing**:
   - For Android emulator, use `10.0.2.2` instead of `localhost`
   - For iOS simulator, `localhost` should work
   - For physical device, use your computer's IP address

## Next Steps

- Add user authentication
- Implement data persistence (database)
- Add push notifications
- Implement AI resume analysis features
- Add file upload capabilities
- Enhance UI/UX with animations

## License

This project is for educational and development purposes.