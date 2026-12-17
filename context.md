# Contexto del Proyecto — Clonando la interfaz de Airbnb con Next.js y React

## Descripción de las páginas

Vamos a construir tres páginas principales que imitan la interfaz de Airbnb:

1. **Página de inicio (`/`)**  
   Es la página principal del sitio. Muestra un mensaje de bienvenida, una barra de navegación y un listado general de alojamientos destacados. Desde aquí el usuario puede explorar las opciones disponibles o dirigirse al catálogo completo.

2. **Página de catálogo (`/catalog`)**  
   Es la página donde se listan todas las habitaciones o alojamientos disponibles. Incluye filtros de búsqueda (por ejemplo, precio, ubicación, fechas), una cuadrícula con tarjetas de cada propiedad y un placeholder de mapa obligatorio. El mapa interactivo real es opcional. El usuario puede revisar las opciones y seleccionar una para ver más detalles.

3. **Página de detalle de habitación (`/rooms/[id]`)**  
   Es la página que muestra la información completa de un alojamiento concreto. Incluye fotografías, descripción, precio por noche, servicios disponibles, reseñas de otros huéspedes y un botón para realizar la reserva.

## Componentes principales identificados en cada vista

A continuación se enumeran los componentes visuales que aparecen en cada página, tomando como referencia el diseño de Airbnb.com.

### Página de inicio (`/`)

- **Navbar** — Barra de navegación superior con el logo de Airbnb, enlaces a "Habitaciones", "Experiencias" y "Experiencias online", y el menú de usuario.
- **Buscador rápido** — Barra de búsqueda con campos para destino, fechas y número de huéspedes.
- **Listado de categorías** — Filas de iconos con etiquetas como "Casas rurales", "Piscinas", "Frente al mar", etc.
- **Cuadrícula de alojamientos destacados** — Tarjetas con imagen, título, precio y valoración de las propiedades más relevantes.

### Página de catálogo (`/catalog`)

- **Navbar** — Misma barra de navegación de la página de inicio.
- **Panel de filtros** — Opciones para filtrar por precio, tipo de propiedad, número de camas, servicios (WiFi, cocina, etc.).
- **Cuadrícula / lista de resultados** — Conjunto de tarjetas de alojamiento con imagen, nombre, precio por noche, valoración y botón "Ver detalle".
- **Placeholder de mapa** — Espacio reservado para un mapa con la ubicación de los alojamientos. El mapa interactivo real es opcional.

### Página de detalle de habitación (`/rooms/[id]`)

- **Navbar** — Misma barra de navegación.
- **Galería de imágenes** — Conjunto de fotos del alojamiento en formato carrusel o cuadrícula.
- **Información principal** — Título, ubicación, número de huéspedes, habitaciones y camas.
- **Descripción del alojamiento** — Texto que detalla las características del espacio.
- **Servicios (amenities)** — Lista de servicios disponibles (WiFi, cocina, estacionamiento, etc.).
- **Sección de reseñas** — Comentarios de huéspedes anteriores con valoración media.
- **Widget de reserva** — Cuadro lateral (o inferior en móvil) con el precio por noche, selector de fechas, número de huéspedes y botón "Reservar".

## Perfil del usuario

El usuario tipo de esta plataforma es una persona que busca alojamiento para sus viajes, ya sea por placer o por trabajo. Quiere encontrar un lugar cómodo y atractivo donde hospedarse, comparar opciones según el precio y la ubicación, y finalmente reservar la habitación que mejor se adapte a sus necesidades. Su objetivo principal es descubrir, explorar y contratar un alojamiento de forma rápida y sencilla, todo desde una interfaz clara y moderna.

---

## Especificaciones técnicas — Paso 2

> Especificaciones generadas a partir del análisis de capturas de Airbnb en viewport móvil de 375 × 600 px. Los nombres de componentes son propuestas para nuestro clon, no nombres internos del código original de Airbnb.

### Convenciones del proyecto

