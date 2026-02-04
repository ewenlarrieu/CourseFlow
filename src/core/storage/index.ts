import AsyncStorage from '@react-native-async-storage/async-storage';

const KEYS = {
  LISTS: '@courseflow_lists',
  RECIPES: '@courseflow_recipes',
} as const;

export const storage = {
  async getLists() {
    try {
      const data = await AsyncStorage.getItem(KEYS.LISTS);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error getting lists:', error);
      return [];
    }
  },

  async saveLists(lists: any) {
    try {
      await AsyncStorage.setItem(KEYS.LISTS, JSON.stringify(lists));
    } catch (error) {
      console.error('Error saving lists:', error);
    }
  },

  async getRecipes() {
    try {
      const data = await AsyncStorage.getItem(KEYS.RECIPES);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error getting recipes:', error);
      return [];
    }
  },

  async saveRecipes(recipes: any) {
    try {
      await AsyncStorage.setItem(KEYS.RECIPES, JSON.stringify(recipes));
    } catch (error) {
      console.error('Error saving recipes:', error);
    }
  },

  async clearAll() {
    try {
      await AsyncStorage.clear();
    } catch (error) {
      console.error('Error clearing storage:', error);
    }
  },
};
