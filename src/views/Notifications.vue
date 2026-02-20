<template>
  <div class="min-h-screen bg-linear-to-br from-blue-50 via-cyan-50 to-indigo-50 py-8 px-4">
    <div class="max-w-3xl mx-auto">
      <!-- Header -->
      <div class="mb-8 flex items-center justify-between">
        <div>
          <h1 class="text-4xl font-bold text-gray-900 mb-2">🔔 Notificaciones de Pago</h1>
          <p class="text-gray-600">Simula webhooks de pasarelas de pago</p>
        </div>
        <router-link to="/dashboard" 
                     class="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-all shadow-lg">
          ← Volver
        </router-link>
      </div>

      <!-- Info Alert -->
      <div class="bg-orange-50 border border-orange-200 rounded-xl p-6 mb-8">
        <div class="flex items-start space-x-3">
          <div class="text-orange-600 text-2xl">⚠️</div>
          <div>
            <h3 class="font-semibold text-orange-900 mb-1">Simulación de Pasarela de Pago</h3>
            <p class="text-orange-700 text-sm">
              Este endpoint simula las notificaciones que enviaría una pasarela de pago real (como PayU, Mercado Pago, etc.) 
              cuando se completa una transacción.
            </p>
          </div>
        </div>
      </div>

      <!-- Notification Form -->
      <div class="bg-white rounded-2xl shadow-xl p-8 mb-8">
        <h3 class="text-xl font-bold text-gray-800 mb-6">Enviar Notificación de Pago</h3>
        
        <form @submit.prevent="handleNotification" class="space-y-6">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Número de Documento</label>
            <input v-model="notificationForm.document" 
                   type="text" 
                   required
                   placeholder="Documento del usuario"
                   class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent">
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Monto del Pago (COP)</label>
            <div class="relative">
              <span class="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500 font-semibold">$</span>
              <input v-model.number="notificationForm.amount" 
                     type="number" 
                     min="100"
                     required
                     class="w-full pl-10 pr-4 py-3 text-lg border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                     placeholder="0">
            </div>
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Session ID (Opcional)</label>
            <input v-model="notificationForm.session_id" 
                   type="text" 
                   placeholder="Se generará automáticamente si está vacío"
                   class="w-full px-4 py-3 font-mono text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent">
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Estado del Pago</label>
            <select v-model="notificationForm.status" 
                    class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent">
              <option value="APPROVED">✅ Aprobado</option>
              <option value="PENDING">⏳ Pendiente</option>
              <option value="REJECTED">❌ Rechazado</option>
            </select>
          </div>

          <div v-if="error" class="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
            {{ error }}
          </div>

          <button type="submit" 
                  :disabled="loading"
                  class="w-full bg-linear-to-r from-orange-500 to-red-500 text-white py-4 rounded-lg font-semibold text-lg hover:from-orange-600 hover:to-red-600 transition-all shadow-lg disabled:opacity-50">
            {{ loading ? '🔄 Enviando...' : '🔔 Enviar Notificación' }}
          </button>
        </form>
      </div>

      <!-- Success Response -->
      <div v-if="showResponse" class="bg-white rounded-2xl shadow-xl p-8 animate-slide-in">
        <div class="text-center mb-6">
          <div class="text-6xl mb-4">{{ responseData?.success ? '✅' : '❌' }}</div>
          <h3 class="text-2xl font-bold" :class="responseData?.success ? 'text-green-600' : 'text-red-600'">
            {{ responseData?.message }}
          </h3>
        </div>

        <div v-if="responseData?.data" class="bg-gray-50 rounded-lg p-6">
          <h4 class="font-semibold text-gray-800 mb-3">Detalles de la Respuesta:</h4>
          <pre class="text-sm text-gray-700 overflow-auto">{{ JSON.stringify(responseData.data, null, 2) }}</pre>
        </div>

        <button @click="showResponse = false" 
                class="w-full mt-6 bg-gray-200 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-300 transition-all">
          Cerrar
        </button>
      </div>

      <!-- Documentation -->
      <div class="bg-white rounded-xl shadow-lg p-6">
        <h3 class="text-lg font-bold text-gray-800 mb-4">📖 Documentación</h3>
        <div class="text-sm text-gray-600 space-y-2">
          <p><strong>Endpoint:</strong> POST /api/notifications/payment</p>
          <p><strong>Propósito:</strong> Recibir notificaciones de pasarelas de pago externas</p>
          <p><strong>Uso real:</strong> Las pasarelas como PayU, MercadoPago, etc. envían estas notificaciones automáticamente cuando una transacción cambia de estado.</p>
          <div class="mt-4 bg-gray-100 rounded p-3">
            <p class="font-mono text-xs">
              curl -X POST https://virtual-balance-api.onrender.com/api/notifications/payment \<br>
              &nbsp;&nbsp;-H "Content-Type: application/json" \<br>
              &nbsp;&nbsp;-H "X-API-Key: dev_api_key_12345" \<br>
              &nbsp;&nbsp;-d '{"document":"123","amount":5000,"status":"APPROVED"}'
            </p>
          </div>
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

const notificationForm = ref({
  document: walletStore.user?.document || '',
  amount: 0,
  session_id: '',
  status: 'APPROVED'
});

const loading = ref(false);
const error = ref('');
const showResponse = ref(false);
const responseData = ref(null);

const handleNotification = async () => {
  loading.value = true;
  error.value = '';
  showResponse.value = false;

  try {
    const payload = {
      document: notificationForm.value.document,
      amount: notificationForm.value.amount,
      status: notificationForm.value.status
    };

    if (notificationForm.value.session_id) {
      payload.session_id = notificationForm.value.session_id;
    }

    const response = await api.notifyPayment(payload);
    responseData.value = response;
    showResponse.value = true;
    
    // Reset amount
    notificationForm.value.amount = 0;
    notificationForm.value.session_id = '';
  } catch (err) {
    error.value = err.response?.data?.message || 'Error al enviar la notificación';
  } finally {
    loading.value = false;
  }
};
</script>
