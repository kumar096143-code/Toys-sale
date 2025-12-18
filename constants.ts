
import { Product, Category } from './types';

export const TOYS: Product[] = [
  {
    id: '1',
    name: 'Galactic Explorer Mech',
    price: 24.99,
    category: Category.ActionFigures,
    ageRange: '6-12',
    description: 'Poseable space-ready mech with laser sword and jetpack.',
    image: 'https://picsum.photos/seed/toy1/400/400',
    rating: 4.8,
    isBestseller: true
  },
  {
    id: '2',
    name: 'Logic Builder 3000',
    price: 39.99,
    category: Category.Educational,
    ageRange: '8+',
    description: 'Learn the basics of logic gates with this interactive light-up circuit board.',
    image: 'https://picsum.photos/seed/toy2/400/400',
    rating: 4.9
  },
  {
    id: '3',
    name: 'Wilderness Canvas Set',
    price: 15.99,
    category: Category.Creative,
    ageRange: '4-10',
    description: 'Everything a young artist needs to paint their own nature scenes.',
    image: 'https://picsum.photos/seed/toy3/400/400',
    rating: 4.5
  },
  {
    id: '4',
    name: 'Dragon Hoard Board Game',
    price: 29.99,
    category: Category.BoardGames,
    ageRange: '10+',
    description: 'A strategy game of luck and wits as you try to outsteal the dragon.',
    image: 'https://picsum.photos/seed/toy4/400/400',
    rating: 4.7,
    isBestseller: true
  },
  {
    id: '5',
    name: 'Magical 1000-Piece Puzzle',
    price: 19.99,
    category: Category.Puzzles,
    ageRange: '12+',
    description: 'A beautiful illustration of a floating island forest.',
    image: 'https://picsum.photos/seed/toy5/400/400',
    rating: 4.2
  },
  {
    id: '6',
    name: 'Turbo Rocket Launcher',
    price: 12.99,
    category: Category.Outdoor,
    ageRange: '5-9',
    description: 'Foot-powered rocket launcher that shoots up to 50 feet!',
    image: 'https://picsum.photos/seed/toy6/400/400',
    rating: 4.6
  },
  {
    id: '7',
    name: 'Robo-Pet Dinosaur',
    price: 54.99,
    category: Category.ActionFigures,
    ageRange: '5+',
    description: 'Interactive remote-controlled dinosaur with realistic movements and sounds.',
    image: 'https://picsum.photos/seed/toy7/400/400',
    rating: 4.8,
    isBestseller: true
  },
  {
    id: '8',
    name: 'Micro-Chemistry Lab',
    price: 34.50,
    category: Category.Educational,
    ageRange: '10+',
    description: 'Conduct over 50 safe and fun experiments at home.',
    image: 'https://picsum.photos/seed/toy8/400/400',
    rating: 4.4
  }
];
