// Páginas de Cliente e Integración de Ancón Recicla

// --- PÁGINA DE PERFIL ---
function getProfilePage() {
    const user = auth.getUser();
    const name = user ? user.name : "Vecino";
    const email = user ? user.email : "";
    const phone = user ? user.phone : "";
    const company = user ? user.company : "";
    const joinDate = user ? user.joinDate : "";
    const avatar = user ? user.avatar : "👤";

    const content = `
        <header class="header" style="margin-bottom: 24px;">
            <div class="header-left">
                <h2 style="font-weight: 800; color: #1e293b;">Mi Perfil</h2>
            </div>
        </header>

        <div class="profile-header" style="margin-bottom: 24px; display: flex; flex-direction: column; align-items: center; text-align: center; gap: 15px; padding: 24px; background: white; border-radius: 20px; box-shadow: 0 4px 15px rgba(0,0,0,0.01); border: 1px solid rgba(226, 232, 240, 0.6);">
            <div class="profile-avatar" style="width: 100px; height: 100px; font-size: 44px; border-radius: 50%; display: flex; align-items: center; justify-content: center; background: linear-gradient(135deg, var(--primary), var(--secondary)); color: white;">
                ${avatar}
            </div>
            <div class="profile-info">
                <h3 style="font-size: 22px; font-weight: 800; color: #1e293b; margin-bottom: 4px;">${name}</h3>
                <p style="color: #64748b; font-size: 14px; margin-bottom: 12px;">${email}</p>
                <span class="profile-status" style="background-color: #dcfce7; color: #15803d; padding: 4px 12px; border-radius: 20px; font-size: 11px; font-weight: 700;">✓ Vecino Activo</span>
                
                <div class="profile-actions" style="display: flex; gap: 10px; margin-top: 20px; justify-content: center; width: 100%;">
                    <button class="btn-profile" onclick="openEditModal()" style="padding: 8px 16px; border: 1.5px solid var(--primary); background: transparent; color: var(--primary); border-radius: 12px; font-size: 12px; font-weight: 700; cursor: pointer;">
                        <i class="fas fa-edit"></i> Editar
                    </button>
                    <button class="btn-profile" onclick="openChangePasswordModal()" style="padding: 8px 16px; border: 1.5px solid #cbd5e1; background: transparent; color: #475569; border-radius: 12px; font-size: 12px; font-weight: 700; cursor: pointer;">
                        <i class="fas fa-lock"></i> Contraseña
                    </button>
                </div>
            </div>
        </div>

        <div style="display: grid; gap: 16px; margin-bottom: 24px;">
            <div class="profile-section" style="background: white; border-radius: 20px; padding: 20px; border: 1px solid rgba(226, 232, 240, 0.6);">
                <h4 style="font-size: 15px; font-weight: 700; color: #1e293b; border-bottom: 1px solid #f1f5f9; padding-bottom: 10px; margin-bottom: 15px;">Información Personal</h4>
                <div class="info-row">
                    <span class="info-label">Nombre Completo</span>
                    <span class="info-value" id="prof-name-val">${name}</span>
                </div>
                <div class="info-row">
                    <span class="info-label">Email</span>
                    <span class="info-value">${email}</span>
                </div>
                <div class="info-row">
                    <span class="info-label">Teléfono</span>
                    <span class="info-value" id="prof-phone-val">${phone}</span>
                </div>
                <div class="info-row">
                    <span class="info-label">Empresa</span>
                    <span class="info-value" id="prof-company-val">${company || 'N/A'}</span>
                </div>
            </div>

            <div class="profile-section" style="background: white; border-radius: 20px; padding: 20px; border: 1px solid rgba(226, 232, 240, 0.6);">
                <h4 style="font-size: 15px; font-weight: 700; color: #1e293b; border-bottom: 1px solid #f1f5f9; padding-bottom: 10px; margin-bottom: 15px;">Estadísticas Eco</h4>
                <div class="info-row">
                    <span class="info-label">Miembro desde</span>
                    <span class="info-value">${joinDate}</span>
                </div>
                <div class="info-row">
                    <span class="info-label">Puntos Verdes</span>
                    <span class="info-value" style="color: var(--primary); font-weight: 700;">340 pts</span>
                </div>
                <div class="info-row">
                    <span class="info-label">Retos Completados</span>
                    <span class="info-value">1</span>
                </div>
                <div class="info-row">
                    <span class="info-label">Medallas Ganadas</span>
                    <span class="info-value">🥇 🌿 🌟 (3)</span>
                </div>
            </div>
        </div>

        <div style="margin-top: 24px; padding-bottom: 20px;">
            <button class="btn btn-danger" onclick="logout()" style="width: 100%; justify-content: center; padding: 14px; border-radius: 16px;">
                <i class="fas fa-sign-out-alt"></i> Cerrar Sesión
            </button>
        </div>

        <!-- Modal Editar Perfil -->
        <div id="editModal" class="modal-overlay">
            <div class="modal-content">
                <div class="modal-header">
                    <h3>Editar Perfil</h3>
                    <button class="close-btn" onclick="closeEditModal()">&times;</button>
                </div>
                <form id="editForm">
                    <div class="form-group">
                        <label>Nombre</label>
                        <input type="text" id="editName" value="${name}" required>
                    </div>
                    <div class="form-group">
                        <label>Teléfono</label>
                        <input type="tel" id="editPhone" value="${phone}" required>
                    </div>
                    <div class="form-group">
                        <label>Empresa</label>
                        <input type="text" id="editCompany" value="${company || ''}">
                    </div>
                    <button type="submit" class="btn-auth">Guardar Cambios</button>
                </form>
            </div>
        </div>

        <!-- Modal Cambiar Contraseña -->
        <div id="passwordModal" class="modal-overlay">
            <div class="modal-content">
                <div class="modal-header">
                    <h3>Cambiar Contraseña</h3>
                    <button class="close-btn" onclick="closePasswordModal()">&times;</button>
                </div>
                <form id="passwordForm">
                    <div class="form-group">
                        <label>Contraseña Actual</label>
                        <input type="password" required placeholder="••••••••">
                    </div>
                    <div class="form-group">
                        <label>Nueva Contraseña</label>
                        <input type="password" required placeholder="••••••••">
                    </div>
                    <div class="form-group">
                        <label>Confirmar Contraseña</label>
                        <input type="password" required placeholder="••••••••">
                    </div>
                    <button type="submit" class="btn-auth">Actualizar Contraseña</button>
                </form>
            </div>
        </div>
    `;

    return getClientLayout(content, 'perfil');
}

