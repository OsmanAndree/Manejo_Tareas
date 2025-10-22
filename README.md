# ProjectFlow - Sistema de Gestión de Tareas

Una aplicación moderna y completa para la gestión de tareas desarrollada con React, TypeScript y Tailwind CSS.

## 🚀 Características Principales

### ✨ Funcionalidades Core
- **Gestión Completa de Tareas (CRUD)**: Crear, leer, actualizar y eliminar tareas
- **Persistencia de Datos**: Almacenamiento local con localStorage
- **Sistema de Filtros Avanzado**: Filtrar por estado, prioridad, asignado, proyecto y fecha
- **Búsqueda Inteligente**: Buscar en nombres, descripciones, proyectos y etiquetas
- **Ordenamiento Dinámico**: Ordenar por cualquier campo con indicadores visuales

### 🎨 Interfaz de Usuario
- **Diseño Moderno**: Interfaz limpia y profesional con Tailwind CSS
- **Modo Oscuro/Claro**: Soporte completo para temas con detección automática del sistema
- **Responsive Design**: Optimizado para dispositivos móviles, tablets y desktop
- **Animaciones Suaves**: Transiciones y efectos visuales mejorados

### 📊 Dashboard y Estadísticas
- **Vista de Estadísticas**: Resumen completo del progreso de tareas
- **Métricas en Tiempo Real**: Contadores de tareas por estado, prioridad y vencimiento
- **Gráficos de Progreso**: Barras de progreso y distribuciones visuales
- **Indicadores de Rendimiento**: Tareas vencidas, próximas a vencer y de alta prioridad

### 🔔 Sistema de Notificaciones
- **Notificaciones Toast**: Feedback inmediato para todas las acciones
- **Tipos de Notificación**: Éxito, error, advertencia e información
- **Auto-dismissal**: Notificaciones que se ocultan automáticamente
- **Acciones Personalizadas**: Botones de acción en notificaciones

### 📱 Experiencia Móvil
- **Navegación Móvil**: Menú hamburguesa con sidebar deslizable
- **Tabla Responsiva**: Columnas que se ocultan/muestran según el tamaño de pantalla
- **Interacciones Táctiles**: Optimizado para gestos y toques
- **Layout Adaptativo**: Contenido que se reorganiza automáticamente

## 🛠️ Tecnologías Utilizadas

- **React 18**: Framework principal con hooks modernos
- **TypeScript**: Tipado estático para mayor robustez
- **Tailwind CSS**: Framework de CSS utility-first
- **Lucide React**: Iconografía moderna y consistente
- **Vite**: Build tool rápido y eficiente
- **ESLint**: Linting y formateo de código

## 📁 Estructura del Proyecto

```
src/
├── components/           # Componentes React
│   ├── TaskTable.tsx    # Tabla principal de tareas
│   ├── TaskModal.tsx    # Modal para crear/editar tareas
│   ├── TaskFilters.tsx  # Sistema de filtros avanzado
│   ├── TaskStats.tsx    # Dashboard de estadísticas
│   ├── TopNavigation.tsx # Barra de navegación superior
│   ├── Sidebar.tsx      # Barra lateral de navegación
│   ├── MobileNavigation.tsx # Navegación móvil
│   └── NotificationSystem.tsx # Sistema de notificaciones
├── contexts/            # Contextos de React
│   ├── TaskContext.tsx  # Gestión de estado de tareas
│   └── ThemeContext.tsx # Gestión de temas
├── types/              # Definiciones de TypeScript
│   └── task.ts         # Tipos para tareas y proyectos
└── App.tsx             # Componente principal
```

## 🎯 Funcionalidades Detalladas

### Gestión de Tareas
- **Estados**: Pendiente, En Progreso, Completada, Bloqueada
- **Prioridades**: Baja, Media, Alta con indicadores visuales
- **Asignación**: Sistema de asignación con avatares generados
- **Fechas de Vencimiento**: Con indicadores de tareas vencidas
- **Etiquetas**: Sistema de etiquetas personalizables
- **Descripciones**: Campos de descripción detallada
- **Estimación de Tiempo**: Horas estimadas y reales

### Sistema de Filtros
- **Filtros Rápidos**: Pendientes, En Progreso, Vencidas
- **Filtros Avanzados**: Por estado, prioridad, asignado, proyecto
- **Filtros de Fecha**: Hoy, Esta Semana, Este Mes, Vencidas
- **Búsqueda Global**: En todos los campos de texto
- **Combinación de Filtros**: Múltiples filtros simultáneos

### Interacciones
- **Selección Múltiple**: Checkboxes para operaciones en lote
- **Eliminación Masiva**: Eliminar múltiples tareas seleccionadas
- **Edición Inline**: Cambiar estado directamente desde la tabla
- **Acciones Rápidas**: Botones de acción en hover
- **Confirmaciones**: Diálogos de confirmación para acciones destructivas

## 🚀 Instalación y Uso

### Prerrequisitos
- Node.js 16+ 
- npm o yarn

### Instalación
```bash
# Clonar el repositorio
git clone <repository-url>
cd manejo-tareas

# Instalar dependencias
npm install

# Ejecutar en modo desarrollo
npm run dev

# Construir para producción
npm run build
```

### Scripts Disponibles
- `npm run dev`: Servidor de desarrollo
- `npm run build`: Construcción para producción
- `npm run preview`: Vista previa de la construcción
- `npm run lint`: Verificación de código

## 🎨 Personalización

### Temas
La aplicación soporta tres modos de tema:
- **Claro**: Tema claro por defecto
- **Oscuro**: Tema oscuro para uso nocturno
- **Sistema**: Sigue la preferencia del sistema operativo

### Colores y Estilos
Todos los estilos están definidos con Tailwind CSS y pueden ser personalizados modificando:
- `tailwind.config.js`: Configuración de colores y breakpoints
- `src/index.css`: Estilos globales personalizados

## 📊 Datos de Ejemplo

La aplicación incluye datos de ejemplo que se cargan automáticamente:
- 6 tareas de ejemplo con diferentes estados y prioridades
- 4 proyectos de ejemplo con emojis y colores
- Asignaciones a diferentes miembros del equipo
- Fechas de vencimiento variadas para demostrar funcionalidades

## 🔧 Configuración Avanzada

### Persistencia de Datos
Los datos se almacenan en localStorage del navegador:
- `tasks`: Array de tareas
- `projects`: Array de proyectos
- `theme`: Preferencia de tema

### Personalización de Tipos
Los tipos TypeScript están definidos en `src/types/task.ts` y pueden ser extendidos para agregar nuevos campos o funcionalidades.

## 🤝 Contribución

1. Fork del proyecto
2. Crear rama de feature (`git checkout -b feature/AmazingFeature`)
3. Commit de cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abrir Pull Request

## 📝 Licencia

Este proyecto está bajo la Licencia MIT. Ver `LICENSE` para más detalles.

## 🙏 Agradecimientos

- [React](https://reactjs.org/) - Framework de UI
- [TypeScript](https://www.typescriptlang.org/) - Tipado estático
- [Tailwind CSS](https://tailwindcss.com/) - Framework de CSS
- [Lucide](https://lucide.dev/) - Iconografía
- [Vite](https://vitejs.dev/) - Build tool

---

**ProjectFlow** - Gestiona tus tareas de manera eficiente y moderna 🚀
