// Simulación de autenticación (sin backend real)
class Auth {
    constructor() {
        this.user = this.loadUser();
    }

    login(email, password, role) {
        const user = {
            id: 1,
            name: email.split('@')[0].toUpperCase(),
            email: email,
            role: role,
            avatar: '👤',
            phone: '+1 234 567 8900',
            company: 'EcoJuntas Inc.',
            joinDate: '2024-01-15'
        };
        this.user = user;
        this.saveUser(user);
        return true;
    }

    register(data) {
        const user = {
            id: Math.floor(Math.random() * 10000),
            name: data.name,
            email: data.email,
            role: 'client',
            avatar: '👤',
            phone: data.phone || '+1 234 567 8900',
            company: data.company || '',
            joinDate: new Date().toISOString().split('T')[0]
        };
        this.user = user;
        this.saveUser(user);
        return true;
    }

    logout() {
        this.user = null;
        localStorage.removeItem('user');
    }

    isAuthenticated() {
        return this.user !== null;
    }

    getUser() {
        return this.user;
    }

    saveUser(user) {
        localStorage.setItem('user', JSON.stringify(user));
    }

    loadUser() {
        const stored = localStorage.getItem('user');
        if (stored) return JSON.parse(stored);
        
        // Auto-login por defecto con Vecino Anconero para visualizar las plantillas directo
        const defaultUser = {
            id: 1,
            name: "Vecino Anconero",
            email: "vecino@ancon.gob.pe",
            role: "client",
            avatar: "😊",
            phone: "+51 987 654 321",
            company: "Comunidad de Ancón",
            joinDate: "mayo 2024"
        };
        localStorage.setItem('user', JSON.stringify(defaultUser));
        return defaultUser;
    }

    isAdmin() {
        return this.user && this.user.role === 'admin';
    }
}

const auth = new Auth();
