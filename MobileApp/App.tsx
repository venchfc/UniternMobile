import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import BottomTabNavigator from './src/components/BottomTabNavigator';
import { Colors } from './src/constants/Colors';

export default function App() {
  return (
    <NavigationContainer>
      <BottomTabNavigator />
      <StatusBar style="dark" backgroundColor={Colors.background} />
    </NavigationContainer>
  );
}
