import { createRouter, createWebHistory } from 'vue-router';
import Auth from '../views/Auth.vue';
import Dashboard from '../views/Dashboard.vue';
import Balance from '../views/Balance.vue';
import Recharge from '../views/Recharge.vue';
import Confirm from '../views/Confirm.vue';
import Transfer from '../views/Transfer.vue';
import Transactions from '../views/Transactions.vue';
import Notifications from '../views/Notifications.vue';

const routes = [
    {
        path: '/',
        name: 'Auth',
        component: Auth,
        meta: { title: 'Iniciar Sesión - Virtual Balance' }
    },
    {
        path: '/dashboard',
        name: 'Dashboard',
        component: Dashboard,
        meta: { title: 'Dashboard - Virtual Balance', requiresAuth: true }
    },
    {
        path: '/balance',
        name: 'Balance',
        component: Balance,
        meta: { title: 'Consultar Saldo - Virtual Balance', requiresAuth: true }
    },
    {
        path: '/recharge',
        name: 'Recharge',
        component: Recharge,
        meta: { title: 'Recargar Saldo - Virtual Balance', requiresAuth: true }
    },
    {
        path: '/confirm',
        name: 'Confirm',
        component: Confirm,
        meta: { title: 'Confirmar Recarga - Virtual Balance', requiresAuth: true }
    },
    {
        path: '/payment',
        name: 'Payment',
        component: Transfer,
        meta: { title: 'Realizar Pago - Virtual Balance', requiresAuth: true }
    },
    {
        path: '/transactions',
        name: 'Transactions',
        component: Transactions,
        meta: { title: 'Historial - Virtual Balance', requiresAuth: true }
    },
    {
        path: '/notifications',
        name: 'Notifications',
        component: Notifications,
        meta: { title: 'Notificaciones - Virtual Balance', requiresAuth: true }
    },
    // Redirect old route
    {
        path: '/transfer',
        redirect: '/payment'
    }
];

const router = createRouter({
    history: createWebHistory(),
    routes
});

// Actualizar título de la página
router.beforeEach((to, from, next) => {
    document.title = to.meta.title || 'Virtual Balance';
    next();
});

export default router;
