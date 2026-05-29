// Aplicación Principal - Configuración de rutas y inicio

// Registrar todas las rutas
function setupRoutes() {
    // Rutas de autenticación
    router.register('/login', getLoginTemplate());
    router.register('/register', getRegisterTemplate());

    // Rutas de cliente
    router.register('/dashboard', getClientDashboard());
    router.register('/profile', getProfilePage());
    router.register('/products', getProductsPage());
    router.register('/orders', getOrdersPage());
    router.register('/wallet', getWalletPage());
    
    // Nuevas rutas Ancón Recicla
    router.register('/reciclar', getReciclarPage());
    router.register('/horarios', getHorariosPage());
    router.register('/retos', getRetosPage());

    // Rutas de administrador
    router.register('/admin-dashboard', getAdminDashboard());
    router.register('/users', getUsersPage());
    router.register('/admin-products', getAdminProductsPage());
    router.register('/admin-orders', getAdminOrdersPage());
    router.register('/reports', getReportsPage());
    router.register('/settings', getSettingsPage());
}

function getOrdersPage() {
    const content = `
        <header class="header" style="margin-bottom: 24px;">
            <div class="header-left">
                <h2 style="font-weight: 800; color: #1e293b;">Mis Pedidos</h2>
            </div>
        </header>

        <div class="card-container" style="border-radius: 20px; border: 1px solid rgba(226, 232, 240, 0.6); box-shadow: 0 4px 15px rgba(0,0,0,0.01);">
            <div class="card-title" style="font-size: 16px; font-weight: 700;">
                <span><i class="fas fa-list"></i> Historial de Pedidos</span>
            </div>
            <div class="table-responsive" style="border: none; box-shadow: none;">
                <table class="table">
                    <thead>
                        <tr>
                            <th>ID Pedido</th>
                            <th>Productos</th>
                            <th>Monto Total</th>
                            <th>Fecha</th>
                            <th>Estado</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>#PED-001</td>
                            <td>Bolsas Eco, Botellas</td>
                            <td>$77.50</td>
                            <td>25/05/2026</td>
                            <td><span class="badge badge-success">Entregado</span></td>
                            <td><button class="btn btn-sm" style="background: var(--primary); color: white; border-radius: 6px;">Detalles</button></td>
                        </tr>
                        <tr>
                            <td>#PED-002</td>
                            <td>Plantas x3</td>
                            <td>$84.00</td>
                            <td>20/05/2026</td>
                            <td><span class="badge badge-success">Entregado</span></td>
                            <td><button class="btn btn-sm" style="background: var(--primary); color: white; border-radius: 6px;">Detalles</button></td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    `;
    return getClientLayout(content, 'pedidos');
}

function getWalletPage() {
    const content = `
        <header class="header" style="margin-bottom: 24px;">
            <div class="header-left">
                <h2 style="font-weight: 800; color: #1e293b;">Mi Billetera</h2>
            </div>
        </header>

        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 16px; margin-bottom: 24px;">
            <div class="card-stat" style="background: linear-gradient(135deg, var(--primary), var(--primary-dark)); color: white; border-radius: 20px; margin-bottom: 0;">
                <div style="font-size: 13px; opacity: 0.9; margin-bottom: 8px; font-weight: 600;">Saldo Disponible</div>
                <div style="font-size: 28px; font-weight: 800; margin-bottom: 4px;">$250.50</div>
                <div style="font-size: 11px; opacity: 0.8; font-weight: 500;">Puedes usar para comprar</div>
            </div>
            <div class="card-stat" style="background: linear-gradient(135deg, var(--secondary), #ea580c); color: white; border-radius: 20px; margin-bottom: 0;">
                <div style="font-size: 13px; opacity: 0.9; margin-bottom: 8px; font-weight: 600;">Puntos Eco</div>
                <div style="font-size: 28px; font-weight: 800; margin-bottom: 4px;">340 pts</div>
                <div style="font-size: 11px; opacity: 0.8; font-weight: 500;">Canjea por descuentos</div>
            </div>
        </div>

        <div class="card-container" style="border-radius: 20px; border: 1px solid rgba(226, 232, 240, 0.6); box-shadow: 0 4px 15px rgba(0,0,0,0.01);">
            <div class="card-title" style="font-size: 16px; font-weight: 700;">
                <span><i class="fas fa-credit-card"></i> Métodos de Pago</span>
            </div>
            <div style="border: 2px solid #f1f5f9; padding: 15px; border-radius: 12px; display: flex; justify-content: space-between; align-items: center;">
                <div style="display: flex; align-items: center; gap: 12px;">
                    <div style="font-size: 28px;">💳</div>
                    <div>
                        <div style="font-weight: 700; color: #1e293b; font-size: 14px;">Visa **** 4242</div>
                        <div style="font-size: 11px; color: #94a3b8; font-weight: 500;">Vence 12/2028</div>
                    </div>
                </div>
                <span style="background: #d1fae5; color: #065f46; padding: 4px 12px; border-radius: 20px; font-size: 11px; font-weight: 700;">Principal</span>
            </div>
        </div>
    `;
    return getClientLayout(content, 'billetera');
}

