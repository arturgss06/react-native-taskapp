import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './src/screens/homeScreen';
import NewTask from './src/screens/newTask';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator 
        initialRouteName="Home"
        screenOptions={{
          headerStyle: { backgroundColor: '#0A0A0A' },
          headerTintColor: '#00FF94',
          headerTitleStyle: { fontWeight: '900' },
          contentStyle: { backgroundColor: '#0A0A0A' }
        }}
      >
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ headerShown: false }} 
        />
        
        <Stack.Screen
          name="NewTask"
          component={NewTask}
          options={{ title: 'DATA INPUT' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  ); 
}