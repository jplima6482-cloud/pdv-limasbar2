# 📡 Documentação de API Interna

## 🏪 Zustand Stores

### `tableStore` - Gerenciamento de Mesas

**Localização:** `src/store/tableStore.ts`

#### Estado
```typescript
interface TableStore {
  tables: Table[];
}
```

#### Métodos

##### `initializeTables()`
Inicializa as 20 mesas com configurações padrão.
```typescript
const initializeTables = useTableStore((state) => state.initializeTables);
initializeTables(); // Cria mesas 1-20
```

##### `getTable(id: number)`
Retorna uma mesa específica.
```typescript
const getTable = useTableStore((state) => state.getTable);
const table = getTable(5); // Mesa 5
```

##### `updateTableStatus(id: number, status: TableStatus)`
Atualiza o status de uma mesa.
```typescript
const updateTableStatus = useTableStore((state) => state.updateTableStatus);
updateTableStatus(5, 'occupied'); // Mesa 5 fica ocupada
```

**Status disponíveis:**
- `'available'` - Disponível
- `'occupied'` - Ocupada
- `'reserved'` - Reservada
- `'cleaning'` - Limpando

##### `createOrder(tableId: number, items: OrderItem[])`
Cria um novo pedido para uma mesa.
```typescript
const createOrder = useTableStore((state) => state.createOrder);
const order = createOrder(5, [
  {
    id: 'item-1',
    menuItemId: 'beb-1',
    menuItemName: 'Chopp',
    quantity: 2,
    unitPrice: 12.0
  }
]);
```

##### `updateOrder(tableId: number, order: Order)`
Atualiza um pedido existente.
```typescript
const updateOrder = useTableStore((state) => state.updateOrder);
updateOrder(5, updatedOrder);
```

##### `completeOrder(tableId: number, paymentMethod: PaymentMethod)`
Marca um pedido como completo.
```typescript
const completeOrder = useTableStore((state) => state.completeOrder);
completeOrder(5, 'card');
```

##### `getAllOrders()`
Retorna todos os pedidos em aberto.
```typescript
const getAllOrders = useTableStore((state) => state.getAllOrders);
const orders = getAllOrders();
```

---

### `menuStore` - Catálogo de Produtos

**Localização:** `src/store/menuStore.ts`

#### Estado
```typescript
interface MenuStore {
  items: MenuItem[];
}
```

#### Métodos

##### `initializeMenu()`
Carrega o menu com todos os itens.
```typescript
const initializeMenu = useMenuStore((state) => state.initializeMenu);
initializeMenu();
```

##### `getItem(id: string)`
Retorna um item específico do menu.
```typescript
const getItem = useMenuStore((state) => state.getItem);
const item = getItem('beb-1'); // Chopp Premium
```

##### `getItemsByCategory(category: string)`
Retorna todos os itens de uma categoria.
```typescript
const getItemsByCategory = useMenuStore((state) => state.getItemsByCategory);
const bebidas = getItemsByCategory('Bebidas');
```

##### `getCategories()`
Retorna lista de todas as categorias.
```typescript
const getCategories = useMenuStore((state) => state.getCategories);
const cats = getCategories();
// ['Bebidas', 'Petiscos', 'Pratos Principais', 'Sobremesas']
```

---

### `orderHistoryStore` - Histórico de Pedidos

**Localização:** `src/store/orderHistoryStore.ts`

#### Estado
```typescript
interface OrderHistoryStore {
  completedOrders: Order[];
}
```

#### Métodos

##### `addCompletedOrder(order: Order)`
Adiciona um pedido ao histórico.
```typescript
const addCompletedOrder = useOrderHistoryStore((state) => state.addCompletedOrder);
addCompletedOrder(completedOrder);
```

##### `getOrdersByDate(startDate: Date, endDate: Date)`
Retorna pedidos dentro de um período.
```typescript
const getOrdersByDate = useOrderHistoryStore((state) => state.getOrdersByDate);
const orders = getOrdersByDate(new Date('2024-01-01'), new Date('2024-01-31'));
```

##### `getOrdersByPaymentMethod(method: PaymentMethod)`
Retorna pedidos de um método de pagamento específico.
```typescript
const getOrdersByPaymentMethod = useOrderHistoryStore((state) => state.getOrdersByPaymentMethod);
const cardPayments = getOrdersByPaymentMethod('card');
```

