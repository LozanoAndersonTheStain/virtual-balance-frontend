import { defineStore } from 'pinia';
import { api } from '../services/api.js';

export const useWalletStore = defineStore('wallet', {
    state: () => ({
        user: null,
        wallet: null,
        balance: 0,
        transactions: [],
        loading: false,
        error: null,
        lastRefresh: null
    }),

    getters: {
        formattedBalance: (state) => {
            return new Intl.NumberFormat('es-CO', {
                style: 'currency',
                currency: 'COP',
                minimumFractionDigits: 0
            }).format(state.balance);
        },

        hasUser: (state) => state.user !== null,

        hasWallet: (state) => state.wallet !== null,

        requiresRefresh: (state) => {
            if (!state.lastRefresh) return true;
            const fiveMinutes = 5 * 60 * 1000;
            return Date.now() - state.lastRefresh > fiveMinutes;
        }
    },

    actions: {
        async registerUser(userData) {
            this.loading = true;
            this.error = null;
            try {
                const response = await api.registerUser(userData);

                if (response.success) {
                    this.user = response.data.user;
                    this.wallet = response.data.wallet;
                    this.balance = response.data.wallet.balance;
                    this.lastRefresh = Date.now();

                    // Guardar en localStorage
                    localStorage.setItem('userDocument', userData.document);

                    return response;
                }
                throw new Error(response.message || 'Error al registrar usuario');
            } catch (error) {
                this.error = error.response?.data?.message || error.message;
                throw error;
            } finally {
                this.loading = false;
            }
        },

        async checkBalance(document) {
            this.loading = true;
            this.error = null;
            try {
                const response = await api.getBalance(document);

                if (response.success) {
                    this.user = {
                        id: response.data.user_id,
                        name: response.data.user_name,
                        document: response.data.document
                    };
                    this.wallet = {
                        id: response.data.wallet_id,
                        balance: response.data.balance
                    };
                    this.balance = response.data.balance;
                    this.lastRefresh = Date.now();

                    // Guardar en localStorage
                    localStorage.setItem('userDocument', document);

                    return response;
                }
                throw new Error(response.message || 'Error al consultar saldo');
            } catch (error) {
                this.error = error.response?.data?.message || error.message;
                throw error;
            } finally {
                this.loading = false;
            }
        },

        async rechargeWallet(rechargeData) {
            this.loading = true;
            this.error = null;
            try {
                const response = await api.rechargeWallet(rechargeData);

                if (response.success) {
                    // Guardar token y sessionId para confirmación
                    const pendingTransaction = {
                        token: response.data.token,
                        sessionId: response.data.sessionId,
                        amount: response.data.amount,
                        timestamp: Date.now()
                    };
                    localStorage.setItem('pendingTransaction', JSON.stringify(pendingTransaction));

                    return response;
                }
                throw new Error(response.message || 'Error al iniciar recarga');
            } catch (error) {
                this.error = error.response?.data?.message || error.message;
                throw error;
            } finally {
                this.loading = false;
            }
        },

        async confirmTransaction(confirmData) {
            this.loading = true;
            this.error = null;
            try {
                const response = await api.confirmTransaction(confirmData);

                if (response.success) {
                    // Actualizar balance
                    if (response.data.new_balance !== undefined) {
                        this.balance = response.data.new_balance;
                    }

                    // Limpiar transacción pendiente
                    localStorage.removeItem('pendingTransaction');
                    this.lastRefresh = Date.now();

                    return response;
                }
                throw new Error(response.message || 'Error al confirmar transacción');
            } catch (error) {
                this.error = error.response?.data?.message || error.message;
                throw error;
            } finally {
                this.loading = false;
            }
        },

        async makePayment(paymentData) {
            this.loading = true;
            this.error = null;
            try {
                const response = await api.makePayment(paymentData);

                if (response.success) {
                    // Actualizar balance
                    this.balance = response.data.new_balance;
                    this.lastRefresh = Date.now();

                    return response;
                }
                throw new Error(response.message || 'Error al realizar pago');
            } catch (error) {
                this.error = error.response?.data?.message || error.message;
                throw error;
            } finally {
                this.loading = false;
            }
        },

        async refreshBalance() {
            const document = localStorage.getItem('userDocument');
            if (document) {
                await this.checkBalance(document);
            }
        },

        getPendingTransaction() {
            const pending = localStorage.getItem('pendingTransaction');
            return pending ? JSON.parse(pending) : null;
        },

        logout() {
            this.user = null;
            this.wallet = null;
            this.balance = 0;
            this.transactions = [];
            this.error = null;
            this.lastRefresh = null;
            localStorage.removeItem('userDocument');
            localStorage.removeItem('pendingTransaction');
        }
    }
});
