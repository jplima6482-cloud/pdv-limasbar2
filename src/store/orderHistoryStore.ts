import { create } from 'zustand';
import { Order, Report, DailyMetrics, PaymentMethod } from '../types';

interface OrderHistoryStore {
  completedOrders: Order[];
  dailyMetrics: DailyMetrics[];
  addCompletedOrder: (order: Order) => void;
  getOrdersByDate: (startDate: Date, endDate: Date) => Order[];
  getOrdersByPaymentMethod: (method: PaymentMethod) => Order[];
  generateDailyReport: (date: Date) => DailyMetrics | null;
  generatePeriodReport: (startDate: Date, endDate: Date) => Report;
  getTotalRevenue: (startDate?: Date, endDate?: Date) => number;
  getAverageTicket: (startDate?: Date, endDate?: Date) => number;
  getMostSoldItems: (startDate?: Date, endDate?: Date, limit?: number) => any[];
  getTableOccupancy: (startDate?: Date, endDate?: Date) => Record<number, number>;
}

export const useOrderHistoryStore = create<OrderHistoryStore>((set, get) => ({
  completedOrders: [],
  dailyMetrics: [],

  addCompletedOrder: (order: Order) => {
    set((state) => ({
      completedOrders: [...state.completedOrders, order],
    }));
  },

  getOrdersByDate: (startDate: Date, endDate: Date) => {
    const state = get();
    return state.completedOrders.filter((order) => {
      const orderDate = new Date(order.createdAt);
      return orderDate >= startDate && orderDate <= endDate;
    });
  },

  getOrdersByPaymentMethod: (method: PaymentMethod) => {
    const state = get();
    return state.completedOrders.filter((order) => order.paymentMethod === method);
  },

  generateDailyReport: (date: Date) => {
    const state = get();
    const startOfDay = new Date(date);
    startOfDay.setHours(0, 0, 0, 0);
    const endOfDay = new Date(date);
    endOfDay.setHours(23, 59, 59, 999);

    const orders = state.getOrdersByDate(startOfDay, endOfDay);

    if (orders.length === 0) return null;

    const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0);
    const totalOrders = orders.length;
    const averageBill = totalRevenue / totalOrders;

    const paymentBreakdown: Record<PaymentMethod, number> = {
      cash: 0,
      card: 0,
      pix: 0,
      check: 0,
    };

    orders.forEach((order) => {
      if (order.paymentMethod) {
        paymentBreakdown[order.paymentMethod] += order.total;
      }
    });

    return {
      date,
      totalOrders,
      totalRevenue,
      averageBill,
      peakHour: 20, // Estimado
      tableOccupancyRate: 0.75, // Estimado
      paymentBreakdown,
    };
  },

  generatePeriodReport: (startDate: Date, endDate: Date): Report => {
    const state = get();
    const orders = state.getOrdersByDate(startDate, endDate);

    const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0);
    const totalTax = orders.reduce((sum, order) => sum + (order.tax || 0), 0);
    const averageTicket = orders.length > 0 ? totalRevenue / orders.length : 0;

    const paymentMethods: Record<PaymentMethod, number> = {
      cash: 0,
      card: 0,
      pix: 0,
      check: 0,
    };

    const itemSales: Record<string, { quantity: number; revenue: number }> = {};
    const tableOccupancy: Record<number, number> = {};

    orders.forEach((order) => {
      if (order.paymentMethod) {
        paymentMethods[order.paymentMethod] += order.total;
      }

      order.items.forEach((item) => {
        if (!itemSales[item.menuItemName]) {
          itemSales[item.menuItemName] = { quantity: 0, revenue: 0 };
        }
        itemSales[item.menuItemName].quantity += item.quantity;
        itemSales[item.menuItemName].revenue += item.quantity * item.unitPrice;
      });

      tableOccupancy[order.tableId] = (tableOccupancy[order.tableId] || 0) + 1;
    });

    const topItems = Object.entries(itemSales)
      .map(([name, data]) => ({
        name,
        quantity: data.quantity,
        revenue: data.revenue,
      }))
      .sort((a, b) => b.revenue - a.revenue)
      .slice(0, 10);

    return {
      id: `report-${Date.now()}`,
      type: 'custom',
      startDate,
      endDate,
      totalOrders: orders.length,
      totalRevenue,
      totalTax,
      averageTicket,
      paymentMethods,
      topItems,
      tableOccupancy,
      createdAt: new Date(),
    };
  },

  getTotalRevenue: (startDate?: Date, endDate?: Date) => {
    const state = get();
    const orders = startDate && endDate 
      ? state.getOrdersByDate(startDate, endDate)
      : state.completedOrders;

    return orders.reduce((sum, order) => sum + order.total, 0);
  },

  getAverageTicket: (startDate?: Date, endDate?: Date) => {
    const state = get();
    const orders = startDate && endDate 
      ? state.getOrdersByDate(startDate, endDate)
      : state.completedOrders;

    return orders.length > 0 
      ? orders.reduce((sum, order) => sum + order.total, 0) / orders.length
      : 0;
  },

  getMostSoldItems: (startDate?: Date, endDate?: Date, limit = 10) => {
    const state = get();
    const orders = startDate && endDate 
      ? state.getOrdersByDate(startDate, endDate)
      : state.completedOrders;

    const itemSales: Record<string, { quantity: number; revenue: number }> = {};

    orders.forEach((order) => {
      order.items.forEach((item) => {
        if (!itemSales[item.menuItemName]) {
          itemSales[item.menuItemName] = { quantity: 0, revenue: 0 };
        }
        itemSales[item.menuItemName].quantity += item.quantity;
        itemSales[item.menuItemName].revenue += item.quantity * item.unitPrice;
      });
    });

    return Object.entries(itemSales)
      .map(([name, data]) => ({
        name,
        quantity: data.quantity,
        revenue: data.revenue,
      }))
      .sort((a, b) => b.revenue - a.revenue)
      .slice(0, limit);
  },

  getTableOccupancy: (startDate?: Date, endDate?: Date) => {
    const state = get();
    const orders = startDate && endDate 
      ? state.getOrdersByDate(startDate, endDate)
      : state.completedOrders;

    const occupancy: Record<number, number> = {};

    orders.forEach((order) => {
      occupancy[order.tableId] = (occupancy[order.tableId] || 0) + 1;
    });

    return occupancy;
  },
}));
