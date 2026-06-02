const BASE_URL = 'http://localhost:3010';

export const ApiService = {
    // Autenticación: Busca un usuario que coincida con email y password
    async login(email, password) {
        try {
            const response = await fetch(`${BASE_URL}/users?email=${email}&password=${password}`);
            if (!response.ok) throw new Error('Error en el servidor');
            const users = await response.json();
            return users.length > 0 ? users[0] : null; // Retorna el usuario o null si no existe
        } catch (error) {
            console.error("Login Error:", error);
            throw error;
        }
    },

    // Obtener todos los proyectos de la API
    async getProjects() {
        try {
            const response = await fetch(`${BASE_URL}/projects`);
            if (!response.ok) throw new Error('No se pudieron cargar los proyectos');
            return await response.json();
        } catch (error) {
            console.error("Get Projects Error:", error);
            return [];
        }
    },

    // Crear un nuevo proyecto (Solo Manager)
    async createProject(project) {
        try {
            const response = await fetch(`${BASE_URL}/projects`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(project)
            });
            return await response.json();
        } catch (error) {
            console.error("Create Project Error:", error);
        }
    },

    // Actualizar campos parciales de un proyecto (Manager o cambio de estado de Colaborador)
    async updateProject(id, data) {
        try {
            const response = await fetch(`${BASE_URL}/projects/${id}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });
            return await response.json();
        } catch (error) {
            console.error("Update Project Error:", error);
        }
    },

    // Eliminar un proyecto (Solo Manager)
    async deleteProject(id) {
        try {
            const response = await fetch(`${BASE_URL}/projects/${id}`, {
                method: 'DELETE'
            });
            return response.ok;
        } catch (error) {
            console.error("Delete Project Error:", error);
            return false;
        }
    },
    // En src/api.js
    async updateProject(id, data) {
        try {
            const response = await fetch(`${BASE_URL}/projects/${id}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
                // No es necesario usar cookies ni sessionStorage para la petición en este simulacro
            });
            return await response.json();
        } catch (error) {
            console.error("Update Project Error:", error);
        }
    }
};