import React, { useState } from 'react';
import { View, FlatList, StyleSheet } from 'react-native';
import CategoryTabs from '../components/CategoryTabs';
import SearchBar from '../components/SearchBar';
import VegNonVegFilter from '../components/VegNonVegFilter';
import DishCard from '../components/DishCard';
import SelectionSummary from '../components/SelectionSummary';
import dishesData from '../data/dishes.json';
import { filterDishes } from '../utils/filterUtils';
import { StackNavigationProp } from '@react-navigation/stack';
import { RouteProp } from '@react-navigation/native';
import { RootStackParamList } from '../navigation/StackNavigator';

type DishListScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Menu'>;
type DishListScreenRouteProp = RouteProp<RootStackParamList, 'Menu'>;

interface Props {
  navigation: DishListScreenNavigationProp;
  route: DishListScreenRouteProp;
}

interface Dish {
  id: number;
  name: string;
  mealType: string;
  type: 'VEG' | 'NON VEG';
  description: string;
  image?: string | null;
  [key: string]: any;
}

interface Filters {
  VEG: boolean;
  'NON VEG': boolean;
}

const CATEGORIES = ['STARTER', 'MAIN COURSE', 'DESSERT', 'SIDES'];

const DishListScreen: React.FC<Props> = ({ navigation }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>(CATEGORIES[0]);
  const [search, setSearch] = useState<string>('');
  const [filters, setFilters] = useState<Filters>({ VEG: false, 'NON VEG': false });
  const [selected, setSelected] = useState<Record<number, boolean>>({});
  const [dishList] = useState<Dish[]>(dishesData as Dish[]);

  // Filtered dishes
  const filteredDishes = filterDishes(
    dishList,
    selectedCategory,
    filters,
    search
  );

  // Count per category
  const selectionCountByCategory: Record<string, number> = CATEGORIES.reduce((obj, cat) => {
    obj[cat] = dishList.filter(
      (dish) => dish.mealType === cat && selected[dish.id]
    ).length;
    return obj;
  }, {} as Record<string, number>);

  const handleAdd = (dishId: number) =>
    setSelected((prev) => ({ ...prev, [dishId]: true }));

  const handleRemove = (dishId: number) =>
    setSelected((prev) => {
      const newSel = { ...prev };
      delete newSel[dishId];
      return newSel;
    });

  const handleIngredient = (dish: Dish) =>
    navigation.navigate('Ingredients', { dish });

  const toggleFilter = (type: keyof Filters) =>
    setFilters((prev) => ({
      ...prev,
      [type]: !prev[type],
    }));

  return (
    <View style={styles.container}>
      <SearchBar value={search} onChange={setSearch} />
      <CategoryTabs
        categories={CATEGORIES}
        activeCategory={selectedCategory}
        counts={selectionCountByCategory}
        onSelect={setSelectedCategory}
      />
      
      <VegNonVegFilter filters={filters} onChange={toggleFilter} />
      <FlatList
        data={filteredDishes}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <DishCard
            dish={item}
            onPress={() => navigation.navigate('DishSelection', { dish: item })}
            selected={!!selected[item.id]}
            onAdd={() => handleAdd(item.id)}
            onRemove={() => handleRemove(item.id)}
            onShowIngredients={() => handleIngredient(item)}
          />
        )}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
      <SelectionSummary
        totalSelected={Object.keys(selected).length}
        onContinue={() => {}}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f1f5f9' },
  listContent: { paddingBottom: 120, paddingTop: 4 },
});

export default DishListScreen;
