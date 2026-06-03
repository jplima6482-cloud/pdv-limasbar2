# 🐛 Ferramentas de Debug - PDV Limas Bar

## 🔍 Debug no Console do Navegador

### Acessar o Console
- **Windows/Linux:** `F12` ou `Ctrl+Shift+J`
- **Mac:** `Cmd+Option+J`
- **Ou:** Clique direito → Inspecionar → Console

### Inspecionar Estado Zustand

```javascript
// Ver todas as mesas
import('./src/store/tableStore.js').then(m => {
  console.log(m.useTableStore.getState().tables)
})

// Ou mais simples:
// (no console, após carregar a página)
const tableStore = window.__ZUSTAND_STORE_TABLE__ // se exportado
console.log(tableStore.getState().tables)
```

### Método Prático (Adicionar ao Console)

Edite `src/App.tsx` e adicione no useEffect:

```typescript
useEffect(() => {
  // Exposer no window para debug
  window.__DEBUG__ = {
    tableStore: useTableStore.getState(),
    menuStore: useMenuStore.getState(),
    orderHistoryStore: useOrderHistoryStore.getState(),
  };
}, []);
```

Agora no console:
```javascript
// Ver tudo
window.__DEBUG__

// Ver mesas
window.__DEBUG__.tableStore.tables

// Ver menu
window.__DEBUG__.menuStore.items

// Ver histórico
window.__DEBUG__.orderHistoryStore.completedOrders

// Executar função
window.__DEBUG__.tableStore.getTable(1)
```

---

## 💾 Debug localStorage

### Ver todos os dados salvos
```javascript
// No console:
console.log(localStorage)

// Ou mais legível:
Object.keys(localStorage).forEach(key => {
  console.log(`${key}: ${localStorage.getItem(key)}`)
})
```

### Dados específicos
```javascript
// Sessão atual
localStorage.getItem('pdv_authenticated')  // true/false
localStorage.getItem('pdv_username')       // 'admin'

// Seu dados (se implementado):
localStorage.getItem('pdv_orders')
localStorage.getItem('pdv_preferences')
```

### Limpar dados
```javascript
// Tudo
localStorage.clear()

// Específico
localStorage.removeItem('pdv_authenticated')
localStorage.removeItem('pdv_username')

// Verificar que limpou
console.log(localStorage)  // Deve estar vazio {}
```

### Salvar dados de teste
```javascript
// Simular pedido no histórico
localStorage.setItem('pdv_test_order', JSON.stringify({
  id: 'test-1',
  tableId: 1,
  total: 100,
  createdAt: new Date(),
}))

// Recuperar
const testOrder = JSON.parse(localStorage.getItem('pdv_test_order'))
console.log(testOrder)
```

---

## 🖥️ Browser DevTools

### 1. Console
**Para:** Logs, erros, executar código
```javascript
// Seus logs
console.log('Pedido criado:', order)
console.warn('Taxa calculada incorretamente')
console.error('Erro ao salvar pedido')

// Filtrar
// Clique em "Default" e escolha "Errors" só, "Warnings" só, etc
```

### 2. Elements/Inspector
**Para:** Inspecionar HTML e CSS
```
Clique direito em elemento → Inspect
- Ver classe Tailwind
- Ver inline styles
- Editar HTML (para teste)
- Ver computed styles
```

### 3. Network
**Para:** Ver requisições (futuro com API)
```
F12 → Network tab
- Veja chamadas HTTP
- Status codes
- Response bodies
- Timing
```

### 4. Application
**Para:** Gerenciar localStorage/sessionStorage

```
F12 → Application → Storage
├─ LocalStorage
│  ├─ http://localhost:5173
│  │  ├─ pdv_authenticated
│  │  └─ pdv_username
│  └─ (outras abas/sites)
├─ SessionStorage
└─ Cookies
```

**Editar valores:**
- Clique em chave/valor para editar
- Clique + para adicionar novo
- Clique no ícone de lixo para deletar

