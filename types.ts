
export enum OrderStatus {
  IN_KITCHEN = 'IN_KITCHEN',
  READY = 'READY',
  EATING = 'EATING', // Specifically for Dine-In after being served
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED'
}

export enum OrderType {
  DINE_IN = 'DINE_IN',
  DELIVERY = 'DELIVERY',
  TAKEAWAY = 'TAKEAWAY'
}

export enum TableStatus {
  AVAILABLE = 'AVAILABLE',
  RESERVED = 'RESERVED',
  ON_DINE = 'ON_DINE',
  BILL_REQUESTED = 'BILL_REQUESTED',
  CLEANING = 'CLEANING'
}

export enum TableShape {
  SQUARE = 'SQUARE',
  RECTANGLE = 'RECTANGLE',
  ROUND = 'ROUND'
}

export enum TableArea {
  MAIN = 'Main Dining',
  TERRACE = 'Terrace',
  OUTDOOR = 'Outdoor'
}

export enum DishCategory {
  BREAKFAST = 'Breakfast',
  LUNCH = 'Lunch',
  DINNER = 'Dinner',
  DESSERT = 'Dessert',
  DRINKS = 'Drinks'
}

export interface Dish {
  id: string;
  name: string;
  price: number;
  category: DishCategory;
  image: string;
  available: boolean;
  description: string;
}

export interface OrderItem {
  dishId: string;
  name: string;
  quantity: number;
  price: number;
  cookingTime?: number;
  timerStartedAt?: string;
  isCookingInitiated?: boolean;
}

export interface Order {
  id: string;
  tableId?: string;
  items: OrderItem[];
  status: OrderStatus;
  orderType: OrderType;
  timestamp: Date;
  customerName?: string;
  customerPhone?: string;
  customerAddress?: string;
  total: number;
  paid: boolean;
}

export interface Customer {
  id: string; // Using phone number as ID usually
  name: string;
  phone: string;
  address?: string;
  totalOrders: number;
  totalSpent: number;
  lastOrderDate: Date;
}

export interface Table {
  id: string;
  name: string;
  seats: number;
  status: TableStatus;
  activeOrderId?: string;
  shape: TableShape;
  area: TableArea;
  waiterName?: string;
  startTime?: Date;
}

export interface Reservation {
  id: string;
  customerName: string;
  time: string;
  tableId: string;
  people: number;
  phone: string;
  status: 'Payment' | 'On Dine' | 'Unpaid' | 'Free';
  category: string;
}

export type View = 'DASHBOARD' | 'POS' | 'TABLES' | 'MENU' | 'CUSTOMERS' | 'SETTINGS' | 'ORDERS';
