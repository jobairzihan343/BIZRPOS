
import { Dish, DishCategory, Table, TableStatus, TableShape, TableArea, Reservation } from './types';

export const INITIAL_DISHES: Dish[] = [
  {
    id: 'd1',
    name: 'Truffle Mushroom Omelette',
    price: 18.50,
    category: DishCategory.BREAKFAST,
    image: 'https://picsum.photos/seed/omelette/400/300',
    available: true,
    description: 'Slow-cooked eggs with black truffle shavings and wild mushrooms.'
  },
  {
    id: 'd2',
    name: 'Pan-Seared Salmon',
    price: 29.00,
    category: DishCategory.LUNCH,
    image: 'https://picsum.photos/seed/salmon/400/300',
    available: true,
    description: 'Atlantic salmon with roasted seasonal greens and lemon butter sauce.'
  },
  {
    id: 'd3',
    name: 'Wagyu Beef Burger',
    price: 24.50,
    category: DishCategory.LUNCH,
    image: 'https://picsum.photos/seed/burger/400/300',
    available: true,
    description: 'Juicy Wagyu patty, caramelised onions, and aged cheddar.'
  },
  {
    id: 'd4',
    name: 'Classic Margherita Pizza',
    price: 16.00,
    category: DishCategory.DINNER,
    image: 'https://picsum.photos/seed/pizza/400/300',
    available: true,
    description: 'Hand-stretched dough, San Marzano tomatoes, and fresh buffalo mozzarella.'
  },
  {
    id: 'd5',
    name: 'Valrhona Chocolate Fondant',
    price: 12.00,
    category: DishCategory.DESSERT,
    image: 'https://picsum.photos/seed/chocolate/400/300',
    available: true,
    description: 'Warm melting heart chocolate cake with vanilla bean gelato.'
  },
  {
    id: 'd6',
    name: 'Hibiscus Iced Tea',
    price: 6.50,
    category: DishCategory.DRINKS,
    image: 'https://picsum.photos/seed/tea/400/300',
    available: true,
    description: 'Refreshing cold tea infused with hibiscus petals and lime.'
  }
];

export const INITIAL_TABLES: Table[] = [
  { id: 'T1', name: 'Table #1', seats: 6, status: TableStatus.RESERVED, shape: TableShape.RECTANGLE, area: TableArea.MAIN },
  { id: 'T2', name: 'Table #2', seats: 2, status: TableStatus.ON_DINE, shape: TableShape.SQUARE, area: TableArea.MAIN, waiterName: 'Ibrahim', startTime: new Date(Date.now() - 1000 * 60 * 45) },
  { id: 'T3', name: 'Table #3', seats: 2, status: TableStatus.BILL_REQUESTED, shape: TableShape.SQUARE, area: TableArea.MAIN, waiterName: 'Sarah', startTime: new Date(Date.now() - 1000 * 60 * 120) },
  { id: 'T4', name: 'Table #4', seats: 3, status: TableStatus.ON_DINE, shape: TableShape.ROUND, area: TableArea.MAIN, waiterName: 'Ibrahim', startTime: new Date(Date.now() - 1000 * 60 * 20) },
  { id: 'T5', name: 'Table #5', seats: 4, status: TableStatus.AVAILABLE, shape: TableShape.SQUARE, area: TableArea.MAIN },
  { id: 'T6', name: 'Table #6', seats: 8, status: TableStatus.CLEANING, shape: TableShape.RECTANGLE, area: TableArea.MAIN },
  
  { id: 'T7', name: 'Terrace #1', seats: 4, status: TableStatus.AVAILABLE, shape: TableShape.ROUND, area: TableArea.TERRACE },
  { id: 'T8', name: 'Terrace #2', seats: 2, status: TableStatus.ON_DINE, shape: TableShape.SQUARE, area: TableArea.TERRACE, waiterName: 'Mark', startTime: new Date(Date.now() - 1000 * 60 * 15) },
  { id: 'T9', name: 'Lounge #1', seats: 10, status: TableStatus.RESERVED, shape: TableShape.RECTANGLE, area: TableArea.OUTDOOR },
];

export const INITIAL_RESERVATIONS: Reservation[] = [
  { id: 'r1', customerName: 'Uthman ibn Hunaif', time: '7:30 PM', tableId: '1', people: 6, phone: '+84 678 890 000', status: 'Payment', category: 'Dinner' },
  { id: 'r2', customerName: 'Bashir ibn Sa\'ad', time: 'On Dine', tableId: '2', people: 2, phone: '+84 123 456 789', status: 'On Dine', category: 'Dinner' },
  { id: 'r3', customerName: 'Ali', time: '8:00 PM', tableId: '3', people: 2, phone: '+84 342 556 555', status: 'Payment', category: 'Dinner' },
];

export const TAX_RATE = 0.08;
export const SERVICE_CHARGE_RATE = 0.10;