function init_profile() {
    if (!auth.isAuthenticated()) {
        router.navigate('/login');
        return;
    }
    
    // Configurar el guardado del perfil
    const editForm = document.getElementById('editForm');
    if (editForm) {
        editForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const user = auth.getUser();
            user.name = document.getElementById('editName').value;
            user.phone = document.getElementById('editPhone').value;
            user.company = document.getElementById('editCompany').value;
            auth.saveUser(user);
            closeEditModal();
            router.navigate('/profile');
        });
    }

    const passwordForm = document.getElementById('passwordForm');
    if (passwordForm) {
        passwordForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Contraseña actualizada correctamente.');
            closePasswordModal();
        });
    }
}

function openEditModal() {
    document.getElementById('editModal').classList.add('active');
}

function closeEditModal() {
    document.getElementById('editModal').classList.remove('active');
}

function openChangePasswordModal() {
    document.getElementById('passwordModal').classList.add('active');
}

function closePasswordModal() {
    document.getElementById('passwordModal').classList.remove('active');
}


// --- PÁGINA DE PRODUCTOS ---
function getProductsPage() {
    const content = `
        <header class="header" style="margin-bottom: 24px;">
            <div class="header-left">
                <h2 style="font-weight: 800; color: #1e293b;">Nuestros Productos</h2>
            </div>
        </header>

        <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 20px; margin-bottom: 30px;">
            <div style="background: white; border-radius: 20px; overflow: hidden; box-shadow: 0 4px 15px rgba(0,0,0,0.01); border: 1px solid rgba(226, 232, 240, 0.6); transition: all 0.3s ease;" class="product-card">
                <div style="background: linear-gradient(135deg, #10b981, #059669); height: 160px; display: flex; align-items: center; justify-content: center; font-size: 60px;">♻️</div>
                <div style="padding: 20px;">
                    <h4 style="color: #1e293b; font-weight: 700; margin-bottom: 5px; font-size: 16px;">Bolsas Ecológicas</h4>
                    <p style="color: #94a3b8; font-size: 12px; margin-bottom: 15px; font-weight: 500;">Pack x10 bolsas reutilizables</p>
                    <div style="display: flex; justify-content: space-between; align-items: center;">
                        <span style="font-size: 18px; font-weight: 800; color: var(--primary);">$45.00</span>
                        <button class="btn btn-primary" onclick="alert('Pedido registrado. ¡Pagarás con Puntos Eco o Efectivo al retirar!')" style="padding: 8px 16px; border-radius: 10px; font-size: 12px;">Comprar</button>
                    </div>
                </div>
            </div>

            <div style="background: white; border-radius: 20px; overflow: hidden; box-shadow: 0 4px 15px rgba(0,0,0,0.01); border: 1px solid rgba(226, 232, 240, 0.6); transition: all 0.3s ease;" class="product-card">
                <div style="background: linear-gradient(135deg, #f97316, #ea580c); height: 160px; display: flex; align-items: center; justify-content: center; font-size: 60px;">🧴</div>
                <div style="padding: 20px;">
                    <h4 style="color: #1e293b; font-weight: 700; margin-bottom: 5px; font-size: 16px;">Botellas Reutilizables</h4>
                    <p style="color: #94a3b8; font-size: 12px; margin-bottom: 15px; font-weight: 500;">Acero inoxidable 500ml</p>
                    <div style="display: flex; justify-content: space-between; align-items: center;">
                        <span style="font-size: 18px; font-weight: 800; color: var(--primary);">$32.50</span>
                        <button class="btn btn-primary" onclick="alert('Pedido registrado. ¡Pagarás con Puntos Eco o Efectivo al retirar!')" style="padding: 8px 16px; border-radius: 10px; font-size: 12px;">Comprar</button>
                    </div>
                </div>
            </div>

            <div style="background: white; border-radius: 20px; overflow: hidden; box-shadow: 0 4px 15px rgba(0,0,0,0.01); border: 1px solid rgba(226, 232, 240, 0.6); transition: all 0.3s ease;" class="product-card">
                <div style="background: linear-gradient(135deg, #8b5cf6, #7c3aed); height: 160px; display: flex; align-items: center; justify-content: center; font-size: 60px;">🌱</div>
                <div style="padding: 20px;">
                    <h4 style="color: #1e293b; font-weight: 700; margin-bottom: 5px; font-size: 16px;">Plantas en Maceta</h4>
                    <p style="color: #94a3b8; font-size: 12px; margin-bottom: 15px; font-weight: 500;">Succulentas variadas</p>
                    <div style="display: flex; justify-content: space-between; align-items: center;">
                        <span style="font-size: 18px; font-weight: 800; color: var(--primary);">$28.00</span>
                        <button class="btn btn-primary" onclick="alert('Pedido registrado. ¡Pagarás con Puntos Eco o Efectivo al retirar!')" style="padding: 8px 16px; border-radius: 10px; font-size: 12px;">Comprar</button>
                    </div>
                </div>
            </div>
        </div>
    `;
    return getClientLayout(content, 'productos');
}