// Páginas Admin
function getUsersPage() {
    return `
        <div class="main-layout">
            <aside class="sidebar">
                <div class="logo">
                    <i class="fas fa-leaf"></i> EcoJuntas
                </div>
                <nav class="nav-menu">
                    <li class="nav-item">
                        <a class="nav-link" onclick="router.navigate('/admin-dashboard')">
                            <i class="fas fa-chart-line"></i> Dashboard
                        </a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link active" onclick="router.navigate('/users')">
                            <i class="fas fa-users"></i> Usuarios
                        </a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link" onclick="router.navigate('/admin-products')">
                            <i class="fas fa-box"></i> Productos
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
                        <h2>Gestión de Usuarios</h2>
                    </div>
                    <div class="header-right">
                        <button class="btn btn-primary">+ Nuevo Usuario</button>
                    </div>
                </header>

                <div class="card-container">
                    <div class="card-title">
                        <span><i class="fas fa-users"></i> Usuarios Registrados</span>
                        <input type="search" placeholder="Buscar usuario..." style="padding: 8px 12px; border: 1px solid #e2e8f0; border-radius: 6px;">
                    </div>
                    <div class="table-responsive">
                        <table class="table">
                            <thead>
                                <tr>
                                    <th>Nombre</th>
                                    <th>Email</th>
                                    <th>Rol</th>
                                    <th>Fecha Registro</th>
                                    <th>Estado</th>
                                    <th>Acciones</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>Juan García</td>
                                    <td>juan@example.com</td>
                                    <td><span class="badge badge-pending">Cliente</span></td>
                                    <td>15/05/2024</td>
                                    <td><span class="badge badge-success">Activo</span></td>
                                    <td>
                                        <button class="btn btn-sm" style="background: var(--primary); color: white;">Editar</button>
                                        <button class="btn btn-sm" style="background: #ef4444; color: white;">Eliminar</button>
                                    </td>
                                </tr>
                                <tr>
                                    <td>María López</td>
                                    <td>maria@example.com</td>
                                    <td><span class="badge badge-pending">Cliente</span></td>
                                    <td>10/05/2024</td>
                                    <td><span class="badge badge-success">Activo</span></td>
                                    <td>
                                        <button class="btn btn-sm" style="background: var(--primary); color: white;">Editar</button>
                                        <button class="btn btn-sm" style="background: #ef4444; color: white;">Eliminar</button>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </main>
        </div>
    `;
}

function getAdminProductsPage() {
    return `
        <div class="main-layout">
            <aside class="sidebar">
                <div class="logo">
                    <i class="fas fa-leaf"></i> EcoJuntas
                </div>
                <nav class="nav-menu">
                    <li class="nav-item">
                        <a class="nav-link" onclick="router.navigate('/admin-dashboard')">
                            <i class="fas fa-chart-line"></i> Dashboard
                        </a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link active" onclick="router.navigate('/admin-products')">
                            <i class="fas fa-box"></i> Productos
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
                        <h2>Gestión de Productos</h2>
                    </div>
                    <div class="header-right">
                        <button class="btn btn-primary">+ Nuevo Producto</button>
                    </div>
                </header>

                <div class="card-container">
                    <div class="card-title">
                        <span><i class="fas fa-box"></i> Inventario</span>
                    </div>
                    <div class="table-responsive">
                        <table class="table">
                            <thead>
                                <tr>
                                    <th>Producto</th>
                                    <th>Categoría</th>
                                    <th>Precio</th>
                                    <th>Stock</th>
                                    <th>Ventas</th>
                                    <th>Acciones</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>Bolsas Ecológicas</td>
                                    <td>Accesorios</td>
                                    <td>$45.00</td>
                                    <td><span style="background: #d1fae5; padding: 4px 12px; border-radius: 20px; color: #065f46; font-weight: 600;">120</span></td>
                                    <td>342</td>
                                    <td>
                                        <button class="btn btn-sm" style="background: var(--primary); color: white;">Editar</button>
                                        <button class="btn btn-sm" style="background: #ef4444; color: white;">Eliminar</button>
                                    </td>
                                </tr>
                                <tr>
                                    <td>Plantas en Maceta</td>
                                    <td>Plantas</td>
                                    <td>$28.00</td>
                                    <td><span style="background: #fef3c7; padding: 4px 12px; border-radius: 20px; color: #92400e; font-weight: 600;">45</span></td>
                                    <td>156</td>
                                    <td>
                                        <button class="btn btn-sm" style="background: var(--primary); color: white;">Editar</button>
                                        <button class="btn btn-sm" style="background: #ef4444; color: white;">Eliminar</button>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </main>
        </div>
    `;
}

