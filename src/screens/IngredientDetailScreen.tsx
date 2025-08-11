import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import IngredientList from '../components/IngredientList';
import ingredientData from '../data/ingredients.json';
import { RouteProp } from '@react-navigation/native';
import { RootStackParamList } from '../navigation/StackNavigator';

// Type for a single ingredient
interface Ingredient {
  id?: number | string;
  name: string;
  quantity: string;
}

// Pull route type from the navigator
type IngredientDetailRouteProp = RouteProp<RootStackParamList, 'Ingredients'>;

interface Props {
  route: IngredientDetailRouteProp;
}

const IngredientDetailScreen: React.FC<Props> = ({ route }) => {
  const { dish } = route.params;

  // Fetch from JSON or fall back to default data
  const ingredients: Ingredient[] =
    (ingredientData as Record<string, Ingredient[]>)[dish.id] || [
      { id: 1, name: 'Paneer', quantity: '200g' },
      { id: 2, name: 'Onion', quantity: '1 pc' },
      { id: 3, name: 'Capsicum', quantity: '1/2 pc' },
    ];

  return (
    <View style={styles.container}>
      <Text style={styles.name}>{dish.name}</Text>
      <Text style={styles.desc}>{dish.description}</Text>
      <Text style={styles.heading}>Ingredients:</Text>
      <IngredientList ingredients={ingredients} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 18 },
  name: { fontWeight: 'bold', fontSize: 20 },
  desc: { marginVertical: 6, color: '#555' },
  heading: { marginTop: 14, fontWeight: 'bold', fontSize: 16 },
});

export default IngredientDetailScreen;