function init_products() {
    if (!auth.isAuthenticated()) {
        router.navigate('/login');
    }
}


// --- PÁGINA DE RECICLAJE (ANCÓN RECICLA MOCKUPS) ---

let currentReciclarTabState = 'aprende';
let selectedWasteItem = null;

function getReciclarPage() {
    const reciclarContent = `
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

        <!-- Pill Nav Selector (Pestañas Aprende y Clasificador) -->
        <div class="pill-nav-container">
            <button id="pill-btn-aprende" class="pill-nav-item active" onclick="selectReciclarTab('aprende')">
                📚 Aprende
            </button>
            <button id="pill-btn-clasificar" class="pill-nav-item" onclick="selectReciclarTab('clasificar')">
                🔍 Clasificador
            </button>
        </div>

        <!-- TAB APRENDE CONTAINER -->
        <div id="reciclar-aprende-container">
            <!-- Main Grid view -->
            <div id="reciclar-aprende-main">
                <h3 class="app-section-title">¿Cómo reciclar?</h3>
                <div class="category-grid">
                    <div class="category-card papel" onclick="showReciclarCategory('papel')">
                        <span class="category-card-icon">📄</span>
                        <div class="category-card-name">Papel</div>
                        <span class="category-card-badge">Contenedor Azul</span>
                    </div>
                    
                    <div class="category-card carton" onclick="showReciclarCategory('carton')">
                        <span class="category-card-icon">📦</span>
                        <div class="category-card-name">Cartón</div>
                        <span class="category-card-badge">Contenedor Azul</span>
                    </div>
                    
                    <div class="category-card vidrio" onclick="showReciclarCategory('vidrio')">
                        <span class="category-card-icon">🫙</span>
                        <div class="category-card-name">Vidrio</div>
                        <span class="category-card-badge">Contenedor Verde</span>
                    </div>
                    
                    <div class="category-card plastico" onclick="showReciclarCategory('plastico')">
                        <span class="category-card-icon">♻️</span>
                        <div class="category-card-name">Plástico</div>
                        <span class="category-card-badge">Contenedor Amarillo</span>
                    </div>
                    
                    <div class="category-card organico" onclick="showReciclarCategory('organico')">
                        <span class="category-card-icon">🌱</span>
                        <div class="category-card-name">Orgánico</div>
                        <span class="category-card-badge">Contenedor Marrón</span>
                    </div>
                    
                    <div class="category-card metales" onclick="showReciclarCategory('metales')">
                        <span class="category-card-icon">🥫</span>
                        <div class="category-card-name">Metales</div>
                        <span class="category-card-badge">Contenedor Amarillo</span>
                    </div>
                </div>
            </div>
            
            <!-- Detail Category view (hidden initially) -->
            <div id="reciclar-aprende-detail" style="display: none;"></div>
        </div>

        <!-- TAB CLASIFICADOR CONTAINER -->
        <div id="reciclar-clasificar-container" style="display: none;">
            <h3 class="app-section-title" style="margin-bottom: 4px;">Clasificador de residuos</h3>
            <p style="font-size: 13px; color: #64748b; font-weight: 500; margin-bottom: 20px;">Toca un objeto y te decimos dónde tirarlo</p>
            
            <!-- Search Bar -->
            <div class="search-bar-container">
                <i class="fas fa-search search-bar-icon"></i>
                <input type="text" id="waste-search-input" class="search-bar-input" placeholder="Ej: botella de vidrio...">
            </div>

            <!-- Big Highlighted Result Card (shows on select) -->
            <div id="classifier-highlight-card" style="display: none; margin-bottom: 20px;"></div>

            <!-- Waste Grid -->
            <div class="waste-grid" id="waste-cards-grid">
                <!-- Will be dynamically populated -->
            </div>
        </div>
    `;

    return getClientLayout(reciclarContent, 'reciclar');
}

