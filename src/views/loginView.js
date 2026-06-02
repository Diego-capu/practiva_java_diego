import { ApiService } from '../api.js';
import { Router } from '../router.js';

export const LoginView = {
    render(container) {
        container.innerHTML = `
            <div class="min-h-screen flex items-center justify-center px-4">
                <div class="max-w-md w-full bg-white p-8 rounded-xl shadow-lg border border-gray-100">
                    <h2 class="text-3xl font-extrabold text-center text-gray-900 mb-6">Iniciar Sesión</h2>
                    <p class="text-sm text-gray-500 text-center mb-6">Ingresa tus credenciales corporativas</p>
                    
                    <form id="login-form" class="space-y-5">
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-1">Correo Electrónico</label>
                            <input type="email" id="email" required class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none transition">
                        </div>
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-1">Contraseña</label>
                            <input type="password" id="password" required class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none transition">
                        </div>
                        <div id="error-message" class="text-red-500 text-sm hidden bg-red-50 p-2 rounded border border-red-200"></div>
                        <button type="submit" class="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2.5 rounded-lg transition shadow-md">
                            Ingresar
                        </button>
                    </form>
                </div>
            </div>
        `;

        this.initEvents();
    },

    initEvents() {
        const form = document.getElementById('login-form');
        const errorDiv = document.getElementById('error-message');

        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            const email = document.getElementById('email').value.trim();
            const password = document.getElementById('password').value.trim();

            try {
                const user = await ApiService.login(email, password);
                if (user) {
                    // Persistencia de sesión
                    localStorage.setItem('currentUser', JSON.stringify(user));
                    // Redirección dinámica mediante el enrutador de la SPA
                    Router.navigate('/dashboard');
                } else {
                    errorDiv.textContent = "Credenciales incorrectas. Inténtalo de nuevo.";
                    errorDiv.classList.remove('hidden');
                }
            } catch (err) {
                errorDiv.textContent = "Error al conectar con el servidor.";
                errorDiv.classList.remove('hidden');
            }
        });
    }
};