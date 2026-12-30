import type {
  Category,
  EquipmentType,
  Service,
  ServicePackage,
} from "@/types/catalog";

/**
 * CATÁLOGO EDITABLE — servicios, paquetes y precios
 *
 * Los datos actuales son el catálogo de ejemplo de Taller de Reparaciones
 * (mantenimiento de equipos). Para tu negocio, sustituye categorías, equipos,
 * servicios y paquetes por los tuyos.
 *
 * ⚠ Todos los precios (priceFrom / priceTo) son DE EJEMPLO. La moneda y el
 * formato salen de src/config/business.ts (currency, currencySymbol, locale).
 * Los componentes toman los montos de este archivo; no hay precios escritos
 * en las pantallas.
 *
 * - priceFrom: precio "desde" que se muestra en las tarjetas.
 * - priceTo: límite superior del rango estimado del cotizador.
 * - partsExtra: true si alguna pieza, refacción o material se cobra aparte.
 * - equipment: equipos para los que aplica ("desktop", "laptop", "console").
 *   Los ids disponibles están en src/types/catalog.ts.
 * - includes / excludes: lo que sí y lo que no incluye cada servicio o paquete.
 * - icon: nombre del icono; el mapeo está en src/components/ui/CatalogIcon.tsx.
 * - serviceIds (paquetes): ids de servicios existentes que componen el paquete.
 */

export const categories: Category[] = [
  {
    id: "hardware",
    label: "Hardware",
    description:
      "Limpieza, componentes y ajustes físicos para PC de escritorio y laptop.",
  },
  {
    id: "software",
    label: "Software",
    description:
      "Sistema operativo, rendimiento, respaldos y solución de problemas para PC y laptop.",
  },
  {
    id: "consola",
    label: "Consolas",
    description: "Limpieza, mantenimiento y restablecimiento del sistema.",
  },
];

export const equipmentTypes: EquipmentType[] = [
  {
    id: "desktop",
    label: "PC de escritorio",
    description: "Equipo de torre con monitor, teclado y mouse.",
  },
  {
    id: "laptop",
    label: "Laptop",
    description: "Computadora portátil.",
  },
  {
    id: "console",
    label: "Consola",
    description: "Consola de videojuegos.",
  },
];

