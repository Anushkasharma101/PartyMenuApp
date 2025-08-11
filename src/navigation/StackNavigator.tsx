import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import DishListScreen from '../screens/DishListScreen';
import IngredientDetailScreen from '../screens/IngredientDetailScreen';
import DishSelectionScreen from '../components/DishSelectionScreen';

// Define the type for our navigation params
export type RootStackParamList = {
  Menu: undefined;
  DishSelection:{dish:any};
  Ingredients: { dish: any }; 
};

const Stack = createStackNavigator<RootStackParamList>();

const AppNavigator: React.FC = () => (
  <Stack.Navigator>
    <Stack.Screen name="Menu" component={DishListScreen} />
    <Stack.Screen name="DishSelection" component={DishSelectionScreen} />
    <Stack.Screen name="Ingredients" component={IngredientDetailScreen} />
  </Stack.Navigator>
);

export default AppNavigator;
