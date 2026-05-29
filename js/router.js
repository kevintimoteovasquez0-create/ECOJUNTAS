// Router simple para gestionar vistas
class Router {
    constructor() {
        this.routes = {};
        this.currentView = null;
    }

    register(path, template) {
        this.routes[path] = template;
    }

    navigate(path) {
        if (this.routes[path]) {
            const container = document.getElementById('app-container');
            container.innerHTML = this.routes[path];
            this.currentView = path;
            
            // Ejecutar scripts específicos de la vista
            if (window[`init_${path.replace(/\//g, '_')}`]) {
                window[`init_${path.replace(/\//g, '_')}`]();
            }
        }
    }

    go(path) {
        this.navigate(path);
    }
}

const router = new Router();
