export type CategoryId = "accessories" | "home" | "wellness";

export interface Category {
  readonly id: CategoryId;
  readonly label: string;
}

export interface Product {
  readonly id: string;
  readonly name: string;
  readonly category: CategoryId;
  readonly description: string;
  readonly price: number;
  readonly badge: string;
  readonly details: readonly string[];
  readonly imageUrl: string;
}

export interface StoreConfig {
  readonly brandName: string;
  readonly tagline: string;
  readonly headline: string;
  readonly subheadline: string;
  readonly whatsappPhone: string;
}

export const storeConfig: StoreConfig = {
  brandName: "Riconwow",
  tagline: "Ecommerce minimalista con atención personal",
  headline: "Descubre piezas funcionales para una vida más simple.",
  subheadline:
    "Explora el catálogo, agrega tus favoritos al carrito y cierra la compra por WhatsApp con el pedido ya listo para enviar.",
  whatsappPhone: "573001234567",
};

export const categories: readonly Category[] = [
  { id: "accessories", label: "Accesorios" },
  { id: "home", label: "Hogar" },
  { id: "wellness", label: "Bienestar" },
] as const;

export const products: readonly Product[] = [
  {
    id: "aurea-tote",
    name: "Aurea Tote",
    category: "accessories",
    description: "Bolso estructurado con acabado mate y espacio para lo esencial.",
    price: 189000,
    badge: "Entrega 24h",
    details: ["Cuero vegano", "Interior amplio", "Asas reforzadas"],
    imageUrl:
      "https://coreva-normal.trae.ai/api/ide/v1/text_to_image?prompt=editorial%20studio%20product%20photography%20of%20a%20minimalist%20sand%20colored%20structured%20tote%20bag%2C%20soft%20natural%20light%2C%20premium%20ecommerce%20shot%2C%20clean%20background%2C%20high%20detail&image_size=square_hd",
  },
  {
    id: "linen-kit",
    name: "Linen Kit",
    category: "home",
    description: "Set de textiles neutros para mesa con textura suave y look editorial.",
    price: 124000,
    badge: "Nuevo",
    details: ["Lino lavado", "Pack de 4 piezas", "Tonos piedra"],
    imageUrl:
      "https://coreva-normal.trae.ai/api/ide/v1/text_to_image?prompt=refined%20ecommerce%20product%20photo%20of%20a%20minimalist%20linen%20table%20set%20in%20warm%20neutral%20tones%2C%20folded%20fabric%20detail%2C%20soft%20studio%20lighting%2C%20luxury%20home%20goods%20styling&image_size=square_hd",
  },
  {
    id: "calma-candle",
    name: "Calma Candle",
    category: "wellness",
    description: "Vela aromática con notas de cedro y té blanco para rituales lentos.",
    price: 68000,
    badge: "Top ventas",
    details: ["Cera vegetal", "40 horas", "Aroma suave"],
    imageUrl:
      "https://coreva-normal.trae.ai/api/ide/v1/text_to_image?prompt=luxury%20ecommerce%20photo%20of%20a%20minimalist%20white%20scented%20candle%20jar%20with%20cedar%20and%20tea%20mood%2C%20soft%20beige%20background%2C%20editorial%20lighting%2C%20premium%20product%20photography&image_size=square_hd",
  },
  {
    id: "noa-bottle",
    name: "Noa Bottle",
    category: "wellness",
    description: "Botella térmica de acero con silueta limpia y acabado satinado.",
    price: 82000,
    badge: "Favorita",
    details: ["750 ml", "Doble pared", "Frío y calor"],
    imageUrl:
      "https://coreva-normal.trae.ai/api/ide/v1/text_to_image?prompt=minimal%20product%20photography%20of%20a%20sleek%20matte%20stainless%20steel%20water%20bottle%2C%20warm%20neutral%20backdrop%2C%20luxury%20ecommerce%20lighting%2C%20clean%20composition%2C%20high%20detail&image_size=square_hd",
  },
  {
    id: "halo-tray",
    name: "Halo Tray",
    category: "home",
    description: "Bandeja decorativa de resina mineral para entrada, baño o escritorio.",
    price: 91000,
    badge: "Edición corta",
    details: ["Hecha a mano", "Acabado mineral", "Uso versátil"],
    imageUrl:
      "https://coreva-normal.trae.ai/api/ide/v1/text_to_image?prompt=editorial%20ecommerce%20photography%20of%20a%20minimalist%20stone%20resin%20decorative%20tray%2C%20soft%20shadows%2C%20premium%20home%20decor%20styling%2C%20warm%20neutral%20background&image_size=square_hd",
  },
  {
    id: "sol-cardholder",
    name: "Sol Cardholder",
    category: "accessories",
    description: "Tarjetero compacto con costuras visibles y presencia discreta.",
    price: 74000,
    badge: "Stock limitado",
    details: ["Perfil delgado", "Seis ranuras", "Tacto suave"],
    imageUrl:
      "https://coreva-normal.trae.ai/api/ide/v1/text_to_image?prompt=premium%20ecommerce%20photo%20of%20a%20minimalist%20tan%20leather%20cardholder%2C%20editorial%20shadow%2C%20luxury%20product%20styling%2C%20clean%20background%2C%20soft%20light&image_size=square_hd",
  },
] as const;
