// Tipos principais da aplicação
export type OrderStatus = 'pending' | 'in-progress' | 'completed' | 'cancelled';
export type PaymentMethod = 'cash' | 'card' | 'pix' | 'check';
export type TableStatus = 'available' | 'occupied' | 'reserved' | 'cleaning';

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image?: string;
}

export interface OrderItem {
  id: string;
  menuItemId: string;
  menuItemName: string;
  quantity: number;
  unitPrice: number;
  notes?: string;
  prepTime?: number;
}

export interface Order {
  id: string;
  tableId: number;
  items: OrderItem[];
  status: OrderStatus;
  createdAt: Date;
  completedAt?: Date;
  subtotal: number;
  tax: number;
  total: number;
  paymentMethod?: PaymentMethod;
  discount?: number;
  notes?: string;
}

export interface Table {
  id: number;
  number: number;
  capacity: number;
  status: TableStatus;
  currentOrder?: Order;
  waitTime?: number;
  notes?: string;
}

export interface Report {
  id: string;
  type: 'daily' | 'weekly' | 'monthly' | 'custom';
  startDate: Date;
  endDate: Date;
  totalOrders: number;
  totalRevenue: number;
  totalTax: number;
  averageTicket: number;
  paymentMethods: Record<PaymentMethod, number>;
  topItems: { name: string; quantity: number; revenue: number }[];
  tableOccupancy: Record<number, number>;
  createdAt: Date;
}

export interface DailyMetrics {
  date: Date;
  totalOrders: number;
  totalRevenue: number;
  averageBill: number;
  peakHour: number;
  tableOccupancyRate: number;
  paymentBreakdown: Record<PaymentMethod, number>;
}
