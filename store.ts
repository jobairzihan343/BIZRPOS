
import { useState, useCallback } from 'react';
import { Table, Dish, Order, OrderStatus, TableStatus, Reservation, OrderType, OrderItem, Customer } from './types';
import { INITIAL_DISHES, INITIAL_TABLES, INITIAL_RESERVATIONS } from './constants';

export const useStore = () => {
  const [dishes, setDishes] = useState<Dish[]>(INITIAL_DISHES);
  const [tables, setTables] = useState<Table[]>(INITIAL_TABLES);
  const [reservations, setReservations] = useState<Reservation[]>(INITIAL_RESERVATIONS);
  const [orders, setOrders] = useState<Order[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]);

  const updateTableStatus = useCallback((tableId: string, status: TableStatus) => {
    setTables(prev => prev.map(t => t.id === tableId ? { ...t, status } : t));
  }, []);

  const createOrder = useCallback((orderData: Omit<Order, 'id' | 'status' | 'timestamp' | 'paid'>) => {
    const newOrder: Order = {
      ...orderData,
      id: `ORD-${Math.random().toString(36).substr(2, 6).toUpperCase()}`,
      status: OrderStatus.IN_KITCHEN,
      timestamp: new Date(),
      paid: false
    };

    setOrders(prev => [...prev, newOrder]);
    
    // Update or Add Customer info if phone is provided (mostly for Delivery)
    if (orderData.customerPhone && orderData.customerPhone.trim() !== '') {
      setCustomers(prev => {
        const existingIdx = prev.findIndex(c => c.phone === orderData.customerPhone);
        if (existingIdx > -1) {
          const updated = [...prev];
          updated[existingIdx] = {
            ...updated[existingIdx],
            name: orderData.customerName || updated[existingIdx].name,
            address: orderData.customerAddress || updated[existingIdx].address,
            totalOrders: updated[existingIdx].totalOrders + 1,
            totalSpent: updated[existingIdx].totalSpent + orderData.total,
            lastOrderDate: new Date()
          };
          return updated;
        } else {
          return [...prev, {
            id: orderData.customerPhone!,
            name: orderData.customerName || 'Walk-in',
            phone: orderData.customerPhone!,
            address: orderData.customerAddress,
            totalOrders: 1,
            totalSpent: orderData.total,
            lastOrderDate: new Date()
          }];
        }
      });
    }

    if (orderData.orderType === OrderType.DINE_IN && orderData.tableId) {
      updateTableStatus(orderData.tableId, TableStatus.ON_DINE);
    }

    return newOrder;
  }, [updateTableStatus]);

  const updateOrderStatus = useCallback((orderId: string, status: OrderStatus) => {
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status } : o));
  }, []);

  const finalizePayment = useCallback((orderId: string) => {
    setOrders(prev => prev.map(o => {
      if (o.id === orderId) {
        if (o.orderType === OrderType.DINE_IN && o.tableId) {
          updateTableStatus(o.tableId, TableStatus.AVAILABLE);
        }
        return { ...o, paid: true, status: OrderStatus.COMPLETED };
      }
      return o;
    }));
  }, [updateTableStatus]);

  const addDish = useCallback((dish: Omit<Dish, 'id'>) => {
    setDishes(prev => [...prev, { ...dish, id: `d-${Date.now()}` }]);
  }, []);

  const updateDish = useCallback((dish: Dish) => {
    setDishes(prev => prev.map(d => d.id === dish.id ? dish : d));
  }, []);

  const deleteDish = useCallback((id: string) => {
    setDishes(prev => prev.filter(d => d.id !== id));
  }, []);

  return {
    dishes,
    tables,
    orders,
    customers,
    reservations,
    createOrder,
    updateOrderStatus,
    finalizePayment,
    updateTableStatus,
    addDish,
    updateDish,
    deleteDish,
    addReservation: (res: any) => {} // Simplified for POS focus
  };
};
