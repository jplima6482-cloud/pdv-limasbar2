# 🛠️ Guia de Desenvolvimento

## 🏗️ Arquitetura

### Estado Global (Zustand)
O gerenciamento de estado é feito através de 3 stores principais:

```
┌─────────────────────────────────────────────────┐
│           Zustand Stores                         │
├─────────────────────────────────────────────────┤
│ tableStore       | menuStore      | orderHistory│
│ • Mesas          | • Catálogo     | • Histórico │
│ • Pedidos        | • Categorias   | • Relatórios│
│ • Status         | • Preços       | • Análise   │
└─────────────────────────────────────────────────┘
```

### Fluxo de Dados

```
User Action
    ↓
Component (Dashboard, TableGrid, etc)
    ↓
Custom Hook (useTableOrders, useReports)
    ↓
Zustand Store (tableStore, menuStore, etc)
    ↓
Estado Atualizado → Components Re-render
```

---

## 📝 Convenções de Código

### Naming
- **Componentes:** PascalCase (`Dashboard.tsx`)
- **Arquivos:** camelCase ou kebab-case (`utils/helpers.ts`)
- **Variáveis:** camelCase (`currentOrder`)
- **Constantes:** UPPER_SNAKE_CASE (`DEFAULT_TAX_RATE`)
- **Tipos:** PascalCase (`OrderStatus`)

### Estrutura de Componente

```typescript
import { useState, useEffect } from 'react';
import { useStore } from '../store/xxx';
import { Type1, Type2 } from '../types';
import { Button } from './Button';
import { Icon } from 'lucide-react';

interface ComponentProps {
  prop1: string;
  prop2: number;
  onAction?: () => void;
}

export function ComponentName({ prop1, prop2, onAction }: ComponentProps) {
  const [state, setState] = useState<string>('');
  const storeValue = useStore((s) => s.value);

  useEffect(() => {
    // Effects
  }, []);

  const handleAction = () => {
    // Handlers
  };

  return (
    <div>
      {/* JSX */}
    </div>
  );
}
```

### Estrutura de Store

```typescript
import { create } from 'zustand';

interface StoreState {
  data: any[];
  // ... outras propriedades
}

export const useMyStore = create<StoreState>((set, get) => ({
  data: [],

  // Métodos
  addData: (item) => {
    set((state) => ({
      data: [...state.data, item],
    }));
  },

  getData: () => {
    return get().data;
  },
}));
```

---

## 🔄 Fluxo de Desenvolvimento

### 1. Novo Recurso
```
1. Criar tipos em src/types.ts (se necessário)
2. Criar/atualizar store em src/store/
3. Criar custom hook em src/hooks/ (se necessário)
4. Criar componente em src/components/
5. Integrar com componente pai
6. Testar e documentar
```

### 2. Bug Fix
```
1. Reproduzir o erro
2. Localizar em qual camada está o bug
3. Criar teste (se possível)
4. Implementar fix
5. Validar que não quebrou nada
6. Documentar a correção
```

### 3. Refatoração
```
1. Garantir que testes passam
2. Alterar código
3. Validar que tudo funciona igual
4. Atualizar documentação
5. Commit com mensagem clara
```

---

## 🧪 Testando Localmente

### 1. Executar em Desenvolvimento
```bash
npm run dev
```
- Hot reload automático
- Erros aparecem no terminal e navegador
- TypeScript valida em tempo real

### 2. Build de Produção
```bash
npm run build
npm run preview
```
- Simula o build final
- Mostra tamanho real dos arquivos
- Valida se tudo compila corretamente

### 3. Testar Diferentes Cenários

#### Login
- Tente com credenciais inválidas
- Verifique localStorage
- Teste logout e login novamente

#### Mesas
- Clique em cada mesa
- Verifique cores de status
- Confirme que dados ficam sincronizados

#### Pedidos
- Adicione vários itens
- Remova itens
- Verifique cálculos de taxa e total
- Teste todos os métodos de pagamento

#### Relatórios
- Teste cada período
- Mude datas
- Exporte dados
- Verifique se cálculos estão corretos

---

## 🐛 Debugging

### Chrome DevTools

#### Estado Zustand
```javascript
// No console:
import { useTableStore } from './store/tableStore'
const store = useTableStore.getState()
console.log(store.tables)
console.log(store.getTotalRevenue())
```

#### localStorage
```javascript
// Ver dados salvos
localStorage.getItem('pdv_authenticated')
localStorage.getItem('pdv_username')

// Limpar tudo
localStorage.clear()
```

#### React DevTools
- Instale extensão do React
- Veja props e estado dos componentes
- Use o "Highlight updates" para ver re-renders

### Console.log Debugging
```typescript
// Usar sparingly:
const handleAction = () => {
  console.log('Action iniciada');
  console.log('Estado antes:', currentState);
  
  // código...
  
  console.log('Estado depois:', newState);
};
```

---

## 🚀 Deploy

### Build para Produção
```bash
npm run build
```

### Servir Estaticamente
O arquivo `dist/index.html` é um arquivo HTML único que pode ser:
- Hosteado em qualquer servidor HTTP
- Deployado em Vercel, Netlify, GitHub Pages
- Copiado para servidor Node/Express

### Exemplo Vercel
```bash
npm install -g vercel
vercel
```

### Exemplo GitHub Pages
```bash
# Edite vite.config.ts
base: '/repo-name/'

npm run build
# Enviea dist/ para gh-pages branch
```

---

## 📊 Monitoramento

