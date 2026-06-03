// Dados mock para testes e demonstração

import { Order, Table } from '../types';

export const mockOrders: Order[] = [
  {
    id: 'order-1',
    tableId: 1,
    items: [
      {
        id: 'item-1',
        menuItemId: 'beb-1',
        menuItemName: 'Chopp Premium',
        quantity: 2,
        unitPrice: 12.0,
      },
      {
        id: 'item-2',
        menuItemId: 'pet-2',
        menuItemName: 'Frango à Passarinho',
        quantity: 1,
        unitPrice: 25.0,
      },
    ],
    status: 'completed',
    createdAt: new Date('2024-01-10'),
    completedAt: new Date('2024-01-10'),
    subtotal: 49.0,
    tax: 7.35,
    total: 56.35,
    paymentMethod: 'card',
  },
  {
    id: 'order-2',
    tableId: 3,
    items: [
      {
        id: 'item-3',
        menuItemId: 'beb-2',
        menuItemName: 'Refrigerante',
        quantity: 3,
        unitPrice: 5.0,
      },
      {
        id: 'item-4',
        menuItemId: 'pet-1',
        menuItemName: 'Batata Frita',
        quantity: 1,
        unitPrice: 15.0,
      },
      {
        id: 'item-5',
        menuItemId: 'sob-1',
        menuItemName: 'Brigadeiro Gourmet',
        quantity: 2,
        unitPrice: 12.0,
      },
    ],
    status: 'completed',
    createdAt: new Date('2024-01-10'),
    completedAt: new Date('2024-01-10'),
    subtotal: 54.0,
    tax: 8.1,
    total: 62.1,
    paymentMethod: 'cash',
  },
  {
    id: 'order-3',
    tableId: 5,
    items: [
      {
        id: 'item-6',
        menuItemId: 'prat-2',
        menuItemName: 'Carne Grelhada',
        quantity: 2,
        unitPrice: 50.0,
      },
      {
        id: 'item-7',
        menuItemId: 'beb-5',
        menuItemName: 'Cerveja Importada',
        quantity: 4,
        unitPrice: 15.0,
      },
    ],
    status: 'completed',
    createdAt: new Date('2024-01-10'),
    completedAt: new Date('2024-01-10'),
    subtotal: 160.0,
    tax: 24.0,
    total: 184.0,
    paymentMethod: 'card',
    discount: 10,
  },
  {
    id: 'order-4',
    tableId: 2,
    items: [
      {
        id: 'item-8',
        menuItemId: 'prat-1',
        menuItemName: 'Moqueca de Peixe',
        quantity: 1,
        unitPrice: 45.0,
      },
      {
        id: 'item-9',
        menuItemId: 'beb-4',
        menuItemName: 'Suco Natural',
        quantity: 2,
        unitPrice: 8.0,
      },
    ],
    status: 'completed',
    createdAt: new Date('2024-01-09'),
    completedAt: new Date('2024-01-09'),
    subtotal: 61.0,
    tax: 9.15,
    total: 70.15,
    paymentMethod: 'pix',
  },
  {
    id: 'order-5',
    tableId: 7,
    items: [
      {
        id: 'item-10',
        menuItemId: 'pet-5',
        menuItemName: 'Camarão Frito',
        quantity: 1,
        unitPrice: 35.0,
      },
      {
        id: 'item-11',
        menuItemId: 'beb-6',
        menuItemName: 'Drink Especial',
        quantity: 2,
        unitPrice: 18.0,
      },
      {
        id: 'item-12',
        menuItemId: 'sob-2',
        menuItemName: 'Pavê de Chocolate',
        quantity: 1,
        unitPrice: 15.0,
      },
    ],
    status: 'completed',
    createdAt: new Date('2024-01-09'),
    completedAt: new Date('2024-01-09'),
    subtotal: 86.0,
    tax: 12.9,
    total: 98.9,
    paymentMethod: 'card',
  },
];

export const mockTables: Table[] = Array.from({ length: 20 }, (_, i) => ({
  id: i + 1,
  number: i + 1,
  capacity: i < 4 ? 2 : i < 12 ? 4 : 6,
  status: 'available',
}));

// Função para carregar dados mock (apenas para demonstração)
export function loadMockData() {
  console.log('Mock data disponível para testes');
  return {
    mockOrders,
    mockTables,
  };
}