| Aspecto | Decisión |
|---------|----------|
| Framework | Next.js 16 con App Router |
| Lenguaje | TypeScript con `strict: true` |
| Estilos | Tailwind CSS v4, solo clases de utilidad, sin objetos `style` en línea |
| Enfoque | Mobile-first (375 px) con breakpoints `sm:`, `md:`, `lg:` para escritorio |
| Componentes | Funcionales, definidos con `const`, cada uno en su propio archivo dentro de `components/` |
| Interfaces | Definidas en `types/` |
| Navegación interna | Exclusivamente con `<Link>` de Next.js, nunca con `<a href>` |
| Datos | Simulados (mock), sin API real |
| Librerías externas | Solo Tailwind CSS. No se usan shadcn, MUI, Ant Design, Chakra ni similares |

---

### 1. Página de inicio (`/`)

#### Jerarquía de layout (mobile-first)

```
Page Home
├── SearchBar
├── CategoryFilter
├── PropertySection (Experiencias destacadas)
│   └── ExperienceCard (desplazamiento horizontal)
├── PropertySection (Alojamientos destacados)
│   └── PropertyCard (desplazamiento horizontal)
└── BottomNavigation
```

#### Componentes

**SearchBar**
- **Props**: ninguna (el estado de búsqueda se gestiona en la página)
- **Descripción**: Barra superior con bordes redondeados, texto placeholder «Empieza a buscar» y un icono de lupa.
- **Layout**: Ocupa todo el ancho, fija en la parte superior.
- **Requisito académico**: La búsqueda en tiempo real se gestiona con `useState` en la página. Al escribir, se actualiza un estado local que filtra las tarjetas visibles.

**CategoryFilter**
- **Props**:
  ```typescript
  interface CategoryFilterProps {
    categories: Category[];
    activeCategory: string;
    onCategoryChange: (categoryId: string) => void;
  }

  interface Category {
    id: string;
    label: string;
    icon: string; // emoji o identificador de icono
  }
  ```
- **Descripción**: Fila horizontal de categorías («Todo», «Alojamientos», «Experiencias», «Servicios»). La categoría activa se resalta visualmente.
- **Layout**: Desplazamiento horizontal (`overflow-x-auto`), debajo de SearchBar.
- **Estado**: `activeCategory` gestionado con `useState` en la página.

**ExperienceCard**
- **Props**:
  ```typescript
  interface ExperienceCardProps {
    experience: Experience;
  }

  interface Experience {
    id: string;
    image: string; // placeholder
    title: string;
  }
  ```
- **Descripción**: Tarjeta vertical con imagen placeholder y nombre de la experiencia.
- **Layout**: Ancho fijo en el scroll horizontal, sin precio ni valoración.

**PropertyCard**
- **Props**:
  ```typescript
  interface PropertyCardProps {
    property: Property;
  }

  interface Property {
    id: string;
    image: string; // placeholder
    title: string;
    location: string;
    pricePerNight: number;
    rating: number;
  }
  ```
- **Descripción**: Tarjeta con placeholder de foto, título, ubicación, precio por noche y valoración con estrellas. Botón de favorito (sin funcionalidad real).
- **Layout**: En la página de inicio aparece dentro de un contenedor con desplazamiento horizontal. En el catálogo aparece en lista vertical.
- **Navegación**: Al hacer clic, navega a `/rooms/[id]` mediante `<Link>` de Next.js.
- **Reutilización**: Se usa tanto en Home como en Catalog.

**PropertySection**
- **Props**:
  ```typescript
  interface PropertySectionProps {
    title: string;
    items: Property[] | Experience[];
    variant: 'experience' | 'property';
  }
  ```
- **Descripción**: Sección con un título y un contenedor de desplazamiento horizontal que muestra tarjetas `ExperienceCard` o `PropertyCard`.
- **Layout**: Ocupa todo el ancho, scroll horizontal con `overflow-x-auto` y `flex-shrink-0` en las tarjetas.

**BottomNavigation**
- **Props**: ninguna
- **Descripción**: Barra de navegación inferior con tres iconos y etiquetas: «Explorar» (activo), «Favoritos», «Iniciar sesión».
- **Layout**: Fija en la parte inferior de la pantalla, visible solo en móvil (oculta en escritorio con `md:hidden`).

#### Estados en la página Home (`app/page.tsx`)

| Estado | Tipo | Propósito |
|--------|------|-----------|
| `searchQuery` | `string` | Búsqueda en tiempo real (`useState`) |
| `activeCategory` | `string` | Categoría seleccionada en CategoryFilter (`useState`) |
| `properties` | `Property[]` | Lista de alojamientos (inicialmente `[]`) |
| `experiences` | `Experience[]` | Lista de experiencias (inicialmente `[]`) |
| `isLoading` | `boolean` | Estado de carga simulado (`useState`) |

