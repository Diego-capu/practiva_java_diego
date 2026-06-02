import { LoginView } from './views/loginView.js';
import { DashboardView } from './views/dashboardView.js';

export const Router = {
    // Definición de las rutas lógicas internas de nuestra SPA
    routes: {
        '/login': LoginView,
        '/dashboard': DashboardView
    },

    init() {
        // Detectar cambios en el historial del navegador mediante eventos nativos
        window.addEventListener('popstate', () => this.routeSync());
        this.routeSync();
    },

    navigate(path) {
        window.history.pushState({}, '', path);
        this.routeSync();
    },

    routeSync() {
        const path = window.location.pathname;
        const container = document.getElementById('app');
        const user = JSON.parse(localStorage.getItem('currentUser'));

        // Guardrail / Protección de Vistas Privadas
        if (!user && path !== '/login') {
            window.history.pushState({}, '', '/login');
            LoginView.render(container);
            return;
        }

        if (user && (path === '/login' || path === '/')) {
            window.history.pushState({}, '', '/dashboard');
            DashboardView.render(container);
            return;
        }

        // Renderizado del componente correspondiente a la ruta actual
        const view = this.routes[path] || LoginView;
        view.render(container);
    }
};