function selectReciclarTab(tab) {
    currentReciclarTabState = tab;
    
    const btnAprende = document.getElementById('pill-btn-aprende');
    const btnClasificar = document.getElementById('pill-btn-clasificar');
    const containerAprende = document.getElementById('reciclar-aprende-container');
    const containerClasificar = document.getElementById('reciclar-clasificar-container');
    
    if (btnAprende && btnClasificar && containerAprende && containerClasificar) {
        if (tab === 'aprende') {
            btnAprende.classList.add('active');
            btnClasificar.classList.remove('active');
            containerAprende.style.display = 'block';
            containerClasificar.style.display = 'none';
        } else {
            btnAprende.classList.remove('active');
            btnClasificar.classList.add('active');
            containerAprende.style.display = 'none';
            containerClasificar.style.display = 'block';
            
            // Popular lista clasificador
            filterWasteClassifier(document.getElementById('waste-search-input')?.value || '');
        }
    }
}

function showReciclarCategory(category) {
    const mainView = document.getElementById('reciclar-aprende-main');
    const detailView = document.getElementById('reciclar-aprende-detail');
    
    if (!mainView || !detailView) return;
    
    const categoryDetails = {
        papel: {
            title: 'Papel',
            badgeClass: 'azul',
            badgeText: 'Contenedor Azul',
            icon: '📄',
            bgColor: '#eef2ff',
            yes: ['Periódicos y revistas', 'Cuadernos y hojas sueltas', 'Sobres sin ventana plástica', 'Bolsas de papel', 'Papel de regalo sin brillo'],
            no: ['Papel higiénico usado', 'Servilletas sucias', 'Papel de regalo brillante o plastificado', 'Cartones sucios de comida']
        },
        carton: {
            title: 'Cartón',
            badgeClass: 'azul',
            badgeText: 'Contenedor Azul',
            icon: '📦',
            bgColor: '#f5f3ff',
            yes: ['Cajas de cartón desarmadas', 'Tubos de cartón de papel', 'Hueveras de cartón', 'Cajas de cereales limpias'],
            no: ['Cajas de pizza con grasa', 'Cartón plastificado o encerado']
        },
        vidrio: {
            title: 'Vidrio',
            badgeClass: 'verde',
            badgeText: 'Contenedor Verde',
            icon: '🫙',
            bgColor: '#ecfdf5',
            yes: ['Botellas de vidrio (limpias)', 'Frascos de conservas', 'Tarros de vidrio de perfume', 'Frascos de mermelada'],
            no: ['Vasos y copas de cristal', 'Espejos o ventanas', 'Focos y fluorescentes', 'Cerámica o vajilla']
        },
        plastico: {
            title: 'Plástico',
            badgeClass: 'amarillo',
            badgeText: 'Contenedor Amarillo',
            icon: '♻️',
            bgColor: '#fffbeb',
            yes: ['Botellas de agua y gaseosa', 'Envases de champú y jabón', 'Bolsas de plástico limpias', 'Tapas plásticas'],
            no: ['Envases de tecnopor', 'Envases de medicamentos', 'Cables o plásticos duros', 'Bolsas sucias con comida']
        },
        organico: {
            title: 'Orgánico',
            badgeClass: 'marron',
            badgeText: 'Contenedor Marrón',
            icon: '🌱',
            bgColor: '#fdf8e2',
            yes: ['Restos de verduras y frutas', 'Hojas y flores secas', 'Restos de café y té', 'Cáscaras de huevo'],
            no: ['Huesos o restos de carne', 'Excrementos de mascotas', 'Aceites o grasas', 'Colillas de cigarro']
        },
        metales: {
            title: 'Metales',
            badgeClass: 'amarillo',
            badgeText: 'Contenedor Amarillo',
            icon: '🥫',
            bgColor: '#f1f5f9',
            yes: ['Latas de conserva (atún)', 'Latas de bebidas', 'Tapas de metal', 'Papel aluminio limpio'],
            no: ['Latas de pintura o aerosoles', 'Pilas y baterías', 'Metales oxidados', 'Electrodomésticos']
        }
    };
    
    const details = categoryDetails[category];
    if (!details) return;
    
    detailView.innerHTML = `
        <div class="back-btn-container">
            <a class="back-link" onclick="goBackToReciclarAprende()"><i class="fas fa-arrow-left"></i> Volver</a>
        </div>
        
        <div class="detail-header-card" style="background-color: ${details.bgColor};">
            <div style="font-size: 48px; filter: drop-shadow(0 4px 6px rgba(0,0,0,0.05));">${details.icon}</div>
            <div class="detail-header-info">
                <h2 style="margin: 0; font-weight: 800; color: #1e293b; font-size: 24px;">${details.title}</h2>
                <span class="container-badge ${details.badgeClass}" style="margin-top: 6px;">${details.badgeText}</span>
            </div>
        </div>
        
        <div class="detail-list-card yes">
            <div class="detail-list-title">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" style="margin-top: -2px;">
                    <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2m-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                </svg>
                Sí van
            </div>
            <ul class="detail-items-list">
                ${details.yes.map(item => `
                    <li class="detail-item-row">
                        <i class="fas fa-check"></i>
                        <span>${item}</span>
                    </li>
                `).join('')}
            </ul>
        </div>
        
        <div class="detail-list-card no">
            <div class="detail-list-title">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" style="margin-top: -2px;">
                    <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2m5 11.59L15.59 15 12 11.41 8.41 15 7 13.59 10.59 10 7 6.41 8.41 5 12 8.59 15.59 5 17 6.41 13.41 10 17 13.59z" />
                </svg>
                No van
            </div>
            <ul class="detail-items-list">
                ${details.no.map(item => `
                    <li class="detail-item-row">
                        <i class="fas fa-times"></i>
                        <span>${item}</span>
                    </li>
                `).join('')}
            </ul>
        </div>
        <div style="height: 30px;"></div>
    `;
    
    mainView.style.display = 'none';
    detailView.style.display = 'block';
}

