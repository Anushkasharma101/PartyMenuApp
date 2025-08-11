import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import DishListScreen from '../screens/DishListScreen';
import IngredientDetailScreen from '../screens/IngredientDetailScreen';

// Define the type for our navigation params
export type RootStackParamList = {
  Menu: undefined; // No params for Menu screen
  Ingredients: { dish: any }; // You can replace 'any' with a proper Dish type
};

const Stack = createStackNavigator<RootStackParamList>();

const AppNavigator: React.FC = () => (
  <Stack.Navigator>
    <Stack.Screen name="Menu" component={DishListScreen} />
    <Stack.Screen name="Ingredients" component={IngredientDetailScreen} />
  </Stack.Navigator>
);

export default AppNavigator;