### 5. React DevTools
**Para:** Debug de componentes React

**Instale:** Extensão do Chrome "React Developer Tools"

```
F12 → Components tab
├─ Ver árvore de componentes
├─ Ver props de cada um
├─ Ver estado (useState)
├─ Ver hooks
└─ Highlight quando atualiza
```

**Exemplo:**
```
┌─ App
│  ├─ Dashboard
│  │  ├─ TableGrid
│  │  │  ├─ Button (Mesa 1)
│  │  │  ├─ Button (Mesa 2)
│  │  │  └─ ...
│  │  └─ Stats
│  └─ Reports
└─ Modal (MenuSelector)
```

Clique em um componente para ver:
- Props
- useState values
- Custom hooks

---

## 🎯 Debugging Específico

### Debug de Pedido

1. **Abrir mesa**
   ```javascript
   // No console:
   const table = window.__DEBUG__.tableStore.getTable(1)
   console.log('Mesa 1:', table)
   console.log('Pedido:', table.currentOrder)
   ```

2. **Ver itens do pedido**
   ```javascript
   const items = window.__DEBUG__.tableStore.getTable(1).currentOrder.items
   console.table(items)
   ```

3. **Ver cálculos**
   ```javascript
   const order = window.__DEBUG__.tableStore.getTable(1).currentOrder
   console.log('Subtotal:', order.subtotal)
   console.log('Taxa:', order.tax)
   console.log('Total:', order.total)
   console.log('Desconto:', order.discount || 0)
   ```

### Debug de Menu

```javascript
// Ver todos os itens
const allItems = window.__DEBUG__.menuStore.items
console.table(allItems)

// Ver categorias
const categories = window.__DEBUG__.menuStore.getCategories()
console.log('Categorias:', categories)

// Buscar item
const item = window.__DEBUG__.menuStore.getItem('beb-1')
console.log('Item:', item)
```

### Debug de Relatório

```javascript
// Gerar relatório do dia
const today = new Date()
const report = window.__DEBUG__.orderHistoryStore.generateDailyReport(today)
console.table(report)

// Ver receita total
const revenue = window.__DEBUG__.orderHistoryStore.getTotalRevenue()
console.log('Receita Total:', revenue)

// Ver itens mais vendidos
const topItems = window.__DEBUG__.orderHistoryStore.getMostSoldItems()
console.table(topItems)
```

---

## 📝 Técnicas de Debug

### 1. Log Estruturado
```typescript
console.group('Operação: Criar Pedido');
console.log('Mesa:', 5);
console.log('Itens:', items);
console.log('Subtotal:', subtotal);
console.groupEnd();
```

### 2. Condicional
```typescript
const DEBUG = true; // true para modo debug

if (DEBUG) {
  console.log('Debug:', value);
}
```

### 3. Breakpoints
```javascript
// No console ou código:
debugger; // Pausa a execução quando chegar aqui

// Ou clique na linha no editor (F12 → Sources)
```

### 4. Timeline
```
F12 → Performance
1. Click "Record"
2. Faça ação no app
3. Click "Stop"
4. Veja o tempo de execução
```

### 5. Network Throttling (futuro com API)
```
F12 → Network
1. Clique em "No throttling"
2. Escolha "Slow 3G" ou "Fast 3G"
3. Agora requisições são mais lentas
4. Teste como fica o app
```

---

## 🧪 Testar Mudanças

### Hot Reload (Desenvolvimento)

```bash
npm run dev
# Edite um arquivo
# Página atualiza automaticamente!
```

### Testar Build Final

```bash
npm run build
# Cria dist/

npm run preview
# Simula servidor em produção
# Acesse http://localhost:4173
```

### Testar em Diferentes Tamanhos

```
F12 → Toggle device toolbar (Ctrl+Shift+M)
- iPhone 12
- iPad
- Desktop
- Customizar largura/altura
```

---

