// src/data/sistemas.js
export const SISTEMAS = [
  {
    id: 'sistema-contratos',
    nombre: '📋 Sistema de Contratos y Cotizaciones',
    slug: 'sistema-contratos',
    descripcion: 'Sistema completo para la gestión de contratos, cotizaciones, clientes y pagos. Incluye PDF automáticos, dashboard y reportes financieros.',
    descripcionBreve: 'Gestión de contratos y cotizaciones con PDF automático',
    icono: '📋',
    categoria: 'Gestión empresarial',
    estado: 'disponible',
    popular: false,
    demoUrl: 'https://demo-sistema-contratos.vercel.app',
    githubUrl: 'https://github.com/miguelampuero/sistema-contratos',
    imagen: '/images/sistemas/sistema-contratos.png',
    caracteristicas: [
      '👥 Gestión de clientes (CRUD + importar/exportar)',
      '📝 Cotizaciones con PDF automático',
      '📄 Contratos/Órdenes con PDF automático',
      '💳 Control de pagos y saldos',
      '📊 Dashboard con gráficos y estadísticas',
      '📈 Reportes financieros',
      '📊 Exportar a Excel',
      '🌙 Modo oscuro/claro',
      '📱 Responsive',
      '🔐 Autenticación con Firebase'
    ]
  },
  {
    id: 'sistema-inventario',
    nombre: '📦 Sistema de Inventario',
    slug: 'sistema-inventario',
    descripcion: 'Control de stock, productos, proveedores, compras y ventas. Ideal para tiendas, comercios y negocios de retail.',
    descripcionBreve: 'Control de stock y productos en tiempo real',
    icono: '📦',
    categoria: 'Gestión de inventario',
    estado: 'disponible',
    popular: false,
    demoUrl: 'https://demo-sistema-inventario.vercel.app',
    githubUrl: 'https://github.com/tu-usuario/sistema-inventario',
    imagen: '/images/sistemas/sistema-inventario.png',
    caracteristicas: [
      '📦 Gestión de productos y categorías',
      '📊 Control de stock en tiempo real',
      '🛒 Compras y proveedores',
      '💳 Ventas y clientes',
      '📈 Reportes de inventario',
      '🔔 Alertas de stock bajo',
      '📊 Exportar a Excel',
      '📱 Responsive',
      '🔐 Autenticación con Firebase'
    ]
  },
  {
    id: 'historia-clinica',
    nombre: '🏥 Sistema de Historia Clínica',
    slug: 'historia-clinica',
    descripcion: 'Sistema electrónico para gestionar y consultar historias clínicas de pacientes de manera segura y eficiente.',
    descripcionBreve: 'Gestión de pacientes, citas y recetas electrónicas',
    icono: '🏥',
    categoria: 'Salud',
    estado: 'disponible',
    popular: true, // ⭐ Este es el popular
    demoUrl: 'https://demo-historiaclinica.vercel.app',
    githubUrl: 'https://github.com/tu-usuario/historia-clinica',
    imagen: '/images/sistemas/historia-clinica.png',
    caracteristicas: [
      '👤 Gestión completa de pacientes (CRUD + historial)',
      '📋 Historias clínicas con diagnóstico y tratamiento',
      '📅 Agenda de citas y recordatorios automáticos',
      '💊 Recetas electrónicas con control de medicamentos',
      '📊 Reportes estadísticos de consultas y diagnósticos',
      '🔐 Autenticación segura con roles (médico, enfermera, admin)',
      '📱 Acceso desde cualquier dispositivo (responsive)',
      '📄 Exportar historias clínicas a PDF',
      '🔔 Alertas y recordatorios de citas',
      '🔄 Historial de cambios en la historia clínica'
    ]
  }
];

export const CATEGORIAS = [...new Set(SISTEMAS.map(s => s.categoria))];

export const ESTADISTICAS = {
  total: SISTEMAS.length,
  disponibles: SISTEMAS.filter(s => s.estado === 'disponible').length,
  enDesarrollo: SISTEMAS.filter(s => s.estado === 'en-desarrollo').length,
  proximamente: SISTEMAS.filter(s => s.estado === 'proximamente').length
};