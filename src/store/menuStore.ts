import { create } from 'zustand';
import { MenuItem } from '../types';

interface MenuStore {
  items: MenuItem[];
  initializeMenu: () => void;
  getItem: (id: string) => MenuItem | undefined;
  getItemsByCategory: (category: string) => MenuItem[];
  getCategories: () => string[];
}

export const useMenuStore = create<MenuStore>((set, get) => ({
  items: [],

  initializeMenu: () => {
    const items: MenuItem[] = [
      // Bebidas
      {
        id: 'beb-1',
        name: 'Chopp Premium',
        description: 'Chopp gelado marca premium',
        price: 12.0,
        category: 'Bebidas',
      },
      {
        id: 'beb-2',
        name: 'Refrigerante',
        description: 'Refrigerante gelado 350ml',
        price: 5.0,
        category: 'Bebidas',
      },
      {
        id: 'beb-3',
        name: 'Água Mineral',
        description: 'Água mineral com gás ou sem gás',
        price: 4.0,
        category: 'Bebidas',
      },
      {
        id: 'beb-4',
        name: 'Suco Natural',
        description: 'Suco natural da fruta',
        price: 8.0,
        category: 'Bebidas',
      },
      {
        id: 'beb-5',
        name: 'Cerveja Importada',
        description: 'Cerveja importada 350ml',
        price: 15.0,
        category: 'Bebidas',
      },
      {
        id: 'beb-6',
        name: 'Drink Especial',
        description: 'Drink da casa',
        price: 18.0,
        category: 'Bebidas',
      },

      // Petiscos
      {
        id: 'pet-1',
        name: 'Batata Frita',
        description: 'Batata frita crocante',
        price: 15.0,
        category: 'Petiscos',
      },
      {
        id: 'pet-2',
        name: 'Frango à Passarinho',
        description: 'Frango crocante temperado',
        price: 25.0,
        category: 'Petiscos',
      },
      {
        id: 'pet-3',
        name: 'Asinhas de Frango',
        description: 'Asinhas de frango ao molho',
        price: 20.0,
        category: 'Petiscos',
      },
      {
        id: 'pet-4',
        name: 'Bolinhas de Queijo',
        description: 'Bolinhas de queijo empanadas',
        price: 18.0,
        category: 'Petiscos',
      },
      {
        id: 'pet-5',
        name: 'Camarão Frito',
        description: 'Camarão frito com alho',
        price: 35.0,
        category: 'Petiscos',
      },
      {
        id: 'pet-6',
        name: 'Pastéis Variados',
        description: 'Dúzia de pastéis assortidos',
        price: 22.0,
        category: 'Petiscos',
      },

      // Pratos Principais
      {
        id: 'prat-1',
        name: 'Moqueca de Peixe',
        description: 'Moqueca tradicional com arroz',
        price: 45.0,
        category: 'Pratos Principais',
      },
      {
        id: 'prat-2',
        name: 'Carne Grelhada',
        description: 'Carne de primeira qualidade',
        price: 50.0,
        category: 'Pratos Principais',
      },
      {
        id: 'prat-3',
        name: 'Estrogonofe de Frango',
        description: 'Frango ao molho cremoso',
        price: 38.0,
        category: 'Pratos Principais',
      },
      {
        id: 'prat-4',
        name: 'Camarão à Baiana',
        description: 'Camarão ao leite de coco',
        price: 55.0,
        category: 'Pratos Principais',
      },
      {
        id: 'prat-5',
        name: 'Feijoada Completa',
        description: 'Feijoada tradicional com acompanhamentos',
        price: 42.0,
        category: 'Pratos Principais',
      },
      {
        id: 'prat-6',
        name: 'Rodízio de Carnes',
        description: 'Rodízio com várias carnes',
        price: 65.0,
        category: 'Pratos Principais',
      },

      // Sobremesas
      {
        id: 'sob-1',
        name: 'Brigadeiro Gourmet',
        description: 'Brigadeiro de chocolate belga',
        price: 12.0,
        category: 'Sobremesas',
      },
      {
        id: 'sob-2',
        name: 'Pavê de Chocolate',
        description: 'Pavê tradicional com calda',
        price: 15.0,
        category: 'Sobremesas',
      },
      {
        id: 'sob-3',
        name: 'Pudim de Leite',
        description: 'Pudim caseiro',
        price: 10.0,
        category: 'Sobremesas',
      },
      {
        id: 'sob-4',
name: 'Açaí',
        description: 'Açaí com frutas vermelhas',
        price: 16.0,
        category: 'Sobremesas',
      },
      {
        id: 'sob-5',
        name: 'Sorvete',
        description: 'Sorvete artesanal de vários sabores',
        price: 14.0,
        category: 'Sobremesas',
      },
    ];

    set({ items });
  },

  getItem: (id: string) => {
    const state = get();
    return state.items.find((item) => item.id === id);
  },

  getItemsByCategory: (category: string) => {
    const state = get();
    return state.items.filter((item) => item.category === category);
  },

  getCategories: () => {
    const state = get();
    return [...new Set(state.items.map((item) => item.category))];
  },
}));
