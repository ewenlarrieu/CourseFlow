export interface Ingredient {
  id: string;
  name: string;
  quantity?: string;
  category?: string;
}

export interface Recipe {
  id: string;
  name: string;
  color: string;
  ingredients: Ingredient[];
  createdAt: number;
}
