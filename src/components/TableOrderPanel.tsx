import { useState } from 'react';
import { useTableStore } from '../store/tableStore';
import { useOrderHistoryStore } from '../store/orderHistoryStore';
import { Order, PaymentMethod } from '../types';
import { Plus, ReceiptText, X } from 'lucide-react';

interface TableOrderPanelProps {
  tableNumber: number;
  onMenuClick: () => void;
  onClose: () => void;
}

export function TableOrderPanel({
  tableNumber,
  onMenuClick,
  onClose,
}: TableOrderPanelProps) {
  const table = useTableStore((state) => state.getTable(tableNumber));
  const updateTableStatus = useTableStore((state) => state.updateTableStatus);
  const addCompletedOrder = useOrderHistoryStore((state) => state.addCompletedOrder);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('card');
  const [discount, setDiscount] = useState(0);

  if (!table) return null;

  const order = table.currentOrder;

  const handleCompleteOrder = () => {
    if (order) {
      const completedOrder: Order = {
        ...order,
        paymentMethod,
        discount,
        total: order.total - discount,
        status: 'completed',
        completedAt: new Date(),
      };

      addCompletedOrder(completedOrder);
      updateTableStatus(tableNumber, 'available');
      onClose();
    }
  };

  const handleCleanTable = () => {
    updateTableStatus(tableNumber, 'available');
    onClose();
  };

  if (!order) {
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-lg max-w-md w-full overflow-hidden">
          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">Mesa {tableNumber}</h2>
              <button
                onClick={onClose}
                className="text-xl hover:bg-white/20 rounded-lg p-2 transition"
              >
                ✕
              </button>
            </div>
          </div>

          <div className="p-8 text-center">
            <ReceiptText size={48} className="mx-auto text-gray-400 mb-4" />
            <p className="text-gray-600 mb-6">Nenhum pedido nesta mesa</p>

            <div className="space-y-3">
              {table.status === 'available' && (
                <button
                  onClick={onMenuClick}
                  className="w-full py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition font-semibold flex items-center justify-center gap-2"
                >
                  <Plus size={20} /> Novo Pedido
                </button>
              )}
              {table.status === 'cleaning' && (
                <button
                  onClick={handleCleanTable}
                  className="w-full py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition font-semibold"
                >
                  Mesa Limpa
                </button>
              )}
              <button
                onClick={onClose}
                className="w-full py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
              >
                Fechar
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold">Mesa {tableNumber}</h2>
            <button
              onClick={onClose}
              className="text-xl hover:bg-white/20 rounded-lg p-2 transition"
            >
              <X size={24} />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          <div className="p-6 space-y-6">
            {/* Items List */}
            <div>
              <h3 className="font-semibold text-gray-800 mb-4">Itens do Pedido</h3>
              <div className="space-y-3">
                {order.items.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between bg-gray-50 p-4 rounded-lg"
                  >
                    <div className="flex-1">
                      <p className="font-medium text-gray-800">{item.menuItemName}</p>
                      <p className="text-sm text-gray-500">
                        {item.quantity}x R$ {item.unitPrice.toFixed(2)}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-indigo-600">
                        R$ {(item.quantity * item.unitPrice).toFixed(2)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Add Item Button */}
            <button
              onClick={onMenuClick}
              className="w-full py-3 border-2 border-indigo-300 text-indigo-600 rounded-lg hover:bg-indigo-50 transition font-semibold flex items-center justify-center gap-2"
            >
              <Plus size={20} /> Adicionar Item
            </button>

            {/* Totals */}
            <div className="bg-gray-50 p-4 rounded-lg space-y-2">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal:</span>
                <span>R$ {order.subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Taxa (15%):</span>
                <span>R$ {order.tax.toFixed(2)}</span>
              </div>
              <div className="border-t pt-2 flex justify-between font-bold text-lg">
                <span>Total:</span>
                <span className="text-indigo-600">R$ {order.total.toFixed(2)}</span>
              </div>
            </div>

            {/* Payment Section */}
            {order.status === 'pending' || order.status === 'in-progress' ? (
              <div className="space-y-4 bg-blue-50 p-4 rounded-lg border border-blue-200">
                <h3 className="font-semibold text-gray-800">Pagamento</h3>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Método de Pagamento
                  </label>
                  <select
                    value={paymentMethod}
                    onChange={(e) => setPaymentMethod(e.target.value as PaymentMethod)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  >
                    <option value="card">Cartão</option>
                    <option value="cash">Dinheiro</option>
                    <option value="pix">PIX</option>
                    <option value="check">Cheque</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Desconto (R$)
                  </label>
                  <input
                    type="number"
                    value={discount}
                    onChange={(e) => setDiscount(Math.max(0, parseFloat(e.target.value) || 0))}
                    min="0"
                    step="0.01"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  />
                </div>

                <div className="pt-2 border-t border-blue-200">
                  <div className="flex justify-between font-bold text-lg text-gray-800">
                    <span>Total a Pagar:</span>
                    <span className="text-indigo-600">
                      R$ {(order.total - discount).toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>
            ) : null}
          </div>
        </div>

        {/* Footer */}
        <div className="bg-gray-50 border-t p-4 flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 py-3 border border-gray-300 rounded-lg hover:bg-gray-100 transition font-semibold"
          >
            Fechar
          </button>
          <button
            onClick={handleCompleteOrder}
            className="flex-1 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition font-semibold"
          >
            Finalizar Pagamento
          </button>
        </div>
      </div>
    </div>
  );
}
