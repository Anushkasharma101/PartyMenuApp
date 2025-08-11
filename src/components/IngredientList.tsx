import React from 'react';
import { FlatList, Text, View, StyleSheet } from 'react-native';

interface Ingredient {
  id?: number | string;
  name: string;
  quantity: string;
}

interface IngredientListProps {
  ingredients: Ingredient[];
}

const IngredientList: React.FC<IngredientListProps> = ({ ingredients }) => (
  <FlatList
    data={ingredients}
    keyExtractor={(item, idx) => (item.id ? item.id.toString() : idx.toString())}
    renderItem={({ item }) => (
      <View style={styles.row}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.qty}>{item.quantity}</Text>
      </View>
    )}
  />
);

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 13,
    borderBottomWidth: 1,
    borderColor: '#f3f4f6',
  },
  name: { fontWeight: 'bold', fontSize: 15, color: '#334155' },
  qty: { color: '#3b82f6', fontSize: 15, fontWeight: '600' },
});

export default IngredientList;
