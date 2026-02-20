<template>
  <div class="min-h-screen bg-linear-to-br from-blue-50 via-cyan-50 to-indigo-50 py-8 px-4">
    <div class="max-w-6xl mx-auto">
      <!-- Header con Bienvenida -->
      <div class="mb-8 text-center">
        <h1 class="text-4xl font-extrabold text-gray-900 mb-2">
          ¡Hola, {{ walletStore.user?.name || 'Usuario' }}! 👋
        </h1>
        <p class="text-gray-600">Gestiona tu billetera virtual de forma fácil y segura</p>
      </div>

      <!-- Balance Card (Principal) -->
      <div class="mb-8">
        <div class="bg-linear-to-br from-blue-500 via-cyan-500 to-indigo-500 rounded-2xl shadow-2xl p-8 text-white">
          <div class="flex items-center justify-between mb-6">
            <div>
              <p class="text-blue-100 text-sm font-medium uppercase tracking-wide">Saldo Disponible</p>
              <h2 class="text-5xl font-bold mt-2">{{ walletStore.formattedBalance }}</h2>
            </div>
            <button @click="refreshBalance" 
                    :disabled="walletStore.loading"
                    class="bg-white/20 hover:bg-white/30 text-white px-6 py-3 rounded-xl font-semibold transition-all backdrop-blur-sm disabled:opacity-50">
              <span v-if="!walletStore.loading">🔄 Actualizar</span>
              <span v-else>⏳ Actualizando...</span>
            </button>
          </div>
          
          <div class="grid grid-cols-2 gap-6 border-t border-white/20 pt-6">
            <div>
              <p class="text-blue-100 text-xs">ID de Billetera</p>
              <p class="font-mono text-sm mt-1">{{ walletStore.wallet?.wallet_id || 'N/A' }}</p>
            </div>
            <div>
              <p class="text-blue-100 text-xs">Documento</p>
              <p class="font-mono text-sm mt-1">{{ walletStore.user?.document || 'N/A' }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Menu de Acciones -->
      <div class="mb-8">
        <h3 class="text-2xl font-bold text-gray-800 mb-6">Acciones Rápidas</h3>
        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          <!-- Consultar Saldo -->
          <router-link to="/balance" 
                       class="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all p-6 group border-2 border-transparent hover:border-blue-500">
            <div class="flex items-center space-x-4">
              <div class="bg-blue-100 text-blue-600 p-4 rounded-xl group-hover:bg-blue-500 group-hover:text-white transition-all">
                <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z"></path>
                </svg>
              </div>
              <div class="flex-1">
                <h4 class="font-bold text-gray-800 group-hover:text-blue-600 transition-colors">Consultar Saldo</h4>
                <p class="text-sm text-gray-500">Ver detalles de tu cuenta</p>
              </div>
            </div>
          </router-link>

          <!-- Recargar Saldo -->
          <router-link to="/recharge" 
                       class="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all p-6 group border-2 border-transparent hover:border-green-500">
            <div class="flex items-center space-x-4">
              <div class="bg-green-100 text-green-600 p-4 rounded-xl group-hover:bg-green-500 group-hover:text-white transition-all">
                <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path>
                </svg>
              </div>
              <div class="flex-1">
                <h4 class="font-bold text-gray-800 group-hover:text-green-600 transition-colors">Recargar Saldo</h4>
                <p class="text-sm text-gray-500">Añade dinero a tu billetera</p>
              </div>
            </div>
          </router-link>

          <!-- Confirmar Recarga -->
          <router-link to="/confirm" 
                       class="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all p-6 group border-2 border-transparent hover:border-purple-500">
            <div class="flex items-center space-x-4">
              <div class="bg-purple-100 text-purple-600 p-4 rounded-xl group-hover:bg-purple-500 group-hover:text-white transition-all">
                <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
              </div>
              <div class="flex-1">
                <h4 class="font-bold text-gray-800 group-hover:text-purple-600 transition-colors">Confirmar Recarga</h4>
                <p class="text-sm text-gray-500">Valida tu transacción</p>
              </div>
            </div>
          </router-link>

          <!-- Realizar Pago -->
          <router-link to="/payment" 
                       class="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all p-6 group border-2 border-transparent hover:border-red-500">
            <div class="flex items-center space-x-4">
              <div class="bg-red-100 text-red-600 p-4 rounded-xl group-hover:bg-red-500 group-hover:text-white transition-all">
                <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z"></path>
                </svg>
              </div>
              <div class="flex-1">
                <h4 class="font-bold text-gray-800 group-hover:text-red-600 transition-colors">Realizar Pago</h4>
                <p class="text-sm text-gray-500">Envía dinero fácilmente</p>
              </div>
            </div>
          </router-link>

          <!-- Historial -->
          <router-link to="/transactions" 
                       class="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all p-6 group border-2 border-transparent hover:border-cyan-500">
            <div class="flex items-center space-x-4">
              <div class="bg-cyan-100 text-cyan-600 p-4 rounded-xl group-hover:bg-cyan-500 group-hover:text-white transition-all">
                <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"></path>
                </svg>
              </div>
              <div class="flex-1">
                <h4 class="font-bold text-gray-800 group-hover:text-cyan-600 transition-colors">Historial</h4>
                <p class="text-sm text-gray-500">Ver todas tus transacciones</p>
              </div>
            </div>
          </router-link>

          <!-- Notificaciones -->
          <router-link to="/notifications" 
                       class="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all p-6 group border-2 border-transparent hover:border-orange-500">
            <div class="flex items-center space-x-4">
              <div class="bg-orange-100 text-orange-600 p-4 rounded-xl group-hover:bg-orange-500 group-hover:text-white transition-all">
                <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"></path>
                </svg>
              </div>
              <div class="flex-1">
                <h4 class="font-bold text-gray-800 group-hover:text-orange-600 transition-colors">Notificaciones</h4>
                <p class="text-sm text-gray-500">Alertas de pagos</p>
              </div>
            </div>
          </router-link>

        </div>
      </div>

      <!-- Estadísticas Rápidas -->
      <div class="grid md:grid-cols-3 gap-6">
        <div class="bg-white rounded-xl shadow-lg p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-gray-500 text-sm">Total Recargado</p>
              <p class="text-2xl font-bold text-green-600">$0</p>
            </div>
            <div class="bg-green-100 text-green-600 p-3 rounded-lg">
              <span class="text-2xl">💵</span>
            </div>
          </div>
        </div>

        <div class="bg-white rounded-xl shadow-lg p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-gray-500 text-sm">Total Gastado</p>
              <p class="text-2xl font-bold text-red-600">$0</p>
            </div>
            <div class="bg-red-100 text-red-600 p-3 rounded-lg">
              <span class="text-2xl">💸</span>
            </div>
          </div>
        </div>

        <div class="bg-white rounded-xl shadow-lg p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-gray-500 text-sm">Transacciones</p>
              <p class="text-2xl font-bold text-blue-600">{{ walletStore.transactions?.length || 0 }}</p>
            </div>
            <div class="bg-blue-100 text-blue-600 p-3 rounded-lg">
              <span class="text-2xl">📊</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { useWalletStore } from '../store/wallet';

const router = useRouter();
const walletStore = useWalletStore();

const refreshBalance = async () => {
  if (walletStore.user?.document) {
    await walletStore.refreshBalance(walletStore.user.document);
  }
};

onMounted(() => {
  // Si no hay usuario, redirigir al login
  if (!walletStore.hasUser) {
    router.push('/');
  }
});
</script>