function goBackToReciclarAprende() {
    const mainView = document.getElementById('reciclar-aprende-main');
    const detailView = document.getElementById('reciclar-aprende-detail');
    if (mainView && detailView) {
        mainView.style.display = 'block';
        detailView.style.display = 'none';
    }
}

// Catálogo de residuos
const wasteItems = [
    { name: 'Botella de vidrio', dest: 'Verde', destClass: 'verde', icon: '🫙', desc: 'Vino, agua, cerveza' },
    { name: 'Caja de cartón', dest: 'Azul', destClass: 'azul', icon: '📦', desc: 'Cajas, embalajes, envases' },
    { name: 'Restos de comida', dest: 'Marrón', destClass: 'marron', icon: '🥗', desc: 'Frutas, verduras, cáscaras' },
    { name: 'Lata de atún', dest: 'Amarillo', destClass: 'amarillo', icon: '🥫', desc: 'Conservas, latas de metal' },
    { name: 'Botella de agua', dest: 'Amarillo', destClass: 'amarillo', icon: '💧', desc: 'Gaseosas, agua, jugos' },
    { name: 'Periódico', dest: 'Azul', destClass: 'azul', icon: '📰', desc: 'Revistas, papeles, cuadernos' },
    { name: 'Cáscara de plátano', dest: 'Marrón', destClass: 'marron', icon: '🍌', desc: 'Desechos orgánicos' },
    { name: 'Lata de gaseosa', dest: 'Amarillo', destClass: 'amarillo', icon: '🥤', desc: 'Refrescos, aluminio, latas' },
    { name: 'Frasco de mermelada', dest: 'Verde', destClass: 'verde', icon: '🍯', desc: 'Recipientes de vidrio, tarros' },
    { name: 'Bolsa de plástico', dest: 'Azul', destClass: 'azul', icon: '🛍️', desc: 'Bolsas de compras, empaques' }
];

