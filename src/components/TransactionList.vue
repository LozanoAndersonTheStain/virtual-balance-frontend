<template>
  <div class="bg-white rounded-2xl shadow-xl p-6 border border-blue-100">
    <h3 class="text-xl font-bold text-gray-800 mb-4 flex items-center">
      <svg class="w-6 h-6 mr-2 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
              d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
      </svg>
      Historial de Transacciones
    </h3>

    <!-- Estado vacío -->
    <div v-if="!transactions || transactions.length === 0" 
         class="text-center py-12">
      <svg class="w-16 h-16 mx-auto text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
              d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
      <p class="text-gray-500">{{ emptyMessage }}</p>
    </div>

    <!-- Lista de transacciones -->
    <div v-else class="space-y-3">
      <div v-for="(transaction, index) in displayedTransactions" 
           :key="transaction.id || index"
           class="flex items-center justify-between p-4 border border-gray-200 rounded-xl hover:border-blue-300 hover:bg-blue-50/50 transition-all">
        
        <!-- Icono y detalles -->
        <div class="flex items-center space-x-4">
          <div :class="getIconClass(transaction.type)">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path v-if="transaction.type === 'RECHARGE'" 
                    stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                    d="M12 4v16m8-8H4" />
              <path v-else 
                    stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                    d="M20 12H4" />
            </svg>
          </div>
          
          <div>
            <p class="font-semibold text-gray-800">{{ getTransactionLabel(transaction.type) }}</p>
            <p class="text-sm text-gray-500">{{ formatDate(transaction.created_at) }}</p>
          </div>
        </div>

        <!-- Monto y estado -->
        <div class="text-right">
          <p :class="['font-bold text-lg', getAmountClass(transaction.type)]">
            {{ formatAmount(transaction.amount, transaction.type) }}
          </p>
          <span :class="getStatusBadgeClass(transaction.status)">
            {{ getStatusLabel(transaction.status) }}
          </span>
        </div>
      </div>

      <!-- Botón ver más -->
      <button v-if="showViewMore" 
              @click="handleViewMore"
              class="w-full py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-xl hover:shadow-lg transition-all font-semibold">
        Ver más transacciones
      </button>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';

const props = defineProps({
  transactions: {
    type: Array,
    default: () => []
  },
  limit: {
    type: Number,
    default: 5
  },
  emptyMessage: {
    type: String,
    default: 'No hay transacciones registradas'
  }
});

const emit = defineEmits(['viewMore']);

const displayedTransactions = computed(() => {
  return props.transactions.slice(0, props.limit);
});

const showViewMore = computed(() => {
  return props.transactions.length > props.limit;
});

const getIconClass = (type) => {
  const baseClass = 'p-2 rounded-full';
  return type === 'RECHARGE' 
    ? `${baseClass} bg-green-100 text-green-600`
    : `${baseClass} bg-red-100 text-red-600`;
};

const getAmountClass = (type) => {
  return type === 'RECHARGE' ? 'text-green-600' : 'text-red-600';
};

const getStatusBadgeClass = (status) => {
  const baseClass = 'px-2 py-1 text-xs font-semibold rounded-full';
  
  switch (status) {
    case 'COMPLETED':
      return `${baseClass} bg-green-100 text-green-700`;
    case 'PENDING':
      return `${baseClass} bg-yellow-100 text-yellow-700`;
    case 'FAILED':
      return `${baseClass} bg-red-100 text-red-700`;
    default:
      return `${baseClass} bg-gray-100 text-gray-700`;
  }
};

const getTransactionLabel = (type) => {
  return type === 'RECHARGE' ? 'Recarga' : 'Pago';
};

const getStatusLabel = (status) => {
  const labels = {
    'COMPLETED': 'Completado',
    'PENDING': 'Pendiente',
    'FAILED': 'Fallido'
  };
  return labels[status] || status;
};

const formatAmount = (amount, type) => {
  const formatted = new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    minimumFractionDigits: 0
  }).format(amount);
  
  return type === 'RECHARGE' ? `+${formatted}` : `-${formatted}`;
};

const formatDate = (dateString) => {
  if (!dateString) return '';
  const date = new Date(dateString);
  return date.toLocaleString('es-CO', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
};

const handleViewMore = () => {
  emit('viewMore');
};
</script>
