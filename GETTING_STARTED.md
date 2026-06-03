# 🚀 Começar Agora - PDV Limas Bar

## ⚡ 30 Segundos de Setup

```bash
npm install
npm run dev
```

Abra: **http://localhost:5173**

---

## 🔑 Login

```
Usuário: admin
Senha: 123456
```

---

## 🎯 O que você pode fazer

### ✅ Gerenciar 20 Mesas
```
Mesa 1   Mesa 2   Mesa 3  ...  Mesa 20
┌─────┐ ┌─────┐ ┌─────┐      ┌─────┐
│  1  │ │  2  │ │  3  │  ... │ 20  │
│ 👥2 │ │ 👥4 │ │ 👥4 │      │ 👥6 │
│Avl. │ │Avl. │ │Ocup.│      │Limp.│
└─────┘ └─────┘ └─────┘      └─────┘
```

### ✅ Criar Pedidos em Segundos
1. Clique em uma mesa
2. Clique em "Novo Pedido"
3. Selecione itens (25+ opções)
4. Confirme

### ✅ Processar Pagamentos
- Cartão 💳
- Dinheiro 💵
- PIX 📱
- Cheque 📄

### ✅ Gerar Relatórios
- Diário 📅
- Semanal 📊
- Mensal 📈

---

## 📊 Dashboard em Tempo Real

```
┌─────────────────────────────────────────┐
│         PDV LIMAS BAR                   │
├─────────────────────────────────────────┤
│                                         │
│  📊 Disponíveis: 15      Ocupadas: 5    │
│  🧹 Limpando: 0          💰 Receita: R$ │
│                                         │
│  ┌──────────────────────────────────┐  │
│  │      GRID COM 20 MESAS           │  │
│  │  (Clique para gerenciar)         │  │
│  └──────────────────────────────────┘  │
│                                         │
└─────────────────────────────────────────┘
```

---

## 📱 Fluxo Principal

```
LOGIN
  ↓
DASHBOARD
  ├─→ [Clique em Mesa]
  │     ↓
  │   PAINEL PEDIDO
  │     ├─→ [Novo Pedido]
  │     │     ↓
  │     │   MENU
  │     │     └─→ [Seleciona Itens]
  │     │         ↓
  │     │       [Confirma]
  │     │         ↓
  │     └─→ [Finalizar Pagamento]
  │           ↓
  │         [Escolhe Método]
  │           ↓
  │         [Desconto (opcional)]
  │           ↓
  │         ✅ PAGO!
  │
  └─→ [Relatórios]
        ↓
      ANÁLISE
        ├─→ [Seleciona Período]
        ├─→ [Vê Métricas]
        └─→ [Exporta TXT]
```

---

## 🎨 Menu Disponível

### 🍺 Bebidas (6 opções)
- Chopp Premium - R$ 12
- Refrigerante - R$ 5
- Suco Natural - R$ 8
- Cerveja Importada - R$ 15
- Drink Especial - R$ 18
- Água Mineral - R$ 4

### 🍟 Petiscos (6 opções)
- Batata Frita - R$ 15
- Frango à Passarinho - R$ 25
- Asinhas de Frango - R$ 20
- Bolinhas de Queijo - R$ 18
- Camarão Frito - R$ 35
- Pastéis Variados - R$ 22

### 🥘 Pratos Principais (6 opções)
- Moqueca de Peixe - R$ 45
- Carne Grelhada - R$ 50
- Estrogonofe de Frango - R$ 38
- Camarão à Baiana - R$ 55
- Feijoada Completa - R$ 42
- Rodízio de Carnes - R$ 65

### 🍰 Sobremesas (5 opções)
- Brigadeiro Gourmet - R$ 12
- Pavê de Chocolate - R$ 15
- Pudim de Leite - R$ 10
- Açaí - R$ 16
- Sorvete - R$ 14

---

## 💡 Dicas Rápidas

### Taxa de 15%
Calculada automaticamente:
```
Subtotal: R$ 100
Taxa:     R$ 15  (15% de 100)
─────────────────
Total:    R$ 115
```

### Desconto
Aplicável no pagamento:
```
Total:        R$ 115
Desconto:     R$ 10
─────────────────────
A Pagar:      R$ 105
```

