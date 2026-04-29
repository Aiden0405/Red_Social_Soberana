import React from 'react';
import { Globe, BookOpen, Users, Database, Wind, Zap } from 'lucide-react';

export const nodes = [
  {
    id: 1,
    title: 'Geopolítica',
    color: 'from-[#D4A373] to-[#B08968]',
    icon: <Globe size={22} />,
    desc: 'Análisis de los nuevos polos de poder y su impacto social.',
    purpose: 'Comprender cómo cambian las alianzas globales y cómo eso afecta decisiones locales.',
    actions: ['Mapear relaciones entre regiones', 'Comparar narrativas mediáticas', 'Proponer lecturas comunitarias'],
    calmDesign: 'Publicaciones en bloques finitos, sin scroll infinito ni notificaciones adictivas.',
    sovereignty: 'Contenido archivado en nodos elegidos por la comunidad académica.',
    details: [
      'Qué se discute: análisis de políticas, sanciones, alianzas y efectos en economías locales.',
      'Ejemplo de actividad: ciclo de lectura y cartografía colaborativa de fuentes primarias.',
      'Indicador UX: lecturas por bloque en lugar de timeline infinito.'
    ]
  },
  {
    id: 2,
    title: 'Saberes',
    color: 'from-[#606C38] to-[#283618]',
    icon: <BookOpen size={22} />,
    desc: 'Ciencia, educación y tecnología orientadas al bien común.',
    purpose: 'Conectar conocimiento académico con soluciones útiles para territorios reales.',
    actions: ['Publicar resúmenes verificables', 'Abrir debates metodológicos', 'Construir bibliotecas compartidas'],
    calmDesign: 'Tipografía amplia y contraste suave para lectura prolongada sin fatiga.',
    sovereignty: 'Trazabilidad de autoría y procedencia de datos en cada aporte.',
    details: [
      'Qué se discute: publicaciones académicas, guías prácticas y datos locales verificables.',
      'Ejemplo de actividad: repositorio de métodos con plantillas para replicación comunitaria.',
      'Indicador UX: tipografía legible, espaciado amplio y opciones de lectura nocturna.'
    ]
  },
  {
    id: 3,
    title: 'Cultura',
    color: 'from-[#9D8189] to-[#4A373B]',
    icon: <Users size={22} />,
    desc: 'Memoria colectiva, arte y lenguajes del Sur Global.',
    purpose: 'Preservar expresiones culturales con contexto histórico y comunitario.',
    actions: ['Crear archivos de memoria local', 'Subir muestras artísticas', 'Organizar ciclos de diálogo'],
    calmDesign: 'Interacción pausada con tiempos de lectura sugeridos y bloques visuales claros.',
    sovereignty: 'La comunidad define permisos de acceso y permanencia de contenido.',
    details: [
      'Qué se discute: prácticas culturales, archivos orales y colecciones visuales con contexto.',
      'Ejemplo de actividad: archivo de testimonios con etiquetado colaborativo.',
      'Indicador UX: visuales pausados, tiempos de lectura sugeridos y galerías no-autoplay.'
    ]
  },
  {
    id: 4,
    title: 'Tecnología',
    color: 'from-[#4D6A6D] to-[#2C3333]',
    icon: <Database size={22} />,
    desc: 'Infraestructura digital soberana, abierta y auditable.',
    purpose: 'Diseñar herramientas que prioricen autonomía frente a plataformas centralizadas.',
    actions: ['Documentar arquitectura abierta', 'Auditar decisiones técnicas', 'Publicar hojas de ruta'],
    calmDesign: 'Paneles de estado estables y métricas claras en lugar de estímulos constantes.',
    sovereignty: 'Ubicación física y jurisdicción del dato visibles en todo momento.',
    details: [
      'Qué se discute: diseño de infraestructuras abiertas, protocolos y apilamientos tecnológicos.',
      'Ejemplo de actividad: auditorías ciudadanas y guías de despliegue para nodos comunitarios.',
      'Indicador UX: paneles de estado estables y métricas claras (no notificaciones).' 
    ]
  },
  {
    id: 5,
    title: 'Resistencia',
    color: 'from-[#BC4749] to-[#6A040F]',
    icon: <Wind size={22} />,
    desc: 'Pensamiento crítico ante dependencia tecnológica y colonialidad digital.',
    purpose: 'Abrir espacios para analizar riesgos de concentración de poder en internet.',
    actions: ['Debatir escenarios de riesgo', 'Diseñar protocolos de cuidado digital', 'Registrar aprendizajes locales'],
    calmDesign: 'Ritmo de publicación deliberado para evitar saturación y ansiedad.',
    sovereignty: 'Moderación comunitaria con criterios transparentes y públicos.',
    details: [
      'Qué se discute: estrategias de cuidado digital, protocolos de respuesta y ética del activismo.',
      'Ejemplo de actividad: taller de diseño de protocolos de seguridad y respaldo local.',
      'Indicador UX: latencia cognitiva baja, pasos guionados y confirmaciones deliberadas.'
    ]
  },
  {
    id: 6,
    title: 'Comunidad',
    color: 'from-[#A2D2FF] to-[#0077B6]',
    icon: <Zap size={22} />,
    desc: 'Redes de apoyo, colaboración barrial y organización territorial.',
    purpose: 'Convertir conocimiento en acciones coordinadas entre nodos y territorios.',
    actions: ['Planificar encuentros presenciales', 'Coordinar ayuda mutua', 'Publicar acuerdos colectivos'],
    calmDesign: 'Flujos simples con pasos claros para participar sin fricción cognitiva.',
    sovereignty: 'Respaldo distribuido en varios territorios del Mundo Multipolar.',
    details: [
      'Qué se discute: coordinación entre nodos para ayuda mutua, recursos compartidos y gobernanza.',
      'Ejemplo de actividad: calendario de encuentros presenciales y coordinaciones logísticas.',
      'Indicador UX: flujos con pasos claros y micro-interacciones que guían la participación.'
    ]
  }
];

export const locations = [
  {
    city: 'Barquisimeto',
    region: 'Lara, Venezuela',
    code: 'BRM',
    timezone: 'America/Caracas',
    datacenter: 'Nodo UPTAEB Oeste',
    jurisdiction: 'Normativa de protección de datos venezolana'
  },
  {
    city: 'Caracas',
    region: 'Distrito Capital, Venezuela',
    code: 'CCS',
    timezone: 'America/Caracas',
    datacenter: 'Nodo Capital Federal',
    jurisdiction: 'Normativa de protección de datos venezolana'
  },
  {
    city: 'Moscú',
    region: 'Rusia',
    code: 'MSK',
    timezone: 'Europe/Moscow',
    datacenter: 'Nodo Euroasiático Norte',
    jurisdiction: 'Leyes federales de datos de la Federación Rusa'
  },
  {
    city: 'São Paulo',
    region: 'Brasil',
    code: 'SAO',
    timezone: 'America/Sao_Paulo',
    datacenter: 'Nodo Sur Atlántico',
    jurisdiction: 'LGPD - Lei Geral de Protecao de Dados'
  },
  {
    city: 'Johannesburgo',
    region: 'Sudáfrica',
    code: 'JNB',
    timezone: 'Africa/Johannesburg',
    datacenter: 'Nodo Africano Austral',
    jurisdiction: 'POPIA - Protection of Personal Information Act'
  },
  {
    city: 'Beijing',
    region: 'China',
    code: 'PEK',
    timezone: 'Asia/Shanghai',
    datacenter: 'Nodo Asia Oriental',
    jurisdiction: 'PIPL - Personal Information Protection Law'
  }
];