function selectWasteItem(name) {
    const item = wasteItems.find(w => w.name.toLowerCase() === name.toLowerCase());
    if (item) {
        selectedWasteItem = item;
        const searchInput = document.getElementById('waste-search-input');
        if (searchInput) {
            searchInput.value = item.name;
        }
        filterWasteClassifier(item.name);
    }
}

function clearClassifierSearch() {
    selectedWasteItem = null;
    const searchInput = document.getElementById('waste-search-input');
    if (searchInput) {
        searchInput.value = '';
    }
    filterWasteClassifier('');
}

function filterWasteClassifier(query) {
    const grid = document.getElementById('waste-cards-grid');
    const highlightCard = document.getElementById('classifier-highlight-card');
    if (!grid || !highlightCard) return;
    
    // Si hay un item seleccionado, o la query es idéntica a un item de la lista
    const exactMatch = selectedWasteItem || wasteItems.find(item => item.name.toLowerCase() === query.trim().toLowerCase());
    
    if (exactMatch) {
        // Mostrar tarjeta destacada (Estilo de la imagen 5 del mockup)
        highlightCard.innerHTML = `
            <div class="result-highlight-card">
                <span class="result-large-icon">${exactMatch.icon}</span>
                <h3 class="result-title">${exactMatch.name}</h3>
                <p class="result-subtitle">${exactMatch.desc}</p>
                <button class="result-container-pill-btn color-${exactMatch.destClass}">
                    <span class="pill-dot"></span>
                    <span style="font-weight: 700;">→ Contenedor ${exactMatch.dest}</span>
                </button>
                <a class="classify-another-link" onclick="clearClassifierSearch()">Clasificar otro →</a>
            </div>
        `;
        highlightCard.style.display = 'block';
    } else {
        highlightCard.style.display = 'none';
    }
    
    const filtered = wasteItems.filter(item => 
        item.name.toLowerCase().includes(query.toLowerCase()) ||
        item.dest.toLowerCase().includes(query.toLowerCase())
    );
    
    if (filtered.length === 0) {
        grid.innerHTML = `
            <div style="grid-column: span 2; text-align: center; padding: 40px; color: #94a3b8; font-weight: 500;">
                <i class="fas fa-search" style="font-size: 32px; margin-bottom: 12px; display: block;"></i>
                No se encontraron resultados
            </div>
        `;
        return;
    }
    
    grid.innerHTML = filtered.map(item => `
        <div class="waste-card" onclick="selectWasteItem('${item.name}')">
            <span class="waste-card-icon">${item.icon}</span>
            <div class="waste-card-info">
                <div class="waste-card-name">${item.name}</div>
                <div class="waste-card-dest ${item.destClass}">${item.dest}</div>
            </div>
        </div>
    `).join('');
}

