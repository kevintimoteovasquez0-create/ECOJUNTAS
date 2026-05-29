// Componentes y funciones de UI

// Template para Login
function getLoginTemplate() {
    return `
        <div class="auth-container">
            <div class="auth-box">
                <div class="auth-header">
                    <h1>🌿 EcoJuntas</h1>
                    <p>Inicia sesión en tu cuenta</p>
                </div>

                <form id="loginForm" class="form-login">
                    <div class="form-group">
                        <label>Email</label>
                        <input type="email" id="loginEmail" placeholder="tu@email.com" required>
                    </div>
                    <div class="form-group">
                        <label>Contraseña</label>
                        <input type="password" id="loginPassword" placeholder="••••••••" required>
                    </div>
                    <div class="form-group">
                        <label>Rol</label>
                        <select id="loginRole" style="width: 100%; padding: 12px 15px; border: 2px solid #e2e8f0; border-radius: 8px; font-size: 14px;">
                            <option value="client">Cliente</option>
                            <option value="admin">Administrador</option>
                        </select>
                    </div>
                    <button type="submit" class="btn-auth">Iniciar Sesión</button>
                </form>

                <div class="auth-toggle">
                    ¿No tienes cuenta? <a onclick="router.navigate('/register')">Regístrate aquí</a>
                </div>
            </div>
        </div>
    `;
}

function init_login() {
    const form = document.getElementById('loginForm');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;
        const role = document.getElementById('loginRole').value;
        
        auth.login(email, password, role);
        
        if (role === 'admin') {
            router.navigate('/admin-dashboard');
        } else {
            router.navigate('/dashboard');
        }
    });
}

// Template para Register
function getRegisterTemplate() {
    return `
        <div class="auth-container">
            <div class="auth-box">
                <div class="auth-header">
                    <h1>🌿 EcoJuntas</h1>
                    <p>Crea tu cuenta</p>
                </div>

                <form id="registerForm" class="form-register">
                    <div class="form-group">
                        <label>Nombre Completo</label>
                        <input type="text" id="regName" placeholder="Juan Pérez" required>
                    </div>
                    <div class="form-group">
                        <label>Email</label>
                        <input type="email" id="regEmail" placeholder="tu@email.com" required>
                    </div>
                    <div class="form-group">
                        <label>Teléfono</label>
                        <input type="tel" id="regPhone" placeholder="+1 234 567 8900" required>
                    </div>
                    <div class="form-group">
                        <label>Empresa/Negocio</label>
                        <input type="text" id="regCompany" placeholder="Mi Empresa">
                    </div>
                    <div class="form-group">
                        <label>Contraseña</label>
                        <input type="password" id="regPassword" placeholder="••••••••" required>
                    </div>
                    <div class="form-group">
                        <label>Confirmar Contraseña</label>
                        <input type="password" id="regConfirm" placeholder="••••••••" required>
                    </div>
                    <button type="submit" class="btn-auth">Crear Cuenta</button>
                </form>

                <div class="auth-toggle">
                    ¿Ya tienes cuenta? <a onclick="router.navigate('/login')">Inicia sesión</a>
                </div>
            </div>
        </div>
    `;
}

function init_register() {
    const form = document.getElementById('registerForm');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const data = {
            name: document.getElementById('regName').value,
            email: document.getElementById('regEmail').value,
            phone: document.getElementById('regPhone').value,
            company: document.getElementById('regCompany').value,
            password: document.getElementById('regPassword').value
        };

        auth.register(data);
        router.navigate('/dashboard');
    });
}

// Layout general adaptativo para Cliente (Celular)
function getClientLayout(content, activeTab) {
    const user = auth.getUser();
    
    // Bottom Nav HTML (para móviles, exactamente como en los mockups)
    const bottomNavHtml = `
        <nav class="bottom-nav">
            <a class="bottom-nav-item ${activeTab === 'inicio' ? 'active' : ''}" onclick="router.navigate('/dashboard')">
                <i class="fas fa-home-alt"></i>
                <span>Inicio</span>
            </a>
            <a class="bottom-nav-item ${activeTab === 'reciclar' ? 'active' : ''}" onclick="router.navigate('/reciclar')">
                <i class="fas fa-sync-alt"></i>
                <span>Reciclar</span>
            </a>
            <a class="bottom-nav-item ${activeTab === 'horarios' ? 'active' : ''}" onclick="router.navigate('/horarios')">
                <i class="far fa-calendar-alt"></i>
                <span>Horarios</span>
            </a>
            <a class="bottom-nav-item ${activeTab === 'retos' ? 'active' : ''}" onclick="router.navigate('/retos')">
                <i class="far fa-trophy-alt"></i>
                <span>Retos</span>
            </a>
            <a class="bottom-nav-item ${activeTab === 'perfil' ? 'active' : ''}" onclick="router.navigate('/profile')">
                <i class="far fa-user"></i>
                <span>Perfil</span>
            </a>
        </nav>
    `;

    return `
        <div class="mobile-app-layout">
            <main class="mobile-app-content">
                ${content}
            </main>
            ${bottomNavHtml}
        </div>
    `;
}

