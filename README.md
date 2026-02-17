# Foodie - Food Ordering Mobile App

A complete modern food ordering system built with React Native (Expo) and Laravel.

## 🎨 Design

- **Color Theme**: Red (#8B0000), White (#FFFFFF), Black (#000000)
- **UI Framework**: NativeWind (Tailwind CSS for React Native)
- **Icons**: Expo Symbols / SF Symbols
- **Style**: Modern, clean, bold food-tech design

## 📱 Features

### Customer Dashboard
- Browse restaurants and food items
- Search functionality
- View categories
- Place orders
- Track order status in real-time
- Order history
- Profile management

### Restaurant Dashboard
- Menu management (CRUD operations)
- Order management (accept, prepare, ready)
- Sales analytics
- Earnings overview
- Restaurant profile settings

### Rider Dashboard
- Online/Offline toggle
- View available deliveries
- Accept/reject orders
- Update delivery status
- Earnings tracking
- Delivery history

### Admin Dashboard
- User management
- Restaurant approval system
- Order monitoring
- System analytics
- Settings management

## 🚀 Setup Instructions

### Prerequisites
- Node.js 18+ installed
- Expo CLI installed (`npm install -g expo-cli`)
- iOS Simulator (Mac) or Android Emulator
- Laravel backend running on `http://127.0.0.1:8000`

### Installation

1. **Install dependencies**
   ```bash
   cd foodie-app
   npm install
   ```

2. **Configure API endpoint**
   - Open `services/api.ts`
   - Update `API_URL` if your backend is on a different address

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Run on device/simulator**
   - Press `i` for iOS simulator
   - Press `a` for Android emulator
   - Scan QR code with Expo Go app for physical device

## 📁 Project Structure

```
foodie-app/
├── app/
│   ├── (auth)/              # Authentication screens
│   │   ├── login.tsx
│   │   └── register.tsx
│   ├── (tabs)/              # Main app screens
│   │   ├── customer/        # Customer dashboard
│   │   ├── restaurant/      # Restaurant dashboard
│   │   ├── rider/           # Rider dashboard
│   │   └── admin/           # Admin dashboard
│   └── _layout.tsx          # Root layout with auth flow
├── components/              # Reusable components
├── constants/               # Theme and constants
├── context/                 # React Context (Auth)
├── services/                # API services
│   ├── api.ts              # Axios instance
│   └── auth.ts             # Auth service
└── global.css              # Tailwind styles
```

## 🔐 Authentication

The app uses JWT token-based authentication with role-based access control:

- **Customer**: Browse and order food
- **Restaurant**: Manage menu and orders
- **Rider**: Deliver orders
- **Admin**: Manage entire system

After login, users are automatically redirected to their role-specific dashboard.

## 🎯 API Integration

All API calls are made through the centralized `api.ts` service which:
- Automatically adds JWT token to requests
- Handles 401 errors (auto-logout)
- Provides consistent error handling

### Available Endpoints

**Auth**
- `POST /api/auth/login`
- `POST /api/auth/register`
- `POST /api/auth/logout`
- `GET /api/auth/me`

**Customer**
- `GET /api/customer/restaurants`
- `GET /api/customer/orders`
- `POST /api/customer/orders`

**Restaurant**
- `GET /api/restaurant/menu-items`
- `POST /api/restaurant/menu-items`
- `GET /api/restaurant/orders`
- `PUT /api/restaurant/orders/{id}/status`

**Rider**
- `GET /api/rider/deliveries/available`
- `POST /api/rider/deliveries/{id}/accept`
- `PUT /api/rider/deliveries/{id}/status`

**Admin**
- `GET /api/admin/restaurants`
- `PUT /api/admin/restaurants/{id}/approve`
- `GET /api/admin/analytics/dashboard`

## 🎨 Customization

### Colors
Edit `constants/theme.ts` to customize the color scheme.

### API URL
Edit `services/api.ts` to change the backend URL.

## 📦 Dependencies

- **expo**: ~54.0.29
- **react-native**: 0.81.5
- **expo-router**: ~6.0.19
- **nativewind**: Latest
- **axios**: Latest
- **@react-native-async-storage/async-storage**: Latest

## 🐛 Troubleshooting

### Metro bundler issues
```bash
npm start -- --clear
```

### iOS build issues
```bash
cd ios && pod install && cd ..
```

### Android build issues
```bash
cd android && ./gradlew clean && cd ..
```

## 📝 Notes

- Make sure Laravel backend is running before starting the app
- Database should be seeded with test data
- For production, update API_URL to your production server
- Enable CORS on Laravel backend for API access

## 🔗 Backend Repository

This app connects to the Laravel backend in the `backend/` folder.

## 📄 License

MIT License
