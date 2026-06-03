import { useState } from 'react';
import { useOrderHistoryStore } from '../store/orderHistoryStore';
import { BarChart3, TrendingUp, Users, DollarSign, Calendar } from 'lucide-react';
import { format, startOfDay, endOfDay, startOfMonth, endOfMonth, startOfWeek, endOfWeek } from 'date-fns';
import { ptBR } from 'date-fns/locale';

export function Reports() {
  const [reportType, setReportType] = useState<'day' | 'week' | 'month'>('day');
  const [selectedDate, setSelectedDate] = useState(new Date());

  const generatePeriodReport = useOrderHistoryStore(
    (state) => state.generatePeriodReport
  );
  const getTotalRevenue = useOrderHistoryStore((state) => state.getTotalRevenue);
  const getAverageTicket = useOrderHistoryStore((state) => state.getAverageTicket);
  const getMostSoldItems = useOrderHistoryStore((state) => state.getMostSoldItems);
  const getTableOccupancy = useOrderHistoryStore((state) => state.getTableOccupancy);

  const getDateRange = () => {
    let startDate: Date;
    let endDate: Date;

    switch (reportType) {
      case 'day':
        startDate = startOfDay(selectedDate);
        endDate = endOfDay(selectedDate);
        break;
      case 'week':
        startDate = startOfWeek(selectedDate, { locale: ptBR });
        endDate = endOfWeek(selectedDate, { locale: ptBR });
        break;
      case 'month':
        startDate = startOfMonth(selectedDate);
        endDate = endOfMonth(selectedDate);
        break;
      default:
        startDate = startOfDay(selectedDate);
        endDate = endOfDay(selectedDate);
    }

    return { startDate, endDate };
  };

  const { startDate, endDate } = getDateRange();
  const report = generatePeriodReport(startDate, endDate);
  const totalRevenue = getTotalRevenue(startDate, endDate);
  const averageTicket = getAverageTicket(startDate, endDate);
  const topItems = getMostSoldItems(startDate, endDate, 5);
  const tableOccupancy = getTableOccupancy(startDate, endDate);

  const handleExportTXT = () => {
    const content = `
PDV LIMAS BAR - RELATÓRIO
${reportType === 'day' ? 'Diário' : reportType === 'week' ? 'Semanal' : 'Mensal'}
${format(startDate, 'dd/MM/yyyy')} ${reportType !== 'day' ? `a ${format(endDate, 'dd/MM/yyyy')}` : ''}

RESUMO FINANCEIRO
Total de Pedidos: ${report.totalOrders}
Receita Total: R$ ${totalRevenue.toFixed(2)}
Ticket Médio: R$ ${averageTicket.toFixed(2)}
Taxa Cobrada: R$ ${report.totalTax.toFixed(2)}

MÉTODOS DE PAGAMENTO
${Object.entries(report.paymentMethods)
  .map(([method, amount]) => `${method}: R$ ${amount.toFixed(2)}`)
  .join('\n')}

TOP 5 ITENS MAIS VENDIDOS
${topItems
  .map((item, i) => `${i + 1}. ${item.name} - ${item.quantity}x (R$ ${item.revenue.toFixed(2)})`)
  .join('\n')}

OCUPAÇÃO POR MESA
${Object.entries(tableOccupancy)
  .map(([table, orders]) => `Mesa ${table}: ${orders} pedido(s)`)
  .join('\n')}
    `;

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `relatorio-${format(new Date(), 'yyyy-MM-dd-HHmmss')}.txt`;
    link.click();
    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <div className="flex items-center gap-3 mb-6">
            <BarChart3 size={32} className="text-indigo-600" />
            <h1 className="text-3xl font-bold text-gray-800">Relatórios</h1>
          </div>

          {/* Filters */}
          <div className="flex flex-col md:flex-row gap-4 items-start md:items-center">
            <div className="flex gap-2">
              {(['day', 'week', 'month'] as const).map((type) => (
                <button
                  key={type}
                  onClick={() => setReportType(type)}
                  className={`px-4 py-2 rounded-lg font-medium transition ${
                    reportType === type
                      ? 'bg-indigo-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {type === 'day' ? 'Diário' : type === 'week' ? 'Semanal' : 'Mensal'}
                </button>
              ))}
            </div>

            <input
              type="date"
              value={format(selectedDate, 'yyyy-MM-dd')}
              onChange={(e) => setSelectedDate(new Date(e.target.value))}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
            />

            <button
              onClick={handleExportTXT}
              className="ml-auto px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition font-semibold"
            >
              📥 Exportar TXT
            </button>
          </div>

          <p className="text-sm text-gray-600 mt-4">
            Período: {format(startDate, 'dd/MM/yyyy', { locale: ptBR })} a{' '}
            {format(endDate, 'dd/MM/yyyy', { locale: ptBR })}
          </p>
        </div>

        {/* Main Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">Total de Pedidos</p>
                <p className="text-3xl font-bold text-gray-800 mt-2">{report.totalOrders}</p>
              </div>
              <Users size={32} className="text-blue-500 opacity-20" />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">Receita Total</p>
                <p className="text-3xl font-bold text-green-600 mt-2">
                  R$ {totalRevenue.toFixed(2)}
                </p>
              </div>
              <DollarSign size={32} className="text-green-500 opacity-20" />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">Ticket Médio</p>
                <p className="text-3xl font-bold text-indigo-600 mt-2">
                  R$ {averageTicket.toFixed(2)}
                </p>
              </div>
              <TrendingUp size={32} className="text-indigo-500 opacity-20" />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">Taxa Cobrada</p>
                <p className="text-3xl font-bold text-orange-600 mt-2">
                  R$ {report.totalTax.toFixed(2)}
                </p>
              </div>
              <Calendar size={32} className="text-orange-500 opacity-20" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Payment Methods */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Métodos de Pagamento</h2>
            <div className="space-y-3">
              {Object.entries(report.paymentMethods).map(([method, amount]) => {
                const percentage = totalRevenue > 0 ? ((amount / totalRevenue) * 100).toFixed(1) : '0';
                const methodLabels = {
                  cash: 'Dinheiro',
                  card: 'Cartão',
                  pix: 'PIX',
                  check: 'Cheque',
                };

                return (
                  <div key={method} className="space-y-1">
                    <div className="flex justify-between items-center">
                      <span className="font-medium text-gray-700">
                        {methodLabels[method as keyof typeof methodLabels]}
                      </span>
                      <span className="font-bold text-gray-800">R$ {amount.toFixed(2)}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-indigo-600 h-2 rounded-full transition-all"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                    <div className="text-xs text-gray-500 text-right">{percentage}%</div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Top Items */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Top 5 Itens Vendidos</h2>
            <div className="space-y-3">
              {topItems.length > 0 ? (
                topItems.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-bold text-indigo-600 w-6">{index + 1}.</span>
                        <span className="font-medium text-gray-800">{item.name}</span>
                      </div>
                      <span className="text-xs text-gray-500 ml-8">
                        {item.quantity} vendido(s)
                      </span>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-green-600">R$ {item.revenue.toFixed(2)}</p>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-gray-500 text-center py-6">Nenhum item vendido</p>
              )}
            </div>
          </div>
        </div>

        {/* Table Occupancy */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Ocupação por Mesa</h2>
          {Object.keys(tableOccupancy).length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {Array.from({ length: 20 }, (_, i) => {
                const tableNum = i + 1;
                const orders = tableOccupancy[tableNum] || 0;

                return (
                  <div
                    key={tableNum}
                    className={`p-4 rounded-lg text-center font-semibold ${
                      orders > 0
                        ? 'bg-indigo-50 border-2 border-indigo-300 text-indigo-700'
                        : 'bg-gray-50 border-2 border-gray-200 text-gray-500'
                    }`}
                  >
                    <div className="text-2xl font-bold">{tableNum}</div>
                    <div className="text-sm">{orders} pedido(s)</div>
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="text-gray-500 text-center py-6">Nenhum pedido registrado</p>
          )}
        </div>


      </div>
    </div>
  );
}
