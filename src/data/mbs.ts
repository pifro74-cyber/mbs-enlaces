export const PALETTE = {
  deep: '#003146',
  dark: '#00202E',
  calm: '#5D8D95',
  hover: '#4C7981',
  soft: '#E2E7EA',
  white: '#FFFFFF',
  paper: '#F7F9FA',
} as const;

export const WHATSAPP_DIGITS = '51974622184';

/** Web publicada del proyecto (GitHub Pages project site). */
export const SITE_BASE = 'https://pifro74-cyber.github.io/MBS/';
export const REPOSITORY = 'https://github.com/pifro74-cyber/MBS';

/** Secciones reales del index.html publicado. */
export const ANCHORS = {
  inicio: '#inicio',
  historia: '#mi-historia',
  reconexion: '#reconexion',
  talleres: '#talleres',
  ocean: '#ocean-training',
} as const;

export const waUrl = (text: string) =>
  `https://wa.me/${WHATSAPP_DIGITS}?text=${encodeURIComponent(text)}`;

/**
 * Textos prellenados en el tono de la web («Hola Piero, …»).
 * Cada uno declara su origen (bio personal vs. página de enlaces de marca)
 * para medir de dónde llega el lead sin UTMs.
 */
export const MESSAGES = {
  diagnostico:
    'Hola Piero, vengo del enlace de la bio (@piero.saenz.s) y quiero hacer un Diagnóstico 1:1 sobre estrés y descanso. ¿Tienes horarios disponibles esta semana?',
  empresasPerfil:
    'Hola Piero, vengo del enlace de la bio (@piero.saenz.s) y me interesa el dossier de Bienestar Corporativo (B2B) y talleres presenciales u online para mi empresa.',
  reconexion:
    'Hola Piero, vengo de la página de enlaces MBS (/enlaces/mbs/) y quiero aplicar a Reconexión 1:1 de 8 semanas. ¿Quedan cupos y cuál es el siguiente paso?',
  oceanTraining:
    'Hola Piero, vengo de la página de enlaces MBS (/enlaces/mbs/) y quiero información y horarios de Ocean Training (Piscina & Mar).',
  talleres:
    'Hola Piero, vengo de la página de enlaces MBS (/enlaces/mbs/) y quiero información sobre Talleres MBS (presenciales u online).',
  empresasMarca:
    'Hola Piero, vengo de la página de enlaces MBS (/enlaces/mbs/) y solicito información sobre Bienestar Corporativo (B2B), presencial u online, para mi equipo.',
  consultaGeneral:
    'Hola Piero, vengo de la página de enlaces MBS (/enlaces/mbs/) y me gustaría recibir orientación sobre qué programa me conviene.',
  /** Botón inferior fijo de P1 (/enlaces/): contacto directo sin mostrar el número. */
  contacto:
    'Hola Piero, vengo de /enlaces/ (@piero.saenz.s) y quiero escribirte por WhatsApp.',
} as const;

export type ProfileId = 'piero' | 'mbs';
export type VariantId = 'A' | 'B';
export type BridgeMode = 'rel' | 'abs';

export const PROFILES = {
  piero: { name: 'Piero Sáenz', handle: '@piero.saenz.s', folder: 'enlaces/' },
  mbs: { name: 'MBS Breathwork', handle: '@mbs.breathwork', folder: 'enlaces/mbs/' },
} as const;
export const PROFILE_IDS = Object.keys(PROFILES) as ProfileId[];
export type Selection = Record<ProfileId, VariantId>;
export const CURRENT_DESIGNS: Selection = { piero: 'A', mbs: 'A' };
export const RECONEXION_ACTION = 'Aplicar a un cupo';

// The folder URL is for Instagram. Only the file in the archive has an extension.
export const bioUrl = (profile: ProfileId) => SITE_BASE + PROFILES[profile].folder;
export const repoPath = (profile: ProfileId) => PROFILES[profile].folder + 'index.html';

export function pagePaths(profile: ProfileId, mode: BridgeMode) {
  const personal = profile === 'piero';
  const root = mode === 'rel' ? (personal ? '../' : '../../') : '/MBS/';
  const other = personal ? 'mbs' : 'piero';
  return {
    website: root,
    images: root,
    otherPage: mode === 'rel' ? (personal ? 'mbs/' : '../') : root + PROFILES[other].folder,
  };
}

