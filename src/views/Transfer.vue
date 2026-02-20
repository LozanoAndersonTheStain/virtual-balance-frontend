<template>
  <div class="min-h-screen bg-linear-to-br from-blue-50 via-cyan-50 to-indigo-50 py-8 px-4">
    <div class="max-w-3xl mx-auto">
      <!-- Header -->
      <div class="mb-8 flex items-center justify-between">
        <div>
          <h1 class="text-4xl font-bold text-gray-900 mb-2">💸 Realizar Pago</h1>
          <p class="text-gray-600">Realiza pagos desde tu billetera virtual</p>
        </div>
        <router-link to="/dashboard" 
                     class="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-all shadow-lg">
          ← Volver
        </router-link>
      </div>

      <!-- Saldo Disponible -->
      <div v-if="walletStore.hasWallet" class="bg-linear-to-r from-blue-500 to-cyan-500 rounded-xl shadow-xl p-6 text-white mb-8">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-blue-100 text-sm">Saldo Disponible</p>
            <p class="text-3xl font-bold mt-1">{{ walletStore.formattedBalance }}</p>
          </div>
          <div class="text-4xl">💳</div>
        </div>
      </div>

      <!-- Formulario de Pago -->
      <div class="bg-white rounded-2xl shadow-xl p-8 mb-8">
        <h3 class="text-xl font-bold text-gray-800 mb-6">Datos del Pago</h3>
        
        <form @submit.prevent="handlePayment" class="space-y-6">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Número de Documento</label>
            <input v-model="paymentForm.document" 
                   type="text" 
                   required
                   placeholder="Tu número de documento"
                   class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent">
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Monto a Pagar (COP)</label>
            <div class="relative">
              <span class="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500 font-semibold text-lg">$</span>
              <input v-model.number="paymentForm.amount" 
                     type="number" 
                     min="100"
                     step="100"
                     required
                     :max="walletStore.balance"
                     class="w-full pl-10 pr-4 py-4 text-2xl font-bold border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                     placeholder="0">
            </div>
            <p class="text-sm text-gray-500 mt-2">
              Máximo disponible: {{ walletStore.formattedBalance }}
            </p>
          </div>

          <!-- Quick Amount Buttons -->
          <div class="grid grid-cols-4 gap-3">
            <button type="button" 
                    @click="paymentForm.amount = 5000"
                    class="bg-red-50 hover:bg-red-100 text-red-600 py-3 rounded-lg font-semibold transition-all">
              $5K
            </button>
            <button type="button" 
                    @click="paymentForm.amount = 10000"
                    class="bg-red-50 hover:bg-red-100 text-red-600 py-3 rounded-lg font-semibold transition-all">
              $10K
            </button>
            <button type="button" 
                    @click="paymentForm.amount = 25000"
                    class="bg-red-50 hover:bg-red-100 text-red-600 py-3 rounded-lg font-semibold transition-all">
              $25K
            </button>
            <button type="button" 
                    @click="paymentForm.amount = 50000"
                    class="bg-red-50 hover:bg-red-100 text-red-600 py-3 rounded-lg font-semibold transition-all">
              $50K
            </button>
          </div>

          <!-- Resumen -->
          <div v-if="paymentForm.amount > 0" class="bg-linear-to-r from-red-50 to-rose-50 rounded-lg p-6 border border-red-200">
            <h4 class="font-semibold text-gray-800 mb-3">Resumen del Pago</h4>
            <div class="space-y-2">
              <div class="flex justify-between text-sm">
                <span class="text-gray-600">Monto a pagar:</span>
                <span class="font-bold text-red-600">{{ formatCurrency(paymentForm.amount) }}</span>
              </div>
              <div class="flex justify-between text-sm">
                <span class="text-gray-600">Saldo actual:</span>
                <span>{{ walletStore.formattedBalance }}</span>
              </div>
              <div class="border-t pt-2 flex justify-between">
                <span class="font-semibold text-gray-800">Saldo restante:</span>
                <span class="font-bold text-xl" :class="newBalance < 0 ? 'text-red-600' : 'text-green-600'">
                  {{ formatCurrency(newBalance) }}
                </span>
              </div>
            </div>
          </div>

          <!-- Alertas -->
          <div v-if="paymentForm.amount > walletStore.balance" 
               class="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg flex items-center space-x-2">
            <span class="text-xl">⚠️</span>
            <span>Saldo insuficiente para realizar este pago</span>
          </div>

          <div v-if="error" 
               class="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
            {{ error }}
          </div>

          <div class="flex space-x-4">
            <router-link to="/dashboard" 
                        class="flex-1 bg-gray-200 text-gray-700 py-4 rounded-lg font-semibold hover:bg-gray-300 transition-all text-center">
              Cancelar
            </router-link>
            <button type="submit" 
                    :disabled="loading || paymentForm.amount > walletStore.balance || paymentForm.amount <= 0"
                    class="flex-1 bg-linear-to-r from-red-500 to-rose-500 text-white py-4 rounded-lg font-semibold text-lg hover:from-red-600 hover:to-rose-600 transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed">
              {{ loading ? '🔄 Procesando...' : '💸 Pagar Ahora' }}
            </button>
          </div>
        </form>
      </div>

      <!-- Success Modal -->
      <div v-if="showSuccessModal" class="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
        <div class="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full animate-slide-in">
          <div class="text-center">
            <div class="text-6xl mb-4">✅</div>
            <h3 class="text-2xl font-bold text-gray-800 mb-3">¡Pago Exitoso!</h3>
            <p class="text-gray-600 mb-6">Tu pago se ha procesado correctamente.</p>
            
            <div class="bg-blue-50 rounded-lg p-6 mb-6 text-left">
              <div class="space-y-3">
                <div class="flex justify-between">
                  <span class="text-gray-600">Monto pagado:</span>
                  <span class="font-bold text-red-600">{{ formatCurrency(paymentData?.amount) }}</span>
                </div>
                <div class="flex justify-between">
                  <span class="text-gray-600">Nuevo saldo:</span>
                  <span class="font-bold text-blue-600">{{ formatCurrency(paymentData?.new_balance) }}</span>
                </div>
              </div>
            </div>

            <div class="space-y-3">
              <router-link to="/dashboard" 
                          class="block w-full bg-linear-to-r from-blue-500 to-cyan-500 text-white py-3 rounded-lg font-semibold hover:from-blue-600 hover:to-cyan-600 transition-all">
                🏠 Volver al Dashboard
              </router-link>
              <router-link to="/transactions" 
                          class="block w-full bg-gray-200 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-300 transition-all">
                📊 Ver Historial
              </router-link>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useWalletStore } from '../store/wallet';

const walletStore = useWalletStore();

const paymentForm = ref({
  document: walletStore.user?.document || '',
  amount: 0
});

const loading = ref(false);
const error = ref('');
const showSuccessModal = ref(false);
const paymentData = ref(null);

const newBalance = computed(() => walletStore.balance - paymentForm.value.amount);

const formatCurrency = (amount) => {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    minimumFractionDigits: 0
  }).format(amount || 0);
};

const handlePayment = async () => {
  if (paymentForm.value.amount > walletStore.balance) {
    error.value = 'Saldo insuficiente';
    return;
  }

  if (!confirm(`¿Confirmas el pago de ${formatCurrency(paymentForm.value.amount)}?`)) {
    return;
  }

  loading.value = true;
  error.value = '';

  try {
    const response = await walletStore.makePayment(paymentForm.value);
    if (response.success) {
      paymentData.value = response.data;
      showSuccessModal.value = true;
      
      // Reset form
      paymentForm.value.amount = 0;
    }
  } catch (err) {
    error.value = err.response?.data?.message || 'Error al procesar el pago';
  } finally {
    loading.value = false;
  }
};
</script>
