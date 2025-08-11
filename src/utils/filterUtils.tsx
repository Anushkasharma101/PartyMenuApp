// Define the Dish type (match it exactly with your dishes.json structure)
export interface Dish {
  id: number;
  name: string;
  mealType: string; // e.g. "STARTER", "MAIN COURSE"
  type: 'VEG' | 'NON VEG';
  description: string;
  image?: string | null;
  [key: string]: any; // Optional: allows extra fields from your JSON
}

// Filters type for Veg / Non-Veg toggle state
export interface Filters {
  VEG: boolean;
  'NON VEG': boolean;
}

/**
 * Filters the dishes array based on category, veg/non-veg toggles, and search query.
 * @param dishes - Array of Dish objects
 * @param activeCategory - Currently selected category (e.g., "MAIN COURSE")
 * @param filters - Veg/Non-Veg filter booleans
 * @param searchQuery - Search term for filtering dishes by name
 * @returns Filtered Dish[]
 */
export function filterDishes(
  dishes: Dish[],
  activeCategory: string,
  filters: Filters,
  searchQuery: string
): Dish[] {
  return dishes.filter((dish) => {
    // Category filtering
    if (dish.mealType !== activeCategory) return false;

    // Veg/Non-Veg filter
    if (
      (filters.VEG && dish.type !== 'VEG') &&
      (filters['NON VEG'] && dish.type !== 'NON VEG')
    ) {
      return false;
    }
    if (filters.VEG && !filters['NON VEG'] && dish.type !== 'VEG') return false;
    if (!filters.VEG && filters['NON VEG'] && dish.type !== 'NON VEG') return false;

    // Search filtering (case-insensitive)
    if (
      searchQuery &&
      !dish.name.toLowerCase().includes(searchQuery.toLowerCase())
    ) {
      return false;
    }

    return true;
  });
}
