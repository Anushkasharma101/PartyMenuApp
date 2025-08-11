import React from 'react';
import { ScrollView, TouchableOpacity, Text, StyleSheet, View } from 'react-native';

interface CategoryTabsProps {
  categories: string[];
  activeCategory: string;
  counts: { [key: string]: number };
  onSelect: (category: string) => void;
}

const CategoryTabs: React.FC<CategoryTabsProps> = ({
  categories,
  activeCategory,
  counts,
  onSelect,
}) => (
  <ScrollView
    horizontal
    showsHorizontalScrollIndicator={false}
    contentContainerStyle={styles.tabs}
    style={{ marginVertical: 12, marginHorizontal: 8 }}
  >
    {categories.map((cat) => (
      <TouchableOpacity
        key={cat}
        style={[
          styles.tab,
          cat === activeCategory && styles.activeTab
        ]}
        onPress={() => onSelect(cat)}
        activeOpacity={0.75}
      >
        <Text style={[
          styles.tabText,
          cat === activeCategory && styles.activeTabText
        ]}>
          {cat}
        </Text>
        {counts[cat] > 0 && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{counts[cat]}</Text>
          </View>
        )}
      </TouchableOpacity>
    ))}
  </ScrollView>
);

const styles = StyleSheet.create({
  tabs: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 53,
    paddingRight: 16,
  },
  tab: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 9,
    paddingHorizontal: 22,
    backgroundColor: '#e5e7eb',
    borderRadius: 25,
    marginHorizontal: 5,
    minWidth: 110, // for nice fat pills
  },
  activeTab: {
    backgroundColor: '#FF941A',
    // Optional Figma-like drop shadow:
    shadowColor: "#FF941A",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 2,
    elevation: 1,
  },
  tabText: {
    fontWeight: 'bold',
    color: '#22223b',
    fontSize: 15,
    letterSpacing: 0.2,
  },
  activeTabText: {
    color: '#fff',
  },
  badge: {
    backgroundColor: "#fff",
    borderRadius: 12,
    paddingHorizontal: 10,
    marginLeft: 8,
    minWidth: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: {
    color: "#FF941A",
    fontWeight: "700",
    fontSize: 15,
  }
});

export default CategoryTabs;