## 🔧 Debugger Customizado

Edite `src/App.tsx`:

```typescript
import { useEffect } from 'react';

export default function App() {
  useEffect(() => {
    // Debug mode
    const DEBUG_MODE = true;

    if (DEBUG_MODE) {
      window.__DEBUG__ = {
        // Expor stores aqui
        getTableStatus: (id: number) => {
          // Função auxiliar
        },
        testPayment: (tableId: number, amount: number) => {
          // Simular pagamento
        },
      };

      console.log('%c🐛 DEBUG MODE ATIVO', 'color: red; font-size: 16px;');
      console.log('Use window.__DEBUG__ no console');
    }
  }, []);

  // ... resto do código
}
```

---

## 📊 Performance Debug

### Renderizações Desnecessárias

```
F12 → Preferences → Highlight updates
// Agora elementos que re-renderizam piscam
```

### Console Logs de Performance

```typescript
const start = performance.now();
// ... código ...
const end = performance.now();
console.log(`Operação levou ${end - start}ms`);
```

### Memory Leak Detection

```javascript
// F12 → Memory tab
// 1. Take heap snapshot
// 2. Faça ação no app
// 3. Take another snapshot
// 4. Compare para ver se memória cresce
```

---

## 🎓 Exemplo de Debug Real

**Problema:** Pedido não está salvando o método de pagamento

```javascript
// 1. Abrir console
// 2. Debugar o pedido
const order = window.__DEBUG__.tableStore.getTable(1).currentOrder
console.log('Pedido:', order)
console.log('Método de Pagamento:', order.paymentMethod) // undefined ❌

// 3. Ver o estado de histórico
const history = window.__DEBUG__.orderHistoryStore.completedOrders
console.log('Histórico:', history)

// 4. Se vazio, o problema é que não está salvando

// 5. Procurar no código onde salva
// src/store/orderHistoryStore.ts → addCompletedOrder()

// 6. Verificar se função está sendo chamada
console.log('Funções disponíveis:', Object.keys(window.__DEBUG__.orderHistoryStore))
```

---

## 🚀 Tips de Produtividade

### Macro do Console

```javascript
// Cole isto uma vez no console para ter funções úteis:
window.$ = {
  tables: () => window.__DEBUG__.tableStore.tables,
  menu: () => window.__DEBUG__.menuStore.items,
  history: () => window.__DEBUG__.orderHistoryStore.completedOrders,
  table: (id) => window.__DEBUG__.tableStore.getTable(id),
  report: (start, end) => window.__DEBUG__.orderHistoryStore.generatePeriodReport(start, end),
}

// Agora:
window.$.tables()      // Ver mesas
window.$.menu()        // Ver menu
window.$.table(1)      // Ver mesa 1
window.$.history()     // Ver histórico
```

### VS Code Debug (futuro)

Edite `.vscode/launch.json`:

```json
{
  "version": "0.2.0",
  "configurations": [
    {
      "name": "Launch Chrome",
      "type": "chrome",
      "request": "launch",
      "url": "http://localhost:5173",
      "webRoot": "${workspaceFolder}/src"
    }
  ]
}
```

---

## 🆘 Checklist de Debug

- [ ] Console está aberto (F12)
- [ ] Procurar por erros em vermelho
- [ ] Procurar por warnings em amarelo
- [ ] Verificar localStorage
- [ ] Usar React DevTools para componentes
- [ ] Usar Network tab para requisições (futuro)
- [ ] Usar Performance para speedup
- [ ] Verificar responsividade (device mode)

---

## 📚 Recursos

- [Chrome DevTools Docs](https://developer.chrome.com/docs/devtools/)
- [React DevTools](https://react-devtools-tutorial.vercel.app/)
- [JavaScript Console](https://developer.mozilla.org/en-US/docs/Web/API/console)

---

**Versão:** 1.0.0  
**Atualizado:** 2024  
**Happy Debugging! 🐛**