export const services: Service[] = [
  // ───────────────────────── Hardware PC / laptop ─────────────────────────
  {
    id: "limpieza-mantenimiento",
    categoryId: "hardware",
    name: "Limpieza y mantenimiento",
    shortDescription:
      "Limpieza interna y externa para reducir polvo, ruido y temperatura.",
    icon: "sparkles",
    priceFrom: 350,
    priceTo: 450,
    estimatedTime: "60 a 90 minutos",
    partsExtra: false,
    includes: [
      "Limpieza interna de componentes y ventiladores",
      "Limpieza de superficies y teclado",
      "Retiro de polvo y revisión visual",
      "Prueba de encendido y temperaturas",
    ],
    excludes: [
      "Cambio de pasta térmica (se puede agregar aparte)",
      "Refacciones como ventiladores o disipadores",
    ],
    equipment: ["desktop", "laptop"],
  },
  {
    id: "cambio-pasta-termica",
    categoryId: "hardware",
    name: "Cambio de pasta térmica",
    shortDescription:
      "Renovamos la pasta térmica para mejorar la temperatura y el ruido del equipo.",
    icon: "thermometer",
    priceFrom: 250,
    priceTo: 350,
    estimatedTime: "30 a 45 minutos",
    partsExtra: false,
    includes: [
      "Limpieza de la zona de contacto",
      "Aplicación de pasta térmica nueva",
      "Prueba de temperaturas",
    ],
    excludes: [
      "Limpieza interna completa",
      "Cambio de ventilador o disipador",
    ],
    equipment: ["desktop", "laptop"],
  },
  {
    id: "memoria-ram",
    categoryId: "hardware",
    name: "Cambio o ampliación de memoria RAM",
    shortDescription:
      "Instalamos o ampliamos la memoria para que puedas abrir más programas a la vez.",
    icon: "memory",
    priceFrom: 200,
    priceTo: 300,
    estimatedTime: "20 a 40 minutos",
    partsExtra: true,
    partsNote: "El módulo de RAM se cobra aparte.",
    includes: [
      "Revisión de compatibilidad del equipo",
      "Instalación del módulo de memoria",
      "Prueba de detección y rendimiento",
    ],
    excludes: ["Módulo de RAM", "Reparación de ranuras dañadas"],
    equipment: ["desktop", "laptop"],
  },
  {
    id: "ssd-clonacion",
    categoryId: "hardware",
    name: "Instalación de SSD y clonación de disco",
    shortDescription:
      "Instalamos un SSD y pasamos tu sistema y archivos para que el equipo arranque más rápido.",
    icon: "storage",
    priceFrom: 600,
    priceTo: 900,
    estimatedTime: "1.5 a 3 horas",
    partsExtra: true,
    partsNote: "El SSD se cobra aparte.",
    includes: [
      "Instalación del SSD",
      "Clonación del disco original al nuevo",
      "Verificación de arranque y archivos",
    ],
    excludes: ["SSD", "Recuperación de archivos borrados"],
    equipment: ["desktop", "laptop"],
  },
  {
    id: "bateria-laptop",
    categoryId: "hardware",
    name: "Cambio de batería de laptop",
    shortDescription:
      "Sustituimos la batería para que tu laptop vuelva a trabajar sin estar conectada.",
    icon: "battery",
    priceFrom: 350,
    priceTo: 500,
    estimatedTime: "30 a 60 minutos",
    partsExtra: true,
    partsNote: "La batería se cobra aparte.",
    includes: [
      "Retiro de la batería anterior",
      "Instalación de la batería nueva",
      "Prueba de carga y autonomía",
    ],
    excludes: ["Batería", "Reparación del sistema de carga"],
    equipment: ["laptop"],
  },
  {
    id: "teclado-pantalla",
    categoryId: "hardware",
    name: "Cambio de teclado o pantalla",
    shortDescription:
      "Reemplazamos el teclado o la pantalla de tu laptop por una pieza en buen estado.",
    icon: "keyboard",
    priceFrom: 500,
    priceTo: 900,
    estimatedTime: "1 a 2 horas",
    partsExtra: true,
    partsNote: "La pieza se cotiza según el modelo y se cobra aparte.",
    includes: [
      "Diagnóstico de la pieza a reemplazar",
      "Retiro e instalación de la pieza nueva",
      "Prueba de funcionamiento",
    ],
    excludes: [
      "Teclado o pantalla",
      "Reparación de la tarjeta madre",
    ],
    equipment: ["laptop"],
  },
  {
    id: "diagnostico-fallas",
    categoryId: "hardware",
    name: "Diagnóstico de fallas",
    shortDescription:
      "Revisamos tu equipo para encontrar la causa de la falla y explicarte las opciones.",
    icon: "diagnostic",
    priceFrom: 200,
    priceTo: 300,
    estimatedTime: "30 a 60 minutos",
    partsExtra: false,
    includes: [
      "Revisión de hardware y software",
      "Identificación de la falla",
      "Explicación de resultados y opciones",
    ],
    excludes: [
      "Reparación o refacciones",
      "Recuperación de archivos borrados",
    ],
    equipment: ["desktop", "laptop"],
  },
  {
    id: "armado-pc",
    categoryId: "hardware",
    name: "Armado de PC",
    shortDescription:
      "Armamos tu PC con los componentes que elijas y la dejamos lista para encender.",
    icon: "build",
    priceFrom: 500,
    priceTo: 750,
    estimatedTime: "1.5 a 3 horas",
    partsExtra: true,
    partsNote: "Los componentes de la PC se cobran aparte.",
    includes: [
      "Ensamble de todos los componentes",
      "Gestión ordenada de cables",
      "Prueba de encendido y reconocimiento de piezas",
    ],
    excludes: [
      "Componentes de la PC",
      "Instalación de sistema operativo y programas",
    ],
    equipment: ["desktop"],
  },

  // ───────────────────────── Software PC / laptop ─────────────────────────
  {
    id: "formateo-respaldo",
    categoryId: "software",
    name: "Formateo con respaldo de archivos",
    shortDescription:
      "Resguardamos tus archivos, formateamos el equipo e instalamos un sistema limpio.",
    icon: "format",
    priceFrom: 550,
    priceTo: 800,
    estimatedTime: "2 a 4 horas",
    partsExtra: false,
    includes: [
      "Respaldo de fotos, documentos y archivos acordados",
      "Formateo del disco",
      "Instalación de Windows o Linux",
      "Configuración inicial y drivers básicos",
    ],
    excludes: [
      "Recuperación de archivos borrados",
      "Licencia de Windows",
      "Programas de pago",
    ],
    equipment: ["desktop", "laptop"],
    notice:
      "El respaldo cubre los archivos disponibles y acordados antes de formatear.",
  },
  {
    id: "instalacion-sistema",
    categoryId: "software",
    name: "Instalación o cambio de sistema operativo (Windows o Linux)",
    shortDescription:
      "Instalamos Windows o Linux desde cero y dejamos el equipo listo para usar.",
    icon: "system",
    priceFrom: 450,
    priceTo: 650,
    estimatedTime: "1.5 a 3 horas",
    partsExtra: false,
    includes: [
      "Instalación o cambio de Windows o Linux",
      "Configuración inicial del sistema",
      "Drivers básicos y actualizaciones",
      "Prueba de arranque",
    ],
    excludes: [
      "Licencia de Windows",
      "Respaldo de archivos",
      "Programas de pago",
    ],
    equipment: ["desktop", "laptop"],
    notice:
      "Si necesitas conservar tus archivos, elige el servicio de formateo con respaldo.",
  },
  {
    id: "activacion-windows-office",
    categoryId: "software",
    name: "Activación de Windows y Office con la licencia del cliente",
    shortDescription:
      "Configuramos la activación con la licencia que ya tienes; no vendemos licencias.",
    icon: "activation",
    priceFrom: 250,
    priceTo: 400,
    estimatedTime: "30 a 60 minutos",
    partsExtra: false,
    includes: [
      "Revisión de la licencia del cliente",
      "Activación de Windows y Office",
      "Comprobación del estado de activación",
    ],
    excludes: [
      "Licencias, suscripciones o cuentas de pago",
      "Instalación del sistema o de Office desde cero",
    ],
    equipment: ["desktop", "laptop"],
    notice:
      "La activación se realiza únicamente con la licencia del cliente. No incluimos licencias.",
  },
  {
    id: "drivers-bios",
    categoryId: "software",
    name: "Actualización de drivers y BIOS",
    shortDescription:
      "Ponemos al día los controladores y la BIOS de tu equipo cuando el fabricante lo permite.",
    icon: "drivers",
    priceFrom: 300,
    priceTo: 450,
    estimatedTime: "45 a 90 minutos",
    partsExtra: false,
    includes: [
      "Revisión del modelo y la versión actual",
      "Actualización de drivers",
      "Actualización de BIOS cuando el fabricante lo permite",
      "Prueba de funcionamiento posterior",
    ],
    excludes: [
      "Instalación de sistema operativo",
      "Refacciones",
    ],
    equipment: ["desktop", "laptop"],
  },
  {
    id: "eliminacion-virus",
    categoryId: "software",
    name: "Eliminación de virus y programas basura",
    shortDescription:
      "Detectamos y eliminamos virus y programas basura que frenan tu equipo.",
    icon: "virus",
    priceFrom: 350,
    priceTo: 550,
    estimatedTime: "1 a 2 horas",
    partsExtra: false,
    includes: [
      "Análisis del equipo",
      "Eliminación de virus y programas basura",
      "Revisión de programas de inicio",
      "Prueba de rendimiento",
    ],
    excludes: [
      "Recuperación de archivos borrados",
      "Licencias de antivirus de pago",
      "Formateo del sistema",
    ],
    equipment: ["desktop", "laptop"],
  },
  {
    id: "optimizacion-rendimiento",
    categoryId: "software",
    name: "Optimización de arranque y rendimiento",
    shortDescription:
      "Aceleramos el inicio y liberamos recursos para que el equipo responda mejor.",
    icon: "performance",
    priceFrom: 300,
    priceTo: 450,
    estimatedTime: "45 a 90 minutos",
    partsExtra: false,
    includes: [
      "Revisión de programas de inicio",
      "Desactivación de procesos innecesarios",
      "Limpieza de archivos temporales",
      "Ajustes básicos de rendimiento",
    ],
    excludes: [
      "Formateo o reinstalación del sistema",
      "Cambio de disco o memoria",
    ],
    equipment: ["desktop", "laptop"],
  },
  {
    id: "respaldo-archivos",
    categoryId: "software",
    name: "Respaldo de fotos y documentos",
    shortDescription:
      "Copiamos tus fotos y documentos importantes a un medio de almacenamiento.",
    icon: "backup",
    priceFrom: 300,
    priceTo: 500,
    estimatedTime: "1 a 2 horas",
    partsExtra: true,
    partsNote:
      "Si no cuentas con un medio de almacenamiento, se cobra aparte.",
    includes: [
      "Copia de fotos y documentos",
      "Organización básica de los archivos respaldados",
      "Verificación de que la copia se pueda abrir",
    ],
    excludes: [
      "Recuperación de archivos borrados",
      "Medio de almacenamiento",
      "Respaldo de programas o del sistema operativo",
    ],
    equipment: ["desktop", "laptop"],
  },
  {
    id: "migracion-datos",
    categoryId: "software",
    name: "Migración de datos a un equipo nuevo",
    shortDescription:
      "Pasamos tus fotos, documentos y archivos personales de un equipo a otro.",
    icon: "migration",
    priceFrom: 500,
    priceTo: 750,
    estimatedTime: "1.5 a 3 horas",
    partsExtra: false,
    includes: [
      "Copia de archivos personales al equipo nuevo",
      "Organización básica de carpetas",
      "Verificación de los archivos transferidos",
    ],
    excludes: [
      "Transferencia de programas",
      "Configuración de correo o impresoras",
      "Recuperación de archivos borrados",
    ],
    equipment: ["desktop", "laptop"],
  },

  // ─────────────────────────────── Consolas ───────────────────────────────
  {
    id: "limpieza-pasta-consola",
    categoryId: "consola",
    name: "Limpieza y cambio de pasta térmica",
    shortDescription:
      "Limpiamos el interior de tu consola y renovamos la pasta térmica para mejorar la temperatura.",
    icon: "console",
    priceFrom: 450,
    priceTo: 600,
    estimatedTime: "60 a 90 minutos",
    partsExtra: false,
    includes: [
      "Limpieza interna y retiro de polvo",
      "Cambio de pasta térmica",
      "Revisión de ventilación",
      "Prueba de encendido",
    ],
    excludes: [
      "Reparación de hardware",
      "Refacciones",
      "Transferencia de datos o partidas",
    ],
    equipment: ["console"],
  },
  {
    id: "restablecimiento-consola",
    categoryId: "consola",
    name: "Restablecimiento y actualización del sistema",
    shortDescription:
      "Dejamos la consola restablecida de fábrica y con el sistema actualizado.",
    icon: "consoleReset",
    priceFrom: 300,
    priceTo: 450,
    estimatedTime: "45 a 90 minutos",
    partsExtra: false,
    includes: [
      "Restablecimiento de fábrica",
      "Actualización del sistema",
      "Configuración inicial básica",
      "Prueba de funcionamiento",
    ],
    excludes: [
      "Transferencia de datos o partidas",
      "Corrección de drift",
      "Cambio de batería de controles",
      "Recuperación de archivos",
    ],
    equipment: ["console"],
    notice:
      "El restablecimiento borra los datos de la consola. No incluye respaldo ni transferencia de partidas.",
  },
];

