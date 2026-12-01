import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import SplashScreen from './SplashScreen';
import OnboardingScreen from './OnboardingScreen';
import LoginScreen from './LoginScreen';
import SignUpScreen from './SignUpScreen';
import PurposeScreen from './PurposeScreen';
import CustomerHomeScreen from './CustomerHomeScreen';
import ExploreScreen from './ExploreScreen';
import ProviderProfileScreen from './ProviderProfileScreen';
import RequestServiceScreen from './RequestServiceScreen';
import QuoteReceivedScreen from './QuoteReceivedScreen';
import BookingConfirmedScreen from './BookingConfirmedScreen';
import MessagesScreen from './MessagesScreen';
import ChatScreen from './ChatScreen';
import BookingsScreen from './BookingsScreen';
import BookingDetailsScreen from './BookingDetailsScreen';
import ServiceCompletedScreen from './ServiceCompletedScreen';
import ReviewRatingScreen from './ReviewRatingScreen';
import ProfileScreen from './ProfileScreen';
import ProviderDashboardScreen from './ProviderDashboardScreen';
import ProviderRequestsScreen from './ProviderRequestsScreen';
import ProviderRequestDetailsScreen from './ProviderRequestDetailsScreen';
import SendQuotationScreen from './SendQuotationScreen';
import ProviderChatScreen from './ProviderChatScreen';
import QuotationSentScreen from './QuotationSentScreen';
import ProviderJobsScreen from './ProviderJobsScreen';
import ProviderJobDetailsScreen from './ProviderJobDetailsScreen';
import ProviderMessagesScreen from './ProviderMessagesScreen';
import ProviderMyProfileScreen from './ProviderMyProfileScreen';
import ProviderServicesScreen from './ProviderServicesScreen';
import AddServiceScreen from './AddServiceScreen';
import ServiceAreasScreen from './ServiceAreasScreen';
import AvailabilityScreen from './AvailabilityScreen';
import PortfolioScreen from './PortfolioScreen';
import PricingScreen from './PricingScreen';
import VerificationScreen from './VerificationScreen';
import PayoutScreen from './PayoutScreen';
import ProviderNotificationsScreen from './ProviderNotificationsScreen';
import ProviderAccountSettingsScreen from './ProviderAccountSettingsScreen';
import ReportProblemScreen from './ReportProblemScreen';
import ProviderPersonalInfoScreen from './ProviderPersonalInfoScreen';
import ChangePasswordScreen from './ChangePasswordScreen';
import PrivacySettingsScreen from './PrivacySettingsScreen';
import LoginSecurityScreen from './LoginSecurityScreen';
import BlockedCustomersScreen from './BlockedCustomersScreen';
import DeleteAccountScreen from './DeleteAccountScreen';
import SupportConfirmationScreen from './SupportConfirmationScreen';
import MyReportsScreen from './MyReportsScreen';
import ReportDetailsScreen from './ReportDetailsScreen';
import AddReportInfoScreen from './AddReportInfoScreen';
import ReportResolutionScreen from './ReportResolutionScreen';
import FurtherAssistanceScreen from './FurtherAssistanceScreen';
import ProviderEditProfileScreen from './ProviderEditProfileScreen';
import CustomerPersonalInfoScreen from './CustomerPersonalInfoScreen';
import MyAddressesScreen from './MyAddressesScreen';
import SavedProvidersScreen from './SavedProvidersScreen';
import PaymentMethodsScreen from './PaymentMethodsScreen';
import CustomerNotificationsScreen from './CustomerNotificationsScreen';
import CustomerAccountSettingsScreen from './CustomerAccountSettingsScreen';
import CustomerPrivacyScreen from './CustomerPrivacyScreen';
import ChooseLocationScreen from './ChooseLocationScreen';
const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Splash"
        screenOptions={{ headerShown: false }}
      >
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="Onboarding" component={OnboardingScreen} />
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="SignUp" component={SignUpScreen} />
        <Stack.Screen name="Purpose" component={PurposeScreen} />
        <Stack.Screen name="CustomerHome" component={CustomerHomeScreen} />
        <Stack.Screen name="Explore" component={ExploreScreen} />
        <Stack.Screen name="ProviderProfile" component={ProviderProfileScreen} />
        <Stack.Screen name="RequestService" component={RequestServiceScreen} />
        <Stack.Screen name="QuoteReceived" component={QuoteReceivedScreen} />
        <Stack.Screen name="BookingConfirmed" component={BookingConfirmedScreen} />
        <Stack.Screen name="Messages" component={MessagesScreen} />
        <Stack.Screen name="Chat" component={ChatScreen} />
        <Stack.Screen name="Bookings" component={BookingsScreen} />
        <Stack.Screen name="BookingDetails" component={BookingDetailsScreen} />
        <Stack.Screen name="ServiceCompleted" component={ServiceCompletedScreen} />
        <Stack.Screen name="ReviewRating" component={ReviewRatingScreen} />
        <Stack.Screen name="Profile" component={ProfileScreen} />
        <Stack.Screen name="ProviderDashboard" component={ProviderDashboardScreen} />
        <Stack.Screen name="ProviderRequests" component={ProviderRequestsScreen} />
        <Stack.Screen name="ProviderRequestDetails" component={ProviderRequestDetailsScreen} />
        <Stack.Screen name="SendQuotation" component={SendQuotationScreen} />
        <Stack.Screen name="ProviderChat" component={ProviderChatScreen} />
        <Stack.Screen name="QuotationSent" component={QuotationSentScreen} />
        <Stack.Screen name="ProviderJobs" component={ProviderJobsScreen} />
        <Stack.Screen name="ProviderJobDetails" component={ProviderJobDetailsScreen} />
        <Stack.Screen name="ProviderMessages" component={ProviderMessagesScreen} />
        <Stack.Screen name="ProviderMyProfile" component={ProviderMyProfileScreen} />
        <Stack.Screen name="ProviderServices" component={ProviderServicesScreen} />
        <Stack.Screen name="AddService" component={AddServiceScreen} />
        <Stack.Screen name="ServiceAreas" component={ServiceAreasScreen} />
        <Stack.Screen name="Availability" component={AvailabilityScreen} />
        <Stack.Screen name="Portfolio" component={PortfolioScreen} />
        <Stack.Screen name="Pricing" component={PricingScreen} />
        <Stack.Screen name="Verification" component={VerificationScreen} />
        <Stack.Screen name="Payout" component={PayoutScreen} />
        <Stack.Screen name="ProviderNotifications" component={ProviderNotificationsScreen} />
        <Stack.Screen name="ProviderAccountSettings" component={ProviderAccountSettingsScreen} />
        <Stack.Screen name="ReportProblem" component={ReportProblemScreen} />
        <Stack.Screen name="ProviderPersonalInfo" component={ProviderPersonalInfoScreen} />
        <Stack.Screen name="ChangePassword" component={ChangePasswordScreen} />
        <Stack.Screen name="PrivacySettings" component={PrivacySettingsScreen} />
        <Stack.Screen name="LoginSecurity" component={LoginSecurityScreen} />
        <Stack.Screen name="BlockedCustomers" component={BlockedCustomersScreen} />
        <Stack.Screen name="DeleteAccount" component={DeleteAccountScreen} />
        <Stack.Screen name="SupportConfirmation" component={SupportConfirmationScreen} />
        <Stack.Screen name="MyReports" component={MyReportsScreen} />
        <Stack.Screen name="ReportDetails" component={ReportDetailsScreen} />
        <Stack.Screen name="AddReportInfo" component={AddReportInfoScreen} />
        <Stack.Screen name="ReportResolution" component={ReportResolutionScreen} />
        <Stack.Screen name="FurtherAssistance" component={FurtherAssistanceScreen} />
        <Stack.Screen name="ProviderEditProfile" component={ProviderEditProfileScreen} />
        <Stack.Screen name="CustomerPersonalInfo" component={CustomerPersonalInfoScreen} />
        <Stack.Screen name="MyAddresses" component={MyAddressesScreen} />
        <Stack.Screen name="SavedProviders" component={SavedProvidersScreen} />
        <Stack.Screen name="PaymentMethods" component={PaymentMethodsScreen} />
        <Stack.Screen name="CustomerNotifications" component={CustomerNotificationsScreen} />
        <Stack.Screen name="CustomerAccountSettings" component={CustomerAccountSettingsScreen} />
        <Stack.Screen name="CustomerPrivacy" component={CustomerPrivacyScreen} />
        <Stack.Screen name="ChooseLocation" component={ChooseLocationScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}