##### `generateDailyReport(date: Date)`
Gera relatório diário.
```typescript
const generateDailyReport = useOrderHistoryStore((state) => state.generateDailyReport);
const report = generateDailyReport(new Date('2024-01-10'));
```

##### `generatePeriodReport(startDate: Date, endDate: Date)`
Gera relatório customizado para um período.
```typescript
const generatePeriodReport = useOrderHistoryStore((state) => state.generatePeriodReport);
const report = generatePeriodReport(start, end);
```

##### `getTotalRevenue(startDate?: Date, endDate?: Date)`
Calcula receita total (ou de um período).
```typescript
const getTotalRevenue = useOrderHistoryStore((state) => state.getTotalRevenue);
const revenue = getTotalRevenue(); // Total
const periodRevenue = getTotalRevenue(start, end); // Período
```

##### `getAverageTicket(startDate?: Date, endDate?: Date)`
Calcula ticket médio.
```typescript
const getAverageTicket = useOrderHistoryStore((state) => state.getAverageTicket);
const avg = getAverageTicket();
```

##### `getMostSoldItems(startDate?: Date, endDate?: Date, limit?: number)`
Retorna itens mais vendidos (padrão 10).
```typescript
const getMostSoldItems = useOrderHistoryStore((state) => state.getMostSoldItems);
const topItems = getMostSoldItems(start, end, 5); // Top 5
```

##### `getTableOccupancy(startDate?: Date, endDate?: Date)`
Retorna ocupação por mesa.
```typescript
const getTableOccupancy = useOrderHistoryStore((state) => state.getTableOccupancy);
const occupancy = getTableOccupancy();
// { 1: 3, 2: 5, 3: 2, ... }
```

---

## 🪝 Custom Hooks

### `useTableOrders(tableId: number)`

**Localização:** `src/hooks/useTableOrders.ts`

Helper para gerenciar pedidos de uma mesa específica.

```typescript
const {
  currentOrder,        // Order | undefined
  addItemToOrder,      // (item: OrderItem) => void
  removeItemFromOrder, // (itemId: string) => void
  updateItemQuantity,  // (itemId: string, quantity: number) => void
  finishOrder,         // (method: PaymentMethod, discount?: number) => Order | null
  clearOrder,          // () => void
  isOrderEmpty,        // boolean
  orderTotal,          // number
  orderSubtotal,       // number
  orderTax,            // number
  itemsCount,          // number
} = useTableOrders(5);
```

**Exemplo:**
```typescript
function MyComponent() {
  const orders = useTableOrders(5);

  const handleAddItem = (item: OrderItem) => {
    orders.addItemToOrder(item);
  };

  const handlePay = () => {
    const finalOrder = orders.finishOrder('card', 10);
    if (finalOrder) {
      console.log('Pedido finalizado:', finalOrder.total);
    }
  };

  return (
    <>
      <p>Total: {orders.orderTotal}</p>
      <p>Itens: {orders.itemsCount}</p>
    </>
  );
}
```

### `useReports()`

**Localização:** `src/hooks/useReports.ts`

Helper para gerar e analisar relatórios.

```typescript
const {
  generateDailyReport,             // (date: Date) => Report
  generateWeeklyReport,            // (date: Date) => Report
  generateMonthlyReport,           // (date: Date) => Report
  generatePeriodReport,            // (start: Date, end: Date) => Report
  getRevenueTrend,                 // (start: Date, end: Date) => number[]
  getPaymentMethodDistribution,    // (start: Date, end: Date) => Record<string, number>
  getTablePerformance,             // (start: Date, end: Date) => Record<number, {...}>
  getTotalRevenue,
  getAverageTicket,
  getMostSoldItems,
  getTableOccupancy,
  getOrdersByPaymentMethod,
} = useReports();
```

---

## 📊 Tipos TypeScript

### Order
```typescript
interface Order {
  id: string;
  tableId: number;
  items: OrderItem[];
  status: 'pending' | 'in-progress' | 'completed' | 'cancelled';
  createdAt: Date;
  completedAt?: Date;
  subtotal: number;
  tax: number;
  total: number;
  paymentMethod?: PaymentMethod;
  discount?: number;
}
```

