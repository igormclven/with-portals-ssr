export type PhotoShape = "orb" | "waves" | "grid" | "arch" | "bloom" | "prism";

export interface Photo {
  slug: string;
  title: string;
  category: string;
  year: number;
  summary: string;
  description: string;
  palette: readonly [string, string, string];
  shape: PhotoShape;
  details: readonly { label: string; value: string }[];
}

export const photos: readonly Photo[] = [
  {
    slug: "umbral-cromatico",
    title: "Umbral cromático",
    category: "Color",
    year: 2024,
    summary: "Un arco de luz que separa dos atmósferas y ordena el paso de una a otra.",
    description:
      "La pieza explora el momento exacto en que un color deja de ser fondo para convertirse en puerta. El degradado central funciona como umbral: invita a cruzar, pero también recuerda que toda entrada supone dejar algo atrás.",
    palette: ["#4f46e5", "#06b6d4", "#f472b6"],
    shape: "arch",
    details: [
      { label: "Técnica", value: "Serigrafía digital" },
      { label: "Formato", value: "120 × 80 cm" },
      { label: "Edición", value: "24 copias" },
    ],
  },
  {
    slug: "marea-de-silencio",
    title: "Marea de silencio",
    category: "Forma",
    year: 2025,
    summary: "Ondas superpuestas que avanzan sin ruido y cambian de profundidad según la luz.",
    description:
      "Seis capas de azul construyen una marea quieta. Cada banda tiene un grosor distinto y una opacidad calculada para que el conjunto respire: cerca del centro parece una ola, en los bordes apenas un pliegue.",
    palette: ["#0ea5e9", "#1e3a8a", "#a5f3fc"],
    shape: "waves",
    details: [
      { label: "Técnica", value: "Impresión pigmentada" },
      { label: "Formato", value: "100 × 100 cm" },
      { label: "Edición", value: "18 copias" },
    ],
  },
  {
    slug: "orbita-minima",
    title: "Órbita mínima",
    category: "Sistema",
    year: 2024,
    summary: "Una esfera cálida y dos anillos finos que parecen girar alrededor de la nada.",
    description:
      "El centro de la composición está desplazado a propósito. Los anillos no cierran del todo y obligan a la mirada a completar la trayectoria. Es un sistema pequeño, casi un reloj, que mide atención en lugar de tiempo.",
    palette: ["#f59e0b", "#ef4444", "#fde68a"],
    shape: "orb",
    details: [
      { label: "Técnica", value: "Acrílico y impresión" },
      { label: "Formato", value: "90 × 90 cm" },
      { label: "Edición", value: "12 copias" },
    ],
  },
  {
    slug: "jardin-de-datos",
    title: "Jardín de datos",
    category: "Naturaleza",
    year: 2025,
    summary: "Una retícula orgánica donde cada punto parece haber crecido en lugar de colocarse.",
    description:
      "El dibujo parte de una cuadrícula estricta, pero las formas circulares la desbordan poco a poco. Verde profundo, menta y un acento casi blanco construyen un jardín que se puede leer como mapa, como planta o como red.",
    palette: ["#10b981", "#065f46", "#bbf7d0"],
    shape: "bloom",
    details: [
      { label: "Técnica", value: "Impresión UV sobre aluminio" },
      { label: "Formato", value: "140 × 90 cm" },
      { label: "Edición", value: "20 copias" },
    ],
  },
  {
    slug: "prisma-nocturno",
    title: "Prisma nocturno",
    category: "Luz",
    year: 2026,
    summary: "Haces de color que se cruzan en la oscuridad y dejan un centro blanco inesperado.",
    description:
      "Tres planos translúcidos se superponen hasta formar una estrella de luz. La pieza está pensada para fondos oscuros: ahí los bordes vibran y el pequeño núcleo claro funciona como punto de fuga.",
    palette: ["#8b5cf6", "#ec4899", "#22d3ee"],
    shape: "prism",
    details: [
      { label: "Técnica", value: "Lente lenticular" },
      { label: "Formato", value: "110 × 110 cm" },
      { label: "Edición", value: "16 copias" },
    ],
  },
  {
    slug: "eco-geometrico",
    title: "Eco geométrico",
    category: "Retícula",
    year: 2026,
    summary: "Módulos naranjas que se repiten y se desplazan hasta formar un pulso visual.",
    description:
      "Cada módulo es idéntico al anterior, pero el desplazamiento acumulado produce una onda. La obra juega con la diferencia entre regla y ritmo: la retícula permanece, mientras la percepción del conjunto no deja de moverse.",
    palette: ["#f97316", "#7c2d12", "#fed7aa"],
    shape: "grid",
    details: [
      { label: "Técnica", value: "Risografía en tres tintas" },
      { label: "Formato", value: "100 × 70 cm" },
      { label: "Edición", value: "30 copias" },
    ],
  },
];

export function getPhoto(slug: string): Photo | undefined {
  return photos.find((photo) => photo.slug === slug);
}

export function getPhotoNeighbors(slug: string): { previous: Photo; next: Photo } {
  const index = photos.findIndex((photo) => photo.slug === slug);

  if (index === -1) {
    throw new Error(`Pieza desconocida: ${slug}`);
  }

  const length = photos.length;
  return {
    previous: photos[(index - 1 + length) % length],
    next: photos[(index + 1) % length],
  };
}
