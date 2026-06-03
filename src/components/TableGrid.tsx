import { useTableStore } from '../store/tableStore';
import { TableStatus } from '../types';
import {
  Users,
  Clock,
  AlertCircle,
  Check,
  RefreshCw,
} from 'lucide-react';

interface TableGridProps {
  onTableClick: (tableNumber: number) => void;
  selectedTable?: number;
}

export function TableGrid({ onTableClick, selectedTable }: TableGridProps) {
  const tables = useTableStore((state) => state.tables);

  const getStatusInfo = (status: TableStatus) => {
    const statusMap = {
      available: {
        color: 'bg-green-100 border-green-300',
        textColor: 'text-green-700',
        icon: Check,
      },
      occupied: {
        color: 'bg-red-100 border-red-300',
        textColor: 'text-red-700',
        icon: AlertCircle,
      },
      reserved: {
        color: 'bg-yellow-100 border-yellow-300',
        textColor: 'text-yellow-700',
        icon: Clock,
      },
      cleaning: {
        color: 'bg-blue-100 border-blue-300',
        textColor: 'text-blue-700',
        icon: RefreshCw,
      },
    };
    return statusMap[status];
  };

  const getStatusLabel = (status: TableStatus) => {
    const labels = {
      available: 'Disponível',
      occupied: 'Ocupada',
      reserved: 'Reservada',
      cleaning: 'Limpando',
    };
    return labels[status];
  };

  return (
    <div className="grid grid-cols-4 gap-4 md:grid-cols-5 lg:grid-cols-6">
      {tables.map((table) => {
        const statusInfo = getStatusInfo(table.status);
        const isSelected = selectedTable === table.number;

        return (
          <button
            key={table.id}
            onClick={() => onTableClick(table.number)}
            className={`relative p-4 rounded-lg border-2 transition-all cursor-pointer
              ${statusInfo.color}
              ${isSelected ? 'ring-2 ring-indigo-500 ring-offset-2' : ''}
              hover:shadow-md active:scale-95`}
          >
            <div className="space-y-2">
              <div className="text-2xl font-bold text-gray-800">
                {table.number}
              </div>

              <div className="flex items-center gap-1 text-sm">
                <Users size={14} className={statusInfo.textColor} />
                <span className={`font-medium ${statusInfo.textColor}`}>
                  {table.capacity}
                </span>
              </div>

              <div className={`text-xs font-semibold ${statusInfo.textColor}`}>
                {getStatusLabel(table.status)}
              </div>

              {table.currentOrder && (
                <div className="mt-2 pt-2 border-t border-current opacity-60">
                  <div className="text-xs font-medium">
                    R$ {table.currentOrder.total.toFixed(2)}
                  </div>
                </div>
              )}
            </div>
          </button>
        );
      })}
    </div>
  );
}
