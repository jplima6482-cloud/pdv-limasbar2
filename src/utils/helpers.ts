// Helper functions para o sistema
import { Order } from '../types';

export function formatCurrency(value: number): string {
  return `R$ ${value.toFixed(2)}`;
}

export function formatDate(date: Date, format: 'short' | 'long' = 'short'): string {
  const options: Intl.DateTimeFormatOptions =
    format === 'short'
      ? { year: 'numeric', month: '2-digit', day: '2-digit' }
      : {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
        };

  return new Intl.DateTimeFormat('pt-BR', options).format(new Date(date));
}

export function calculateTotalRevenue(orders: Order[]): number {
  return orders.reduce((sum, order) => sum + order.total, 0);
}

export function calculateAverageTicket(orders: Order[]): number {
  return orders.length > 0 ? calculateTotalRevenue(orders) / orders.length : 0;
}

export function getItemSalesStats(orders: Order[]) {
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
    .sort((a, b) => b.revenue - a.revenue);
}

export function getTableOccupancyStats(orders: Order[]) {
  const occupancy: Record<number, number> = {};

  orders.forEach((order) => {
    occupancy[order.tableId] = (occupancy[order.tableId] || 0) + 1;
  });

  return occupancy;
}

export function downloadAsCSV(
  filename: string,
  columns: string[],
  data: Record<string, any>[]
) {
  const csv = [
    columns.join(','),
    ...data.map((row) =>
      columns.map((col) => {
        const value = row[col];
        // Escape quotes in values
        if (typeof value === 'string' && value.includes(',')) {
          return `"${value.replace(/"/g, '""')}"`;
        }
        return value;
      }).join(',')
    ),
  ].join('\n');

  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);

  link.setAttribute('href', url);
  link.setAttribute('download', `${filename}.csv`);
  link.style.visibility = 'hidden';

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export function downloadAsJSON(filename: string, data: any) {
  const json = JSON.stringify(data, null, 2);
  const blob = new Blob([json], { type: 'application/json;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);

  link.setAttribute('href', url);
  link.setAttribute('download', `${filename}.json`);
  link.style.visibility = 'hidden';

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
