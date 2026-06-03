import { useOrderHistoryStore } from '../store/orderHistoryStore';
import { startOfDay, endOfDay, startOfMonth, endOfMonth, startOfWeek, endOfWeek } from 'date-fns';

export function useReports() {
  const generatePeriodReport = useOrderHistoryStore(
    (state) => state.generatePeriodReport
  );
  const getOrdersByDate = useOrderHistoryStore((state) => state.getOrdersByDate);
  const getTotalRevenue = useOrderHistoryStore((state) => state.getTotalRevenue);
  const getAverageTicket = useOrderHistoryStore((state) => state.getAverageTicket);
  const getMostSoldItems = useOrderHistoryStore((state) => state.getMostSoldItems);
  const getTableOccupancy = useOrderHistoryStore((state) => state.getTableOccupancy);
  const getOrdersByPaymentMethod = useOrderHistoryStore(
    (state) => state.getOrdersByPaymentMethod
  );

  const generateDailyReport = (date: Date) => {
    const startDate = startOfDay(date);
    const endDate = endOfDay(date);
    return generatePeriodReport(startDate, endDate);
  };

  const generateWeeklyReport = (date: Date) => {
    const startDate = startOfWeek(date);
    const endDate = endOfWeek(date);
    return generatePeriodReport(startDate, endDate);
  };

  const generateMonthlyReport = (date: Date) => {
    const startDate = startOfMonth(date);
    const endDate = endOfMonth(date);
    return generatePeriodReport(startDate, endDate);
  };

  const getRevenueTrend = (startDate: Date, endDate: Date): number[] => {
    const orders = getOrdersByDate(startDate, endDate);
    const dailyRevenue: Record<string, number> = {};

    orders.forEach((order) => {
      const date = new Date(order.createdAt).toLocaleDateString();
      dailyRevenue[date] = (dailyRevenue[date] || 0) + order.total;
    });

    return Object.values(dailyRevenue);
  };

  const getPaymentMethodDistribution = (startDate: Date, endDate: Date) => {
    const orders = getOrdersByDate(startDate, endDate);
    const distribution: Record<string, number> = {
      cash: 0,
      card: 0,
      pix: 0,
      check: 0,
    };

    orders.forEach((order) => {
      if (order.paymentMethod) {
        distribution[order.paymentMethod] += order.total;
      }
    });

    return distribution;
  };

  const getTablePerformance = (startDate: Date, endDate: Date) => {
    const occupancy = getTableOccupancy(startDate, endDate);
    const orders = getOrdersByDate(startDate, endDate);

    const performance: Record<number, { orders: number; revenue: number }> = {};

    // Inicializar todos as mesas
    for (let i = 1; i <= 20; i++) {
      performance[i] = { orders: 0, revenue: 0 };
    }

    // Adicionar dados
    Object.entries(occupancy).forEach(([tableId, count]) => {
      performance[parseInt(tableId)] = {
        orders: count,
        revenue: orders
          .filter((o) => o.tableId === parseInt(tableId))
          .reduce((sum, o) => sum + o.total, 0),
      };
    });

    return performance;
  };

  return {
    generateDailyReport,
    generateWeeklyReport,
    generateMonthlyReport,
    generatePeriodReport,
    getRevenueTrend,
    getPaymentMethodDistribution,
    getTablePerformance,
    getTotalRevenue,
    getAverageTicket,
    getMostSoldItems,
    getTableOccupancy,
    getOrdersByPaymentMethod,
  };
}
