# Airbnb_JBGB.Next

Clon de la interfaz de Airbnb desarrollado con Next.js 16, React 19, TypeScript y Tailwind CSS v4 como proyecto académico de 4Geeks Academy.

## 🚀 Tecnologías

- **Next.js 16** — App Router, Turbopack, Partial Prerendering
- **React 19** — Server Components, Client Components, hooks (`useState`, `useEffect`)
- **TypeScript 5** — Tipado estricto (`strict: true`)
- **Tailwind CSS v4** — Utilidades CSS, sin librerías de componentes externas

## 📦 Instalación

```bash
npm install
npm run dev
```

Abrir [http://localhost:3000](http://localhost:3000).

## 🗺️ Rutas

| Ruta | Página | Descripción |
|------|--------|-------------|
| `/` | Home | Página de inicio con buscador, categorías, experiencias y alojamientos destacados |
| `/catalog` | Catálogo | Listado completo con filtros por servicios, ordenación por precio y placeholder de mapa |
| `/rooms/[id]` | Detalle | Información completa del alojamiento: galería, anfitrión, servicios y reserva |

## 🧩 Componentes

### Home (`/`)
- `SearchBar` — Búsqueda en tiempo real
- `CategoryFilter` — Filtro horizontal de categorías
- `PropertySection` — Sección con scroll horizontal de tarjetas
- `PropertyCard` — Tarjeta de alojamiento con imagen, precio y valoración
- `ExperienceCard` — Tarjeta de experiencia
- `BottomNavigation` — Barra inferior móvil con enlaces a Home y Catálogo

### Catálogo (`/catalog`)
- `CatalogHeader` — Título con contador de resultados
- `AmenityFilter` — Filtros de servicios con selección múltiple
- `SortSelector` — Ordenación por precio ascendente/descendente
- `PropertyList` — Cuadrícula de propiedades con estados de carga y vacío
- `MapPlaceholder` — Recuadro gris placeholder del mapa

### Detalle (`/rooms/[id]`)
- `BackButton` — Botón de retroceso al catálogo
- `PhotoGallery` — Galería de imágenes con botones anterior/siguiente
- `RoomHeader` — Título, valoración, reseñas y ubicación
- `HostInfo` — Información del anfitrión
- `AmenitiesGrid` — Cuadrícula de servicios
- `BookingCard` — Precio, contador de huéspedes y botón de reserva

## 🎨 Diseño

- **Mobile-first**: Viewport base de 375 px
- **Responsive**: Breakpoints `sm:` (640px), `md:` (768px), `lg:` (1024px)
- **Estilos**: Exclusivamente Tailwind CSS, sin estilos inline
- **Navegación**: Solo `<Link>` de Next.js, sin `<a href>`

## 📁 Estructura del proyecto

```
├── app/              # Rutas y páginas (App Router)
│   ├── catalog/      # Página de catálogo
│   └── rooms/[id]/   # Página de detalle dinámica
├── components/       # Componentes React reutilizables
├── data/             # Datos simulados (mock)
├── types/            # Interfaces TypeScript
├── public/           # Assets estáticos
├── context.md        # Documentación del proyecto
└── README.md
```

## ✅ Verificaciones

```bash
npx tsc --noEmit      # TypeScript
npm run lint          # ESLint
npm run build         # Build de producción
```