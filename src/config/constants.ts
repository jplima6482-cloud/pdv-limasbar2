// Constantes da aplicação

export const APP_CONFIG = {
  // Mesas
  TOTAL_TABLES: 20,
  TABLE_CAPACITIES: {
    small: 2,
    medium: 4,
    large: 6,
  },

  // Pedidos
  DEFAULT_TAX_RATE: 0.15, // 15%
  DEFAULT_CURRENCY: 'BRL',
  CURRENCY_SYMBOL: 'R$',

  // Sistema
  APP_NAME: 'PDV Limas Bar',
  APP_VERSION: '1.0.0',
  APP_DESCRIPTION: 'Sistema de Gerenciamento de Mesas e Pedidos',

  // Autenticação
  DEFAULT_CREDENTIALS: {
    username: 'admin',
    password: '123456',
  },

  // Temas
  COLORS: {
    primary: '#4F46E5', // Indigo
    secondary: '#A855F7', // Purple
    success: '#22C55E', // Green
    warning: '#EAB308', // Yellow
    error: '#EF4444', // Red
    gray: '#6B7280', // Gray
  },

  // Status
  TABLE_STATUS: {
    AVAILABLE: 'available',
    OCCUPIED: 'occupied',
    RESERVED: 'reserved',
    CLEANING: 'cleaning',
  },

  ORDER_STATUS: {
    PENDING: 'pending',
    IN_PROGRESS: 'in-progress',
    COMPLETED: 'completed',
    CANCELLED: 'cancelled',
  },

  PAYMENT_METHODS: {
    CASH: 'cash',
    CARD: 'card',
    PIX: 'pix',
    CHECK: 'check',
  },

  // Menu
  CATEGORIES: {
    BEVERAGES: 'Bebidas',
    APPETIZERS: 'Petiscos',
    MAIN_COURSES: 'Pratos Principais',
    DESSERTS: 'Sobremesas',
  },

  // Relatórios
  REPORT_PERIODS: {
    DAILY: 'day',
    WEEKLY: 'week',
    MONTHLY: 'month',
  },

  // Armazenamento Local
  STORAGE_KEYS: {
    IS_AUTHENTICATED: 'pdv_authenticated',
    USERNAME: 'pdv_username',
    THEME: 'pdv_theme',
    PREFERENCES: 'pdv_preferences',
  },

  // Timeouts
  TIMEOUTS: {
    SESSION: 30 * 60 * 1000, // 30 minutos
    NOTIFICATION: 3000, // 3 segundos
    MODAL_ANIMATION: 300, // 300ms
  },
};

// Labels para o usuário
export const LABELS = {
  tables: {
    available: 'Disponível',
    occupied: 'Ocupada',
    reserved: 'Reservada',
    cleaning: 'Limpando',
  },
  paymentMethods: {
    cash: 'Dinheiro',
    card: 'Cartão',
    pix: 'PIX',
    check: 'Cheque',
  },
  orderStatus: {
    pending: 'Pendente',
    'in-progress': 'Em Andamento',
    completed: 'Concluído',
    cancelled: 'Cancelado',
  },
  reportPeriods: {
    day: 'Diário',
    week: 'Semanal',
    month: 'Mensal',
  },
};

// Validações
export const VALIDATIONS = {
  MIN_QUANTITY: 1,
  MAX_QUANTITY: 99,
  MIN_DISCOUNT: 0,
  MIN_TABLE_NUMBER: 1,
  MAX_TABLE_NUMBER: 20,
};

// Formato de números
export const NUMBER_FORMAT = {
  locale: 'pt-BR',
  currency: 'BRL',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
};
