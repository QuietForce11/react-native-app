import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Screens
import SplashScreen from './screens/SplashScreen';
import WelcomeScreen from './screens/WelcomeScreen';
import Login from './screens/Login';
import Signup from './screens/Signup';
import Home from './screens/Home';
import Booking from './screens/Booking';
import BookingDetails from './screens/BookingDetails';
import BookingId from './screens/[id]';
import Search from './screens/Search';
import Profile from './screens/Profile';

// Vendor
import Dashboard from './screens/vendor/Dashboard';
import VendorBookings from './screens/vendor/Bookings';
import ServiceEdit from './screens/vendor/ServiceEdit';
import ServiceNew from './screens/vendor/ServiceNew';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Splash">

        {/* Splash & Welcome */}
        <Stack.Screen name="Splash" component={SplashScreen} options={{ headerShown: false }} />
        <Stack.Screen name="Welcome" component={WelcomeScreen} options={{ headerShown: false }} />

        {/* Auth */}
        <Stack.Screen name="Login" component={Login} options={{ headerShown: false }} />
        <Stack.Screen name="Signup" component={Signup} options={{ headerShown: false }} />

        {/* Main */}
        <Stack.Screen name="Home" component={Home} />
        <Stack.Screen name="Booking" component={Booking} />
        <Stack.Screen name="BookingDetails" component={BookingDetails} />
        <Stack.Screen name="BookingId" component={BookingId} />
        <Stack.Screen name="Search" component={Search} />
        <Stack.Screen name="Profile" component={Profile} />

        {/* Vendor */}
        <Stack.Screen name="Dashboard" component={Dashboard} />
        <Stack.Screen name="Bookings" component={VendorBookings} />
        <Stack.Screen name="ServiceEdit" component={ServiceEdit} />
        <Stack.Screen name="ServiceNew" component={ServiceNew} />

      </Stack.Navigator>
    </NavigationContainer>
  );
}
