import { useState, useEffect } from 'react';
import { useTableStore } from '../store/tableStore';
import { useMenuStore } from '../store/menuStore';
import { useOrderHistoryStore } from '../store/orderHistoryStore';
import { TableGrid } from './TableGrid';
import { MenuSelector } from './MenuSelector';
import { TableOrderPanel } from './TableOrderPanel';
import { OrderItem } from '../types';
import {
  BarChart3,
  LogOut,
  Home,
  Users,
  TrendingUp,
} from 'lucide-react';

interface DashboardProps {
  onLogout: () => void;
  onReportsClick: () => void;
}

export function Dashboard({ onLogout, onReportsClick }: DashboardProps) {
  const tables = useTableStore((state) => state.tables);
  const initializeTables = useTableStore((state) => state.initializeTables);
  const createOrder = useTableStore((state) => state.createOrder);
  const initializeMenu = useMenuStore((state) => state.initializeMenu);
  
  const [selectedTable, setSelectedTable] = useState<number>();
  const [showMenu, setShowMenu] = useState(false);
  const [showOrderPanel, setShowOrderPanel] = useState(false);

  useEffect(() => {
    initializeTables();
    initializeMenu();
  }, [initializeTables, initializeMenu]);

  const handleTableClick = (tableNumber: number) => {
    setSelectedTable(tableNumber);
    setShowOrderPanel(true);
  };

  const handleMenuConfirm = (items: OrderItem[]) => {
    if (selectedTable) {
      createOrder(selectedTable, items);
      setShowMenu(false);
    }
  };

  const occupiedTables = tables.filter((t) => t.status === 'occupied').length;
  const availableTables = tables.filter((t) => t.status === 'available').length;
  const cleaningTables = tables.filter((t) => t.status === 'cleaning').length;

  const totalRevenue = useOrderHistoryStore((state) =>
    state.getTotalRevenue()
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-white/20 p-3 rounded-lg">
                <Home size={28} />
              </div>
              <div>
                <h1 className="text-3xl font-bold">PDV Limas Bar</h1>
                <p className="text-indigo-100 text-sm">Sistema de Gerenciamento de Mesas</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <button
                onClick={onReportsClick}
                className="px-6 py-2 bg-white/20 hover:bg-white/30 rounded-lg transition font-semibold flex items-center gap-2"
              >
                <BarChart3 size={20} />
                Relatórios
              </button>
              <button
                onClick={onLogout}
                className="px-6 py-2 bg-red-500 hover:bg-red-600 rounded-lg transition font-semibold flex items-center gap-2"
              >
                <LogOut size={20} />
                Sair
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8 space-y-8">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-white rounded-lg shadow p-6 border-l-4 border-green-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">Mesas Disponíveis</p>
                <p className="text-3xl font-bold text-green-600 mt-2">{availableTables}</p>
              </div>
              <Users size={32} className="text-green-200" />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6 border-l-4 border-red-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">Mesas Ocupadas</p>
                <p className="text-3xl font-bold text-red-600 mt-2">{occupiedTables}</p>
              </div>
              <Users size={32} className="text-red-200" />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6 border-l-4 border-blue-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">Limpando</p>
                <p className="text-3xl font-bold text-blue-600 mt-2">{cleaningTables}</p>
              </div>
              <Users size={32} className="text-blue-200" />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6 border-l-4 border-purple-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">Receita do Dia</p>
                <p className="text-3xl font-bold text-purple-600 mt-2">
                  R$ {totalRevenue.toFixed(2)}
                </p>
              </div>
              <TrendingUp size={32} className="text-purple-200" />
            </div>
          </div>
        </div>

        {/* Tables Grid */}
        <div className="bg-white rounded-lg shadow p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Mesas</h2>
          <TableGrid
            onTableClick={handleTableClick}
            selectedTable={selectedTable}
          />
        </div>
      </div>

      {/* Modals */}
      {showMenu && (
        <MenuSelector
          onItemsSelected={handleMenuConfirm}
          onClose={() => setShowMenu(false)}
        />
      )}

      {showOrderPanel && selectedTable && (
        <TableOrderPanel
          tableNumber={selectedTable}
          onMenuClick={() => {
            setShowOrderPanel(false);
            setShowMenu(true);
          }}
          onClose={() => {
            setShowOrderPanel(false);
            setSelectedTable(undefined);
          }}
        />
      )}
    </div>
  );
}