// Template para Dashboard de Cliente (Inicio)
function getClientDashboard() {
    const dashboardContent = `
        <!-- Header Principal Centrado -->
        <div class="mobile-app-header-centered">
            <div class="brand-centered">
                <span class="brand-icon-circle-green">
                    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                        <path d="M17,8C8,10 5.9,16.17 3.82,21.34L5.71,22L6.66,19.7C8.38,19.9 10.29,19.64 12,19C19,16.5 19,8 19,8M17,10C17,10 16,14 11,15.5C9.72,15.88 8.36,15.91 7.5,15.7L12.5,10.7L11.09,9.29L6.1,14.28C5.9,13.2 6,11.5 7.5,9.5C10.5,5.5 17,4 17,4S15.5,10.5 11.5,13.5C11.5,13.5 14.5,12.5 17,10Z" />
                    </svg>
                </span>
                <span class="brand-text">Ancón Recicla</span>
            </div>
        </div>

        <!-- Fila de Saludo y Notificación -->
        <div class="greeting-row">
            <div class="greeting-text">
                <span class="greeting-subtitle">¡Buenos días! ☀️</span>
                <h1 class="greeting-title">Hola, vecino</h1>
            </div>
            <button class="bell-notification-btn" onclick="alert('No tienes notificaciones pendientes')">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
                    <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
                </svg>
                <span class="bell-notification-dot"></span>
            </button>
        </div>

        <!-- Tarjeta de Sabías que... (Green Gradient) -->
        <div class="sabias-que-gradient-card">
            <div class="sabias-que-header-title">
                <span class="bulb-icon">💡</span> SABÍAS QUE...
            </div>
            <div class="sabias-que-body-text">
                Reciclar 1 tonelada de papel salva 17 árboles y ahorra 26,500 litros de agua.
            </div>
            <div class="sabias-que-footer-progress">
                <div class="progress-bar-white-container">
                    <div class="progress-bar-white-fill" style="width: 65%;"></div>
                </div>
                <span class="progress-percentage-text">65% meta semanal</span>
            </div>
        </div>

        <!-- Accesos Rápidos Section -->
        <h3 class="app-section-title">Accesos rápidos</h3>
        <div class="accesos-rapidos-grid">
            <div class="acceso-card aprende" onclick="router.navigate('/reciclar'); setTimeout(() => selectReciclarTab('aprende'), 50);">
                <div class="acceso-icon-wrapper">
                    📚
                </div>
                <span class="acceso-label">Aprende</span>
            </div>
            <div class="acceso-card clasificar" onclick="router.navigate('/reciclar'); setTimeout(() => selectReciclarTab('clasificar'), 50);">
                <div class="acceso-icon-wrapper">
                    🔍
                </div>
                <span class="acceso-label">Clasificar</span>
            </div>
            <div class="acceso-card horarios" onclick="router.navigate('/horarios')">
                <div class="acceso-icon-wrapper">
                    📅
                </div>
                <span class="acceso-label">Horarios</span>
            </div>
            <div class="acceso-card retos" onclick="router.navigate('/retos')">
                <div class="acceso-icon-wrapper">
                    🏆
                </div>
                <span class="acceso-label">Retos</span>
            </div>
        </div>

        <!-- Tu Progreso Card -->
        <div class="tu-progreso-card">
            <div class="tu-progreso-header">
                <span class="tu-progreso-title">Tu progreso</span>
                <a class="tu-progreso-link" onclick="router.navigate('/retos')">Ver más →</a>
            </div>
            <div class="tu-progreso-stats-row">
                <div class="progreso-stat-item">
                    <span class="stat-number eco">340</span>
                    <span class="stat-label">Puntos Eco</span>
                </div>
                <div class="progreso-stat-item">
                    <span class="stat-number retos">3</span>
                    <span class="stat-label">Retos</span>
                </div>
                <div class="progreso-stat-item">
                    <span class="stat-number medallas">3</span>
                    <span class="stat-label">Medallas</span>
                </div>
            </div>
        </div>
    `;

    return getClientLayout(dashboardContent, 'inicio');
}

function init_dashboard() {
    if (!auth.isAuthenticated()) {
        router.navigate('/login');
    }
}

