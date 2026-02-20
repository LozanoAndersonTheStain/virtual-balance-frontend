<template>
  <div class="min-h-screen bg-linear-to-br from-blue-50 via-cyan-50 to-indigo-50 py-8 px-4">
    <div class="max-w-3xl mx-auto">
      <!-- Header -->
      <div class="mb-8 flex items-center justify-between">
        <div>
          <h1 class="text-4xl font-bold text-gray-900 mb-2">✅ Confirmar Recarga</h1>
          <p class="text-gray-600">Valida tu transacción pendiente</p>
        </div>
        <router-link to="/dashboard" 
                     class="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-all shadow-lg">
          ← Volver
        </router-link>
      </div>

      <!-- Info Alert -->
      <div class="bg-purple-50 border border-purple-200 rounded-xl p-6 mb-8">
        <div class="flex items-start space-x-3">
          <div class="text-purple-600 text-2xl">ℹ️</div>
          <div>
            <h3 class="font-semibold text-purple-900 mb-1">¿Cómo confirmar tu recarga?</h3>
            <p class="text-purple-700 text-sm">
              Ingresa el token de confirmación que recibiste al iniciar la recarga. Este código valida tu transacción y acredita el dinero en tu billetera.
            </p>
          </div>
        </div>
      </div>

      <!-- Confirmation Form -->
      <div class="bg-white rounded-2xl shadow-xl p-8">
        <h3 class="text-xl font-bold text-gray-800 mb-6">Datos de Confirmación</h3>
        
        <form @submit.prevent="handleConfirm" class="space-y-6">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Número de Documento</label>
            <input v-model="confirmForm.document" 
                   type="text" 
                   required
                   placeholder="Tu número de documento"
                   class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent">
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Token de Confirmación</label>
            <input v-model="confirmForm.token" 
                   type="text" 
                   required
                   placeholder="Ingresa el token de confirmación"
                   class="w-full px-4 py-3 font-mono text-lg border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent">
            <p class="text-xs text-gray-500 mt-1">El token fue enviado al procesar la recarga</p>
          </div>

          <div v-if="error" class="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
            {{ error }}
          </div>

          <button type="submit" 
                  :disabled="loading"
                  class="w-full bg-linear-to-r from-purple-500 to-indigo-500 text-white py-4 rounded-lg font-semibold text-lg hover:from-purple-600 hover:to-indigo-600 transition-all shadow-lg disabled:opacity-50">
            {{ loading ? '🔄 Confirmando...' : '✅ Confirmar Recarga' }}
          </button>
        </form>
      </div>

      <!-- Success Message -->
      <div v-if="showSuccess" class="mt-8 bg-linear-to-r from-green-50 to-emerald-50 border-2 border-green-200 rounded-2xl px-8 shadow-xl animate-slide-in">
        <div class="text-center">
          <div class="text-6xl mb-4">🎉</div>
          <h3 class="text-2xl font-bold text-gray-800 mb-3">¡Recarga Confirmada!</h3>
          <p class="text-gray-600 mb-6">El saldo ha sido acreditado exitosamente a tu billetera.</p>
          
          <div v-if="confirmationData" class="bg-white rounded-lg p-6 mb-6">
            <div class="grid grid-cols-2 gap-4">
              <div class="text-left">
                <p class="text-xs text-gray-500">Monto Recargado</p>
                <p class="text-xl font-bold text-green-600">{{ formatCurrency(confirmationData.amount) }}</p>
              </div>
              <div class="text-left">
                <p class="text-xs text-gray-500">Nuevo Saldo</p>
                <p class="text-xl font-bold text-blue-600">{{ formatCurrency(confirmationData.new_balance) }}</p>
              </div>
            </div>
          </div>

          <div class="space-y-3">
            <router-link to="/dashboard" 
                        class="block w-full bg-linear-to-r from-blue-500 to-cyan-500 text-white py-3 rounded-lg font-semibold hover:from-blue-600 hover:to-cyan-600 transition-all">
              🏠 Volver al Dashboard
            </router-link>
            <router-link to="/balance" 
                        class="block w-full bg-gray-200 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-300 transition-all">
              📊 Ver Saldo Actualizado
            </router-link>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useWalletStore } from '../store/wallet';

const walletStore = useWalletStore();

const confirmForm = ref({
  document: walletStore.user?.document || '',
  token: ''
});

const loading = ref(false);
const error = ref('');
const showSuccess = ref(false);
const confirmationData = ref(null);

const formatCurrency = (amount) => {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    minimumFractionDigits: 0
  }).format(amount || 0);
};

const handleConfirm = async () => {
  loading.value = true;
  error.value = '';
  showSuccess.value = false;

  try {
    const response = await walletStore.confirmTransaction({
      document: confirmForm.value.document,
      confirmation_token: confirmForm.value.token
    });

    if (response.success) {
      confirmationData.value = response.data;
      showSuccess.value = true;
      
      // Actualizar el saldo
      await walletStore.refreshBalance(confirmForm.value.document);
      
      // Reset form
      confirmForm.value.token = '';
    }
  } catch (err) {
    error.value = err.response?.data?.message || 'Error al confirmar la recarga';
  } finally {
    loading.value = false;
  }
};
</script>
