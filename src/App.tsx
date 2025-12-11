import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Pages
import SplashScreen from "./pages/driver/SplashScreen";
import LoginScreen from "./pages/driver/LoginScreen";
import OTPVerifyScreen from "./pages/driver/OTPVerifyScreen";
import HomeScreen from "./pages/driver/HomeScreen";
import BookingRequestScreen from "./pages/driver/BookingRequestScreen";
import RideDetailsScreen from "./pages/driver/RideDetailsScreen";
import RideOTPScreen from "./pages/driver/RideOTPScreen";
import ActiveRideScreen from "./pages/driver/ActiveRideScreen";
import RideCompleteScreen from "./pages/driver/RideCompleteScreen";
import RateUserScreen from "./pages/driver/RateUserScreen";
import ProfileScreen from "./pages/driver/ProfileScreen";
import EarningsScreen from "./pages/driver/EarningsScreen";
import RideHistoryScreen from "./pages/driver/RideHistoryScreen";
import VehicleInfoScreen from "./pages/driver/VehicleInfoScreen";
import DocumentsScreen from "./pages/driver/DocumentsScreen";
import WalletScreen from "./pages/driver/WalletScreen";
import NotificationsScreen from "./pages/driver/NotificationsScreen";
import SettingsScreen from "./pages/driver/SettingsScreen";
import SupportScreen from "./pages/driver/SupportScreen";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          {/* Driver App Routes */}
          <Route path="/" element={<SplashScreen />} />
          <Route path="/login" element={<LoginScreen />} />
          <Route path="/verify-otp" element={<OTPVerifyScreen />} />
          <Route path="/home" element={<HomeScreen />} />
          <Route path="/booking-request" element={<BookingRequestScreen />} />
          <Route path="/ride-details" element={<RideDetailsScreen />} />
          <Route path="/ride-otp" element={<RideOTPScreen />} />
          <Route path="/active-ride" element={<ActiveRideScreen />} />
          <Route path="/ride-complete" element={<RideCompleteScreen />} />
          <Route path="/rate-user" element={<RateUserScreen />} />
          <Route path="/profile" element={<ProfileScreen />} />
          <Route path="/earnings" element={<EarningsScreen />} />
          <Route path="/ride-history" element={<RideHistoryScreen />} />
          <Route path="/vehicle-info" element={<VehicleInfoScreen />} />
          <Route path="/documents" element={<DocumentsScreen />} />
          <Route path="/wallet" element={<WalletScreen />} />
          <Route path="/notifications" element={<NotificationsScreen />} />
          <Route path="/settings" element={<SettingsScreen />} />
          <Route path="/support" element={<SupportScreen />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
