import { ApiService } from '../api.js';
import { Router } from '../router.js';

// Variable para rastrear si estamos editando un proyecto (guarda el ID del proyecto o null)
let editingProjectId = null;

export const DashboardView = {
    async render(container) {
        const user = JSON.parse(localStorage.getItem('currentUser'));
        if (!user) return Router.navigate('/login');

        const projects = await ApiService.getProjects();

        const isManager = user.role === 'manager';
        const userProjects = isManager ? projects : projects.filter(p => p.assignedTo === user.id);

        const totalProjects = userProjects.length;
        const activeProjects = userProjects.filter(p => p.status === 'In Progress').length;
        const completedProjects = userProjects.filter(p => p.status === 'Finished').length;

        container.innerHTML = `
            <nav class="bg-white shadow-sm border-b border-gray-200 px-6 py-4 flex justify-between items-center">
                <div>
                    <h1 class="text-xl font-bold text-gray-900">Corporate Dashboard</h1>
                    <p class="text-sm text-gray-500">Bienvenido, <span class="font-semibold text-indigo-600">${user.name} (${user.role.toUpperCase()})</span></p>
                </div>
                <button id="logout-btn" class="bg-red-50 hover:bg-red-100 text-red-600 px-4 py-2 rounded-lg text-sm font-medium transition border border-red-200">
                    Cerrar Sesión
                </button>
            </nav>

            <main class="max-w-7xl mx-auto p-6 space-y-8">
                <section class="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div class="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                        <p class="text-sm font-medium text-gray-500 uppercase">${isManager ? 'Total Proyectos Empresa' : 'Mis Proyectos Asignados'}</p>
                        <p class="text-3xl font-bold text-gray-900 mt-2">${totalProjects}</p>
                    </div>
                    <div class="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                        <p class="text-sm font-medium text-gray-500 uppercase">En Progreso</p>
                        <p class="text-3xl font-bold text-amber-600 mt-2">${activeProjects}</p>
                    </div>
                    <div class="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                        <p class="text-sm font-medium text-gray-500 uppercase">Finalizados</p>
                        <p class="text-3xl font-bold text-emerald-600 mt-2">${completedProjects}</p>
                    </div>
                </section>

                ${isManager ? `
                <section class="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                    <h3 id="form-title" class="text-lg font-bold text-gray-900 mb-4">
                        ${editingProjectId ? 'Editar Proyecto' : 'Crear Nuevo Proyecto'}
                    </h3>
                    <form id="project-form" class="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
                        <div>
                            <label class="block text-xs font-semibold text-gray-600 mb-1">Nombre</label>
                            <input type="text" id="p-name" required class="w-full px-3 py-1.5 border border-gray-300 rounded-lg text-sm">
                        </div>
                        <div>
                            <label class="block text-xs font-semibold text-gray-600 mb-1">Descripción</label>
                            <input type="text" id="p-desc" required class="w-full px-3 py-1.5 border border-gray-300 rounded-lg text-sm">
                        </div>
                        <div>
                            <label class="block text-xs font-semibold text-gray-600 mb-1">Responsable</label>
                            <select id="p-assigned" required class="w-full px-3 py-1.5 border border-gray-300 rounded-lg text-sm bg-white">
                                <option value="" disabled selected>Selecciona un rol...</option>
                                <option value="1">Manager</option>
                                <option value="2">Collaborator</option>
                            </select>
                        </div>
                        <div class="flex space-x-2">
                            <button type="submit" id="submit-btn" class="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 rounded-lg text-sm transition shadow-sm">
                                ${editingProjectId ? 'Actualizar' : 'Guardar'}
                            </button>
                            ${editingProjectId ? `
                                <button type="button" id="cancel-edit-btn" class="bg-gray-100 hover:bg-gray-200 text-gray-600 font-medium py-2 px-3 rounded-lg text-sm transition">
                                    Cancelar
                                </button>
                            ` : ''}
                        </div>
                    </form>
                </section>
                ` : ''}

                <section class="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                    <div class="px-6 py-4 border-b border-gray-200">
                        <h3 class="text-lg font-bold text-gray-900">Listado de Proyectos</h3>
                    </div>
                    <div class="overflow-x-auto">
                        <table class="w-full text-left border-collapse">
                            <thead>
                                <tr class="bg-gray-50 text-gray-600 text-xs uppercase font-semibold border-b border-gray-200">
                                    <th class="px-6 py-3">ID</th>
                                    <th class="px-6 py-3">Nombre</th>
                                    <th class="px-6 py-3">Descripción</th>
                                    <th class="px-6 py-3">Asignado a</th>
                                    <th class="px-6 py-3">Estado</th>
                                    <th class="px-6 py-3 text-right">Acciones</th>
                                </tr>
                            </thead>
                            <tbody class="divide-y divide-gray-200 text-sm">
                                ${userProjects.map(proj => `
                                    <tr class="hover:bg-gray-50 transition">
                                        <td class="px-6 py-4 font-medium text-gray-900">#${proj.id}</td>
                                        <td class="px-6 py-4 font-semibold">${proj.name}</td>
                                        <td class="px-6 py-4 text-gray-500">${proj.description}</td>
                                        <td class="px-6 py-4 text-gray-600 font-medium">
                                            ${proj.assignedTo === 1 ? 'Manager' : 'Collaborator'}
                                        </td>
                                        <td class="px-6 py-4">
                                            <select data-id="${proj.id}" class="status-select bg-gray-50 border border-gray-300 text-gray-900 text-xs rounded-lg px-2 py-1 focus:ring-indigo-500 focus:border-indigo-500">
                                                <option value="In Progress" ${proj.status === 'In Progress' ? 'selected' : ''}>In Progress</option>
                                                <option value="Finished" ${proj.status === 'Finished' ? 'selected' : ''}>Finished</option>
                                            </select>
                                        </td>
                                        <td class="px-6 py-4 text-right space-x-2">
                                            ${isManager ? `
                                                <button data-id="${proj.id}" data-name="${proj.name}" data-description="${proj.description}" data-assigned="${proj.assignedTo}" class="edit-btn text-indigo-600 hover:text-indigo-900 text-xs font-semibold bg-indigo-50 px-2.5 py-1 rounded border border-indigo-200 transition">
                                                    Editar
                                                </button>
                                                <button data-id="${proj.id}" class="delete-btn text-red-600 hover:text-red-900 text-xs font-semibold bg-red-50 px-2.5 py-1 rounded border border-red-200 transition">
                                                    Eliminar
                                                </button>
                                            ` : `<span class="text-xs text-gray-400 italic">Solo Modificar Estado</span>`}
                                        </td>
                                    </tr>
                                `).join('')}
                            </tbody>
                        </table>
                    </div>
                </section>
            </main>
        `;

        this.initEvents(container, isManager);
    },

    initEvents(container, isManager) {
        // Cierre de sesión
        document.getElementById('logout-btn').addEventListener('click', () => {
            localStorage.removeItem('currentUser');
            Router.navigate('/login');
        });

        if (isManager) {
            const form = document.getElementById('project-form');

            // Evento Submit: Sirve tanto para CREAR como para EDITAR
            form.addEventListener('submit', async (e) => {
                e.preventDefault();

                const projectData = {
                    name: document.getElementById('p-name').value.trim(),
                    description: document.getElementById('p-desc').value.trim(),
                    assignedTo: parseInt(document.getElementById('p-assigned').value)
                };

                if (editingProjectId) {
                    // MODO EDITAR: Envia cambios con PATCH al ID seleccionado
                    await ApiService.updateProject(editingProjectId, projectData);
                    editingProjectId = null; // Resetear el estado
                } else {
                    // MODO CREAR: Nuevo registro
                    projectData.status = 'In Progress'; // Estado por defecto al crear
                    await ApiService.createProject(projectData);
                }

                this.render(container); // Re-renderizar vista de la SPA
            });

            // Capturar clic en botones "Editar" de la tabla
            container.querySelectorAll('.edit-btn').forEach(button => {
                button.addEventListener('click', (e) => {
                    // Guardamos el ID del proyecto que se va a editar
                    editingProjectId = e.target.dataset.id;

                    // Re-renderizamos para que el formulario cambie de título y muestre el botón "Cancelar"
                    this.render(container);

                    // Auto-llenamos los inputs del formulario con los valores actuales cargados en los dataset del botón
                    document.getElementById('p-name').value = e.target.dataset.name;
                    document.getElementById('p-desc').value = e.target.dataset.description;
                    document.getElementById('p-assigned').value = e.target.dataset.assigned;

                    // Hacemos scroll suave hacia el formulario para mejorar UX
                    document.getElementById('form-title').scrollIntoView({ behavior: 'smooth' });
                });
            });

            // Capturar clic en botón "Cancelar" si se está editando
            const cancelBtn = document.getElementById('cancel-edit-btn');
            if (cancelBtn) {
                cancelBtn.addEventListener('click', () => {
                    editingProjectId = null; // Cancelar modo edición
                    this.render(container);
                });
            }

            // Eliminar Proyecto
            container.querySelectorAll('.delete-btn').forEach(button => {
                button.addEventListener('click', async (e) => {
                    const id = e.target.dataset.id;
                    if (confirm('¿Estás seguro de que deseas eliminar este proyecto?')) {
                        await ApiService.deleteProject(id);
                        if (editingProjectId === id) editingProjectId = null; // Si borran el que edito, reseteo
                        this.render(container);
                    }
                });
            });
        }

        // Actualizar Estado desde el Select de la tabla
        container.querySelectorAll('.status-select').forEach(select => {
            select.addEventListener('change', async (e) => {
                const id = e.target.dataset.id;
                const newStatus = e.target.value;
                await ApiService.updateProject(id, { status: newStatus });
                this.render(container);
            });
        });
    }
};