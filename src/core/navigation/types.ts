export type RootTabParamList = {
  ListsTab: undefined;
  RecipesTab: undefined;
  CoursesTab: undefined;
};

export type ListsStackParamList = {
  ListsHome: undefined;
  ListDetail: { listId: string };
};

export type RecipesStackParamList = {
  RecipesHome: undefined;
  RecipeDetail: { recipeId: string };
};

export type CoursesStackParamList = {
  CoursesHome: undefined;
  CoursesPreview: { sourceId: string; sourceType: 'list' | 'recipe' };
  CoursesSession: { items: any[] };
};
