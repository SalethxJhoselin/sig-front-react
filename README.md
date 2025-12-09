# 🚌 Frontend - Planificador de Rutas de Micros Santa Cruz

Frontend moderno y responsivo para el Sistema de Información Geográfica (SIG) de transporte público en Santa Cruz de la Sierra. Construido con React, Vite y TailwindCSS.

## 🚀 Características

- **Interfaz moderna y responsiva**: Diseño optimizado para dispositivos móviles y desktop
- **Sistema de autenticación**: Login, registro y gestión de usuarios
- **Planificador de rutas**: Busca la mejor ruta entre dos puntos
- **Visualización de líneas**: Consulta todas las líneas de transporte disponibles
- **Mapa interactivo**: Visualiza paradas y rutas en un mapa interactivo con Leaflet
- **Búsqueda y filtrado**: Encuentra líneas y paradas fácilmente
- **Perfil de usuario**: Gestión de datos personales y saldo
- **Integración con backend**: Conectado con la API FastAPI

## 📂 Estructura del Proyecto

```
frontend/
├── public/              # Archivos estáticos
├── src/
│   ├── components/      # Componentes reutilizables
│   │   ├── layout/      # Layout components (Navbar, Footer)
│   │   ├── LineaCard.jsx
│   │   └── ParadaCard.jsx
│   ├── data/            # Datos mockeados
│   │   └── mockData.js
│   ├── pages/           # Páginas principales
│   │   ├── HomePage.jsx
│   │   ├── LineasPage.jsx
│   │   ├── ParadasPage.jsx
│   │   ├── PlanificadorPage.jsx
│   │   └── MapaPage.jsx
│   ├── App.jsx          # Componente principal
│   ├── main.jsx         # Punto de entrada
│   └── index.css        # Estilos globales
├── index.html
├── package.json
├── vite.config.js
└── tailwind.config.js
```

## 🛠️ Tecnologías

- **React 18** - Librería de UI
- **Vite** - Build tool y dev server ultra rápido
- **TailwindCSS** - Framework de CSS utility-first
- **React Router** - Navegación entre páginas
- **Leaflet** - Mapas interactivos
- **Lucide React** - Iconos modernos

## 📋 Requisitos Previos

- Node.js 16+ 
- npm o yarn

## 🚀 Instalación y Ejecución

### 1. Instalar dependencias

```bash
cd frontend
npm install
```

### 2. Ejecutar en modo desarrollo

```bash
npm run dev
```

La aplicación se abrirá automáticamente en `http://localhost:3000`

### 3. Compilar para producción

```bash
npm run build
```

Los archivos compilados estarán en la carpeta `dist/`

### 4. Previsualizar build de producción

```bash
npm run preview
```

## 🔌 Integración con Backend

Actualmente el frontend usa datos mockeados. Para conectar con el backend FastAPI:

1. Crear un archivo de configuración de API en `src/config/api.js`:

```javascript
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api/v1'

export default API_URL
```

2. Crear un archivo `.env`:

```
VITE_API_URL=http://localhost:8000/api/v1
```

3. Reemplazar los datos mockeados con llamadas al API usando fetch o axios

## 📱 Páginas Disponibles

- **/** - Página de inicio con estadísticas y accesos rápidos
- **/lineas** - Listado de todas las líneas de transporte
- **/paradas** - Listado de paradas disponibles
- **/planificador** - Herramienta para planificar rutas
- **/mapa** - Visualización en mapa interactivo

## 🎨 Personalización

### Colores

Los colores principales se definen en `tailwind.config.js`:

- **primary**: Azul (#0088FF) - Color principal del sistema
- **secondary**: Verde - Color secundario para acciones

### Estilos

Los estilos globales están en `src/index.css` usando directivas de Tailwind.

## 📝 Datos Mockeados

Los datos de ejemplo se encuentran en `src/data/mockData.js` e incluyen:

- Líneas de transporte
- Paradas
- Rutas planificadas
- Puntos de interés (POIs)
- Estadísticas

## 🔄 Próximos Pasos

- [ ] Integrar con el backend FastAPI
- [ ] Implementar autenticación de usuarios
- [ ] Agregar funcionalidad de favoritos
- [ ] Implementar notificaciones en tiempo real
- [ ] Agregar modo oscuro
- [ ] PWA (Progressive Web App) para uso offline

## 🤝 Contribución

Las contribuciones son bienvenidas. Por favor:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto es parte del Sistema de Planificador de Rutas de Santa Cruz.

## 👥 Contacto

Para preguntas o sugerencias, contacta al equipo de desarrollo.

---

Desarrollado con ❤️ para Santa Cruz de la Sierra
