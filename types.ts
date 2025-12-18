
export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  ageRange: string;
  description: string;
  image: string;
  rating: number;
  isBestseller?: boolean;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export enum Category {
  ActionFigures = 'Action Figures',
  Educational = 'Educational',
  Puzzles = 'Puzzles',
  Outdoor = 'Outdoor',
  Creative = 'Creative',
  BoardGames = 'Board Games'
}