### Métricas Importantes
- Build size: `dist/index.html` deve estar < 500KB
- Gzip size: Deve estar < 150KB
- Load time: Deve estar < 3s
- FCP (First Contentful Paint): < 2s
- LCP (Largest Contentful Paint): < 2.5s

### Verificar Performance
```bash
npm run build
# Analisar dist/

# Ou usar Lighthouse
chrome://lighthouse
```

---

## 🔌 Integração com Backend

### Exemplo: Substituir Menu Mock por API

**Antes (Mock):**
```typescript
// src/store/menuStore.ts
initializeMenu: () => {
  const items: MenuItem[] = [
    { id: 'beb-1', name: 'Chopp', ... },
    // ...
  ];
  set({ items });
}
```

**Depois (API):**
```typescript
initializeMenu: async () => {
  const response = await fetch('/api/menu');
  const items = await response.json();
  set({ items });
}
```

### Exemplo: Salvar Pedidos em API

```typescript
// Em orderHistoryStore.ts
addCompletedOrder: async (order: Order) => {
  // Salvar localmente
  set((state) => ({
    completedOrders: [...state.completedOrders, order],
  }));

  // Sincronizar com API
  try {
    await fetch('/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(order),
    });
  } catch (error) {
    console.error('Erro ao salvar pedido:', error);
  }
}
```

### Exemplo: Autenticação Real

```typescript
// Em Login.tsx
const handleLogin = async (username: string, password: string) => {
  try {
    const response = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    });

    const { token } = await response.json();
    localStorage.setItem('pdv_token', token);
    setCurrentView('dashboard');
  } catch (error) {
    setError('Credenciais inválidas');
  }
};
```

---

## 🔧 Customizações Comuns

### Alterar Taxa de Serviço
```typescript
// src/config/constants.ts
export const APP_CONFIG = {
  DEFAULT_TAX_RATE: 0.10, // Mudar de 0.15 (15%) para 0.10 (10%)
}
```

### Adicionar Método de Pagamento
```typescript
// 1. Editar types.ts
export type PaymentMethod = 'cash' | 'card' | 'pix' | 'check' | 'crypto';

// 2. Editar constants.ts
PAYMENT_METHODS: {
  CASH: 'cash',
  CARD: 'card',
  PIX: 'pix',
  CHECK: 'check',
  CRYPTO: 'crypto', // Novo
}

// 3. Editar TableOrderPanel.tsx
<option value="crypto">Criptomoeda</option>
```

### Aumentar Número de Mesas
```typescript
// src/config/constants.ts
TOTAL_TABLES: 30, // Mudar de 20 para 30

// src/store/tableStore.ts
const tables: Table[] = Array.from({ length: 30 }, ...);
```

### Adicionar Novo Item ao Menu
```typescript
// src/store/menuStore.ts
{
  id: 'beb-7',
  name: 'Vinho Tinto',
  description: 'Vinho tinto da região',
  price: 45.0,
  category: 'Bebidas',
},
```

---

## 📚 Recursos Úteis

### Documentação
- [React 19](https://react.dev)
- [TypeScript](https://www.typescriptlang.org/docs/)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Zustand](https://github.com/pmndrs/zustand)
- [date-fns](https://date-fns.org/)
- [Lucide Icons](https://lucide.dev/)

### Ferramentas
- [VS Code](https://code.visualstudio.com/) + Extensions
  - ES7+ React/Redux/React-Native snippets
  - Tailwind CSS IntelliSense
  - Thunder Client (para testar APIs)
- [Chrome DevTools](https://developer.chrome.com/docs/devtools/)
- [React DevTools](https://react-devtools-tutorial.vercel.app/)

### Git Workflow
```bash
# Criar branch para feature
git checkout -b feature/novo-relatorio

# Commits pequenos e descritivos
git commit -m "feat: adiciona filtro por data nos relatórios"

# Pull request e merge
git push origin feature/novo-relatorio
```

---

## ✅ Checklist Antes de Commit

- [ ] Código compila sem erros
- [ ] Sem warnings do TypeScript
- [ ] Sem console.log de debug
- [ ] Funcionalidade testada manualmente
- [ ] Nenhuma quebra em funcionalidades existentes
- [ ] Documentação atualizada
- [ ] Commit message descritivo

---

## 📖 Documentar Mudanças

Quando alterar arquivo importante:

```typescript
/**
 * Função que calcula o valor total do pedido incluindo taxa
 * 
 * @param subtotal - Valor antes da taxa
 * @param taxRate - Taxa percentual (ex: 0.15 para 15%)
 * @returns Total do pedido = subtotal + (subtotal * taxRate)
 * 
 * @example
 * calculateTotal(100, 0.15) // retorna 115
 */
function calculateTotal(subtotal: number, taxRate: number): number {
  return subtotal + (subtotal * taxRate);
}
```

---

## 🚀 Próximos Passos Sugeridos

1. **Integração com Backend**
   - Criar API REST (Node/Express, Django, etc)
   - Conectar stores com endpoints

2. **Banco de Dados**
   - Escolher DB (PostgreSQL, MongoDB, etc)
   - Implementar persistência permanente

3. **Autenticação Real**
   - JWT ou OAuth2
   - Roles de usuário (Garçom, Caixa, Gerente)

4. **Recursos Avançados**
   - Impressão térmica
   - QR code para mesa
   - Notificações em tempo real
   - Dashboard gerencial

---

**Versão:** 1.0.0  
**Última Atualização:** 2024  
**Mantido por:** Equipe de Desenvolvimento