function getAdminOrdersPage() {
    return `
        <div class="main-layout">
            <aside class="sidebar">
                <div class="logo">
                    <i class="fas fa-leaf"></i> EcoJuntas
                </div>
                <nav class="nav-menu">
                    <li class="nav-item">
                        <a class="nav-link" onclick="router.navigate('/admin-dashboard')">
                            <i class="fas fa-chart-line"></i> Dashboard
                        </a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link active" onclick="router.navigate('/admin-orders')">
                            <i class="fas fa-receipt"></i> Pedidos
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
                        <h2>Gestión de Pedidos</h2>
                    </div>
                </header>

                <div class="card-container">
                    <div class="card-title">
                        <span><i class="fas fa-receipt"></i> Todos los Pedidos</span>
                    </div>
                    <div class="table-responsive">
                        <table class="table">
                            <thead>
                                <tr>
                                    <th>ID Pedido</th>
                                    <th>Cliente</th>
                                    <th>Monto</th>
                                    <th>Fecha</th>
                                    <th>Estado</th>
                                    <th>Acciones</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>#PED-001</td>
                                    <td>Juan García</td>
                                    <td>$89.99</td>
                                    <td>28/05/2024</td>
                                    <td><span class="badge badge-success">Completado</span></td>
                                    <td><button class="btn btn-sm" style="background: var(--primary); color: white;">Detalles</button></td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </main>
        </div>
    `;
}

function getReportsPage() {
    return `
        <div class="main-layout">
            <aside class="sidebar">
                <div class="logo">
                    <i class="fas fa-leaf"></i> EcoJuntas
                </div>
                <nav class="nav-menu">
                    <li class="nav-item">
                        <a class="nav-link" onclick="router.navigate('/admin-dashboard')">
                            <i class="fas fa-chart-line"></i> Dashboard
                        </a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link active" onclick="router.navigate('/reports')">
                            <i class="fas fa-file-alt"></i> Reportes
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
                        <h2>Reportes</h2>
                    </div>
                </header>

                <div class="card-container">
                    <div class="card-title">
                        <span><i class="fas fa-chart-bar"></i> Reportes Disponibles</span>
                    </div>
                    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 20px;">
                        <div style="border: 2px solid var(--primary); padding: 20px; border-radius: 12px; text-align: center; cursor: pointer;">
                            <div style="font-size: 32px; margin-bottom: 10px;">📊</div>
                            <h4 style="color: #1e293b; margin-bottom: 5px;">Ventas Mensuales</h4>
                            <p style="color: #94a3b8; font-size: 12px;">Ingresos y análisis</p>
                            <button class="btn btn-primary" style="margin-top: 10px; width: 100%;">Descargar</button>
                        </div>
                        <div style="border: 2px solid var(--secondary); padding: 20px; border-radius: 12px; text-align: center; cursor: pointer;">
                            <div style="font-size: 32px; margin-bottom: 10px;">👥</div>
                            <h4 style="color: #1e293b; margin-bottom: 5px;">Usuarios Nuevos</h4>
                            <p style="color: #94a3b8; font-size: 12px;">Registros y retención</p>
                            <button class="btn btn-secondary" style="margin-top: 10px; width: 100%;">Descargar</button>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    `;
}

function getSettingsPage() {
    return `
        <div class="main-layout">
            <aside class="sidebar">
                <div class="logo">
                    <i class="fas fa-leaf"></i> EcoJuntas
                </div>
                <nav class="nav-menu">
                    <li class="nav-item">
                        <a class="nav-link" onclick="router.navigate('/admin-dashboard')">
                            <i class="fas fa-chart-line"></i> Dashboard
                        </a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link active" onclick="router.navigate('/settings')">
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
                        <h2>Configuración</h2>
                    </div>
                </header>

                <div class="profile-section">
                    <h4>Configuración General</h4>
                    <div style="display: grid; gap: 15px;">
                        <div class="info-row">
                            <span class="info-label">Nombre de Sitio</span>
                            <input type="text" value="EcoJuntas" style="flex: 1; padding: 8px 12px; border: 1px solid #e2e8f0; border-radius: 6px;">
                        </div>
                        <div class="info-row">
                            <span class="info-label">Email de Contacto</span>
                            <input type="email" value="admin@ecojuntas.com" style="flex: 1; padding: 8px 12px; border: 1px solid #e2e8f0; border-radius: 6px;">
                        </div>
                        <div class="info-row">
                            <span class="info-label">Teléfono</span>
                            <input type="tel" value="+1 234 567 8900" style="flex: 1; padding: 8px 12px; border: 1px solid #e2e8f0; border-radius: 6px;">
                        </div>
                        <div style="margin-top: 15px;">
                            <button class="btn btn-primary">Guardar Cambios</button>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    `;
}

// Inicialización de la aplicación
document.addEventListener('DOMContentLoaded', function() {
    setupRoutes();
    
    // Si el usuario está autenticado, ir a dashboard, si no, ir a login
    if (auth.isAuthenticated()) {
        if (auth.isAdmin()) {
            router.navigate('/admin-dashboard');
        } else {
            router.navigate('/dashboard');
        }
    } else {
        router.navigate('/login');
    }
});
