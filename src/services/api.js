import axios from 'axios';

// Configuración de la API
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
const API_KEY = import.meta.env.VITE_API_KEY;

// Crear instancia de axios con configuración base
const apiClient = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
        'X-API-Key': API_KEY
    },
    timeout: 30000 // 30 segundos (Render puede tardar en arrancar)
});

// Interceptor para logging de requests
apiClient.interceptors.request.use(
    (config) => {
        console.log(`🚀 API Request: ${config.method.toUpperCase()} ${config.url}`);
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Interceptor para manejo de respuestas
apiClient.interceptors.response.use(
    (response) => {
        console.log(`✅ API Response: ${response.config.url}`, response.data);
        return response;
    },
    (error) => {
        console.error(`❌ API Error: ${error.config?.url}`, error.response?.data || error.message);
        return Promise.reject(error);
    }
);

// API Methods
export const api = {
    // Health Check
    async healthCheck() {
        const response = await apiClient.get('/health');
        return response.data;
    },

    // Usuarios
    async registerUser(userData) {
        const response = await apiClient.post('/users/register', userData);
        return response.data;
    },

    async getBalance(document) {
        const response = await apiClient.get(`/users/${document}/balance`);
        return response.data;
    },

    // Transacciones
    async rechargeWallet(rechargeData) {
        const response = await apiClient.post('/transactions/recharge', rechargeData);
        return response.data;
    },

    async confirmTransaction(confirmData) {
        const response = await apiClient.post('/transactions/confirm', confirmData);
        return response.data;
    },

    async makePayment(paymentData) {
        const response = await apiClient.post('/transactions/payment', paymentData);
        return response.data;
    },

    // Webhook de notificaciones (para testing)
    async notifyPayment(notificationData) {
        const response = await apiClient.post('/notifications/payment', notificationData);
        return response.data;
    }
};

export default api;
