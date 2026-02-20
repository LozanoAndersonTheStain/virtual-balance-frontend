<template>
  <div class="min-h-screen bg-linear-to-br from-blue-50 via-cyan-50 to-indigo-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
    <div class="max-w-md w-full space-y-8">
      <!-- Logo y Título -->
      <div class="text-center">
        <div class="mx-auto h-24 w-24 bg-linear-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center shadow-xl">
          <span class="text-5xl">💰</span>
        </div>
        <h2 class="mt-6 text-4xl font-extrabold text-gray-900">
          Virtual Balance
        </h2>
        <p class="mt-2 text-sm text-gray-600">
          Tu billetera virtual de confianza
        </p>
      </div>

      <!-- Tabs -->
      <div class="bg-gray-100 p-1 rounded-lg flex space-x-1">
        <button @click="activeTab = 'login'"
                :class="activeTab === 'login' ? 'bg-white text-blue-600 shadow' : 'text-gray-600 hover:text-gray-900'"
                class="flex-1 py-2 px-4 rounded-md font-medium transition-all">
          Iniciar Sesión
        </button>
        <button @click="activeTab = 'register'"
                :class="activeTab === 'register' ? 'bg-white text-blue-600 shadow' : 'text-gray-600 hover:text-gray-900'"
                class="flex-1 py-2 px-4 rounded-md font-medium transition-all">
          Registrarse
        </button>
      </div>

      <!-- Login Form -->
      <div v-if="activeTab === 'login'" class="bg-white shadow-2xl rounded-xl p-8 space-y-6 animate-slide-in">
        <h3 class="text-xl font-bold text-gray-800 text-center">Accede a tu cuenta</h3>
        
        <form @submit.prevent="handleLogin" class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Número de Documento</label>
            <input v-model="loginForm.document" 
                   type="text" 
                   required
                   placeholder="Ej: 1234567890"
                   class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                   :disabled="walletStore.loading">
          </div>

          <div v-if="walletStore.error" class="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
            {{ walletStore.error }}
          </div>

          <button type="submit" 
                  :disabled="walletStore.loading"
                  class="w-full bg-linear-to-r from-blue-500 to-cyan-500 text-white py-3 rounded-lg font-semibold hover:from-blue-600 hover:to-cyan-600 transition-all shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed">
            {{ walletStore.loading ? '🔄 Verificando...' : '🔐 Iniciar Sesión' }}
          </button>
        </form>

        <div class="text-center text-sm text-gray-500">
          ¿No tienes cuenta? 
          <button @click="activeTab = 'register'" class="text-blue-600 hover:text-blue-700 font-semibold">
            Regístrate aquí
          </button>
        </div>
      </div>

      <!-- Register Form -->
      <div v-if="activeTab === 'register'" class="bg-white shadow-2xl rounded-xl p-8 space-y-6 animate-slide-in">
        <h3 class="text-xl font-bold text-gray-800 text-center">Crea tu cuenta</h3>
        
        <form @submit.prevent="handleRegister" class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Número de Documento *</label>
            <input v-model="registerForm.document" 
                   type="text" 
                   required
                   placeholder="Ej: 1234567890"
                   class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all">
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Nombre Completo *</label>
            <input v-model="registerForm.name" 
                   type="text" 
                   required
                   placeholder="Ej: Juan Pérez"
                   class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all">
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Email *</label>
            <input v-model="registerForm.email" 
                   type="email" 
                   required
                   placeholder="ejemplo@mail.com"
                   class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all">
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Teléfono *</label>
            <input v-model="registerForm.phone" 
                   type="tel" 
                   required
                   placeholder="Ej: 3001234567"
                   class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all">
          </div>

          <div v-if="walletStore.error" class="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
            {{ walletStore.error }}
          </div>

          <button type="submit" 
                  :disabled="walletStore.loading"
                  class="w-full bg-linear-to-r from-blue-500 to-cyan-500 text-white py-3 rounded-lg font-semibold hover:from-blue-600 hover:to-cyan-600 transition-all shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed">
            {{ walletStore.loading ? '🔄 Creando cuenta...' : '✨ Crear Cuenta' }}
          </button>
        </form>

        <div class="text-center text-sm text-gray-500">
          ¿Ya tienes cuenta? 
          <button @click="activeTab = 'login'" class="text-blue-600 hover:text-blue-700 font-semibold">
            Inicia sesión aquí
          </button>
        </div>
      </div>

      <!-- Features -->
      <div class="grid grid-cols-3 gap-4 pt-4">
        <div class="text-center">
          <div class="text-3xl mb-2">🔒</div>
          <p class="text-xs text-gray-600">100% Seguro</p>
        </div>
        <div class="text-center">
          <div class="text-3xl mb-2">⚡</div>
          <p class="text-xs text-gray-600">Instantáneo</p>
        </div>
        <div class="text-center">
          <div class="text-3xl mb-2">📱</div>
          <p class="text-xs text-gray-600">24/7</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useWalletStore } from '../store/wallet';

const router = useRouter();
const walletStore = useWalletStore();

const activeTab = ref('login');

const loginForm = ref({
  document: ''
});

const registerForm = ref({
  document: '',
  name: '',
  email: '',
  phone: ''
});

const handleLogin = async () => {
  try {
    const response = await walletStore.checkBalance(loginForm.value.document);
    if (response && walletStore.hasUser) {
      router.push('/dashboard');
    }
  } catch (error) {
    console.error('Login error:', error);
  }
};

const handleRegister = async () => {
  try {
    const response = await walletStore.registerUser(registerForm.value);
    if (response.success) {
      alert('✅ Cuenta creada exitosamente. Ahora puedes iniciar sesión.');
      activeTab.value = 'login';
      loginForm.value.document = registerForm.value.document;
      
      // Reset form
      registerForm.value = {
        document: '',
        name: '',
        email: '',
        phone: ''
      };
    }
  } catch (error) {
    console.error('Register error:', error);
  }
};
</script>
