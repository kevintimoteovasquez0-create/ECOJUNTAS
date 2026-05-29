# 🌿 EcoJuntas - Aplicación Móvil

Una aplicación web moderna y responsive para un marketplace ecológico con soporte para clientes y administradores.

## ✨ Características

### 👥 Autenticación
- ✅ Pantalla de Login con validación
- ✅ Pantalla de Registro con múltiples campos
- ✅ Roles: Cliente y Administrador
- ✅ Persistencia de sesión en localStorage

### 🛍️ Para Clientes
- **Dashboard**: Estadísticas, pedidos recientes, impacto ambiental
- **Productos**: Catálogo con 6 productos ecológicos
- **Mis Pedidos**: Historial completo de compras
- **Billetera**: Sistema de puntos verdes y métodos de pago
- **Perfil**: Gestión de datos personales y preferencias

### 👨‍💼 Para Administradores
- **Dashboard Admin**: KPIs principales y ventas
- **Gestión de Usuarios**: CRUD de usuarios
- **Gestión de Productos**: Inventario y precios
- **Gestión de Pedidos**: Estado y seguimiento
- **Reportes**: Descargas de análisis
- **Configuración**: Parámetros del sitio

## 🎨 Diseño

- **Bootstrap 5**: Framework CSS moderno
- **Responsive**: Funciona perfectamente en móvil, tablet y desktop
- **Colores Corporativos**: Verde (#10b981) y Naranja (#f97316)
- **Animaciones**: Transiciones suaves y profesionales
- **Iconos**: Font Awesome 6.4.0

## 📁 Estructura de Archivos

```
ecojuntas/
├── index.html           # Archivo principal
├── css/
│   └── styles.css      # Estilos CSS personalizados
└── js/
    ├── router.js       # Sistema de rutas
    ├── auth.js         # Gestión de autenticación
    ├── ui.js           # Templates principales
    ├── pages.js        # Páginas adicionales
    └── app.js          # Inicialización de la app
```

## 🚀 Cómo Usar

1. **Abre el archivo `index.html` en tu navegador**
   - Puedes arrastrarlo al navegador o usar un servidor local (recomendado)
   - Accede a: `http://localhost/ecojuntas/` (si usas XAMPP)

2. **Credenciales de Prueba**
   - **Cliente**: 
     - Email: `cliente@test.com`
     - Contraseña: cualquiera
     - Rol: Cliente
   
   - **Admin**: 
     - Email: `admin@test.com`
     - Contraseña: cualquiera
     - Rol: Administrador

3. **Características Interactivas**
   - Los formularios están diseñados para ser funcionales
   - La navegación entre páginas funciona sin actualizar
   - Los datos se guardan en localStorage
   - Las interfaces son completamente responsive

## 📱 Rutas de la Aplicación

### Públicas
- `/login` - Iniciar sesión
- `/register` - Crear cuenta

### Cliente
- `/dashboard` - Dashboard principal
- `/products` - Catálogo de productos
- `/orders` - Mis pedidos
- `/wallet` - Billetera y puntos
- `/profile` - Mi perfil

### Administrador
- `/admin-dashboard` - Panel de control
- `/users` - Gestión de usuarios
- `/admin-products` - Inventario
- `/admin-orders` - Gestión de pedidos
- `/reports` - Reportes
- `/settings` - Configuración

## 🎯 Próximos Pasos para Backend

Cuando quieras conectar el backend con PHP y MySQL:

1. Crear endpoints API en `/api/`
2. Implementar autenticación real con JWT
3. Conectar las tablas MySQL
4. Reemplazar las funciones mock en `auth.js`
5. Integrar con una API REST

## 🛠️ Tecnologías

- HTML5
- CSS3 (Grid, Flexbox, Gradientes)
- JavaScript (Vanilla)
- Bootstrap 5 CDN
- Font Awesome 6.4.0
- LocalStorage API

## 📧 Componentes Visuales

- ✅ Cards estadísticas animadas
- ✅ Tablas responsivas
- ✅ Modales funcionales
- ✅ Botones con efectos hover
- ✅ Formularios validados
- ✅ Badges de estado
- ✅ Navegación lateral (sidebar)
- ✅ Headers con avatar
- ✅ Notificaciones

## 🌟 Detalles Especiales

- Avatares dinámicos basados en iniciales del nombre
- Sistema de puntos verdes (ecológico)
- Impacto ambiental visualizado
- Interfaz oscura amigable
- Transiciones suaves en todas las páginas
- Diseño mobile-first

---

**Versión**: 1.0 Frontend  
**Última actualización**: Mayo 2026  
**Estado**: ✅ Completo y funcional