#### Carga simulada en Home

```typescript
useEffect(() => {
  const timer = setTimeout(() => {
    setProperties(mockProperties);
    setExperiences(mockExperiences);
    setIsLoading(false);
  }, 1500);
  return () => clearTimeout(timer);
}, []);
```

- La lista comienza vacía.
- Durante la carga se muestra un indicador visual (spinner o skeleton).
- Al cumplirse el `setTimeout` se asignan los datos simulados.

---

### 2. Página de catálogo (`/catalog`)

#### Jerarquía de layout (mobile-first)

```
Page Catalog
├── SearchBar
├── CatalogHeader (título + contador de resultados)
├── AmenityFilter
├── SortSelector
├── PropertyList
│   └── PropertyCard (reutilizado de Home, en lista vertical)
└── MapPlaceholder (debajo de las tarjetas en móvil, a la derecha en escritorio)
```

#### Componentes

**CatalogHeader**
- **Props**:
  ```typescript
  interface CatalogHeaderProps {
    resultCount: number;
  }
  ```
- **Descripción**: Cabecera que muestra el título «Catálogo» y el número de resultados encontrados. El botón de volver, el campo de búsqueda y los filtros son componentes independientes (BackButton, SearchBar, AmenityFilter).
- **Layout**: Fija en la parte superior, ocupa todo el ancho.

**AmenityFilter**
- **Props**:
  ```typescript
  interface AmenityFilterProps {
    amenities: Amenity[];
    activeAmenities: string[];
    onAmenityToggle: (amenityId: string) => void;
  }

  interface Amenity {
    id: string;
    label: string;
    icon: string; // emoji o identificador
  }
  ```
- **Descripción**: Fila horizontal de filtros rápidos: «Cocina», «Lavadora», «Wifi», «Admite mascotas». Cada filtro se puede activar/desactivar.
- **Layout**: Desplazamiento horizontal debajo de CatalogHeader.

**PropertyList**
- **Props**:
  ```typescript
  interface PropertyListProps {
    properties: Property[];
  }
  ```
- **Descripción**: Listado vertical de `PropertyCard` que reutiliza el componente de la página de inicio. En móvil ocupa todo el ancho; en escritorio se muestra junto al mapa.
- **Layout**: En móvil, lista vertical debajo de los filtros. En escritorio (`md:`), las tarjetas se muestran en una cuadrícula de 2 columnas a la izquierda del mapa.

**SortSelector**
- **Props**:
  ```typescript
  interface SortSelectorProps {
    sortOrder: 'asc' | 'desc';
    onSortChange: (order: 'asc' | 'desc') => void;
  }
  ```
- **Descripción**: Selector para ordenar resultados por precio ascendente o descendente.
- **Estado**: `sortOrder` gestionado con `useState` en la página.
- **Requisito académico**: Aparece en la cabecera del catálogo. No aparece explícitamente en las capturas, se añade por requisito de la academia.

**MapPlaceholder**
- **Props**:
  ```typescript
  interface MapPlaceholderProps {
    className?: string;
  }
  ```
- **Descripción**: Recuadro gris con el texto «Mapa» que actúa como placeholder. El mapa interactivo real es opcional.
- **Layout**: En móvil aparece debajo de las tarjetas. En escritorio (`md:`) aparece a la derecha, ocupando aproximadamente el 40% del ancho.

#### Estados en la página Catalog (`app/catalog/page.tsx`)

| Estado | Tipo | Propósito |
|--------|------|-----------|
| `searchQuery` | `string` | Filtro de búsqueda (`useState`) |
| `activeAmenities` | `string[]` | Filtros rápidos activos (`useState`) |
| `sortOrder` | `'asc' \| 'desc'` | Ordenación por precio (`useState`) |
| `properties` | `Property[]` | Lista completa de alojamientos |
| `isLoading` | `boolean` | Estado de carga (opcional en catálogo) |

---

### 3. Página de detalle (`/rooms/[id]`)

#### Jerarquía de layout (mobile-first)

