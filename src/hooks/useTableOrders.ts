import { useTableStore } from '../store/tableStore';
import { useOrderHistoryStore } from '../store/orderHistoryStore';
import { OrderItem, Order, PaymentMethod } from '../types';
import { APP_CONFIG } from '../config/constants';

export function useTableOrders(tableId: number) {
  const table = useTableStore((state) => state.getTable(tableId));
  const createOrder = useTableStore((state) => state.createOrder);
  const updateOrder = useTableStore((state) => state.updateOrder);
  const completeOrder = useTableStore((state) => state.completeOrder);
  const updateTableStatus = useTableStore((state) => state.updateTableStatus);
  const addCompletedOrder = useOrderHistoryStore((state) => state.addCompletedOrder);

  const currentOrder = table?.currentOrder;

  const addItemToOrder = (item: OrderItem) => {
    if (!currentOrder) {
      createOrder(tableId, [item]);
    } else {
      const existingItem = currentOrder.items.find(
        (i) => i.menuItemId === item.menuItemId
      );

      if (existingItem) {
        existingItem.quantity += item.quantity;
      } else {
        currentOrder.items.push(item);
      }

      recalculateOrder();
    }
  };

  const removeItemFromOrder = (itemId: string) => {
    if (!currentOrder) return;

    currentOrder.items = currentOrder.items.filter((i) => i.id !== itemId);
    recalculateOrder();
  };

  const updateItemQuantity = (itemId: string, quantity: number) => {
    if (!currentOrder) return;

    const item = currentOrder.items.find((i) => i.id === itemId);
    if (item) {
      item.quantity = Math.max(1, quantity);
      recalculateOrder();
    }
  };

  const recalculateOrder = () => {
    if (!currentOrder) return;

    const subtotal = currentOrder.items.reduce(
      (sum, item) => sum + item.unitPrice * item.quantity,
      0
    );

    const tax = subtotal * APP_CONFIG.DEFAULT_TAX_RATE;
    const total = subtotal + tax;

    currentOrder.subtotal = subtotal;
    currentOrder.tax = tax;
    currentOrder.total = total;

    updateOrder(tableId, currentOrder);
  };

  const finishOrder = (paymentMethod: PaymentMethod, discount: number = 0) => {
    if (!currentOrder) return null;

    completeOrder(tableId, paymentMethod);
    
    const finalOrder: Order = {
      ...currentOrder,
      paymentMethod,
      discount,
      total: currentOrder.total - discount,
      status: 'completed',
      completedAt: new Date(),
    };

    addCompletedOrder(finalOrder);
    return finalOrder;
  };

  const clearOrder = () => {
    updateTableStatus(tableId, 'available');
  };

  return {
    currentOrder,
    addItemToOrder,
    removeItemFromOrder,
    updateItemQuantity,
    finishOrder,
    clearOrder,
    isOrderEmpty: !currentOrder || currentOrder.items.length === 0,
    orderTotal: currentOrder?.total || 0,
    orderSubtotal: currentOrder?.subtotal || 0,
    orderTax: currentOrder?.tax || 0,
    itemsCount: currentOrder?.items.length || 0,
  };
}