### Table
```typescript
interface Table {
  id: number;
  number: number;
  capacity: number;
  status: TableStatus;
  currentOrder?: Order;
  waitTime?: number;
  notes?: string;
}
```

### MenuItem
```typescript
interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image?: string;
}
```

### OrderItem
```typescript
interface OrderItem {
  id: string;
  menuItemId: string;
  menuItemName: string;
  quantity: number;
  unitPrice: number;
  notes?: string;
}
```

---

## 🔄 Fluxo de Dados

```
┌─────────────────────────────────────────────────┐
│           User Interaction (UI)                 │
└─────────────────┬───────────────────────────────┘
                  │
                  ▼
┌─────────────────────────────────────────────────┐
│    React Components (Dashboard, Reports)       │
└─────────────────┬───────────────────────────────┘
                  │
         ┌────────┴────────┐
         ▼                 ▼
   ┌──────────────┐  ┌─────────────┐
   │ useTableOrders│  │ useReports  │
   └──────┬───────┘  └────────┬────┘
          │                   │
         ▼                     ▼
   ┌──────────────────┐  ┌──────────────────┐
   │  tableStore      │  │ orderHistoryStore│
   │  ─────────────── │  │ ──────────────── │
   │ • initializeTables
   │ • getTable       │  │ • addCompletedOrder
   │ • createOrder    │  │ • getOrdersByDate
   │ • updateOrder    │  │ • getTotalRevenue
   │ • completeOrder  │  │ • getMostSoldItems
   │                  │  │ • generateReport
   └──────┬───────────┘  └────────┬─────────┘
         │                        │
         └─────────┬──────────────┘
                   ▼
         ┌──────────────────┐
         │  menuStore       │
         │  ──────────────  │
         │ • initializeMenu │
         │ • getItem        │
         │ • getCategories  │
         └──────────────────┘
```

---

## 💾 Persistência de Dados

Atualmente, o sistema usa **estado em memória** com Zustand. Para persistência:

1. **localStorage** - Sessão de login
2. **orderHistoryStore** - Mantém histórico em memória durante a sessão

Para persistência permanente, implemente:
```typescript
// middleware para persistir em localStorage
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useOrderHistoryStore = create(
  persist(
    (set) => ({...}),
    { name: 'order-history' }
  )
);
```

---

## 🔐 Autenticação

Localização: `src/components/Login.tsx`

**Dados salvos:**
- `pdv_authenticated` - Flag de autenticação
- `pdv_username` - Nome de usuário

**Fluxo:**
1. Usuário entra com credenciais
2. Sistema valida (atualmente simples)
3. Salva em localStorage
4. App verifica ao carregar e restaura sessão

---

## 🎨 Componentes Principais

### Dashboard
- **Path:** `src/components/Dashboard.tsx`
- **Props:** `onLogout`, `onReportsClick`
- **Usa:** `tableStore`, `menuStore`, `orderHistoryStore`

### TableGrid
- **Path:** `src/components/TableGrid.tsx`
- **Props:** `onTableClick`, `selectedTable`
- **Renderiza:** Grid de 20 mesas com status

### MenuSelector
- **Path:** `src/components/MenuSelector.tsx`
- **Props:** `onItemsSelected`, `onClose`
- **Renderiza:** Modal com categorias e itens

### TableOrderPanel
- **Path:** `src/components/TableOrderPanel.tsx`
- **Props:** `tableNumber`, `onMenuClick`, `onClose`
- **Renderiza:** Modal com detalhes do pedido

### Reports
- **Path:** `src/components/Reports.tsx`
- **Props:** None (autônomo)
- **Usa:** `orderHistoryStore`

---

## 🚀 Extensibilidade

### Adicionar Novo Método de Pagamento
1. Edite `src/types.ts` - `PaymentMethod` type
2. Edite `src/config/constants.ts` - PAYMENT_METHODS e LABELS
3. Atualize `TableOrderPanel.tsx` - select options

### Adicionar Nova Categoria de Menu
1. Edite `src/store/menuStore.ts` - adicione items
2. Automaticamente aparecem no MenuSelector

### Adicionar Novo Relatório
1. Implemente em `src/hooks/useReports.ts`
2. Use `generatePeriodReport()` como base
3. Renderize em `Reports.tsx`

---

**Versão:** 1.0.0  
**Stack:** React + TypeScript + Zustand + date-fns + Tailwind CSS
