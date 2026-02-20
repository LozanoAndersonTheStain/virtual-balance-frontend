<template>
  <div class="min-h-screen bg-linear-to-br from-blue-50 via-cyan-50 to-indigo-50 py-8 px-4">
    <div class="max-w-3xl mx-auto">
      <!-- Header -->
      <div class="mb-8 flex items-center justify-between">
        <div>
          <h1 class="text-4xl font-bold text-gray-900 mb-2">💳 Consultar Saldo</h1>
          <p class="text-gray-600">Verifica el saldo de tu billetera virtual</p>
        </div>
        <router-link to="/dashboard" 
                     class="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-all shadow-lg">
          ← Volver
        </router-link>
      </div>

      <!-- Search Form -->
      <div class="bg-white rounded-2xl shadow-xl p-8 mb-8">
        <h3 class="text-xl font-bold text-gray-800 mb-6">Buscar por Documento</h3>
        <form @submit.prevent="handleCheckBalance" class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Número de Documento</label>
            <input v-model="searchDocument" 
                   type="text" 
                   required
                   placeholder="Ingresa tu número de documento"
                   class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
          </div>

          <div v-if="error" class="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
            {{ error }}
          </div>

          <button type="submit" 
                  :disabled="loading"
                  class="w-full bg-linear-to-r from-blue-500 to-cyan-500 text-white py-3 rounded-lg font-semibold hover:from-blue-600 hover:to-cyan-600 transition-all shadow-lg disabled:opacity-50">
            {{ loading ? '🔄 Consultando...' : '🔍 Consultar Saldo' }}
          </button>
        </form>
      </div>

      <!-- Balance Display -->
      <div v-if="balanceData" class="animate-slide-in">
        <!-- Main Balance Card -->
        <div class="bg-linear-to-br from-blue-500 via-cyan-500 to-indigo-500 rounded-2xl shadow-2xl p-8 text-white mb-6">
          <div class="text-center mb-8">
            <p class="text-blue-100 text-sm font-medium uppercase tracking-wide">Saldo Disponible</p>
            <h2 class="text-6xl font-bold mt-3">{{ formatCurrency(balanceData.balance) }}</h2>
          </div>
          
          <div class="grid grid-cols-2 gap-6 border-t border-white/20 pt-6">
            <div>
              <p class="text-blue-100 text-xs uppercase tracking-wide">Propietario</p>
              <p class="text-lg font-semibold mt-1">{{ balanceData.user?.name }}</p>
            </div>
            <div>
              <p class="text-blue-100 text-xs uppercase tracking-wide">Documento</p>
              <p class="text-lg font-mono mt-1">{{ balanceData.user?.document }}</p>
            </div>
            <div>
              <p class="text-blue-100 text-xs uppercase tracking-wide">Email</p>
              <p class="text-sm mt-1">{{ balanceData.user?.email }}</p>
            </div>
            <div>
              <p class="text-blue-100 text-xs uppercase tracking-wide">Teléfono</p>
              <p class="text-sm mt-1">{{ balanceData.user?.phone }}</p>
            </div>
          </div>
        </div>

        <!-- Wallet Info -->
        <div class="bg-white rounded-xl shadow-lg p-6 mb-6">
          <h3 class="text-lg font-bold text-gray-800 mb-4">Información de la Billetera</h3>
          <div class="grid md:grid-cols-2 gap-4">
            <div class="flex items-center space-x-3">
              <div class="bg-blue-100 text-blue-600 p-3 rounded-lg">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"></path>
                </svg>
              </div>
              <div>
                <p class="text-gray-500 text-xs">ID de Billetera</p>
                <p class="font-mono text-sm font-semibold">{{ balanceData.wallet?.wallet_id }}</p>
              </div>
            </div>
            <div class="flex items-center space-x-3">
              <div class="bg-green-100 text-green-600 p-3 rounded-lg">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
              </div>
              <div>
                <p class="text-gray-500 text-xs">Estado</p>
                <p class="text-sm font-semibold text-green-600">Activa</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Quick Actions -->
        <div class="grid md:grid-cols-2 gap-4">
          <router-link to="/recharge" 
                       class="bg-linear-to-r from-green-500 to-emerald-500 text-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all text-center">
            <span class="text-3xl mb-2 block">💰</span>
            <span class="font-semibold">Recargar Saldo</span>
          </router-link>
          <router-link to="/payment" 
                       class="bg-linear-to-r from-red-500 to-rose-500 text-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all text-center">
            <span class="text-3xl mb-2 block">💸</span>
            <span class="font-semibold">Realizar Pago</span>
          </router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useWalletStore } from '../store/wallet';
import api from '../services/api';

const walletStore = useWalletStore();
const searchDocument = ref('');
const balanceData = ref(null);
const loading = ref(false);
const error = ref('');

const formatCurrency = (amount) => {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    minimumFractionDigits: 0
  }).format(amount || 0);
};

const handleCheckBalance = async () => {
  loading.value = true;
  error.value = '';
  balanceData.value = null;

  try {
    const response = await api.getBalance(searchDocument.value);
    balanceData.value = response.data;
  } catch (err) {
    error.value = err.response?.data?.message || 'Error al consultar el saldo';
  } finally {
    loading.value = false;
  }
};
</script>