export const packages: ServicePackage[] = [
  {
    id: "mantenimiento-completo",
    name: "Mantenimiento completo",
    tagline:
      "Limpieza, pasta térmica y revisión de temperaturas para refrescar tu PC o laptop.",
    icon: "maintenance",
    priceFrom: 550,
    priceTo: 700,
    estimatedTime: "1.5 a 2 horas",
    partsExtra: false,
    includes: [
      "Limpieza interna y retiro de polvo",
      "Cambio de pasta térmica",
      "Revisión de temperaturas",
    ],
    excludes: ["Refacciones como ventiladores o disipadores"],
    equipment: ["desktop", "laptop"],
    serviceIds: ["limpieza-mantenimiento", "cambio-pasta-termica"],
  },
  {
    id: "revive-tu-pc",
    name: "Revive tu PC",
    tagline:
      "Más espacio, más memoria y un sistema limpio para alargar la vida de tu equipo.",
    icon: "revive",
    priceFrom: 1200,
    priceTo: 1700,
    estimatedTime: "3 a 5 horas",
    partsExtra: true,
    partsNote: "El SSD y el módulo de RAM se cotizan y cobran aparte.",
    includes: [
      "Instalación de SSD",
      "Ampliación de memoria RAM",
      "Formateo con respaldo de archivos",
      "Prueba de arranque y rendimiento",
    ],
    excludes: [
      "SSD y módulo de RAM",
      "Licencia de Windows, si se elige ese sistema",
    ],
    equipment: ["desktop", "laptop"],
    serviceIds: ["ssd-clonacion", "memoria-ram", "formateo-respaldo"],
  },
  {
    id: "lista-para-la-escuela",
    name: "Lista para la escuela",
    tagline:
      "Tu equipo preparado para clases, tareas y trabajos, con lo esencial instalado.",
    icon: "school",
    priceFrom: 950,
    priceTo: 1350,
    estimatedTime: "3 a 5 horas",
    partsExtra: false,
    includes: [
      "Formateo con respaldo de archivos",
      "Configuración de Office con tu licencia",
      "Instalación de antivirus",
      "Programas básicos para estudiar",
    ],
    excludes: [
      "Licencias de Windows, Office o antivirus de pago",
      "Configuración de correo o impresora",
    ],
    equipment: ["desktop", "laptop"],
    notice:
      "Office y cualquier programa de pago se instalan solo con la licencia del cliente.",
    serviceIds: [
      "formateo-respaldo",
      "activacion-windows-office",
      "eliminacion-virus",
    ],
  },
  {
    id: "pc-gamer",
    name: "PC gamer",
    tagline:
      "Tu PC o laptop gamer limpia, actualizada y con mejor rendimiento en juegos.",
    icon: "gaming",
    priceFrom: 950,
    priceTo: 1300,
    estimatedTime: "2 a 3 horas",
    partsExtra: false,
    includes: [
      "Limpieza interna y retiro de polvo",
      "Cambio de pasta térmica",
      "Optimización de arranque y rendimiento",
      "Actualización de drivers y BIOS cuando el fabricante lo permite",
    ],
    excludes: [
      "Refacciones o mejoras de hardware",
      "Formateo o instalación de sistema operativo",
    ],
    equipment: ["desktop", "laptop"],
    serviceIds: [
      "limpieza-mantenimiento",
      "cambio-pasta-termica",
      "optimizacion-rendimiento",
      "drivers-bios",
    ],
  },
];
