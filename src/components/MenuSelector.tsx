import { useState } from 'react';
import { useMenuStore } from '../store/menuStore';
import { OrderItem } from '../types';
import { Plus, Minus, ShoppingCart } from 'lucide-react';

interface MenuSelectorProps {
  onItemsSelected: (items: OrderItem[]) => void;
  onClose: () => void;
}

export function MenuSelector({ onItemsSelected, onClose }: MenuSelectorProps) {
  const items = useMenuStore((state) => state.items);
  const categories = useMenuStore((state) => state.getCategories());
  const [selectedCategory, setSelectedCategory] = useState<string>(categories[0] || '');
  const [selectedItems, setSelectedItems] = useState<Record<string, number>>({});

  const categoryItems = items.filter((item) => item.category === selectedCategory);

  const handleAddItem = (itemId: string) => {
    setSelectedItems((prev) => ({
      ...prev,
      [itemId]: (prev[itemId] || 0) + 1,
    }));
  };

  const handleRemoveItem = (itemId: string) => {
    setSelectedItems((prev) => {
      const newCount = (prev[itemId] || 0) - 1;
      if (newCount <= 0) {
        const { [itemId]: _, ...rest } = prev;
        return rest;
      }
      return { ...prev, [itemId]: newCount };
    });
  };

  const handleConfirm = () => {
    const orderItems: OrderItem[] = Object.entries(selectedItems).map(
      ([itemId, quantity]) => {
        const menuItem = items.find((i) => i.id === itemId)!;
        return {
          id: `order-item-${itemId}-${Date.now()}`,
          menuItemId: itemId,
          menuItemName: menuItem.name,
          quantity,
          unitPrice: menuItem.price,
        };
      }
    );

    if (orderItems.length > 0) {
      onItemsSelected(orderItems);
    }
  };

  const totalItems = Object.values(selectedItems).reduce((sum, qty) => sum + qty, 0);

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold">Menu</h2>
            <button
              onClick={onClose}
              className="text-xl hover:bg-white/20 rounded-lg p-2 transition"
            >
              ✕
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-hidden flex">
          {/* Categories */}
          <div className="w-32 bg-gray-50 border-r overflow-y-auto">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`w-full text-left px-4 py-3 text-sm font-medium transition border-l-4
                  ${
                    selectedCategory === category
                      ? 'bg-indigo-50 border-indigo-500 text-indigo-700'
                      : 'border-transparent text-gray-700 hover:bg-gray-100'
                  }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Items Grid */}
          <div className="flex-1 overflow-y-auto">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 p-6">
              {categoryItems.map((item) => {
                const quantity = selectedItems[item.id] || 0;
                return (
                  <div
                    key={item.id}
                    className="bg-white border rounded-lg p-4 hover:shadow-lg transition"
                  >
                    <div className="space-y-2">
                      <h3 className="font-semibold text-gray-800 text-sm">
                        {item.name}
                      </h3>
                      <p className="text-xs text-gray-500">{item.description}</p>
                      <div className="pt-2 flex items-center justify-between">
                        <span className="font-bold text-indigo-600">
                          R$ {item.price.toFixed(2)}
                        </span>

                        {quantity > 0 ? (
                          <div className="flex items-center gap-2 bg-indigo-100 rounded">
                            <button
                              onClick={() => handleRemoveItem(item.id)}
                              className="p-1 hover:bg-indigo-200 transition"
                            >
                              <Minus size={14} className="text-indigo-600" />
                            </button>
                            <span className="w-6 text-center text-sm font-semibold text-indigo-600">
                              {quantity}
                            </span>
                            <button
                              onClick={() => handleAddItem(item.id)}
                              className="p-1 hover:bg-indigo-200 transition"
                            >
                              <Plus size={14} className="text-indigo-600" />
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() => handleAddItem(item.id)}
                            className="bg-indigo-500 text-white p-1 rounded hover:bg-indigo-600 transition"
                          >
                            <Plus size={16} />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-gray-50 border-t p-4 flex items-center justify-between">
          <div className="flex items-center gap-2 text-gray-700">
            <ShoppingCart size={20} />
            <span className="font-semibold">{totalItems} itens</span>
          </div>
          <div className="flex gap-3">
            <button
              onClick={onClose}
              className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-100 transition font-medium"
            >
              Cancelar
            </button>
            <button
              onClick={handleConfirm}
              disabled={totalItems === 0}
              className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition font-medium"
            >
              Confirmar ({totalItems})
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