```
Page RoomDetail
├── BackButton (navega a /catalog)
├── PhotoGallery
│   ├── Botón Anterior
│   ├── Botón Siguiente
│   └── Contador de fotos (ej. «2 / 5»)
├── RoomHeader
│   ├── Título
│   ├── Valoración con estrellas + número de reseñas
│   └── Ubicación
├── HostInfo
│   ├── Avatar (placeholder)
│   ├── Nombre del anfitrión
│   └── Años como anfitrión
├── AmenitiesGrid
│   └── Servicios con icono y etiqueta
├── BookingCard
│   ├── Precio por noche
│   ├── Contador de huéspedes (+ y -)
│   └── Botón CTA (ej. «Reservar»)
```

#### Componentes

**BackButton**
- **Props**:
  ```typescript
  interface BackButtonProps {
    href: string;
  }
  ```
- **Descripción**: Botón de retroceso (flecha ←) que navega al catálogo. Puede usarse también como breadcrumb.
- **Layout**: Esquina superior izquierda, superpuesto sobre la galería.

**PhotoGallery**
- **Props**:
  ```typescript
  interface PhotoGalleryProps {
    images: string[]; // placeholders
    activeIndex: number;
    onPrevious: () => void;
    onNext: () => void;
  }
  ```
- **Descripción**: Galería superior con una foto principal visible. Incluye botones «Anterior» y «Siguiente» y un indicador numérico (ej. «2 / 5»).
- **Estado**: `activeIndex` gestionado con `useState` en la página.
- **Layout**: Ocupa todo el ancho, altura fija (ej. `h-64` en móvil, `h-96` en escritorio).

**RoomHeader**
- **Props**:
  ```typescript
  interface RoomHeaderProps {
    title: string;
    rating: number;
    reviewCount: number;
    location: string;
  }
  ```
- **Descripción**: Cabecera con el título del alojamiento, valoración con estrellas, número de reseñas y ubicación.
- **Layout**: Debajo de la galería, con espaciado estándar.

**HostInfo**
- **Props**:
  ```typescript
  interface HostInfoProps {
    host: Host;
  }

  interface Host {
    name: string;
    avatar: string; // placeholder
    yearsAsHost: number;
  }
  ```
- **Descripción**: Información del anfitrión con placeholder de avatar, nombre y años como anfitrión.
- **Layout**: Fila horizontal con avatar a la izquierda y texto a la derecha.
- **Nota**: Se incorpora por requisito de la academia. Puede no aparecer explícitamente en las capturas analizadas.

**AmenitiesGrid**
- **Props**:
  ```typescript
  interface AmenitiesGridProps {
    amenities: Amenity[];
  }
  ```
- **Descripción**: Cuadrícula de servicios disponibles con icono y etiqueta (WiFi, Cocina, Estacionamiento, etc.).
- **Layout**: Cuadrícula de 2 columnas en móvil, 3-4 columnas en escritorio.
- **Nota**: Se incorpora por requisito de la academia.

**BookingCard**
- **Props**:
  ```typescript
  interface BookingCardProps {
    pricePerNight: number;
    guestCount: number;
    maxGuests: number;
    onGuestChange: (count: number) => void;
    onBook: () => void;
  }
  ```
- **Descripción**: Tarjeta con el precio por noche, contador de huéspedes (con botones + y -, límite mínimo 1 y máximo `maxGuests`) y botón CTA «Reservar».
- **Estado**: `guestCount` gestionado con `useState` en la página.
- **Layout**: En móvil ocupa todo el ancho debajo de AmenitiesGrid. En escritorio (`md:`) se posiciona como tarjeta lateral fija (sticky).
- **Nota**: El selector funcional de fechas y el cálculo del precio total son opcionales y no se implementan sin autorización.

#### Estados en la página RoomDetail (`app/rooms/[id]/page.tsx`)

| Estado | Tipo | Propósito |
|--------|------|-----------|
| `room` | `Room \| null` | Datos del alojamiento cargados (`useState`) |
| `isLoading` | `boolean` | Estado de carga simulado (`useState`) |
| `activeImageIndex` | `number` | Índice de la foto activa en la galería (`useState`) |
| `guestCount` | `number` | Número de huéspedes seleccionado (`useState`) |

#### Carga simulada en RoomDetail

