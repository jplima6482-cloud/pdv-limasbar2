# 🚀 Guia Rápido - PDV Limas Bar

## Iniciar o Sistema

### Desenvolvimento
```bash
npm install
npm run dev
```
Acesse: http://localhost:5173

### Produção
```bash
npm run build
npm run preview
```

## 🔑 Login

**Credenciais de Teste:**
- **Usuário:** admin
- **Senha:** 123456

## 📋 Fluxo Principal

### 1️⃣ Dashboard
Ao fazer login, você verá:
- **Grid de 20 Mesas** com status visual
- **Estatísticas em Tempo Real** (Disponíveis, Ocupadas, Limpando, Receita)
- **Botão de Relatórios** no canto superior

### 2️⃣ Abrir Mesa e Criar Pedido
1. Clique em uma **mesa disponível** (verde)
2. Clique em **"Novo Pedido"**
3. Selecione a **categoria** (Bebidas, Petiscos, etc.)
4. Use **+/-** para ajustar quantidade
5. Clique **"Confirmar"**

> A mesa muda para **VERMELHA (Ocupada)** automaticamente

### 3️⃣ Gerenciar Pedido
Na mesa aberta você pode:
- ✅ **Adicionar mais itens**
- 🗑️ **Remover itens** (será implementado)
- 💰 **Ver total** com subtotal + taxa 15%
- 💳 **Selecionar método de pagamento**
- 🏷️ **Aplicar desconto** (opcional)

### 4️⃣ Finalizar Pagamento
1. Escolha o **método de pagamento**:
   - Cartão
   - Dinheiro
   - PIX
   - Cheque

2. Digite o **desconto** (se houver)
3. Clique **"Finalizar Pagamento"**

> A mesa muda para **AZUL (Limpando)** e o pedido é salvo no histórico

### 5️⃣ Liberar Mesa
- Quando terminar de limpar, clique novamente
- Mesa volta para **VERDE (Disponível)**

## 📊 Gerar Relatórios

1. Clique em **"Relatórios"** no header
2. Selecione o **período**:
   - **Diário** - Um dia específico
   - **Semanal** - Uma semana
   - **Mensal** - Um mês completo

3. Escolha a **data**
4. Veja as **métricas**:
   - Total de Pedidos
   - Receita Total
   - Ticket Médio
   - Taxa Cobrada
   - Métodos de Pagamento (com %)
   - Top 5 Itens Mais Vendidos
   - Ocupação por Mesa

5. **Exporte** em TXT

## 🎨 Interface Visual

### Cores de Status das Mesas
- 🟢 **VERDE** = Disponível
- 🔴 **VERMELHO** = Ocupada
- 🟡 **AMARELO** = Reservada (futuro)
- 🔵 **AZUL** = Limpando

### Informações da Mesa
```
┌─────────────┐
│      5      │  ← Número da mesa
│  👥 4       │  ← Capacidade
│ Disponível  │  ← Status
│ R$ 0,00     │  ← Total do pedido (se houver)
└─────────────┘
```

## 💡 Dicas Úteis

### Menu
- **Clique na categoria** do lado esquerdo
- **Quantidade não pode ser 0**
- **Confirmar** só ativa se tiver itens

### Pedidos
- **Taxa é automática** (15%)
- **Pode adicionar itens** a um pedido já aberto
- **Desconto é opcional** no pagamento

### Relatórios
- **Dados são salvos** no localStorage
- **Pode exportar** em qualquer momento
- **Período semanal** começa segunda e termina domingo
- **Período mensal** segue o calendário

## ⌨️ Atalhos (Futuros)

- `Ctrl+N` - Novo pedido
- `Ctrl+R` - Relatórios
- `Ctrl+L` - Logout

## 🆘 Solução de Problemas

### "Dados estão zerados"
- Os dados são salvos no **localStorage** do navegador
- Limpar cache pode apagar histórico
- Use Dev Tools > Application > localStorage

### "Não consigo fazer login"
- Verifique se digitou **admin / 123456**
- Limpe o cache e tente novamente
- Verifique se localStorage está habilitado

### "Taxa não está calculando"
- A taxa de **15%** é automática
- Verifique a fórmula: `subtotal × 0,15`
- O total é: `subtotal + taxa`

## 📞 Suporte

Para mais informações, consulte o **README.md**

---

**Versão:** 1.0.0  
**Última Atualização:** 2024  
**Status:** ✅ Production Ready
