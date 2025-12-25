import React from 'react';
import {
  createStackNavigator,
  TransitionPresets,
} from '@react-navigation/stack';
import { Routes } from './Routes';
import LoginScreen from '../screens/Login/Login';
import RegisterScreen from '../screens/Register/Register';
import HomeScreen from '../screens/Home/Home';
import DonationDetails from '../screens/DonationDetail/DonationDetainScreen';

const Stack = createStackNavigator();

const MainNavigation = () => {
  return (
    <Stack.Navigator
      initialRouteName={Routes.Home}
      screenOptions={{
        headerShown: false,
        ...TransitionPresets.ScaleFromCenterAndroid,
      }}
    >
      <Stack.Screen name={Routes.Login} component={LoginScreen} />
      <Stack.Screen name={Routes.Register} component={RegisterScreen} />
      <Stack.Screen name={Routes.Home} component={HomeScreen} />
      <Stack.Screen name={Routes.DonationDetails} component={DonationDetails} />
    </Stack.Navigator>
  );
  
};

export default MainNavigation;
