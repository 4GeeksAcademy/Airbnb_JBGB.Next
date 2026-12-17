import type { Category, Experience, Property, Amenity, Host, Room } from "@/types";

export const mockCategories: Category[] = [
  { id: "all", label: "Todo", icon: "🏠" },
  { id: "lodging", label: "Alojamientos", icon: "🛏️" },
  { id: "experiences", label: "Experiencias", icon: "🎉" },
  { id: "services", label: "Servicios", icon: "💼" },
];

export const mockExperiences: Experience[] = [
  { id: "exp-1", image: "/placeholder-exp-1.svg", title: "Cata de vinos" },
  { id: "exp-2", image: "/placeholder-exp-2.svg", title: "Paseo en barco" },
  { id: "exp-3", image: "/placeholder-exp-3.svg", title: "Clase de cocina" },
  { id: "exp-4", image: "/placeholder-exp-4.svg", title: "Senderismo guiado" },
  { id: "exp-5", image: "/placeholder-exp-5.svg", title: "Tour en bicicleta" },
];

export const mockAmenities: Amenity[] = [
  { id: "kitchen", label: "Cocina", icon: "🍳" },
  { id: "washer", label: "Lavadora", icon: "🧺" },
  { id: "wifi", label: "Wifi", icon: "📶" },
  { id: "pets", label: "Admite mascotas", icon: "🐾" },
];

export const mockProperties: Property[] = [
  {
    id: "prop-1",
    image: "/placeholder-prop-1.svg",
    title: "Casa rural con vistas",
    location: "Granada, España",
    pricePerNight: 85,
    rating: 4.8,
    amenityIds: ["kitchen", "wifi", "pets"],
  },
  {
    id: "prop-2",
    image: "/placeholder-prop-2.svg",
    title: "Ático céntrico",
    location: "Barcelona, España",
    pricePerNight: 120,
    rating: 4.9,
    amenityIds: ["kitchen", "washer", "wifi"],
  },
  {
    id: "prop-3",
    image: "/placeholder-prop-3.svg",
    title: "Estudio acogedor",
    location: "Madrid, España",
    pricePerNight: 65,
    rating: 4.6,
    amenityIds: ["wifi"],
  },
  {
    id: "prop-4",
    image: "/placeholder-prop-4.svg",
    title: "Villa con piscina",
    location: "Marbella, España",
    pricePerNight: 200,
    rating: 4.9,
    amenityIds: ["kitchen", "washer", "wifi", "pets"],
  },
  {
    id: "prop-5",
    image: "/placeholder-prop-5.svg",
    title: "Loft industrial",
    location: "Valencia, España",
    pricePerNight: 90,
    rating: 4.7,
    amenityIds: ["kitchen", "wifi"],
  },
  {
    id: "prop-6",
    image: "/placeholder-prop-6.svg",
    title: "Cabaña en el bosque",
    location: "Asturias, España",
    pricePerNight: 75,
    rating: 4.5,
    amenityIds: ["kitchen", "pets"],
  },
  {
    id: "prop-7",
    image: "/placeholder-prop-1.svg",
    title: "Apartamento junto al mar",
    location: "Cádiz, España",
    pricePerNight: 110,
    rating: 4.7,
    amenityIds: ["washer", "wifi"],
  },
  {
    id: "prop-8",
    image: "/placeholder-prop-2.svg",
    title: "Chalet con jardín",
    location: "Sevilla, España",
    pricePerNight: 150,
    rating: 4.8,
    amenityIds: ["kitchen", "washer", "wifi", "pets"],
  },
];

export const mockHosts: Host[] = [
  { name: "María García", avatar: "/placeholder-host.svg", yearsAsHost: 5 },
  { name: "Carlos López", avatar: "/placeholder-host.svg", yearsAsHost: 3 },
  { name: "Ana Martínez", avatar: "/placeholder-host.svg", yearsAsHost: 7 },
  { name: "David Sánchez", avatar: "/placeholder-host.svg", yearsAsHost: 2 },
];

const allAmenities: Amenity[] = mockAmenities;