### Status das Mesas

| Status | Cor | Significa |
|--------|-----|-----------|
| Disponível | 🟢 | Pode usar |
| Ocupada | 🔴 | Tem pedido |
| Reservada | 🟡 | Futura (v2) |
| Limpando | 🔵 | Depois de pagar |

---

## 📊 Relatório Exemplo

```
PERÍODO: 01/01/2024 a 31/01/2024

RESUMO FINANCEIRO
├─ Total de Pedidos: 145
├─ Receita Total: R$ 5.432,50
├─ Ticket Médio: R$ 37,43
└─ Taxa Cobrada: R$ 814,88

MÉTODOS DE PAGAMENTO
├─ Cartão: R$ 3.200,00 (58%)
├─ Dinheiro: R$ 1.500,00 (27%)
├─ PIX: R$ 600,00 (11%)
└─ Cheque: R$ 132,50 (2%)

TOP 5 ITENS
1. Chopp Premium - 89x (R$ 1.068,00)
2. Frango à Passarinho - 45x (R$ 1.125,00)
3. Carne Grelhada - 32x (R$ 1.600,00)
4. Batata Frita - 78x (R$ 1.170,00)
5. Refrigerante - 120x (R$ 600,00)

OCUPAÇÃO DE MESAS
Mesa 1: 12 pedidos  |  Mesa 2: 8 pedidos
Mesa 3: 15 pedidos  |  Mesa 4: 9 pedidos
...
```

---

## 🔍 Encontrar o que precisa?

### Preciso de...
| Preciso... | Procure em... |
|-----------|--------------|
| Comezar rápido | **QUICK_START.md** |
| Entender arquitetura | **API_INTERNAL.md** |
| Estender funcionalidades | **DEVELOPMENT.md** |
| Resumo completo | **README.md** |
| Guia técnico | **PROJECT_SUMMARY.md** |
| Este arquivo | **GETTING_STARTED.md** |

---

## 🎓 Próximas Ações

### Quer testar?
```bash
npm run dev
# Navegue e explore!
```

### Quer customizar?
1. Edite `src/store/menuStore.ts` para menu
2. Edite `src/config/constants.ts` para configurações
3. Edite componentes em `src/components/`

### Quer integrar API?
Leia **DEVELOPMENT.md** → Integração com Backend

### Quer fazer deploy?
```bash
npm run build
# Envie dist/ para seu servidor
# Vercel, Netlify, GitHub Pages, etc
```

---

## ⚙️ Requisitos do Sistema

- **Node.js**: 16+ (recomendado 18+)
- **npm**: 8+
- **Navegador**: Chrome, Firefox, Safari, Edge (moderno)
- **Espaço**: ~50MB para node_modules

---

## 🚨 Troubleshooting Rápido

### Erro: "npm: command not found"
Instale Node.js em https://nodejs.org/

### Erro: "Port 5173 is already in use"
```bash
# Use outra porta:
npm run dev -- --port 5174
```

### Dados desapareceram
Dados são salvos em localStorage. Limpar cache apaga:
```javascript
// No console:
localStorage.clear()
```

### Interface estranha/quebrada
Limpe o cache do navegador:
- Windows: Ctrl+Shift+Delete
- Mac: Cmd+Shift+Delete
- Ou F12 > Application > Clear Site Data

---

## 🎉 Pronto!

Você tem um sistema PDV **completo e pronto para usar**!

```
✅ 20 Mesas
✅ 25+ Itens de Menu
✅ 4 Métodos de Pagamento
✅ Relatórios Avançados
✅ Autenticação
✅ Interface Moderna
✅ Production Ready
```

### Próximo Passo:
**`npm run dev`** → Explore → Customize → Aproveite! 🚀

---

## 📞 Precisa de Ajuda?

1. Procure no **INDEX.md** (índice de tudo)
2. Leia **QUICK_START.md** (uso)
3. Leia **DEVELOPMENT.md** (técnico)
4. Veja o código (é simples!)

---

**Versão:** 1.0.0  
**Status:** ✅ Production Ready  
**Gosto? Star no GitHub! ⭐**