// Template para Admin Dashboard
function getAdminDashboard() {
    return `
        <div class="main-layout">
            <aside class="sidebar">
                <div class="logo">
                    <i class="fas fa-leaf"></i> EcoJuntas
                </div>
                <nav class="nav-menu">
                    <li class="nav-item">
                        <a class="nav-link active" onclick="router.navigate('/admin-dashboard')">
                            <i class="fas fa-chart-line"></i> Dashboard
                        </a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link" onclick="router.navigate('/users')">
                            <i class="fas fa-users"></i> Usuarios
                        </a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link" onclick="router.navigate('/admin-products')">
                            <i class="fas fa-box"></i> Productos
                        </a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link" onclick="router.navigate('/admin-orders')">
                            <i class="fas fa-receipt"></i> Pedidos
                        </a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link" onclick="router.navigate('/reports')">
                            <i class="fas fa-file-alt"></i> Reportes
                        </a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link" onclick="router.navigate('/settings')">
                            <i class="fas fa-cog"></i> Configuración
                        </a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link" onclick="logout()">
                            <i class="fas fa-sign-out-alt"></i> Cerrar Sesión
                        </a>
                    </li>
                </nav>
            </aside>

            <main class="main-content">
                <header class="header">
                    <div class="header-left">
                        <h2>Panel de Administración</h2>
                    </div>
                    <div class="header-right">
                        <div style="position: relative;">
                            <i class="fas fa-bell notification-bell"></i>
                            <span class="notification-badge">5</span>
                        </div>
                        <div class="user-avatar" onclick="router.navigate('/profile')">${auth.getUser().name.charAt(0)}</div>
                    </div>
                </header>

                <div class="dashboard-grid">
                    <div class="card-stat">
                        <div class="stat-icon primary">👥</div>
                        <div class="stat-label">Usuarios Activos</div>
                        <div class="stat-value">1,234</div>
                        <div class="stat-trend">↑ +45 esta semana</div>
                    </div>
                    <div class="card-stat">
                        <div class="stat-icon secondary">💰</div>
                        <div class="stat-label">Ingresos Totales</div>
                        <div class="stat-value">$45,230</div>
                        <div class="stat-trend">↑ +12% vs mes anterior</div>
                    </div>
                    <div class="card-stat">
                        <div class="stat-icon warning">📦</div>
                        <div class="stat-label">Productos</div>
                        <div class="stat-value">356</div>
                        <div class="stat-trend">En catálogo</div>
                    </div>
                    <div class="card-stat">
                        <div class="stat-icon danger">⚠️</div>
                        <div class="stat-label">Pedidos Pendientes</div>
                        <div class="stat-value">23</div>
                        <div class="stat-trend">Requieren atención</div>
                    </div>
                </div>

                <div class="card-container">
                    <div class="card-title">
                        <span><i class="fas fa-chart-bar"></i> Ventas Recientes</span>
                        <select style="padding: 6px 12px; border: 1px solid #e2e8f0; border-radius: 6px; background: white;">
                            <option>Últimos 7 días</option>
                            <option>Últimos 30 días</option>
                            <option>Este año</option>
                        </select>
                    </div>
                    <div class="table-responsive">
                        <table class="table">
                            <thead>
                                <tr>
                                    <th>Cliente</th>
                                    <th>Productos</th>
                                    <th>Monto</th>
                                    <th>Fecha</th>
                                    <th>Estado</th>
                                    <th>Acción</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>Juan García</td>
                                    <td>Bolsas Eco x2</td>
                                    <td>$89.99</td>
                                    <td>28/05/2024</td>
                                    <td><span class="badge badge-success">Completado</span></td>
                                    <td><button class="btn btn-sm" style="background: var(--primary); color: white;">Ver</button></td>
                                </tr>
                                <tr>
                                    <td>María López</td>
                                    <td>Botellas Reutilizables</td>
                                    <td>$45.50</td>
                                    <td>27/05/2024</td>
                                    <td><span class="badge badge-pending">En Envío</span></td>
                                    <td><button class="btn btn-sm" style="background: var(--primary); color: white;">Ver</button></td>
                                </tr>
                                <tr>
                                    <td>Carlos Rodríguez</td>
                                    <td>Plantas x3</td>
                                    <td>$120.00</td>
                                    <td>26/05/2024</td>
                                    <td><span class="badge badge-success">Completado</span></td>
                                    <td><button class="btn btn-sm" style="background: var(--primary); color: white;">Ver</button></td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </main>
        </div>
    `;
}

function init_admin_dashboard() {
    if (!auth.isAuthenticated() || !auth.isAdmin()) {
        router.navigate('/login');
    }
}

function logout() {
    auth.logout();
    router.navigate('/login');
}