function init_reciclar() {
    if (!auth.isAuthenticated()) {
        router.navigate('/login');
        return;
    }
    
    // Add input listener
    const searchInput = document.getElementById('waste-search-input');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            selectedWasteItem = null; // reset if typing
            filterWasteClassifier(e.target.value);
        });
    }
    
    // Set initial tab state
    selectReciclarTab(currentReciclarTabState);
}


// --- PÁGINA DE HORARIOS ---
function getHorariosPage() {
    const schedules = `
        <div class="mobile-app-header">
            <div class="brand-container">
                <span class="brand-icon-circle"><i class="fas fa-calendar-alt"></i></span>
                <span>Horarios</span>
            </div>
            <button class="notification-bell-btn" onclick="router.navigate('/dashboard')">
                <i class="fas fa-home"></i>
            </button>
        </div>

        <div class="info-banner-card warning" style="margin-bottom: 24px;">
            <div class="info-banner-icon-wrapper"><i class="fas fa-truck"></i></div>
            <div class="info-banner-text">
                <div class="info-banner-title">Recolección mañana</div>
                <div class="info-banner-desc">Zona A · Reciclables · 7:00–10:00 am</div>
                <div class="info-banner-sub">Saca tus residuos clasificados esta noche</div>
            </div>
        </div>

        <h3 class="section-title">Calendario por Zonas</h3>
        
        <div style="display: grid; gap: 16px; margin-bottom: 24px;">
            <div class="progress-card" style="border-left: 5px solid #10b981; padding: 16px 20px; margin-bottom: 0;">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
                    <span style="font-weight: 700; color: #1e293b; font-size: 15px;">Zona A - Ancón Centro</span>
                    <span class="badge badge-success">Mañana</span>
                </div>
                <div style="font-size: 13px; color: #64748b; margin-bottom: 10px;">
                    <i class="fas fa-redo" style="color: var(--primary); margin-right: 6px;"></i> Lunes, Miércoles y Viernes
                </div>
                <div style="font-size: 12px; font-weight: 600; color: #334155;">
                    Residuos: Papel, Cartón, Plástico, Metales
                </div>
            </div>

            <div class="progress-card" style="border-left: 5px solid #3b82f6; padding: 16px 20px; margin-bottom: 0;">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
                    <span style="font-weight: 700; color: #1e293b; font-size: 15px;">Zona B - Las Brisas</span>
                    <span class="badge badge-pending">Martes 30</span>
                </div>
                <div style="font-size: 13px; color: #64748b; margin-bottom: 10px;">
                    <i class="fas fa-redo" style="color: #3b82f6; margin-right: 6px;"></i> Martes y Jueves
                </div>
                <div style="font-size: 12px; font-weight: 600; color: #334155;">
                    Residuos: Orgánicos y Vidrio
                </div>
            </div>

            <div class="progress-card" style="border-left: 5px solid #f59e0b; padding: 16px 20px; margin-bottom: 0;">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
                    <span style="font-weight: 700; color: #1e293b; font-size: 15px;">Zona C - Balneario</span>
                    <span class="badge badge-pending">Sábado 3</span>
                </div>
                <div style="font-size: 13px; color: #64748b; margin-bottom: 10px;">
                    <i class="fas fa-redo" style="color: #f59e0b; margin-right: 6px;"></i> Sábados
                </div>
                <div style="font-size: 12px; font-weight: 600; color: #334155;">
                    Residuos: Todo tipo clasificado
                </div>
            </div>
        </div>

        <div class="info-banner-card success">
            <div class="info-banner-icon-wrapper"><i class="fas fa-info-circle"></i></div>
            <div class="info-banner-text">
                <div class="info-banner-title">Punto Ecológico Fijo</div>
                <div class="info-banner-desc">Plaza de Armas de Ancón</div>
                <div class="info-banner-sub" style="font-weight: 500;">Lunes a Sábado de 8:00 am a 6:00 pm. Recibe el doble de Puntos Eco.</div>
            </div>
        </div>
    `;
    return getClientLayout(schedules, 'horarios');
}

function init_horarios() {
    if (!auth.isAuthenticated()) {
        router.navigate('/login');
    }
}


