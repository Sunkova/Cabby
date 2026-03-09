import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import LoginScreen from "./screens/LoginScreen";
import AccountTypeScreen from "./screens/AccountTypeScreen";

import HomeScreen from "./screens/rider/HomeScreen";
import SelectDestinationScreen from "./screens/rider/SelectDestinationScreen";
import ChooseRideScreen from "./screens/rider/ChooseRideScreen";
import ConfirmBookingScreen from "./screens/rider/ConfirmBookingScreen";
import FindingDriverScreen from "./screens/rider/FindingDriverScreen";
import DriverArrivingScreen from "./screens/rider/DriverArrivingScreen";
import DriverArrivedScreen from "./screens/rider/DriverArrivedScreen";
import VerificationCodeScreen from "./screens/rider/VerificationCodeScreen";
import DestinationArrivalScreen from "./screens/rider/DestinationArrivalScreen";
import PaymentScreen from "./screens/rider/PaymentScreen";
import ProfileScreen from "./screens/rider/profile/ProfileScreen";
import RideHistoryScreen from "./screens/rider/profile/RideHistoryScreen";
import WalletScreen from "./screens/rider/profile/WalletScreen";
import PromosScreen from "./screens/rider/profile/PromosScreen";
import EditInfoScreen from "./screens/rider/profile/EditInformationScreen";

export type RootStackParamList = {
  Login: undefined;
  AccountType: undefined;
  Home: undefined;
  SelectDestination: undefined;
  ChooseRide: undefined;
  ConfirmBooking: { rideType: string; price: number };
  FindingDriver: undefined;
  DriverArriving: undefined;
  DriverArrived: undefined;
  VerificationCode: undefined;
  DestinationArrival: undefined;
  Payment: undefined;
  Profile: undefined;
  RideHistory: undefined;
  Wallet: undefined;
  Promos: undefined;
  EditInfo: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Login"
        screenOptions={{ headerShown: false, animation: "slide_from_right" }}
      >
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="AccountType" component={AccountTypeScreen} />
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen
          name="SelectDestination"
          component={SelectDestinationScreen}
        />
        <Stack.Screen name="ChooseRide" component={ChooseRideScreen} />
        <Stack.Screen name="ConfirmBooking" component={ConfirmBookingScreen} />
        <Stack.Screen name="FindingDriver" component={FindingDriverScreen} />
        <Stack.Screen name="DriverArriving" component={DriverArrivingScreen} />
        <Stack.Screen name="DriverArrived" component={DriverArrivedScreen} />
        <Stack.Screen
          name="VerificationCode"
          component={VerificationCodeScreen}
        />
        <Stack.Screen
          name="DestinationArrival"
          component={DestinationArrivalScreen}
        />
        <Stack.Screen name="Payment" component={PaymentScreen} />
        <Stack.Screen name="Profile" component={ProfileScreen} />
        <Stack.Screen name="RideHistory" component={RideHistoryScreen} />
        <Stack.Screen name="Wallet" component={WalletScreen} />
        <Stack.Screen name="Promos" component={PromosScreen} />
        <Stack.Screen name="EditInfo" component={EditInfoScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