export const IG_MBS = 'https://www.instagram.com/mbs.breathwork/';

/** Imágenes que ya existen en el repo raíz de MBS. */
export const REPO_IMAGES = {
  avatar: 'piero-saenz.jpg',
  reconexion1: 'reconexion-1.jpg',
  taller1: 'taller-1.jpg.png',
  taller3: 'taller-3.jpg.jpeg',
  ocean1: 'ocean-1.jpg.png',
} as const;

export interface LinkItem {
  order: string;
  label: string;
  destinationLabel: string;
}

export const PERFIL_LINKS: LinkItem[] = [
  {
    order: '01',
    label: 'Explorar MBS: programas y servicios',
    destinationLabel: bioUrl('mbs'),
  },
  {
    order: '02',
    label: 'Diagnóstico 1:1: estrés y descanso',
    destinationLabel: 'WhatsApp · Evaluación inicial',
  },
  {
    order: '03',
    label: 'Mi trayectoria: apnea y certificaciones',
    destinationLabel: SITE_BASE + ANCHORS.historia,
  },
  {
    order: '04',
    label: 'Instagram @mbs.breathwork',
    destinationLabel: IG_MBS,
  },
  {
    order: '05',
    label: 'Bienestar para empresas',
    destinationLabel: 'WhatsApp · Talleres presenciales u online desde el perfil de Piero',
  },
];

export const MARCA_LINKS: LinkItem[] = [
  {
    order: '01',
    label: 'Programa Reconexión (online · 1:1 · 8 semanas)',
    destinationLabel: `Ver web: ${SITE_BASE}${ANCHORS.reconexion} · ${RECONEXION_ACTION} por WhatsApp`,
  },
  {
    order: '02',
    label: 'Ocean Training (presencial)',
    destinationLabel: `Ver web: ${SITE_BASE}${ANCHORS.ocean} · WhatsApp: horarios`,
  },
  {
    order: '03',
    label: 'Talleres MBS (presenciales u online)',
    destinationLabel: `Ver web: ${SITE_BASE}${ANCHORS.talleres} · WhatsApp: consultas`,
  },
  {
    order: '04',
    label: 'Bienestar corporativo (B2B, presencial u online)',
    destinationLabel: `Ver web: ${SITE_BASE}${ANCHORS.talleres} · WhatsApp: cotización`,
  },
  {
    order: '05',
    label: 'Preguntas frecuentes',
    destinationLabel: 'Respuestas sin salir del catálogo',
  },
];

export const INTENT_TRACKING = [
  {
    code: 'P1 · DIA',
    origin: '@piero.saenz.s',
    intent: 'Diagnóstico 1:1',
    message: MESSAGES.diagnostico,
  },
  {
    code: 'P1 · B2B',
    origin: '@piero.saenz.s',
    intent: 'Empresas (desde perfil)',
    message: MESSAGES.empresasPerfil,
  },
  {
    code: 'P1 · WA',
    origin: '/enlaces/ (botón inferior fijo)',
    intent: 'Contacto por WhatsApp (botón inferior)',
    message: MESSAGES.contacto,
  },
  {
    code: 'P2 · REC',
    origin: '/enlaces/mbs/ (bio @mbs.breathwork)',
    intent: 'Reconexión 1:1 · 8 semanas',
    message: MESSAGES.reconexion,
  },
  {
    code: 'P2 · OCE',
    origin: '/enlaces/mbs/ (bio @mbs.breathwork)',
    intent: 'Ocean Training',
    message: MESSAGES.oceanTraining,
  },
  {
    code: 'P2 · TAL',
    origin: '/enlaces/mbs/ (bio @mbs.breathwork)',
    intent: 'Talleres MBS',
    message: MESSAGES.talleres,
  },
  {
    code: 'P2 · B2B',
    origin: '/enlaces/mbs/ (bio @mbs.breathwork)',
    intent: 'Empresas (desde página de marca)',
    message: MESSAGES.empresasMarca,
  },
  {
    code: 'P2 · GEN',
    origin: '@mbs.breathwork',
    intent: 'Consulta general (botón inferior)',
    message: MESSAGES.consultaGeneral,
  },
] as const;

