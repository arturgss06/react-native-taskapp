import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import HomeScreen from './src/screens/homeScreen';
import NewTask from './src/screens/newTask';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ title: 'TaskApp' }}
        />
        <Stack.Screen
          name="NewTask"
          component={NewTask}
          options={{ title: 'Nova Tarefa' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
