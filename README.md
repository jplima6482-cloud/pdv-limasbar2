# PDV Limas Bar - Sistema de Gerenciamento de Mesas

Sistema completo e moderno de PDV (Ponto de Venda) para gerenciamento de mesas, pedidos e geração de relatórios com as funcionalidades mais atuais do mercado.

## 🌟 Funcionalidades Principais

### 📊 Gerenciamento de Mesas
- **20 Mesas** configuráveis (de 1 a 20)
- **Status de Mesas**: Disponível, Ocupada, Reservada, Limpando
- **Visualização em Grid** com atualização em tempo real
- **Capacidade configurável** por mesa
- **Histórico de pedidos** por mesa

### 🍽️ Gestão de Pedidos
- **Menu completo** com múltiplas categorias
  - Bebidas (Chopp, Refrigerante, Água, Suco, Cerveja, Drinks)
  - Petiscos (Batata Frita, Frango à Passarinho, Asinhas, Queijo, Camarão, Pastéis)
  - Pratos Principais (Moqueca, Carne Grelhada, Estrogonofe, Camarão, Feijoada, Rodízio)
  - Sobremesas (Brigadeiro, Pavê, Pudim, Açaí, Sorvete)
- **Adição/Remoção de itens** em tempo real
- **Cálculo automático** de subtotal e taxa
- **Taxa padrão de 15%** configurável
- **Notas por item** (funcionalidade para futuros desenvolvimentos)

### 💳 Processamento de Pagamento
- **4 Métodos de Pagamento**:
  - Cartão de Crédito/Débito
  - Dinheiro
  - PIX
  - Cheque
- **Aplicação de Descontos**
- **Finalização de Pedido** com confirmação

### 📈 Relatórios Avançados
- **Períodos Customizáveis**:
  - Diário
  - Semanal
  - Mensal
- **Métricas Detalhadas**:
  - Total de Pedidos
  - Receita Total
  - Ticket Médio
  - Taxa Cobrada
  - Métodos de Pagamento (com percentuais)
  - Top 5 Itens Mais Vendidos
  - Ocupação por Mesa
- **Exportação de Dados**:
  - Arquivo TXT formatado
  - Disponibilidade para CSV/JSON (extensível)

### 🔐 Segurança e Autenticação
- **Sistema de Login** simples
- **Persistência de Sessão** com localStorage
- **Credenciais de Teste**: admin / 123456

## 🛠️ Stack Tecnológico

### Frontend
- **React 19.2.6** - UI moderna e reativa
- **TypeScript 5.9** - Type safety
- **Tailwind CSS 4.1** - Estilização responsiva
- **Vite 7.3** - Build tool super rápido
- **Zustand** - State management leve e eficiente

### Bibliotecas Utilitárias
- **Lucide React** - Ícones SVG modernos
- **date-fns** - Manipulação de datas internacionalizada
- **html2canvas** - Captura de elementos (preparado)
- **jspdf** - Geração de PDFs (preparado)

## 📦 Instalação

```bash
# Instalar dependências
npm install

# Executar em desenvolvimento
npm run dev

# Build para produção
npm run build

# Preview do build
npm preview
```

## 📁 Estrutura do Projeto

```
src/
├── components/
│   ├── Dashboard.tsx       # Painel principal
│   ├── Reports.tsx         # Relatórios
│   ├── Login.tsx           # Tela de login
│   ├── TableGrid.tsx       # Grid de mesas
│   ├── MenuSelector.tsx    # Seletor de menu
│   └── TableOrderPanel.tsx # Painel de pedidos
├── store/
│   ├── tableStore.ts       # Estado das mesas
│   ├── menuStore.ts        # Estado do menu
│   └── orderHistoryStore.ts # Histórico de pedidos
├── types.ts                # Tipos TypeScript
├── utils/
│   ├── cn.ts              # Utilitário de classes CSS
│   └── helpers.ts         # Funções auxiliares
├── App.tsx                # Componente principal
├── main.tsx               # Entry point
└── index.css              # Estilos globais
```

## 🚀 Como Usar

### 1. Login
- Acesse a tela inicial
- Use as credenciais: **admin** / **123456**

### 2. Gerenciar Mesas
- Veja o grid com as 20 mesas
- Clique em uma mesa para abrir o painel de pedidos
- Status da mesa é atualizado automaticamente

### 3. Criar Pedido
- Na mesa selecionada, clique em "Novo Pedido"
- Selecione a categoria do menu
- Adicione itens com +/- quantidade
- Confirme a seleção

### 4. Processar Pagamento
- Com o pedido aberto, escolha o método de pagamento
- Aplique desconto se necessário
- Clique em "Finalizar Pagamento"
- Mesa retorna ao status de limpeza

### 5. Gerar Relatórios
- Clique em "Relatórios" no header
- Selecione o período (Diário/Semanal/Mensal)
- Escolha a data
- Veja as métricas em tempo real
- Exporte os dados em TXT

## 💡 Recursos Avançados

### State Management
Utilizamos **Zustand** para um gerenciamento de estado simples e poderoso:
- `tableStore` - Gerencia estado das mesas e pedidos
- `menuStore` - Gerencia items do menu
- `orderHistoryStore` - Mantém histórico completo de pedidos

### Type Safety
Todo o código é escrito em **TypeScript** com tipos bem definidos:
- `Order` - Estrutura de pedido
- `Table` - Estrutura de mesa
- `MenuItem` - Estrutura de item de menu
- `PaymentMethod` - Tipo de pagamento
- `TableStatus` - Status da mesa

### Responsividade
Interface totalmente responsiva com:
- Mobile First Design
- Grid layouts adaptativos
- Tailwind CSS breakpoints

## 📊 Análise de Dados

O sistema captura e analisa:
- **Produtos mais vendidos**
- **Métodos de pagamento preferidos**
- **Ocupação de mesas**
- **Ticket médio**
- **Receita total**
- **Taxa de serviço**

## 🔮 Futuras Melhorias

- [ ] Integração com API de pagamento real
- [ ] Autenticação com JWT
- [ ] Dashboard em tempo real com WebSocket
- [ ] Multi-usuário com roles (Garçom, Caixa, Gerente)
- [ ] Integração com impressora térmica
- [ ] Foto de produtos
- [ ] Sistema de cupons e promoções
- [ ] Controle de inventário
- [ ] Histórico detalhado com filtros avançados
- [ ] Gráficos interativos nos relatórios
- [ ] Backup automático de dados

## 🎨 Temas e Customização

A aplicação usa cores baseadas em um gradiente indigo-purple:
- **Primário**: Indigo (#4F46E5)
- **Secundário**: Purple (#A855F7)
- **Sucesso**: Green (#22C55E)
- **Aviso**: Yellow (#EAB308)
- **Erro**: Red (#EF4444)

Customize as cores editando as classes Tailwind CSS nos componentes.

## 📞 Suporte

Para integração ou customizações, entre em contato com a equipe de desenvolvimento.

## 📄 Licença

Todos os direitos reservados © 2024 PDV Limas Bar

---

**Versão**: 1.0.0  
**Última Atualização**: 2024  
**Status**: Production Ready ✅