// --- PÁGINA DE RETOS ---
function getRetosPage() {
    const content = `
        <div class="mobile-app-header">
            <div class="brand-container">
                <span class="brand-icon-circle"><i class="fas fa-trophy"></i></span>
                <span>Retos y Logros</span>
            </div>
            <button class="notification-bell-btn" onclick="router.navigate('/dashboard')">
                <i class="fas fa-home"></i>
            </button>
        </div>

        <!-- Stats Overview -->
        <div class="progress-card" style="margin-bottom: 24px;">
            <div class="progress-stats-row">
                <div class="progress-stat-col">
                    <span class="progress-number eco">340</span>
                    <span class="progress-label">Puntos Eco</span>
                </div>
                <div class="progress-stat-col">
                    <span class="progress-number retos">3</span>
                    <span class="progress-label">Retos Activos</span>
                </div>
                <div class="progress-stat-col">
                    <span class="progress-number medallas">3</span>
                    <span class="progress-label">Medallas</span>
                </div>
            </div>
        </div>

        <h3 class="section-title">Retos Activos</h3>
        
        <div style="display: flex; flex-direction: column; gap: 16px; margin-bottom: 24px;">
            <div class="challenge-card" style="margin-bottom: 0;">
                <div class="challenge-header">
                    <div class="challenge-title">Reciclar 10 botellas plásticas</div>
                    <span class="challenge-reward">+50 Puntos</span>
                </div>
                <div class="challenge-desc">Desecha botellas de plástico PET en el contenedor amarillo.</div>
                <div class="challenge-progress-bar-bg">
                    <div class="challenge-progress-bar-fill" style="width: 70%;"></div>
                </div>
                <div class="challenge-progress-text">
                    <span>7 de 10 botellas</span>
                    <span class="badge-challenge-status active">En progreso</span>
                </div>
            </div>

            <div class="challenge-card" style="margin-bottom: 0;">
                <div class="challenge-header">
                    <div class="challenge-title">Separar residuos orgánicos</div>
                    <span class="challenge-reward">+80 Puntos</span>
                </div>
                <div class="challenge-desc">Completar 3 entregas consecutivas de desechos orgánicos en la Zona A.</div>
                <div class="challenge-progress-bar-bg">
                    <div class="challenge-progress-bar-fill" style="width: 33%;"></div>
                </div>
                <div class="challenge-progress-text">
                    <span>1 de 3 entregas</span>
                    <span class="badge-challenge-status active">En progreso</span>
                </div>
            </div>

            <div class="challenge-card" style="margin-bottom: 0;">
                <div class="challenge-header">
                    <div class="challenge-title">Vecino Informado</div>
                    <span class="challenge-reward">+30 Puntos</span>
                </div>
                <div class="challenge-desc">Lee la guía completa sobre cómo reciclar Cartón en la pestaña Aprende.</div>
                <div class="challenge-progress-bar-bg">
                    <div class="challenge-progress-bar-fill" style="width: 100%;"></div>
                </div>
                <div class="challenge-progress-text">
                    <span>Completado</span>
                    <span class="badge-challenge-status completed">Completado</span>
                </div>
            </div>
        </div>

        <h3 class="section-title">Mis Medallas</h3>
        <div class="progress-card" style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 15px; text-align: center;">
            <div>
                <div style="font-size: 36px; margin-bottom: 8px;">🥇</div>
                <div style="font-weight: 700; font-size: 11px; color: #1e293b; line-height: 1.2;">Primer Reciclaje</div>
                <div style="font-size: 9px; color: #94a3b8; margin-top: 4px;">Mayo 2026</div>
            </div>
            <div>
                <div style="font-size: 36px; margin-bottom: 8px;">🌿</div>
                <div style="font-weight: 700; font-size: 11px; color: #1e293b; line-height: 1.2;">Defensor Verde</div>
                <div style="font-size: 9px; color: #94a3b8; margin-top: 4px;">Mayo 2026</div>
            </div>
            <div>
                <div style="font-size: 36px; margin-bottom: 8px;">🌟</div>
                <div style="font-weight: 700; font-size: 11px; color: #1e293b; line-height: 1.2;">Vecino Ejemplar</div>
                <div style="font-size: 9px; color: #94a3b8; margin-top: 4px;">Mayo 2026</div>
            </div>
        </div>
    `;
    return getClientLayout(content, 'retos');
}

function init_retos() {
    if (!auth.isAuthenticated()) {
        router.navigate('/login');
    }
}
