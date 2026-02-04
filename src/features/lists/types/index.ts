export type ListCategory = 
  | 'Alimentaire'
  | 'Maison'
  | 'Fruits & légumes'
  | 'Viande & poisson'
  | 'Hygiène'
  | 'Autre';

export interface ListItem {
  id: string;
  name: string;
  quantity?: string;
  category?: string;
  purchased: boolean;
}

export interface List {
  id: string;
  name: string;
  category: ListCategory;
  items: ListItem[];
  createdAt: number;
}