```typescript
useEffect(() => {
  const timer = setTimeout(() => {
    const found = mockRooms.find((r) => r.id === id) ?? null;
    setRoom(found);
    setActiveImageIndex(0);
    setGuestCount(1);
    setIsLoading(false);
  }, 1500);
  return () => clearTimeout(timer);
}, [id]);
```

- El `id` se obtiene de `params` (ruta dinámica `[id]`).
- Durante la carga se muestra un indicador visual.
- Al completarse el `setTimeout` se asignan los datos simulados.

---

### Interfaces compartidas (`types/`)

```typescript
// types/property.ts
export interface Property {
  id: string;
  image: string;
  title: string;
  location: string;
  pricePerNight: number;
  rating: number;
  amenityIds: string[];
}

// types/experience.ts
export interface Experience {
  id: string;
  image: string;
  title: string;
}

// types/category.ts
export interface Category {
  id: string;
  label: string;
  icon: string;
}

// types/amenity.ts
export interface Amenity {
  id: string;
  label: string;
  icon: string;
}

// types/host.ts
export interface Host {
  name: string;
  avatar: string;
  yearsAsHost: number;
}

// types/room.ts
export interface Room {
  id: string;
  title: string;
  images: string[];
  rating: number;
  reviewCount: number;
  location: string;
  host: Host;
  amenities: Amenity[];
  pricePerNight: number;
  maxGuests: number;
  description: string;
}
```

---

### Resumen de uso de hooks

| Hook | ¿Dónde? | Propósito |
|------|---------|-----------|
| `useState` | Home | `searchQuery`, `activeCategory`, `properties`, `experiences`, `isLoading` |
| `useState` | Catalog | `searchQuery`, `activeAmenities`, `sortOrder`, `properties` |
| `useState` | RoomDetail | `room`, `isLoading`, `activeImageIndex`, `guestCount` |
| `useEffect` | Home | Carga simulada de datos al montar el componente |
| `useEffect` | RoomDetail | Carga simulada de datos usando el `id` de la URL |

---

### Resumen de navegación

| Origen | Destino | Componente |
|--------|---------|------------|
| Home (enlace "Ver catálogo completo") | `/catalog` | `<Link>` de Next.js |
| Home (PropertyCard) | `/rooms/[id]` | `<Link>` de Next.js |
| Catalog (PropertyCard) | `/rooms/[id]` | `<Link>` de Next.js |
| RoomDetail (BackButton) | `/catalog` | `<Link>` de Next.js |
| BottomNavigation "Explorar" | `/` | `<Link>` de Next.js |
| BottomNavigation "Catálogo" | `/catalog` | `<Link>` de Next.js |

No se utilizan etiquetas `<a>` con `href` para la navegación interna. Todos los enlaces usan `<Link>` de Next.js.

---

### Elementos visibles en capturas vs. requisitos académicos adicionales

| Elemento | ¿Visible en captura 375 px? | ¿Requisito académico? | Se implementa |
|----------|---------------------------|----------------------|---------------|
| SearchBar | ✅ Sí | ✅ Sí | ✅ |
| CategoryFilter | ✅ Sí | ✅ Sí | ✅ |
| ExperienceCard | ✅ Sí | ✅ Sí | ✅ |
| PropertyCard | ✅ Sí | ✅ Sí | ✅ |
| BottomNavigation | ✅ Sí | ✅ Sí | ✅ |
| CatalogHeader | ✅ Sí | ✅ Sí | ✅ |
| AmenityFilter | ✅ Sí | ✅ Sí | ✅ |
| SortSelector | ❌ No visible | ✅ Sí | ✅ Por requisito |
| MapPlaceholder | ❌ No visible | ✅ Sí (placeholder obligatorio) | ✅ |
| PhotoGallery | ✅ Sí | ✅ Sí | ✅ |
| RoomHeader | ✅ Sí | ✅ Sí | ✅ |
| HostInfo | ❌ No visible | ✅ Sí | ✅ Por requisito |
| AmenitiesGrid | ❌ No visible | ✅ Sí | ✅ Por requisito |
| BookingCard | ✅ Sí | ✅ Sí | ✅ |
| BackButton | ✅ Sí | ✅ Sí | ✅ |
| Contador de huéspedes | ❌ No visible | ✅ Sí | ✅ Por requisito |
