import { create } from 'zustand';
import { Table, Order, OrderStatus, TableStatus } from '../types';

interface TableStore {
  tables: Table[];
  initializeTables: () => void;
  getTable: (id: number) => Table | undefined;
  updateTableStatus: (id: number, status: TableStatus) => void;
  createOrder: (tableId: number, items: any[]) => Order;
  updateOrder: (tableId: number, order: Order) => void;
  completeOrder: (tableId: number, paymentMethod: any) => void;
  getAllOrders: () => Order[];
  getTableOrders: (tableId: number) => Order[];
}

export const useTableStore = create<TableStore>((set, get) => ({
  tables: [],

  initializeTables: () => {
    const tables: Table[] = Array.from({ length: 20 }, (_, i) => ({
      id: i + 1,
      number: i + 1,
      capacity: i < 4 ? 2 : i < 12 ? 4 : 6,
      status: 'available' as TableStatus,
    }));
    set({ tables });
  },

  getTable: (id: number) => {
    const state = get();
    return state.tables.find((t) => t.id === id);
  },

  updateTableStatus: (id: number, status: TableStatus) => {
    set((state) => ({
      tables: state.tables.map((table) =>
        table.id === id ? { ...table, status } : table
      ),
    }));
  },

  createOrder: (tableId: number, items: any[]): Order => {
    const order: Order = {
      id: `order-${Date.now()}`,
      tableId,
      items,
      status: 'pending' as OrderStatus,
      createdAt: new Date(),
      subtotal: items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0),
      tax: 0,
      total: 0,
    };

    order.subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
    order.tax = order.subtotal * 0.15; // 15% taxa
    order.total = order.subtotal + order.tax;

    set((state) => ({
      tables: state.tables.map((table) =>
        table.id === tableId
          ? { ...table, status: 'occupied' as TableStatus, currentOrder: order }
          : table
      ),
    }));

    return order;
  },

  updateOrder: (tableId: number, order: Order) => {
    set((state) => ({
      tables: state.tables.map((table) =>
        table.id === tableId ? { ...table, currentOrder: order } : table
      ),
    }));
  },

  completeOrder: (tableId: number, paymentMethod: any) => {
    const state = get();
    const table = state.getTable(tableId);

    if (table?.currentOrder) {
      const completedOrder: Order = {
        ...table.currentOrder,
        status: 'completed' as OrderStatus,
        paymentMethod,
        completedAt: new Date(),
      };

      set((state) => ({
        tables: state.tables.map((t) =>
          t.id === tableId
            ? { ...t, status: 'cleaning' as TableStatus, currentOrder: undefined }
            : t
        ),
      }));

      return completedOrder;
    }
  },

  getAllOrders: () => {
    const state = get();
    return state.tables
      .filter((t) => t.currentOrder)
      .map((t) => t.currentOrder!) as Order[];
  },

  getTableOrders: (tableId: number) => {
    const state = get();
    const table = state.getTable(tableId);
    return table?.currentOrder ? [table.currentOrder] : [];
  },
}));
