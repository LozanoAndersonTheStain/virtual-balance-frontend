<template>
  <div class="min-h-screen bg-linear-to-br from-blue-50 via-cyan-50 to-indigo-50 py-8 px-4">
    <div class="max-w-3xl mx-auto">
      <!-- Header -->
      <div class="mb-8 flex items-center justify-between">
        <div>
          <h1 class="text-4xl font-bold text-gray-900 mb-2">💰 Recargar Saldo</h1>
          <p class="text-gray-600">Añade fondos a tu billetera virtual</p>
        </div>
        <router-link to="/dashboard" 
                     class="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-all shadow-lg">
          ← Volver
        </router-link>
      </div>

      <!-- Current Balance -->
      <div v-if="walletStore.hasWallet" class="bg-linear-to-r from-blue-500 to-cyan-500 rounded-xl shadow-xl p-6 text-white mb-8">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-blue-100 text-sm">Saldo Actual</p>
            <p class="text-3xl font-bold mt-1">{{ walletStore.formattedBalance }}</p>
          </div>
          <div class="text-4xl">💳</div>
        </div>
      </div>

      <!-- Recharge Form -->
      <div class="bg-white rounded-2xl shadow-xl p-8">
        <h3 class="text-xl font-bold text-gray-800 mb-6">Iniciar Recarga</h3>
        
        <form @submit.prevent="handleRecharge" class="space-y-6">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Número de Documento</label>
            <input v-model="rechargeForm.document" 
                   type="text" 
                   required
                   placeholder="Tu número de documento"
                   class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Monto a Recargar (COP)</label>
            <div class="relative">
              <span class="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500 font-semibold text-lg">$</span>
              <input v-model.number="rechargeForm.amount" 
                     type="number" 
                     min="1000"
                     step="1000"
                     required
                     class="w-full pl-10 pr-4 py-4 text-2xl font-bold border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                     placeholder="0">
            </div>
            <p class="text-sm text-gray-500 mt-2">Mínimo: $1,000 COP</p>
          </div>

          <!-- Quick Amount Buttons -->
          <div class="grid grid-cols-4 gap-3">
            <button type="button" 
                    @click="rechargeForm.amount = 10000"
                    class="bg-blue-50 hover:bg-blue-100 text-blue-600 py-3 rounded-lg font-semibold transition-all">
              $10K
            </button>
            <button type="button" 
                    @click="rechargeForm.amount = 50000"
                    class="bg-blue-50 hover:bg-blue-100 text-blue-600 py-3 rounded-lg font-semibold transition-all">
              $50K
            </button>
            <button type="button" 
                    @click="rechargeForm.amount = 100000"
                    class="bg-blue-50 hover:bg-blue-100 text-blue-600 py-3 rounded-lg font-semibold transition-all">
              $100K
            </button>
            <button type="button" 
                    @click="rechargeForm.amount = 500000"
                    class="bg-blue-50 hover:bg-blue-100 text-blue-600 py-3 rounded-lg font-semibold transition-all">
              $500K
            </button>
          </div>

          <!-- Summary -->
          <div v-if="rechargeForm.amount > 0" class="bg-linear-to-r from-green-50 to-emerald-50 rounded-lg p-6 border border-green-200">
            <h4 class="font-semibold text-gray-800 mb-3">Resumen de la Recarga</h4>
            <div class="space-y-2">
              <div class="flex justify-between text-sm">
                <span class="text-gray-600">Monto a recargar:</span>
                <span class="font-bold text-green-600">{{ formatCurrency(rechargeForm.amount) }}</span>
              </div>
              <div v-if="walletStore.balance" class="flex justify-between text-sm">
                <span class="text-gray-600">Saldo actual:</span>
                <span>{{ walletStore.formattedBalance }}</span>
              </div>
              <div class="border-t pt-2 flex justify-between">
                <span class="font-semibold text-gray-800">Nuevo saldo:</span>
                <span class="font-bold text-2xl text-green-600">
                  {{ formatCurrency((walletStore.balance || 0) + rechargeForm.amount) }}
                </span>
              </div>
            </div>
          </div>

          <div v-if="error" class="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
            {{ error }}
          </div>

          <button type="submit" 
                  :disabled="loading || rechargeForm.amount < 1000"
                  class="w-full bg-linear-to-r from-green-500 to-emerald-500 text-white py-4 rounded-lg font-semibold text-lg hover:from-green-600 hover:to-emerald-600 transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed">
            {{ loading ? '🔄 Procesando...' : '💰 Iniciar Recarga' }}
          </button>
        </form>
      </div>

      <!-- Success Modal -->
      <div v-if="showSuccessModal" class="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
        <div class="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full animate-slide-in">
          <div class="text-center">
            <div class="text-6xl mb-4">✅</div>
            <h3 class="text-2xl font-bold text-gray-800 mb-3">¡Recarga Iniciada!</h3>
            <p class="text-gray-600 mb-6">Tu solicitud de recarga ha sido procesada correctamente.</p>
            
            <div class="bg-blue-50 rounded-lg p-6 mb-6 text-left">
              <p class="text-sm text-gray-600 mb-2">Token de Confirmación:</p>
              <div class="flex items-center justify-between bg-white rounded-lg p-3 border-2 border-blue-200">
                <p class="font-mono font-bold text-blue-600 text-lg">{{ confirmationToken }}</p>
                <button @click="copyToken" 
                        class="text-blue-600 hover:text-blue-700">
                  📋
                </button>
              </div>
              <p class="text-xs text-gray-500 mt-2">Guarda este token para confirmar tu recarga</p>
            </div>

            <div class="space-y-3">
              <router-link to="/confirm" 
                          class="block w-full bg-linear-to-r from-blue-500 to-cyan-500 text-white py-3 rounded-lg font-semibold hover:from-blue-600 hover:to-cyan-600 transition-all">
                ➡️ Ir a Confirmar Recarga
              </router-link>
              <button @click="closeModal" 
                      class="block w-full bg-gray-200 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-300 transition-all">
                Cerrar
              </button>
            </div>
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

const rechargeForm = ref({
  document: walletStore.user?.document || '',
  amount: 0
});

const loading = ref(false);
const error = ref('');
const showSuccessModal = ref(false);
const confirmationToken = ref('');

const formatCurrency = (amount) => {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    minimumFractionDigits: 0
  }).format(amount || 0);
};

const handleRecharge = async () => {
  loading.value = true;
  error.value = '';

  try {
    const response = await walletStore.rechargeWallet(rechargeForm.value);
    if (response.success) {
      confirmationToken.value = response.data.confirmation_token;
      showSuccessModal.value = true;
      
      // Reset form
      rechargeForm.value.amount = 0;
    }
  } catch (err) {
    error.value = err.response?.data?.message || 'Error al procesar la recarga';
  } finally {
    loading.value = false;
  }
};

const copyToken = () => {
  navigator.clipboard.writeText(confirmationToken.value);
  alert('✅ Token copiado al portapapeles');
};

const closeModal = () => {
  showSuccessModal.value = false;
  confirmationToken.value = '';
};
</script>
