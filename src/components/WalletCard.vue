<template>
  <div class="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
    <div class="flex items-center justify-between mb-4">
      <div class="flex items-center space-x-3">
        <div class="bg-linear-to-br from-purple-500 to-indigo-600 text-white p-3 rounded-lg">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                  d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
          </svg>
        </div>
        <div>
          <h3 class="text-lg font-semibold text-gray-800">{{ walletTitle }}</h3>
          <p class="text-sm text-gray-500">{{ userName || 'Sin usuario' }}</p>
        </div>
      </div>
      <button v-if="refreshable" @click="handleRefresh" 
              :disabled="loading"
              class="text-gray-400 hover:text-indigo-600 transition-colors disabled:opacity-50">
        <svg class="w-5 h-5" :class="{ 'animate-spin': loading }" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
        </svg>
      </button>
    </div>

    <div class="space-y-3">
      <div>
        <p class="text-sm text-gray-500 mb-1">Saldo Disponible</p>
        <p class="text-3xl font-bold text-gray-800">
          {{ formattedBalance }}
        </p>
      </div>

      <div class="flex items-center space-x-2 text-sm">
        <span class="px-2 py-1 bg-green-100 text-green-700 rounded-full">
          ●  Activa
        </span>
        <span class="text-gray-400">|</span>
        <span class="text-gray-600">{{ walletId }}</span>
      </div>

      <div v-if="lastUpdate" class="text-xs text-gray-400 flex items-center space-x-1">
        <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <span>Actualizado: {{ lastUpdate }}</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';

const props = defineProps({
  balance: {
    type: Number,
    default: 0
  },
  userName: {
    type: String,
    default: ''
  },
  walletId: {
    type: String,
    default: 'No asignada'
  },
  walletTitle: {
    type: String,
    default: 'Billetera Virtual'
  },
  lastUpdate: {
    type: String,
    default: ''
  },
  refreshable: {
    type: Boolean,
    default: true
  },
  loading: {
    type: Boolean,
    default: false
  }
});

const emit = defineEmits(['refresh']);

const formattedBalance = computed(() => {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    minimumFractionDigits: 0
  }).format(props.balance);
});

const handleRefresh = () => {
  emit('refresh');
};
</script>
