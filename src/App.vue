<template>
  <div id="app" class="min-h-screen bg-linear-to-br from-slate-50 to-blue-50">
    <!-- Navbar (solo si hay usuario) -->
    <nav v-if="walletStore.hasUser && $route.path !== '/'" 
         class="bg-linear-to-r from-blue-600 via-cyan-600 to-indigo-600 text-white shadow-xl">
      <div class="max-w-7xl mx-auto px-4">
        <div class="flex items-center justify-between h-16">
          <!-- Logo y Título -->
          <router-link to="/dashboard" class="flex items-center space-x-3 hover:opacity-80 transition-opacity">
            <div class="bg-white/20 p-2 rounded-xl backdrop-blur-sm">
              <span class="text-2xl">💰</span>
            </div>
            <div>
              <h1 class="text-xl font-bold">Virtual Balance</h1>
              <p class="text-xs text-blue-100">{{ walletStore.user?.name || 'Usuario' }}</p>
            </div>
          </router-link>

          <!-- Navigation Links - Desktop -->
          <div class="hidden md:flex items-center space-x-2">
            <router-link to="/dashboard" 
                         class="px-4 py-2 rounded-lg hover:bg-white/10 transition-all flex items-center space-x-2"
                         :class="{ 'bg-white/20 shadow-lg': $route.path === '/dashboard' }">
              <span>🏠</span>
              <span>Dashboard</span>
            </router-link>
            <router-link to="/balance" 
                         class="px-4 py-2 rounded-lg hover:bg-white/10 transition-all flex items-center space-x-2"
                         :class="{ 'bg-white/20 shadow-lg': $route.path === '/balance' }">
              <span>💳</span>
              <span>Saldo</span>
            </router-link>
            <router-link to="/transactions" 
                         class="px-4 py-2 rounded-lg hover:bg-white/10 transition-all flex items-center space-x-2"
                         :class="{ 'bg-white/20 shadow-lg': $route.path === '/transactions' }">
              <span>📊</span>
              <span>Historial</span>
            </router-link>

            <!-- Balance Display -->
            <div class="bg-white/10 px-4 py-2 rounded-lg backdrop-blur-sm ml-2">
              <p class="text-xs text-blue-100">Balance</p>
              <p class="font-bold">{{ walletStore.formattedBalance }}</p>
            </div>

            <!-- Logout Button -->
            <button @click="handleLogout" 
                    class="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg transition-all ml-2 flex items-center space-x-2">
              <span>🚪</span>
              <span>Salir</span>
            </button>
          </div>

          <!-- Mobile Menu Button -->
          <button @click="mobileMenuOpen = !mobileMenuOpen" 
                  class="md:hidden bg-white/10 p-2 rounded-lg">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
            </svg>
          </button>
        </div>

        <!-- Mobile Menu -->
        <div v-if="mobileMenuOpen" class="md:hidden pb-4 space-y-2">
          <router-link @click="mobileMenuOpen = false"
                      to="/dashboard" 
                       class="block px-4 py-2 rounded-lg hover:bg-white/10 transition-all">
            🏠 Dashboard
          </router-link>
          <router-link @click="mobileMenuOpen = false"
                      to="/balance" 
                       class="block px-4 py-2 rounded-lg hover:bg-white/10 transition-all">
            💳 Consultar Saldo
          </router-link>
          <router-link @click="mobileMenuOpen = false"
                      to="/transactions" 
                       class="block px-4 py-2 rounded-lg hover:bg-white/10 transition-all">
            📊 Historial
          </router-link>
          <button @click="handleLogout" 
                  class="w-full text-left px-4 py-2 rounded-lg bg-red-500 hover:bg-red-600 transition-all">
            🚪 Cerrar Sesión
          </button>
        </div>
      </div>
    </nav>

    <!-- Main Content -->
    <main class="min-h-[calc(100vh-128px)]">
      <router-view />
    </main>

    <!-- Footer -->
    <footer class="bg-gray-900 text-white py-8 mt-12">
      <div class="max-w-7xl mx-auto px-4">
        <div class="grid md:grid-cols-3 gap-8 mb-6">
          <div>
            <h3 class="text-lg font-bold mb-3 flex items-center space-x-2">
              <span>💰</span>
              <span>Virtual Balance</span>
            </h3>
            <p class="text-gray-400 text-sm">Tu billetera virtual de confianza. Gestiona tu dinero de forma fácil y segura.</p>
          </div>
          <div>
            <h4 class="font-semibold mb-3">Enlaces Rápidos</h4>
            <ul class="space-y-2 text-sm text-gray-400">
              <li><router-link to="/dashboard" class="hover:text-cyan-400 transition-colors">Dashboard</router-link></li>
              <li><router-link to="/balance" class="hover:text-cyan-400 transition-colors">Consultar Saldo</router-link></li>
              <li><router-link to="/transactions" class="hover:text-cyan-400 transition-colors">Historial</router-link></li>
            </ul>
          </div>
          <div>
            <h4 class="font-semibold mb-3">Características</h4>
            <ul class="space-y-2 text-sm text-gray-400">
              <li>✅ 100% Seguro</li>
              <li>⚡ Transacciones instantáneas</li>
              <li>📱 Disponible 24/7</li>
              <li>🔒 Datos encriptados</li>
            </ul>
          </div>
        </div>
        <div class="border-t border-gray-800 pt-6 text-center">
          <p class="text-sm text-gray-400">© 2026 Virtual Balance - Prueba Técnica Virtualsoft</p>
          <p class="text-xs text-gray-500 mt-2">
            API: <a href="https://virtual-balance-api.onrender.com" target="_blank" class="text-cyan-400 hover:text-cyan-300">
              virtual-balance-api.onrender.com
            </a>
          </p>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useWalletStore } from './store/wallet';

const router = useRouter();
const walletStore = useWalletStore();
const mobileMenuOpen = ref(false);

const handleLogout = () => {
  if (confirm('¿Estás seguro de cerrar sesión?')) {
    walletStore.logout();
    mobileMenuOpen.value = false;
    router.push('/');
  }
};
</script>

<style scoped>
/* Smooth transitions for route changes */
main {
  min-height: calc(100vh - 176px);
}
</style>
