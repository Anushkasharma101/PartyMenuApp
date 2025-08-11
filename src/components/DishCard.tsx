import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';

interface Dish {
  id: number;
  name: string;
  description: string;
  type: 'VEG' | 'NON VEG';
  image?: string | null;
}

interface DishCardProps {
  dish: Dish;
  selected: boolean;
  onAdd: () => void;
  onRemove: () => void;
  onShowIngredients: () => void;
  onPress: () => void; // ✅ now used
}

const DishCard: React.FC<DishCardProps> = ({
  dish,
  selected,
  onAdd,
  onRemove,
  onShowIngredients,
  onPress,
}) => (
  <TouchableOpacity
    onPress={onPress} // ✅ whole card tap opens details
    activeOpacity={0.8}
    style={[styles.card, selected && styles.selectedCard]}
  >
    <View
      style={[
        styles.typeDot,
        { backgroundColor: dish.type === 'VEG' ? '#10b981' : '#dc2626' },
      ]}
    />
    {dish.image ? (
      <Image source={{ uri: dish.image }} style={styles.image} />
    ) : (
      <View style={[styles.image, { backgroundColor: '#e5e7eb' }]} />
    )}

    <View style={styles.content}>
      <Text style={styles.name} numberOfLines={1}>
        {dish.name}
      </Text>
      <Text style={styles.desc} numberOfLines={2}>
        {dish.description}
      </Text>

      <View style={styles.actions}>
        {/* Add / Remove Button */}
        <TouchableOpacity
          onPress={selected ? onRemove : onAdd}
          style={[
            styles.actionBtn,
            selected ? styles.removeBtn : styles.addBtn,
          ]}
        >
          <Text
            style={[
              styles.actionBtnText,
              selected ? styles.removeBtnText : styles.addBtnText,
            ]}
          >
            {selected ? 'Remove' : 'Add +'}
          </Text>
        </TouchableOpacity>

        {/* Ingredient Button */}
        <TouchableOpacity
          onPress={onShowIngredients}
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Image
            source={require('../assets/ingredient.png')}
            style={{ width: 16, height: 16, marginRight: 6 }}
          />
          <Text style={styles.ingredientLink}>Ingredient</Text>
        </TouchableOpacity>
      </View>
    </View>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    marginHorizontal: 12,
    marginVertical: 9,
    position: 'relative',
    shadowColor: '#000',
    shadowOpacity: 0.09,
    shadowRadius: 6,
    elevation: 2,
    minHeight: 96,
  },
  selectedCard: {
    borderWidth: 2,
    borderColor: '#FF941A',
  },
  typeDot: {
    width: 14,
    height: 14,
    borderRadius: 7,
    position: 'absolute',
    top: 10,
    left: 10,
    borderWidth: 2,
    borderColor: '#fff',
    zIndex: 10,
  },
  image: {
    width: 68,
    height: 68,
    borderRadius: 34,
    marginRight: 16,
    backgroundColor: '#f1f5f9',
  },
  content: {
    flex: 1,
  },
  name: {
    fontWeight: 'bold',
    fontSize: 17,
    color: '#1e293b',
    marginBottom: 3,
    maxWidth: '97%',
  },
  desc: {
    color: '#64748b',
    fontSize: 13,
    marginBottom: 8,
    maxWidth: '97%',
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
  },
  actionBtn: {
    paddingHorizontal: 20,
    paddingVertical: 7,
    borderRadius: 6,
    marginRight: 13,
    minWidth: 80,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addBtn: {
    backgroundColor: '#FFFFFF',
    elevation: 5,
  },
  addBtnText: {
    color: '#73AE78',
  },
  removeBtn: {
    backgroundColor: '#fff',
    elevation: 5,
  },
  removeBtnText: {
    color: '#FF941A',
  },
  actionBtnText: {
    fontWeight: 'bold',
    fontSize: 14,
    letterSpacing: 1,
  },
  ingredientLink: {
    color: '#FF8800',
    fontWeight: 'bold',
    fontSize: 14,
  },
});

export default DishCard;
