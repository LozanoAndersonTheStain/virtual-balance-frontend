<template>
  <div class="min-h-screen bg-linear-to-br from-slate-50 to-blue-50 py-8 px-4">
    <div class="max-w-4xl mx-auto">
      <!-- Header -->
      <div class="mb-8 flex items-center justify-between">
        <div>
          <h1 class="text-4xl font-bold bg-linear-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent mb-2">
            📊 Historial de Transacciones
          </h1>
          <p class="text-gray-600">Todas tus operaciones en un solo lugar</p>
        </div>
        <router-link to="/dashboard" 
                     class="bg-linear-to-r from-blue-500 to-cyan-500 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transition-all">
          ← Dashboard
        </router-link>
      </div>

      <!-- Filtros -->
      <div class="bg-white rounded-2xl shadow-xl p-6 mb-6 border border-blue-100">
        <h2 class="text-lg font-semibold text-gray-800 mb-4 flex items-center space-x-2">
          <span>🔍</span>
          <span>Filtrar Transacciones</span>
        </h2>
        <div class="grid md:grid-cols-3 gap-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Tipo de Operación</label>
            <select v-model="filter.type" 
                    class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all">
              <option value="all">📋 Todas</option>
              <option value="RECHARGE">💰 Recargas</option>
              <option value="PAYMENT">💸 Pagos</option>
            </select>
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Estado</label>
            <select v-model="filter.status" 
                    class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all">
              <option value="all">⚪ Todos</option>
              <option value="COMPLETED">✅ Completado</option>
              <option value="PENDING">⏳ Pendiente</option>
              <option value="FAILED">❌ Fallido</option>
            </select>
          </div>
          <div class="flex items-end">
            <button @click="applyFilters" 
                    class="w-full bg-linear-to-r from-blue-500 to-cyan-500 text-white py-3 rounded-xl font-semibold hover:shadow-lg transition-all">
              Aplicar Filtros
            </button>
          </div>
        </div>
      </div>

      <!-- Lista de Transacciones -->
      <TransactionList 
        :transactions="filteredTransactions"
        :limit="100"
        emptyMessage="No hay transacciones que coincidan con los filtros" />
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import TransactionList from '../components/TransactionList.vue';

// Mock data (en producción vendría de la API)
const allTransactions = ref([
  {
    id: 1,
    type: 'RECHARGE',
    amount: 50000,
    status: 'COMPLETED',
    created_at: '2026-02-20T10:30:00'
  },
  {
    id: 2,
    type: 'PAYMENT',
    amount: 15000,
    status: 'COMPLETED',
    created_at: '2026-02-20T14:15:00'
  },
  {
    id: 3,
    type: 'RECHARGE',
    amount: 100000,
    status: 'PENDING',
    created_at: '2026-02-20T16:00:00'
  }
]);

const filter = ref({
  type: 'all',
  status: 'all'
});

const filteredTransactions = computed(() => {
  return allTransactions.value.filter(tx => {
    if (filter.value.type !== 'all' && tx.type !== filter.value.type) return false;
    if (filter.value.status !== 'all' && tx.status !== filter.value.status) return false;
    return true;
  });
});

const applyFilters = () => {
  // En producción aquí se haría una llamada a la API con los filtros
  console.log('Applying filters:', filter.value);
};
</script>