export const DIFFERENCES = [
  {
    dimension: 'Objetivo',
    piero: 'Presentar la experiencia de Piero e invitar a explorar MBS.',
    mbs: 'Mostrar los programas y facilitar la consulta de cupos.',
  },
  {
    dimension: 'Acción principal',
    piero: 'Explorar MBS → lleva al catálogo (no vende)',
    mbs: `Programa Reconexión: ${RECONEXION_ACTION} por WhatsApp`,
  },
  {
    dimension: 'Contenido',
    piero: 'Cinco enlaces: catálogo, diagnóstico, trayectoria, Instagram y empresas.',
    mbs: 'Reconexión, Ocean Training, talleres presenciales u online, programas para empresas y preguntas frecuentes.',
  },
  {
    dimension: 'Tratamiento de marca',
    piero: 'Retrato en blanco y negro e iconos por enlace.',
    mbs: 'Isotipo de pulmones y onda. Miniaturas en la opción clara e iconos en la oscura.',
  },
  {
    dimension: 'Implementación',
    piero: 'Sub-ruta /enlaces/ del mismo repo de GitHub Pages',
    mbs: 'Sub-ruta /enlaces/mbs/ del mismo repo; reusa CSS, logo e imágenes',
  },
  {
    dimension: 'Destino de los enlaces',
    piero: 'Puente a /enlaces/mbs/ + anclas de la web (#mi-historia)',
    mbs: 'Cada servicio tiene «Ver web» (su sección en la web de MBS) y un botón de WhatsApp con mensaje propio.',
  },
  {
    dimension: 'Atribución WhatsApp',
    piero: 'Diagnóstico 1:1, empresas y contacto personal.',
    mbs: 'Reconexión, Ocean Training, talleres, empresas y orientación general.',
  },
];

export interface VariantSpec {
  name: string;
  tagline: string;
  details: string[];
}

export const VARIANT_SPECS: Record<ProfileId, Record<VariantId, VariantSpec>> = {
  piero: {
    A: {
      name: 'Autoridad Oceánica',
      tagline: 'El retrato de Piero y la fotografía subacuática presentan su trabajo en el mar.',
      details: [
        'Retrato circular de piero-saenz.jpg sobre el degradado #003146 a #00202E.',
        'Inter y fondo oceánico integrados en el HTML.',
        'Primer enlace blanco con texto #003146. Los demás tienen borde blanco al 28 %.',
        'Un solo botón de WhatsApp en el pie, separado de los enlaces.',
      ],
    },
    B: {
      name: 'Editorial / Clínica Limpia',
      tagline: 'Fondo blanco y etiquetas breves para identificar el tipo de enlace.',
      details: [
        'Cabecera #E2E7EA a ancho completo con divisor horizontal de 1 px en #5D8D95.',
        'Retrato circular de piero-saenz.jpg y nombre en Inter #003146.',
        'Botones de radio 10 px. El primer enlace usa el azul profundo de MBS.',
        'Etiquetas a la derecha: MARCA, 1:1, PERFIL, SOCIAL y B2B.',
      ],
    },
  },
  mbs: {
    A: {
      name: 'Catálogo de Marca MBS',
      tagline: 'Una fotografía identifica cada servicio.',
      details: [
        'Cabecera oceánica en azul profundo con el logo oficial de MBS. El catálogo tiene fondo claro #F7F9FA.',
        'Miniaturas cuadradas con un leve tinte azul. Se recomienda un recorte de 400 x 400 px.',
        'Se usan reconexion-1.jpg, ocean-1.jpg.png, taller-1.jpg.png y taller-3.jpg.jpeg desde la raíz.',
        `En Reconexión, «Ver web» abre la ficha del programa y «${RECONEXION_ACTION}» abre WhatsApp con el mensaje preparado.`,
        'Preguntas frecuentes desplegables y un único botón de chat en el pie.',
      ],
    },
    B: {
      name: 'Alto Contraste Oscuro',
      tagline: 'El botón de cupos destaca en blanco sobre el fondo oceánico.',
      details: [
        'Fondo #00202E con texto en Inter blanco. No requiere miniaturas.',
        'Las etiquetas distinguen la modalidad online, presencial y para empresas.',
        'Cada servicio tiene «Ver web» hacia su sección en la web de MBS y un botón de WhatsApp con mensaje propio.',
        'El botón inferior de WhatsApp queda fuera del área de desplazamiento.',
      ],
    },
  },
};