export const mockRooms: Room[] = [
  {
    id: "prop-1",
    title: "Casa rural con vistas",
    images: [
      "/placeholder-prop-1.svg",
      "/placeholder-prop-2.svg",
      "/placeholder-prop-3.svg",
      "/placeholder-prop-4.svg",
      "/placeholder-prop-5.svg",
    ],
    rating: 4.8,
    reviewCount: 42,
    location: "Granada, España",
    host: mockHosts[0],
    amenities: allAmenities.filter((a) => ["kitchen", "wifi", "pets"].includes(a.id)),
    pricePerNight: 85,
    maxGuests: 6,
    description:
      "Disfruta de unas vistas espectaculares a la Alhambra desde esta encantadora casa rural. Totalmente equipada con cocina moderna, wifi de alta velocidad y un jardín donde tus mascotas serán bienvenidas. Ideal para escapadas en familia o con amigos.",
  },
  {
    id: "prop-2",
    title: "Ático céntrico",
    images: [
      "/placeholder-prop-2.svg",
      "/placeholder-prop-3.svg",
      "/placeholder-prop-4.svg",
      "/placeholder-prop-5.svg",
      "/placeholder-prop-6.svg",
    ],
    rating: 4.9,
    reviewCount: 78,
    location: "Barcelona, España",
    host: mockHosts[1],
    amenities: allAmenities.filter((a) => ["kitchen", "washer", "wifi"].includes(a.id)),
    pricePerNight: 120,
    maxGuests: 4,
    description:
      "Ático luminoso en el corazón de Barcelona con terraza privada y vistas a la Sagrada Familia. Cocina totalmente equipada, lavadora y wifi ultrarrápido. A pocos minutos de las principales atracciones turísticas.",
  },
  {
    id: "prop-3",
    title: "Estudio acogedor",
    images: [
      "/placeholder-prop-3.svg",
      "/placeholder-prop-4.svg",
      "/placeholder-prop-5.svg",
      "/placeholder-prop-6.svg",
      "/placeholder-prop-1.svg",
    ],
    rating: 4.6,
    reviewCount: 31,
    location: "Madrid, España",
    host: mockHosts[2],
    amenities: allAmenities.filter((a) => ["wifi"].includes(a.id)),
    pricePerNight: 65,
    maxGuests: 2,
    description:
      "Acogedor estudio en el centro de Madrid, perfecto para parejas. Disfruta de wifi gratuito y una ubicación inmejorable cerca de museos, restaurantes y transporte público. Espacio eficiente y bien decorado.",
  },
  {
    id: "prop-4",
    title: "Villa con piscina",
    images: [
      "/placeholder-prop-4.svg",
      "/placeholder-prop-5.svg",
      "/placeholder-prop-6.svg",
      "/placeholder-prop-1.svg",
      "/placeholder-prop-2.svg",
    ],
    rating: 4.9,
    reviewCount: 95,
    location: "Marbella, España",
    host: mockHosts[0],
    amenities: allAmenities.filter((a) =>
      ["kitchen", "washer", "wifi", "pets"].includes(a.id)
    ),
    pricePerNight: 200,
    maxGuests: 8,
    description:
      "Espectacular villa con piscina privada en la costa de Marbella. Cocina gourmet, lavadora, wifi en toda la propiedad y jardín amplio donde las mascotas pueden correr libremente. El lugar perfecto para unas vacaciones de lujo.",
  },
  {
    id: "prop-5",
    title: "Loft industrial",
    images: [
      "/placeholder-prop-5.svg",
      "/placeholder-prop-6.svg",
      "/placeholder-prop-1.svg",
      "/placeholder-prop-2.svg",
      "/placeholder-prop-3.svg",
    ],
    rating: 4.7,
    reviewCount: 56,
    location: "Valencia, España",
    host: mockHosts[3],
    amenities: allAmenities.filter((a) => ["kitchen", "wifi"].includes(a.id)),
    pricePerNight: 90,
    maxGuests: 3,
    description:
      "Moderno loft de estilo industrial en el barrio del Carmen. Cocina americana totalmente equipada, wifi de fibra y techos altos con vigas vistas. A pocos pasos de la Ciudad de las Artes y las Ciencias.",
  },
  {
    id: "prop-6",
    title: "Cabaña en el bosque",
    images: [
      "/placeholder-prop-6.svg",
      "/placeholder-prop-1.svg",
      "/placeholder-prop-2.svg",
      "/placeholder-prop-3.svg",
      "/placeholder-prop-4.svg",
    ],
    rating: 4.5,
    reviewCount: 27,
    location: "Asturias, España",
    host: mockHosts[1],
    amenities: allAmenities.filter((a) => ["kitchen", "pets"].includes(a.id)),
    pricePerNight: 75,
    maxGuests: 4,
    description:
      "Escápate a esta cabaña de madera rodeada de naturaleza. Cocina de leña, chimenea y un enorme jardín donde tus mascotas serán felices. El destino ideal para desconectar y respirar aire puro.",
  },
  {
    id: "prop-7",
    title: "Apartamento junto al mar",
    images: [
      "/placeholder-prop-1.svg",
      "/placeholder-prop-2.svg",
      "/placeholder-prop-3.svg",
      "/placeholder-prop-4.svg",
      "/placeholder-prop-5.svg",
    ],
    rating: 4.7,
    reviewCount: 63,
    location: "Cádiz, España",
    host: mockHosts[2],
    amenities: allAmenities.filter((a) => ["washer", "wifi"].includes(a.id)),
    pricePerNight: 110,
    maxGuests: 5,
    description:
      "Precioso apartamento frente al mar con vistas al océano. Lavadora, wifi y una amplia terraza para disfrutar del atardecer. A un paso de la playa y del casco histórico de Cádiz.",
  },
  {
    id: "prop-8",
    title: "Chalet con jardín",
    images: [
      "/placeholder-prop-2.svg",
      "/placeholder-prop-3.svg",
      "/placeholder-prop-4.svg",
      "/placeholder-prop-5.svg",
      "/placeholder-prop-6.svg",
    ],
    rating: 4.8,
    reviewCount: 49,
    location: "Sevilla, España",
    host: mockHosts[3],
    amenities: allAmenities.filter((a) =>
      ["kitchen", "washer", "wifi", "pets"].includes(a.id)
    ),
    pricePerNight: 150,
    maxGuests: 7,
    description:
      "Amplio chalet con jardín andaluz y piscina. Cocina completa, lavadora, wifi y espacio para mascotas. Perfecto para familias que quieren disfrutar de la cultura y la gastronomía sevillana.",
  },
];
