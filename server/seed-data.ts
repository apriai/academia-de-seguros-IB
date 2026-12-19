// Auto-generated from official Florida 2-14 study guides and exam banks
export const CONTENT_VERSION = 'v4-2026-12-19';

export interface SeedCategory {
  name: string;
  description: string;
  icon: string;
  color: string;
  cardCount: number;
}

export interface SeedFlashcard {
  categoryName: string;
  question: string;
  answer: string;
  hint: string | null;
  options: string[] | null;
  correctIndex: number | null;
  explanation: string | null;
  source: string | null;
}

export interface SeedDocument {
  title: string;
  description: string;
  fileName: string;
  fileType: string;
  fileSize: number;
  objectPath: string;
  categoryTag: string;
}

export const SEED_CATEGORIES: SeedCategory[] = [
  {
    "name": "Capítulo 1",
    "description": "Proceso de solicitud, suscripción, entrega de póliza y ley de contratos",
    "icon": "Shield",
    "color": "blue",
    "cardCount": 40
  },
  {
    "name": "Capítulo 2",
    "description": "Tipos de pólizas de vida (término, permanente, universal, variable) y anualidades",
    "icon": "BookOpen",
    "color": "emerald",
    "cardCount": 31
  },
  {
    "name": "Capítulo 3",
    "description": "Cláusulas adicionales (riders), disposiciones obligatorias, opciones y exclusiones",
    "icon": "Layers",
    "color": "violet",
    "cardCount": 48
  },
  {
    "name": "Capítulo 4",
    "description": "Impuestos, planes de jubilación, Seguro Social, grupo y otros conceptos",
    "icon": "Brain",
    "color": "amber",
    "cardCount": 35
  },
  {
    "name": "Capítulo 5 - Parte 1",
    "description": "Estatutos y normas de Florida para todo tipo de seguros, DFS/OIR y licencias",
    "icon": "GraduationCap",
    "color": "rose",
    "cardCount": 39
  },
  {
    "name": "Capítulo 5 - Parte 2",
    "description": "Suspensión o revocación de licencias, prácticas desleales y deber fiduciario",
    "icon": "Shield",
    "color": "cyan",
    "cardCount": 27
  },
  {
    "name": "Capítulo 6",
    "description": "Estatutos y regulaciones de Florida para seguros de vida, reemplazo y ética",
    "icon": "BookOpen",
    "color": "emerald",
    "cardCount": 30
  },
  {
    "name": "Examen General",
    "description": "Banco completo de preguntas reales de examen y simulacros con opciones A–D",
    "icon": "BarChart3",
    "color": "blue",
    "cardCount": 504
  }
];

export const SEED_DOCUMENTS: SeedDocument[] = [
  {
    "title": "Capítulo 1 — Guía de Estudio",
    "description": "Proceso de solicitud, suscripción, entrega de la póliza, ley de contratos, glosario y preguntas de práctica.",
    "fileName": "Guia_Estudio_Cap1_Solicitud_Suscripcion_Entrega.pdf",
    "fileType": "application/pdf",
    "fileSize": 134868,
    "objectPath": "/docs/Guia_Estudio_Cap1_Solicitud_Suscripcion_Entrega.pdf",
    "categoryTag": "guias"
  },
  {
    "title": "Capítulo 2 — Guía de Estudio",
    "description": "Tipos de pólizas de vida (término, vida entera, universal, variable, indexada), anualidades, FINRA/SEC, glosario y práctica.",
    "fileName": "Guia_Estudio_Cap2_Seguros_de_Vida.pdf",
    "fileType": "application/pdf",
    "fileSize": 153450,
    "objectPath": "/docs/Guia_Estudio_Cap2_Seguros_de_Vida.pdf",
    "categoryTag": "guias"
  },
  {
    "title": "Capítulo 2 — Hoja adicional (mis apuntes)",
    "description": "Esquema de tipos de seguro de vida (término y permanente) y anualidades: acumulación, anualización, inmediata vs. diferida e intereses.",
    "fileName": "Capitulo2_Hoja_Adicional.pdf",
    "fileType": "application/pdf",
    "fileSize": 71486,
    "objectPath": "/docs/Capitulo2_Hoja_Adicional.pdf",
    "categoryTag": "guias"
  },
  {
    "title": "Capítulo 3 — Apuntes y Cuadros Comparativos",
    "description": "Anexos (riders), disposiciones obligatorias, cláusulas, exclusiones, opciones de no caducidad (RET), liquidación y dividendos (CRAPPO).",
    "fileName": "Capitulo_3_Anexos_Disposiciones_Exclusiones.pdf",
    "fileType": "application/pdf",
    "fileSize": 4751066,
    "objectPath": "/docs/Capitulo_3_Anexos_Disposiciones_Exclusiones.pdf",
    "categoryTag": "guias"
  },
  {
    "title": "Capítulo 4 — Guía de Estudio",
    "description": "Impuestos, planes de jubilación calificados y no calificados, Seguro Social, seguro de grupo, persona clave y preguntas de práctica.",
    "fileName": "Guia_Estudio_Cap4_Seguros_de_Vida.pdf",
    "fileType": "application/pdf",
    "fileSize": 180970,
    "objectPath": "/docs/Guia_Estudio_Cap4_Seguros_de_Vida.pdf",
    "categoryTag": "guias"
  },
  {
    "title": "Capítulo 5 (Parte 1) — Guía de Estudio",
    "description": "Estatutos y reglas de Florida para todo tipo de seguros: aseguradoras, DFS/OIR/CFO, FLAHIGA, licencias y obligaciones del agente.",
    "fileName": "Guia_Estudio_Cap5_Parte1_Seguros_de_Vida.pdf",
    "fileType": "application/pdf",
    "fileSize": 207866,
    "objectPath": "/docs/Guia_Estudio_Cap5_Parte1_Seguros_de_Vida.pdf",
    "categoryTag": "guias"
  },
  {
    "title": "Capítulo 5 (Parte 2) — Guía de Estudio",
    "description": "Causas de suspensión o revocación de licencia, prácticas desleales (twisting, churning, rebating, sliding), deber fiduciario y multas.",
    "fileName": "Guia_Estudio_Cap5_Parte2_Seguros_de_Vida.pdf",
    "fileType": "application/pdf",
    "fileSize": 209886,
    "objectPath": "/docs/Guia_Estudio_Cap5_Parte2_Seguros_de_Vida.pdf",
    "categoryTag": "guias"
  },
  {
    "title": "Capítulo 6 — Guía de Estudio",
    "description": "Estatutos y regulaciones de Florida para seguros de vida: Ley de Solicitación, Guía del Comprador, Reemplazo, Pertinencia y NAIFA.",
    "fileName": "Guia_Estudio_Cap6_Seguros_de_Vida.pdf",
    "fileType": "application/pdf",
    "fileSize": 205190,
    "objectPath": "/docs/Guia_Estudio_Cap6_Seguros_de_Vida.pdf",
    "categoryTag": "guias"
  },
  {
    "title": "Examen General — Recapitulación",
    "description": "Recopilación de preguntas de exámenes, prácticas y simulacros con clave de respuestas. El quiz de Examen General usa el banco completo de la plataforma.",
    "fileName": "Examen_General_Recapitulacion.pdf",
    "fileType": "application/pdf",
    "fileSize": 552800,
    "objectPath": "/docs/Examen_General_Recapitulacion.pdf",
    "categoryTag": "examenes"
  },
  {
    "title": "Simulacro 1 — Repaso (84 preguntas con explicaciones)",
    "description": "84 preguntas clave de repaso con clave de respuestas, explicaciones detalladas y referencia a las guías.",
    "fileName": "Simulacro1_Repaso.pdf",
    "fileType": "application/pdf",
    "fileSize": 142279,
    "objectPath": "/docs/Simulacro1_Repaso.pdf",
    "categoryTag": "examenes"
  },
  {
    "title": "Simulacro 3 — Readiness Exam (95 preguntas)",
    "description": "95 preguntas del Readiness Exam en su orden original con clave de respuestas.",
    "fileName": "Simulacro3_Readiness.pdf",
    "fileType": "application/pdf",
    "fileSize": 129546,
    "objectPath": "/docs/Simulacro3_Readiness.pdf",
    "categoryTag": "examenes"
  },
  {
    "title": "Simulacro — Preguntas Complejas (15 preguntas)",
    "description": "Las 15 preguntas más difíciles con explicaciones detalladas del porqué de cada respuesta.",
    "fileName": "Simulacro_Preguntas_Complejas.pdf",
    "fileType": "application/pdf",
    "fileSize": 44683,
    "objectPath": "/docs/Simulacro_Preguntas_Complejas.pdf",
    "categoryTag": "examenes"
  }
];

export const SEED_FLASHCARDS: SeedFlashcard[] = [
  {
    "question": "¿Quién es el asegurador de campo (field underwriter)?",
    "answer": "El agente o productor que toma la solicitud con el cliente y realiza la primera evaluación del riesgo.",
    "hint": "Primera persona que evalúa al cliente",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 1 — Guía de Estudio",
    "categoryName": "Capítulo 1"
  },
  {
    "question": "¿Qué es la divulgación en el punto de venta?",
    "answer": "Documento escrito que explica el costo y la cobertura del seguro; debe entregarse antes o durante la solicitud.",
    "hint": "Antes o durante la aplicación",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 1 — Guía de Estudio",
    "categoryName": "Capítulo 1"
  },
  {
    "question": "¿Cuáles son las 3 partes de una solicitud de seguro de vida?",
    "answer": "Parte I: información general; Parte II: información médica; Parte III: informe del agente.",
    "hint": "General, médica y agente",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 1 — Guía de Estudio",
    "categoryName": "Capítulo 1"
  },
  {
    "question": "¿Cómo se corrige un error en una solicitud de seguro?",
    "answer": "Nunca se borra ni se usa corrector; se tacha con una línea y el solicitante pone sus iniciales al lado.",
    "hint": "Tachar y pedir iniciales",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 1 — Guía de Estudio",
    "categoryName": "Capítulo 1"
  },
  {
    "question": "¿Cuál es la diferencia entre representación y garantía?",
    "answer": "Una representación es una declaración que se cree verdadera según el leal saber del solicitante; una garantía es una afirmación absolutamente verdadera cuya falsedad anula el contrato.",
    "hint": "Se cree verdad vs. verdad absoluta",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 1 — Guía de Estudio",
    "categoryName": "Capítulo 1"
  },
  {
    "question": "¿Qué es el interés asegurable y cuándo debe existir?",
    "answer": "Es la posibilidad real de sufrir una pérdida financiera si el asegurado muere; en seguros de vida debe existir al momento de la solicitud.",
    "hint": "Al momento de la solicitud",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 1 — Guía de Estudio",
    "categoryName": "Capítulo 1"
  },
  {
    "question": "¿Qué es el APS (Attending Physician Statement)?",
    "answer": "Declaración del médico que atiende al solicitante; la aseguradora lo usa como informe médico en la suscripción.",
    "hint": "Informe del médico tratante",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 1 — Guía de Estudio",
    "categoryName": "Capítulo 1"
  },
  {
    "question": "¿Qué es el MIB (Medical Information Bureau)?",
    "answer": "Buró de información médica que comparten las aseguradoras para detectar omisiones o fraude en solicitudes.",
    "hint": "Buró de información médica",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 1 — Guía de Estudio",
    "categoryName": "Capítulo 1"
  },
  {
    "question": "¿Qué protege la Ley de Informes Crediticios Justos (FCRA)?",
    "answer": "Protege el derecho del consumidor a información crediticia precisa y obliga a las agencias a investigar y corregir errores si el consumidor disputa su informe.",
    "hint": "Fair Credit Reporting Act",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 1 — Guía de Estudio",
    "categoryName": "Capítulo 1"
  },
  {
    "question": "¿Qué es un recibo condicional?",
    "answer": "Recibo emitido al pagar la prima inicial con la solicitud que otorga cobertura temporal efectiva desde la fecha de la solicitud o del examen médico (lo que ocurra último), si el riesgo califica.",
    "hint": "Solicitud o examen médico, lo último",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 1 — Guía de Estudio",
    "categoryName": "Capítulo 1"
  },
  {
    "question": "¿Qué es STOLI / IOLI?",
    "answer": "Seguro de vida originado por terceros como inversión (Stranger-Originated Life Insurance), sin interés asegurable legítimo; es ilegal.",
    "hint": "Inversión sin interés asegurable",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 1 — Guía de Estudio",
    "categoryName": "Capítulo 1"
  },
  {
    "question": "¿Cuáles son los 4 elementos esenciales de un contrato legal?",
    "answer": "1) Acuerdo (oferta y aceptación), 2) Consideración (contraprestación), 3) Partes competentes y 4) Propósito legal.",
    "hint": "Acuerdo, consideración, competencia, legalidad",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 1 — Guía de Estudio",
    "categoryName": "Capítulo 1"
  },
  {
    "question": "¿Qué significa que un contrato de seguro sea de adhesión?",
    "answer": "Lo redacta únicamente la aseguradora y el cliente lo acepta o rechaza sin negociar; cualquier ambigüedad se resuelve a favor del asegurado.",
    "hint": "Lo tomas o lo dejas; ambigüedad a favor del cliente",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 1 — Guía de Estudio",
    "categoryName": "Capítulo 1"
  },
  {
    "question": "¿Qué significa que un contrato de seguro sea aleatorio?",
    "answer": "Implica un intercambio desigual de valores: una prima pequeña puede generar un beneficio por muerte mucho mayor.",
    "hint": "Intercambio desigual de valores",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 1 — Guía de Estudio",
    "categoryName": "Capítulo 1"
  },
  {
    "question": "¿Qué significa que un contrato de seguro sea unilateral?",
    "answer": "Solo una parte (la aseguradora) está legalmente obligada a cumplir su promesa si el asegurado paga las primas.",
    "hint": "Solo la aseguradora promete legalmente",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 1 — Guía de Estudio",
    "categoryName": "Capítulo 1"
  },
  {
    "question": "¿Qué es el reporte SAR bajo la Ley Patriota?",
    "answer": "Suspicious Activity Report: informe de actividad sospechosa que debe presentarse dentro de los 30 días de su descubrimiento inicial.",
    "hint": "Plazo de 30 días del descubrimiento",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 1 — Guía de Estudio",
    "categoryName": "Capítulo 1"
  },
  {
    "question": "¿Cuál es la primera fuente de información que usa la compañía para evaluar a un solicitante?",
    "answer": "La solicitud",
    "hint": "La solicitud",
    "options": [
      "El informe médico (APS)",
      "La solicitud",
      "El informe de crédito",
      "El MIB"
    ],
    "correctIndex": 1,
    "explanation": "La solicitud es la primera fuente de información.",
    "source": "Capítulo 1 — Guía de Estudio",
    "categoryName": "Capítulo 1"
  },
  {
    "question": "El cliente se equivocó en una respuesta de la solicitud. ¿Qué debe hacer el agente?",
    "answer": "Tachar con una línea, corregir y pedir las iniciales del cliente",
    "hint": "Tachar con una línea, corregir...",
    "options": [
      "Borrar y escribir la respuesta correcta",
      "Usar corrector",
      "Tachar con una línea, corregir y pedir las iniciales del cliente",
      "Llenar una solicitud nueva sin avisar"
    ],
    "correctIndex": 2,
    "explanation": "Nunca se borra: se tacha con una línea y se piden las iniciales.",
    "source": "Capítulo 1 — Guía de Estudio",
    "categoryName": "Capítulo 1"
  },
  {
    "question": "¿Qué parte de la solicitud contiene la información médica?",
    "answer": "Parte II",
    "hint": "Parte II",
    "options": [
      "Parte I",
      "Parte II",
      "Parte III",
      "El anexo"
    ],
    "correctIndex": 1,
    "explanation": "Parte I: general. Parte II: médica. Parte III: agente.",
    "source": "Capítulo 1 — Guía de Estudio",
    "categoryName": "Capítulo 1"
  },
  {
    "question": "¿Quién debe firmar la solicitud?",
    "answer": "El cliente, el agente y el dueño si es diferente al asegurado",
    "hint": "El cliente, el agente y...",
    "options": [
      "Solo el cliente",
      "El cliente y el beneficiario",
      "El cliente, el agente y el dueño si es diferente al asegurado",
      "Solo el agente"
    ],
    "correctIndex": 2,
    "explanation": "Cliente, agente y dueño si es diferente al asegurado.",
    "source": "Capítulo 1 — Guía de Estudio",
    "categoryName": "Capítulo 1"
  },
  {
    "question": "Las declaraciones que hace el solicitante y que se creen verdaderas se llaman:",
    "answer": "Representaciones",
    "hint": "Representaciones",
    "options": [
      "Garantías absolutas",
      "Representaciones",
      "Exclusiones",
      "Consideraciones"
    ],
    "correctIndex": 1,
    "explanation": "Representaciones: se cree que son verdad.",
    "source": "Capítulo 1 — Guía de Estudio",
    "categoryName": "Capítulo 1"
  },
  {
    "question": "¿Qué ley protege el derecho del consumidor a que su información crediticia sea precisa?",
    "answer": "FCRA (Fair Credit Reporting Act)",
    "hint": "FCRA (Fair Credit Reporting Act)",
    "options": [
      "Ley Patriota",
      "FCRA (Fair Credit Reporting Act)",
      "HIPAA",
      "Ley de reemplazo"
    ],
    "correctIndex": 1,
    "explanation": "La FCRA protege el derecho a información precisa.",
    "source": "Capítulo 1 — Guía de Estudio",
    "categoryName": "Capítulo 1"
  },
  {
    "question": "Un solicitante de mayor riesgo que paga primas más altas se clasifica como:",
    "answer": "Subestándar",
    "hint": "Subestándar",
    "options": [
      "Preferencial",
      "Estándar",
      "Subestándar",
      "Rechazado"
    ],
    "correctIndex": 2,
    "explanation": "Subestándar (clasificado) = mayor riesgo, primas más altas.",
    "source": "Capítulo 1 — Guía de Estudio",
    "categoryName": "Capítulo 1"
  },
  {
    "question": "El cliente paga la prima con la solicitud y recibe un recibo condicional. ¿Cuándo empieza la cobertura?",
    "answer": "En la fecha de la solicitud o del examen médico, lo que ocurra más tarde",
    "hint": "En la fecha de la...",
    "options": [
      "Cuando se entrega la póliza",
      "En la fecha de la solicitud o del examen médico, lo que ocurra más tarde",
      "30 días después",
      "Cuando el agente firma"
    ],
    "correctIndex": 1,
    "explanation": "Con recibo condicional: solicitud o examen médico, lo que ocurra más tarde.",
    "source": "Capítulo 1 — Guía de Estudio",
    "categoryName": "Capítulo 1"
  },
  {
    "question": "Hubo un retraso entre la solicitud y la entrega de la póliza. ¿Qué puede pedir la aseguradora al entregarla?",
    "answer": "Una declaración de buena salud",
    "hint": "Una declaración de buena salud",
    "options": [
      "Una nueva solicitud",
      "Una declaración de buena salud",
      "Un reporte SAR",
      "Un formulario de reemplazo"
    ],
    "correctIndex": 1,
    "explanation": "La declaración de buena salud confirma que su salud no cambió.",
    "source": "Capítulo 1 — Guía de Estudio",
    "categoryName": "Capítulo 1"
  },
  {
    "question": "Las pólizas STOLI/IOLI son problemáticas porque:",
    "answer": "No hay interés asegurable",
    "hint": "No hay interés asegurable",
    "options": [
      "Son muy caras",
      "No hay interés asegurable",
      "No tienen valor en efectivo",
      "Solo cubren 1 año"
    ],
    "correctIndex": 1,
    "explanation": "Son compradas por terceros como inversión, sin interés asegurable.",
    "source": "Capítulo 1 — Guía de Estudio",
    "categoryName": "Capítulo 1"
  },
  {
    "question": "Según la Ley Patriota, ¿a partir de qué monto se reporta una actividad sospechosa?",
    "answer": "$5,000",
    "hint": "$5,000",
    "options": [
      "$1,000",
      "$3,000",
      "$5,000",
      "$10,000"
    ],
    "correctIndex": 2,
    "explanation": "Ley Patriota: actividad sospechosa de $5,000 o más → SAR.",
    "source": "Capítulo 1 — Guía de Estudio",
    "categoryName": "Capítulo 1"
  },
  {
    "question": "En un contrato de seguro, ¿qué se considera la oferta?",
    "answer": "La solicitud sometida",
    "hint": "La solicitud sometida",
    "options": [
      "La póliza emitida",
      "La solicitud sometida",
      "El pago del beneficio",
      "El recibo condicional"
    ],
    "correctIndex": 1,
    "explanation": "Oferta = la solicitud; aceptación = cuando la aseguradora aprueba.",
    "source": "Capítulo 1 — Guía de Estudio",
    "categoryName": "Capítulo 1"
  },
  {
    "question": "¿Cuál NO es uno de los 4 elementos de un contrato legal?",
    "answer": "Contrato de adhesión",
    "hint": "Contrato de adhesión",
    "options": [
      "Oferta y aceptación",
      "Consideración",
      "Partes competentes",
      "Contrato de adhesión"
    ],
    "correctIndex": 3,
    "explanation": "Adhesión es un aspecto único del seguro, no uno de los 4 elementos.",
    "source": "Capítulo 1 — Guía de Estudio",
    "categoryName": "Capítulo 1"
  },
  {
    "question": "\"El asegurado puede pagar poco y recibir mucho si ocurre la pérdida.\" ¿Qué característica describe?",
    "answer": "Aleatorio",
    "hint": "Aleatorio",
    "options": [
      "Adhesión",
      "Aleatorio",
      "Unilateral",
      "Condicional"
    ],
    "correctIndex": 1,
    "explanation": "Aleatorio = intercambio de valores desiguales.",
    "source": "Capítulo 1 — Guía de Estudio",
    "categoryName": "Capítulo 1"
  },
  {
    "question": "¿Qué característica significa que solo la aseguradora está legalmente obligada?",
    "answer": "Unilateral",
    "hint": "Unilateral",
    "options": [
      "Adhesión",
      "Aleatorio",
      "Unilateral",
      "Condicional"
    ],
    "correctIndex": 2,
    "explanation": "Unilateral = solo la aseguradora está obligada.",
    "source": "Capítulo 1 — Guía de Estudio",
    "categoryName": "Capítulo 1"
  },
  {
    "question": "¿Cuál de los siguientes NO es un elemento esencial de un contrato de seguro?",
    "options": [
      "Consideración",
      "Acuerdo",
      "Propósito legal",
      "Contraoferta"
    ],
    "correctIndex": 3,
    "explanation": "Para que un contrato de seguro sea respaldado por la ley debe tener 4 características esenciales: acuerdo (oferta y aceptación), consideración, partes competentes y propósito legal. Una contraoferta no es necesaria.",
    "source": "Capítulo 1 — Preguntas complejas (1er intento)",
    "answer": "Contraoferta",
    "hint": "Contraoferta",
    "categoryName": "Capítulo 1"
  },
  {
    "question": "Como un asegurador de campo, un productor es responsable por todos los siguientes deberes EXCEPTO:",
    "options": [
      "Obtener las firmas apropiadas en la aplicación para el seguro.",
      "Solicitar negocios que califiquen dentro de los reglamentos del asegurador.",
      "Ayudar a prevenir la selección adversa.",
      "Emitir una póliza como requerida en la solicitud."
    ],
    "correctIndex": 3,
    "explanation": "El productor no emite la póliza, pero la envía y la entrega. Tiene el deber de ofrecer servicios que quepan dentro de las reglas de aseguramiento y representen un negocio lucrativo para el asegurador.",
    "source": "Capítulo 1 — Preguntas complejas (1er intento)",
    "answer": "Emitir una póliza como requerida en la solicitud.",
    "hint": "Emitir una póliza como requerida...",
    "categoryName": "Capítulo 1"
  },
  {
    "question": "Un contrato de seguro debe contener todos los siguientes elementos para considerarse legalmente vigente EXCEPTO:",
    "options": [
      "Consentimiento del beneficio.",
      "Oferta y aceptación.",
      "Consideración.",
      "Partes competentes."
    ],
    "correctIndex": 0,
    "explanation": "Los cuatro elementos esenciales de un contrato son oferta y aceptación, consideración, partes competentes y propósito legal.",
    "source": "Capítulo 1 — Preguntas complejas (1er intento)",
    "answer": "Consentimiento del beneficio.",
    "hint": "Consentimiento del beneficio.",
    "categoryName": "Capítulo 1"
  },
  {
    "question": "¿Cuál es el plazo para presentar informes de actividad sospechosa relevante (SAR)?",
    "options": [
      "Dentro de los 90 días del descubrimiento inicial",
      "Dentro de los 30 días del descubrimiento inicial",
      "Dentro de los 30 días de la transacción sospechosa",
      "Dentro de los 90 días de la transacción sospechosa"
    ],
    "correctIndex": 1,
    "explanation": "Los informes de actividades sospechosas (SAR) deben presentarse dentro de los 30 días de su descubrimiento inicial.",
    "source": "Capítulo 1 — Preguntas complejas (1er intento)",
    "answer": "Dentro de los 30 días del descubrimiento inicial",
    "hint": "Dentro de los 30 días...",
    "categoryName": "Capítulo 1"
  },
  {
    "question": "¿Cuál de los siguientes NO es la consideración en una póliza?",
    "options": [
      "La cantidad de primas pagadas con la solicitud",
      "La promesa de pagar por las pérdidas cubiertas",
      "Algo de valor intercambiado entre los participantes",
      "La solicitud dada a un asegurado prospectivo"
    ],
    "correctIndex": 3,
    "explanation": "La consideración es algo de valor que los participantes se transfieren para formar un contrato legal (primas del asegurado y promesa de pago de la aseguradora).",
    "source": "Capítulo 1 — Preguntas complejas (1er intento)",
    "answer": "La solicitud dada a un asegurado prospectivo",
    "hint": "La solicitud dada a un...",
    "categoryName": "Capítulo 1"
  },
  {
    "question": "Como un suscriptor de campo, un agente es responsable por todos los siguientes deberes EXCEPTO:",
    "options": [
      "Obtener las firmas apropiadas en la solicitud para el seguro.",
      "Emitir la póliza requerida.",
      "Solicitar negocios que califiquen dentro de los reglamentos del asegurador.",
      "Ayudar a prevenir la selección adversa."
    ],
    "correctIndex": 1,
    "explanation": "Los agentes tienen el deber de solicitar negocios dentro de las directrices de suscripción y ayudar a prevenir la selección adversa. Los agentes no emiten las pólizas (eso lo hace la aseguradora), pero son responsables de entregarlas.",
    "source": "Capítulo 1 — Preguntas complejas (1er intento)",
    "answer": "Emitir la póliza requerida.",
    "hint": "Emitir la póliza requerida.",
    "categoryName": "Capítulo 1"
  },
  {
    "question": "Cuando el Sr. Y solicitó un seguro de vida y pagó la prima el día 14 de agosto, se emitió un recibo condicional. Durante el proceso de suscripción, la compañía de seguros no encontró ningún motivo para rechazar el riesgo o clasificarlo distinto a riesgo estándar. El Sr. Y murió en un accidente de automóvil el 22 de agosto, antes de que se emitiera la póliza. En este caso, la compañía de seguros:",
    "options": [
      "Emitirá la póliza de cualquier forma y pagará el valor suscrito al beneficiario.",
      "Negociará una liquidación reducida con el beneficiario debido a una circunstancia inusual.",
      "Retendrá la prima y rehusará el riesgo sobre la base de que el solicitante murió antes de que se emitiera la póliza.",
      "Reembolsará la prima a los bienes de Y, ya que no tiene la obligación de pagar el beneficio de muerte."
    ],
    "correctIndex": 0,
    "explanation": "El recibo condicional establece que la cobertura será efectiva en la fecha de la solicitud o en la fecha del examen médico, lo que ocurra último, siempre que el solicitante hubiera calificado como riesgo asegurable.",
    "source": "Capítulo 1 — Preguntas complejas (1er intento)",
    "answer": "Emitirá la póliza de cualquier forma y pagará el valor suscrito al beneficiario.",
    "hint": "Emitirá la póliza de cualquier...",
    "categoryName": "Capítulo 1"
  },
  {
    "question": "El contrato de seguro requiere que ambos, el asegurado y la compañía, cumplan con ciertas condiciones para que el contrato sea aplicable. ¿Qué característica es esta?",
    "options": [
      "Contingente",
      "Unilateral",
      "Aleatorio",
      "Condicional"
    ],
    "correctIndex": 3,
    "explanation": "Un contrato condicional requiere que tanto el asegurador como el dueño de la póliza cumplan ciertas condiciones antes de que el contrato se pueda ejecutar.",
    "source": "Capítulo 1 — Preguntas complejas (1er intento)",
    "answer": "Condicional",
    "hint": "Condicional",
    "categoryName": "Capítulo 1"
  },
  {
    "question": "Al clasificar un riesgo, los suscriptores examinarán toda la siguiente información sobre el solicitante EXCEPTO:",
    "options": [
      "La condición física actual.",
      "La ocupación.",
      "El historial médico.",
      "El ingreso pasado."
    ],
    "correctIndex": 3,
    "explanation": "Al clasificar un riesgo, los suscriptores evalúan el historial médico previo del solicitante, su estado físico actual, su ocupación, sus hábitos y su conducta moral.",
    "source": "Capítulo 1 — Preguntas complejas (1er intento)",
    "answer": "El ingreso pasado.",
    "hint": "El ingreso pasado.",
    "categoryName": "Capítulo 1"
  },
  {
    "question": "¿Cuáles son las dos grandes familias de pólizas de seguro de vida?",
    "answer": "Seguro de Vida a Término (plazo fijo, sin valor en efectivo) y Seguro de Vida Entera / Permanente (de por vida hasta los 100 años, con valor en efectivo).",
    "hint": "Plazo vs. Permanente",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 2 — Guía de Estudio",
    "categoryName": "Capítulo 2"
  },
  {
    "question": "¿Cuáles son los tipos principales de Seguro de Vida a Término?",
    "answer": "Término Nivelado, Término Decreciente (ej. hipoteca), Término Creciente y Término Anual Renovable (ART, costo sube cada año).",
    "hint": "Nivelado, decreciente, creciente, ART",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 2 — Guía de Estudio",
    "categoryName": "Capítulo 2"
  },
  {
    "question": "¿Qué características distinguen al Seguro de Vida Entera Ordinario (Vida Directa)?",
    "answer": "Prima fija nivelada pagadera de por vida (hasta los 100 años), beneficio por muerte garantizado y acumulación de valor en efectivo garantizado.",
    "hint": "Prima fija hasta edad 100",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 2 — Guía de Estudio",
    "categoryName": "Capítulo 2"
  },
  {
    "question": "¿Cómo funciona el Seguro de Vida Entera de Pago Limitado?",
    "answer": "La cobertura dura toda la vida (hasta los 100 años), pero las primas se pagan solo durante un plazo limitado (ej. 20 años o hasta los 65 años).",
    "hint": "Pagas por un plazo, cubre toda la vida",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 2 — Guía de Estudio",
    "categoryName": "Capítulo 2"
  },
  {
    "question": "¿Qué caracteriza al Seguro de Vida Universal (Universal Life)?",
    "answer": "Primas flexibles, beneficio por muerte ajustable (Opción A nivelada u Opción B creciente) y valor en efectivo ligado a tasas de interés vigentes.",
    "hint": "Flexibilidad en prima y cobertura",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 2 — Guía de Estudio",
    "categoryName": "Capítulo 2"
  },
  {
    "question": "¿Dónde se invierte el valor en efectivo de una póliza Variable vs. no variable?",
    "answer": "En productos variables va a una cuenta separada (el riesgo es del dueño); en productos no variables va a la cuenta general de la aseguradora.",
    "hint": "Cuenta separada vs. cuenta general",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 2 — Guía de Estudio",
    "categoryName": "Capítulo 2"
  },
  {
    "question": "¿Qué está garantizado en una póliza de Seguro de Vida Variable?",
    "answer": "Únicamente el beneficio por muerte mínimo; el valor en efectivo, el rendimiento y la tasa de interés dependen del mercado.",
    "hint": "Solo beneficio por muerte mínimo",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 2 — Guía de Estudio",
    "categoryName": "Capítulo 2"
  },
  {
    "question": "¿Qué licencias se requieren para vender productos variables?",
    "answer": "Licencia estatal de seguros de vida (2-14) más licencia de valores administrada por FINRA (Serie 6 o 7), regulados por la SEC.",
    "hint": "Licencia 2-14 + FINRA/SEC",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 2 — Guía de Estudio",
    "categoryName": "Capítulo 2"
  },
  {
    "question": "¿Cómo funciona el Seguro de Vida Universal Indexado (IUL)?",
    "answer": "Vincula el crecimiento del valor en efectivo a un índice bursátil (como el S&P 500) con un piso de protección contra pérdidas y un techo (cap) de ganancia.",
    "hint": "Índice S&P 500 con piso y techo",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 2 — Guía de Estudio",
    "categoryName": "Capítulo 2"
  },
  {
    "question": "¿Qué es el monto nominal (face amount)?",
    "answer": "La cantidad que paga la póliza al morir el asegurado; también se conoce como cobertura, valor suscrito o beneficio por muerte.",
    "hint": "Beneficio por muerte contratado",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 2 — Guía de Estudio",
    "categoryName": "Capítulo 2"
  },
  {
    "question": "¿Qué es una anualidad y cuáles son sus dos períodos?",
    "answer": "Contrato que acumula dinero y lo convierte en ingresos periódicos (generalmente de por vida). Tiene dos fases: período de acumulación y período de anualización (pago).",
    "hint": "Acumulación y anualización",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 2 — Guía de Estudio",
    "categoryName": "Capítulo 2"
  },
  {
    "question": "¿Cuál es la diferencia entre una anualidad inmediata y una diferida?",
    "answer": "La anualidad inmediata comienza a pagar ingresos dentro de los primeros 12 meses (normalmente se compra con prima única, SPIA); la diferida comienza a pagar después de 12 meses.",
    "hint": "Antes de 12 meses vs. después de 12 meses",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 2 — Guía de Estudio",
    "categoryName": "Capítulo 2"
  },
  {
    "question": "¿Qué es una anualidad pura (vida directa / straight life) y cuál es su ventaja?",
    "answer": "Paga ingresos solo mientras viva el censualista y nada al morir; por no tener garantía post-mortem, ofrece el pago mensual más alto.",
    "hint": "Pago mensual más alto; cesa al morir",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 2 — Guía de Estudio",
    "categoryName": "Capítulo 2"
  },
  {
    "question": "¿Cómo funciona la anualidad mancomunada y de superviviente (Joint and Survivor)?",
    "answer": "Cubre a dos personas (ej. esposos); cuando muere una, el sobreviviente continúa recibiendo pagos (100%, 2/3 o 50%) hasta su propia muerte.",
    "hint": "Continúa pagando al sobreviviente",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 2 — Guía de Estudio",
    "categoryName": "Capítulo 2"
  },
  {
    "question": "¿Cuál es la diferencia entre FINRA y la SEC?",
    "answer": "FINRA administra y supervisa los exámenes y licencias de valores (Series 6, 7); la SEC es la autoridad federal que regula directamente los productos de valores y protege al inversionista.",
    "hint": "FINRA da licencias; SEC regula valores",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 2 — Guía de Estudio",
    "categoryName": "Capítulo 2"
  },
  {
    "question": "¿Qué es una póliza de Vida Conjunta (Joint Life) vs. de Supervivencia (Survivorship)?",
    "answer": "Joint Life (primero en morir) paga cuando fallece el primer asegurado; Survivorship (segundo en morir) paga cuando fallecen ambos asegurados.",
    "hint": "Primero en morir vs. segundo en morir",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 2 — Guía de Estudio",
    "categoryName": "Capítulo 2"
  },
  {
    "question": "¿Qué tipo de seguro a término es el más adecuado para cubrir una hipoteca?",
    "answer": "Término decreciente",
    "hint": "Término decreciente",
    "options": [
      "Término nivelado",
      "Término decreciente",
      "Término creciente",
      "Término anual renovable"
    ],
    "correctIndex": 1,
    "explanation": "La deuda baja con el tiempo y la cobertura baja con ella.",
    "source": "Capítulo 2 — Guía de Estudio",
    "categoryName": "Capítulo 2"
  },
  {
    "question": "En una póliza de vida entera, ¿cuál de estos elementos NO está garantizado?",
    "answer": "Todos están garantizados",
    "hint": "Todos están garantizados",
    "options": [
      "El monto nominal",
      "La prima",
      "El valor en efectivo",
      "Todos están garantizados"
    ],
    "correctIndex": 3,
    "explanation": "En vida entera todo es garantizado: monto nominal, prima y valor en efectivo.",
    "source": "Capítulo 2 — Guía de Estudio",
    "categoryName": "Capítulo 2"
  },
  {
    "question": "¿Qué póliza se renueva cada año sin prueba de asegurabilidad, pero con una prima que aumenta según la edad?",
    "answer": "Término anual renovable",
    "hint": "Término anual renovable",
    "options": [
      "Término anual renovable",
      "Vida universal",
      "Término con devolución de prima",
      "Pago limitado"
    ],
    "correctIndex": 0,
    "explanation": "Anual renovable: se renueva cada año sin prueba y la prima sube con la edad.",
    "source": "Capítulo 2 — Guía de Estudio",
    "categoryName": "Capítulo 2"
  },
  {
    "question": "La opción que permite cambiar una póliza a término por una póliza permanente sin evidencia de asegurabilidad es:",
    "answer": "Convertible",
    "hint": "Convertible",
    "options": [
      "Renovable",
      "Convertible",
      "Prima única",
      "Supuesto actual"
    ],
    "correctIndex": 1,
    "explanation": "Convertible = cambiar a permanente. Renovable = seguir con el mismo término.",
    "source": "Capítulo 2 — Guía de Estudio",
    "categoryName": "Capítulo 2"
  },
  {
    "question": "Una póliza Universal tiene una suma asegurada de $100,000 y un valor en efectivo de $20,000. Con la Opción B, ¿cuánto recibe el beneficiario?",
    "answer": "$120,000",
    "hint": "$120,000",
    "options": [
      "$20,000",
      "$80,000",
      "$100,000",
      "$120,000"
    ],
    "correctIndex": 3,
    "explanation": "Opción B: suma asegurada + valor en efectivo = $100,000 + $20,000.",
    "source": "Capítulo 2 — Guía de Estudio",
    "categoryName": "Capítulo 2"
  },
  {
    "question": "¿Cuál de estas pólizas NO requiere licencia de valores?",
    "answer": "Patrimonio indexado",
    "hint": "Patrimonio indexado",
    "options": [
      "Vida entera variable",
      "Vida universal variable",
      "Patrimonio indexado",
      "Anualidad variable"
    ],
    "correctIndex": 2,
    "explanation": "La indexada no requiere licencia de valores; todo lo VARIABLE sí.",
    "source": "Capítulo 2 — Guía de Estudio",
    "categoryName": "Capítulo 2"
  },
  {
    "question": "¿Cuál es la característica distintiva de la póliza de Supuesto Actual?",
    "answer": "La prima puede cambiar con el tiempo",
    "hint": "La prima puede cambiar con...",
    "options": [
      "La prima puede cambiar con el tiempo",
      "No tiene valor en efectivo",
      "Requiere licencia de valores",
      "Se paga en una sola suma"
    ],
    "correctIndex": 0,
    "explanation": "La aseguradora puede ajustar la prima según inversiones, gastos y mortalidad.",
    "source": "Capítulo 2 — Guía de Estudio",
    "categoryName": "Capítulo 2"
  },
  {
    "question": "¿Qué forma de pago de vida entera crea valor en efectivo inmediatamente?",
    "answer": "Prima única",
    "hint": "Prima única",
    "options": [
      "Pago vitalicio",
      "Pago limitado",
      "Prima única",
      "Pago objetivo"
    ],
    "correctIndex": 2,
    "explanation": "La prima única financia la póliza completa desde el primer día.",
    "source": "Capítulo 2 — Guía de Estudio",
    "categoryName": "Capítulo 2"
  },
  {
    "question": "En una anualidad, ¿cómo se llama la persona sobre cuya vida se calculan los pagos?",
    "answer": "Censualista",
    "hint": "Censualista",
    "options": [
      "Dueño",
      "Beneficiario",
      "Censualista",
      "Asegurador"
    ],
    "correctIndex": 2,
    "explanation": "El censualista (pensionado) es la vida que mide los pagos.",
    "source": "Capítulo 2 — Guía de Estudio",
    "categoryName": "Capítulo 2"
  },
  {
    "question": "Si el pensionado muere en el año 5 de una anualidad de Vida con Periodo Cierto de 10 años, ¿qué pasa?",
    "answer": "El beneficiario cobra hasta el año 10",
    "hint": "El beneficiario cobra hasta el...",
    "options": [
      "Los pagos terminan",
      "El beneficiario cobra hasta el año 10",
      "Se devuelven todas las primas",
      "La aseguradora paga el doble"
    ],
    "correctIndex": 1,
    "explanation": "El periodo cierto garantiza un mínimo de años al beneficiario.",
    "source": "Capítulo 2 — Guía de Estudio",
    "categoryName": "Capítulo 2"
  },
  {
    "question": "Una anualidad cuyos pagos empiezan dentro de los primeros 12 meses es una anualidad:",
    "answer": "Inmediata",
    "hint": "Inmediata",
    "options": [
      "Diferida",
      "Inmediata",
      "Variable",
      "Indexada"
    ],
    "correctIndex": 1,
    "explanation": "Inmediata = antes de 12 meses; diferida = después.",
    "source": "Capítulo 2 — Guía de Estudio",
    "categoryName": "Capítulo 2"
  },
  {
    "question": "¿Qué organismo otorga las licencias de valores (Series 6, 7) necesarias para vender productos variables?",
    "answer": "FINRA",
    "hint": "FINRA",
    "options": [
      "SEC",
      "FINRA",
      "El departamento de seguros del estado",
      "La aseguradora"
    ],
    "correctIndex": 1,
    "explanation": "FINRA administra los exámenes y licencias; la SEC regula a nivel federal.",
    "source": "Capítulo 2 — Guía de Estudio",
    "categoryName": "Capítulo 2"
  },
  {
    "question": "¿Dónde se invierte el dinero de un producto que NO es variable?",
    "answer": "En la cuenta general de la compañía",
    "hint": "En la cuenta general de...",
    "options": [
      "En una cuenta separada",
      "En la cuenta general de la compañía",
      "En el S&P 500 directamente",
      "En una cuenta del cliente en el banco"
    ],
    "correctIndex": 1,
    "explanation": "Sin la palabra VARIABLE, el dinero va a la cuenta general de la compañía.",
    "source": "Capítulo 2 — Guía de Estudio",
    "categoryName": "Capítulo 2"
  },
  {
    "question": "En una anualidad pura (Vida Pura), ¿cuál es el riesgo principal para el pensionado?",
    "answer": "Morir pronto y perder dinero, sin dejar herencia",
    "hint": "Morir pronto y perder dinero,...",
    "options": [
      "Vivir más de lo esperado",
      "Morir pronto y perder dinero, sin dejar herencia",
      "Que suba la prima",
      "Que baje el índice"
    ],
    "correctIndex": 1,
    "explanation": "En la anualidad pura los pagos terminan al morir; vivir más es el riesgo de la aseguradora.",
    "source": "Capítulo 2 — Guía de Estudio",
    "categoryName": "Capítulo 2"
  },
  {
    "question": "En la anualidad de Vida Conjunta y de Supervivencia, los pagos continúan:",
    "answer": "Mientras viva al menos una de las dos personas",
    "hint": "Mientras viva al menos una...",
    "options": [
      "Solo mientras viva el dueño",
      "Mientras viva al menos una de las dos personas",
      "Por un plazo fijo de 15 años",
      "Hasta que se acabe una cantidad fija"
    ],
    "correctIndex": 1,
    "explanation": "Cubre a dos personas y sigue pagando mientras viva al menos una.",
    "source": "Capítulo 2 — Guía de Estudio",
    "categoryName": "Capítulo 2"
  },
  {
    "question": "¿Cuál es la diferencia entre Anexos (Riders), Disposiciones (Provisions), Cláusulas y Exclusiones?",
    "answer": "Anexos: beneficios opcionales con costo extra. Disposiciones: reglas mínimas obligatorias por ley. Cláusulas: condiciones específicas del contrato. Exclusiones: situaciones donde la aseguradora no paga.",
    "hint": "Opcionales vs. ley vs. contrato vs. no pago",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 3 — Apuntes de Clase",
    "categoryName": "Capítulo 3"
  },
  {
    "question": "¿Qué anexos (riders) SÍ reducen el beneficio final por fallecimiento?",
    "answer": "Los beneficios acelerados en vida (enfermedad terminal/confinamiento) y el anexo de cuidado a largo plazo, porque adelantan dinero del beneficio por muerte.",
    "hint": "Beneficios acelerados y cuidado a largo plazo",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 3 — Apuntes de Clase",
    "categoryName": "Capítulo 3"
  },
  {
    "question": "¿Cómo funciona el anexo de Exención de Prima (Waiver of Premium)?",
    "answer": "Si el asegurado queda totalmente incapacitado, la compañía paga las primas por él tras un período de espera habitual de 6 meses, sin reducir el beneficio por muerte.",
    "hint": "Compañía paga prima; espera 6 meses",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 3 — Apuntes de Clase",
    "categoryName": "Capítulo 3"
  },
  {
    "question": "¿Cómo funciona el Beneficio del Pagador (Payor Benefit)?",
    "answer": "Usado en pólizas juveniles: si el padre o pagador muere o queda incapacitado, la aseguradora asume las primas hasta que el hijo cumpla la mayoría de edad (21 o 25 años).",
    "hint": "Pólizas de niños; hasta edad 21–25",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 3 — Apuntes de Clase",
    "categoryName": "Capítulo 3"
  },
  {
    "question": "¿Qué cubre el anexo de Muerte Accidental y Desmembramiento (AD&D)?",
    "answer": "Paga un múltiplo adicional (doble o triple indemnización) si la muerte es por accidente, y paga un porcentaje por pérdida de miembros o vista.",
    "hint": "Doble/triple pago por accidente",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 3 — Apuntes de Clase",
    "categoryName": "Capítulo 3"
  },
  {
    "question": "¿Qué permite el anexo de Asegurabilidad Garantizada?",
    "answer": "Permite comprar más cobertura en fechas futuras o eventos de vida (casarse, tener un hijo) sin presentar evidencia médica de asegurabilidad.",
    "hint": "Aumentar cobertura sin examen médico",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 3 — Apuntes de Clase",
    "categoryName": "Capítulo 3"
  },
  {
    "question": "¿Qué es el anexo de Otros Asegurados / Anexo Familiar (Family Rider)?",
    "answer": "Agrega cobertura a término para el cónyuge y/o todos los hijos dentro de la misma póliza principal sin emitir pólizas individuales.",
    "hint": "Cubre cónyuge e hijos en un solo anexo",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 3 — Apuntes de Clase",
    "categoryName": "Capítulo 3"
  },
  {
    "question": "¿Qué hace el anexo de Devolución de Primas (Return of Premium)?",
    "answer": "Reembolsa todas las primas pagadas si el asegurado sobrevive al plazo o edad establecidos; si fallece antes, paga el beneficio normal.",
    "hint": "Devuelve primas si sobrevive",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 3 — Apuntes de Clase",
    "categoryName": "Capítulo 3"
  },
  {
    "question": "¿Qué integra la disposición obligatoria de Contrato Completo (Entire Contract)?",
    "answer": "La póliza, una copia de la solicitud y los anexos (riders). Evita que la aseguradora imponga acuerdos externos o verbales.",
    "hint": "Póliza + solicitud + anexos",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 3 — Apuntes de Clase",
    "categoryName": "Capítulo 3"
  },
  {
    "question": "¿Quién controla la póliza bajo la disposición de Derechos del Titular?",
    "answer": "El dueño (titular) de la póliza —no necesariamente el asegurado ni el beneficiario— controla beneficiarios, préstamos, cesiones, anexos y opciones.",
    "hint": "El dueño controla la póliza",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 3 — Apuntes de Clase",
    "categoryName": "Capítulo 3"
  },
  {
    "question": "¿Qué es la Cláusula de Aseguramiento (Insuring Clause)?",
    "answer": "Es la promesa básica escrita de la aseguradora de pagar el beneficio por muerte cuando ocurra el fallecimiento cubierto.",
    "hint": "Promesa de pago de la aseguradora",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 3 — Apuntes de Clase",
    "categoryName": "Capítulo 3"
  },
  {
    "question": "¿Qué establece la Cláusula de Consideración (Contraprestación)?",
    "answer": "La consideración del asegurado es el pago de las primas (y declaraciones de la solicitud); la de la aseguradora es la promesa de pagar el beneficio.",
    "hint": "Primas del cliente vs. promesa de pago",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 3 — Apuntes de Clase",
    "categoryName": "Capítulo 3"
  },
  {
    "question": "¿Cuánto dura el Período de Gracia y qué pasa si el asegurado muere durante ese tiempo?",
    "answer": "30 días adicionales para pagar una prima vencida sin perder cobertura. Si fallece en esos 30 días, la aseguradora paga el beneficio menos la prima pendiente.",
    "hint": "30 días; se descuenta prima pendiente",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 3 — Apuntes de Clase",
    "categoryName": "Capítulo 3"
  },
  {
    "question": "¿Cómo funciona el Préstamo Automático de Prima (APL)?",
    "answer": "Si pasa el período de gracia sin pago, la aseguradora toma automáticamente un préstamo del valor en efectivo para cubrir la prima y evitar la caducidad (solo si hay valor suficiente).",
    "hint": "Evita caducidad usando valor en efectivo",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 3 — Apuntes de Clase",
    "categoryName": "Capítulo 3"
  },
  {
    "question": "¿Cuál es la tasa máxima de interés de un préstamo de póliza en Florida y qué pasa si no se paga?",
    "answer": "En Florida el interés máximo es 10% (fijo). Si el asegurado muere sin pagar el préstamo, el saldo más intereses se descuenta del beneficio por fallecimiento.",
    "hint": "Máximo 10% FL; se descuenta al morir",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 3 — Apuntes de Clase",
    "categoryName": "Capítulo 3"
  },
  {
    "question": "¿En qué se diferencian los Retiros Parciales de un Préstamo de Póliza?",
    "answer": "Un retiro parcial (común en Vida Universal) saca dinero definitivamente sin devolverse, reduce el beneficio por muerte y puede generar impuestos si excede las primas pagadas.",
    "hint": "No se devuelve y reduce el beneficio",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 3 — Apuntes de Clase",
    "categoryName": "Capítulo 3"
  },
  {
    "question": "¿Cuál es el plazo y requisitos de la Disposición de Restablecimiento (Reinstatement) en Florida?",
    "answer": "En Florida son 2 años (3 años en la mayoría de estados). Requiere: pagar primas vencidas más intereses, presentar prueba de asegurabilidad y saldar préstamos si aplica.",
    "hint": "2 años en FL + atrasos + prueba médica",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 3 — Apuntes de Clase",
    "categoryName": "Capítulo 3"
  },
  {
    "question": "¿Qué establece la Disposición de Incontestabilidad y cuáles son sus excepciones?",
    "answer": "Tras 2 años de vigencia, la aseguradora no puede negar un reclamo por errores u omisiones en la solicitud. Excepciones: fraude intencional comprobado y error de edad/sexo.",
    "hint": "2 años; excepciones: fraude y edad/sexo",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 3 — Apuntes de Clase",
    "categoryName": "Capítulo 3"
  },
  {
    "question": "¿Qué hace la Cláusula de Edad o Sexo Incorrecto?",
    "answer": "No cancela la póliza; ajusta el beneficio por muerte a la cantidad que habrían comprado las primas pagadas según la edad o sexo real.",
    "hint": "Ajusta el beneficio, no cancela",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 3 — Apuntes de Clase",
    "categoryName": "Capítulo 3"
  },
  {
    "question": "¿Cuánto dura el Período de Mirada Gratis (Free Look) en Florida?",
    "answer": "14 días para pólizas nuevas y 30 días en casos de reemplazo, contados a partir de la entrega de la póliza.",
    "hint": "14 días nuevas / 30 días reemplazos",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 3 — Apuntes de Clase",
    "categoryName": "Capítulo 3"
  },
  {
    "question": "¿Cuál es la diferencia entre Cesión Absoluta y Cesión Colateral?",
    "answer": "Cesión absoluta transfiere permanentemente todos los derechos de la póliza a otro dueño; cesión colateral transfiere derechos temporalmente como garantía de una deuda (el acreedor cobra primero).",
    "hint": "Total y permanente vs. garantía de deuda",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 3 — Apuntes de Clase",
    "categoryName": "Capítulo 3"
  },
  {
    "question": "¿El beneficiario necesita interés asegurable? ¿Cuál es la diferencia entre revocable e irrevocable?",
    "answer": "El beneficiario NO necesita interés asegurable. Un beneficiario revocable puede cambiarse libremente; uno irrevocable requiere su permiso escrito para cambiarlo.",
    "hint": "Sin interés asegurable; irrevocable exige permiso",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 3 — Apuntes de Clase",
    "categoryName": "Capítulo 3"
  },
  {
    "question": "¿Qué es una designación de beneficiario por clase?",
    "answer": "Nombrar un grupo genérico (ej. 'mis hijos') en lugar de nombres específicos; cobran en partes iguales los miembros vivos al fallecer el asegurado.",
    "hint": "Grupo genérico (ej. mis hijos)",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 3 — Apuntes de Clase",
    "categoryName": "Capítulo 3"
  },
  {
    "question": "¿Cómo funciona la Cláusula de Desastre Común en Florida?",
    "answer": "Si asegurado y beneficiario primario mueren en el mismo accidente (o el primario muere dentro de 90 días), se asume que el primario murió primero y el beneficio pasa al contingente.",
    "hint": "Primario murió primero; regla de 90 días",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 3 — Apuntes de Clase",
    "categoryName": "Capítulo 3"
  },
  {
    "question": "¿Cuáles son las exclusiones comunes en una póliza de vida?",
    "answer": "Suicidio durante los primeros 2 años (se devuelven solo las primas), guerra o servicio militar activo, y ocupaciones o actividades peligrosas.",
    "hint": "Suicidio 2 años, guerra, trabajos peligrosos",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 3 — Apuntes de Clase",
    "categoryName": "Capítulo 3"
  },
  {
    "question": "¿Cuáles son las 3 Opciones de No Caducidad (RET) y cuál es la predeterminada?",
    "answer": "R: Seguro de Pago Reducido (permanente menor); E: Término Extendido (misma cobertura temporal, opción predeterminada si no elige en 60 días); T: Valor de Rescate en Efectivo (terminar póliza).",
    "hint": "RET; predeterminada = Término Extendido",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 3 — Apuntes de Clase",
    "categoryName": "Capítulo 3"
  },
  {
    "question": "¿Cuáles son las 5 Opciones de Liquidación del Beneficio y cuál aplica por defecto?",
    "answer": "Suma Global (por defecto si no se elige), Período Fijo (plazo fijo, monto varía), Cantidad Fija (cuota fija, plazo varía), Renta Vitalicia (de por vida) e Interés Solamente.",
    "hint": "Por defecto = Suma Global",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 3 — Apuntes de Clase",
    "categoryName": "Capítulo 3"
  },
  {
    "question": "¿Qué son las Opciones de Dividendos (CRAPPO) y están garantizadas?",
    "answer": "Solo en pólizas participantes (mutuales) y NO están garantizadas: Cobro en efectivo, Reducir prima, Acumular con interés (intereses tributables), Pagar adiciones pagadas, Póliza pagada total y Opción término a 1 año.",
    "hint": "CRAPPO; solo mutuales; no garantizados",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 3 — Apuntes de Clase",
    "categoryName": "Capítulo 3"
  },
  {
    "question": "¿Cuál es la diferencia entre un plan de Beneficio Definido y uno de Aportación Definida?",
    "answer": "Beneficio definido garantiza cuánto cobrarás al jubilarte (ej. pensión tradicional); aportación definida especifica cuánto se aporta hoy y el resultado depende de la inversión (ej. 401(k)).",
    "hint": "Monto final garantizado vs. aporte definido",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 4 — Guía de Estudio",
    "categoryName": "Capítulo 4"
  },
  {
    "question": "¿Qué requisitos exige el IRS para un plan de jubilación calificado?",
    "answer": "Debe ser permanente, estar por escrito, comunicarse a los empleados, cumplir reglas de adquisición de derechos (vesting) y NO discriminar a favor de accionistas o ejecutivos.",
    "hint": "Permanente, no discriminatorio, vesting",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 4 — Guía de Estudio",
    "categoryName": "Capítulo 4"
  },
  {
    "question": "¿Cuál es la penalidad por retiros prematuros de un plan calificado o IRA?",
    "answer": "10% de penalidad fiscal del IRS (además del impuesto sobre ingresos) por retirar antes de los 59½ años, salvo excepciones.",
    "hint": "10% antes de los 59½ años",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 4 — Guía de Estudio",
    "categoryName": "Capítulo 4"
  },
  {
    "question": "¿Cuál es la diferencia fiscal entre un IRA Tradicional y un Roth IRA?",
    "answer": "En el IRA Tradicional los aportes pueden ser deducibles y los retiros tributan; en el Roth IRA los aportes son después de impuestos y los retiros calificados son libres de impuestos.",
    "hint": "Tradicional: impuestos al retirar; Roth: al aportar",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 4 — Guía de Estudio",
    "categoryName": "Capítulo 4"
  },
  {
    "question": "¿Quiénes pueden usar un plan 403(b) (TSA) y un plan 457?",
    "answer": "403(b): empleados de escuelas públicas, iglesias y organizaciones sin fines de lucro 501(c)(3). Plan 457: empleados de gobiernos estatales/locales y algunas 501(c)(3).",
    "hint": "403(b) escuelas/501(c)(3); 457 gobierno",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 4 — Guía de Estudio",
    "categoryName": "Capítulo 4"
  },
  {
    "question": "¿Cómo funcionan el SEP IRA y el SIMPLE IRA?",
    "answer": "SEP: solo aporta el empleador (ideal para autónomos o pequeños negocios, debe incluir empleados elegibles). SIMPLE: para empresas con hasta 100 empleados; aportan empleado y empleador (match hasta 3%).",
    "hint": "SEP = solo empleador; SIMPLE = ambos (≤100)",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 4 — Guía de Estudio",
    "categoryName": "Capítulo 4"
  },
  {
    "question": "¿Qué es un Plan Keogh (HR-10)?",
    "answer": "Plan de jubilación calificado diseñado para personas que trabajan por cuenta propia (autónomos) y sus empleados elegibles.",
    "hint": "Plan para trabajadores por cuenta propia",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 4 — Guía de Estudio",
    "categoryName": "Capítulo 4"
  },
  {
    "question": "¿Cuál es la diferencia entre una transferencia directa (transfer) y un traspaso (rollover)?",
    "answer": "Transferencia directa va de custodio a custodio sin impuestos ni retención; en un traspaso (rollover) el dinero pasa por el participante, hay retención del 20% y plazo de 60 días para redepositarlo.",
    "hint": "Directa sin retención vs. 60 días y 20%",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 4 — Guía de Estudio",
    "categoryName": "Capítulo 4"
  },
  {
    "question": "¿Qué regula la ley ERISA?",
    "answer": "Protege los derechos de los participantes en planes de jubilación y beneficios de empleados del sector privado, estableciendo normas de divulgación, elegibilidad y deber fiduciario.",
    "hint": "Protección de planes de empleados",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 4 — Guía de Estudio",
    "categoryName": "Capítulo 4"
  },
  {
    "question": "¿Cómo funciona el Seguro de Vida de Grupo y la regla de los $50,000?",
    "answer": "Se emite una póliza maestra al empleador y certificados a empleados. Los primeros $50,000 de cobertura pagada por el empleador son libres de impuestos; la prima del exceso es ingreso gravable.",
    "hint": "Primeros $50,000 libres de impuestos",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 4 — Guía de Estudio",
    "categoryName": "Capítulo 4"
  },
  {
    "question": "¿Qué requisitos tiene un grupo elegible en Florida para seguro de vida grupal?",
    "answer": "Debe formarse por una razón distinta a comprar seguro y cubrir a los miembros elegibles sin selección individual; una asociación requiere mínimo 100 miembros.",
    "hint": "Sin selección individual; asociación ≥100",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 4 — Guía de Estudio",
    "categoryName": "Capítulo 4"
  },
  {
    "question": "¿En qué consiste el privilegio de conversión en un seguro de vida grupal?",
    "answer": "Al terminar el empleo, el empleado tiene 31 días para convertir su cobertura grupal a una póliza individual permanente sin evidencia de asegurabilidad.",
    "hint": "31 días sin examen médico",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 4 — Guía de Estudio",
    "categoryName": "Capítulo 4"
  },
  {
    "question": "¿Qué es el seguro de Persona Clave (Key Person) y cuál es su trato fiscal?",
    "answer": "La empresa es dueña, pagadora y beneficiaria sobre un empleado esencial. Las primas NO son deducibles de impuestos, pero el beneficio por muerte se recibe libre de impuestos.",
    "hint": "Primas no deducibles; beneficio libre de impuestos",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 4 — Guía de Estudio",
    "categoryName": "Capítulo 4"
  },
  {
    "question": "¿Cuál es la diferencia entre Totalmente Asegurado y Actualmente Asegurado en el Seguro Social?",
    "answer": "Totalmente asegurado requiere 40 trimestres (créditos) de cobertura; actualmente asegurado requiere 6 trimestres dentro de los últimos 13 trimestres.",
    "hint": "40 trimestres vs. 6 de los últimos 13",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 4 — Guía de Estudio",
    "categoryName": "Capítulo 4"
  },
  {
    "question": "¿Qué es un Contrato de Dotación Modificado (MEC) y la prueba de los 7 pagos?",
    "answer": "Si las primas pagadas en los primeros 7 años exceden el límite de 7 pagos, la póliza se convierte en MEC: el valor en efectivo crece diferido, pero los retiros y préstamos tributan bajo regla LIFO (más 10% antes de 59½).",
    "hint": "Prueba 7-pay; tributación LIFO",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 4 — Guía de Estudio",
    "categoryName": "Capítulo 4"
  },
  {
    "question": "¿Cuál es el tratamiento fiscal del beneficio por fallecimiento y de los dividendos?",
    "answer": "El beneficio por muerte pagado a un beneficiario nombrado generalmente es libre de impuestos federales (los intereses ganados sí tributan). Los dividendos se consideran devolución de prima y no tributan, pero los intereses que generen sí.",
    "hint": "Beneficio libre; intereses sí tributan",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 4 — Guía de Estudio",
    "categoryName": "Capítulo 4"
  },
  {
    "question": "¿Cuál de los siguientes es un plan calificado?",
    "answer": "401(k)",
    "hint": "401(k)",
    "options": [
      "Bonos ejecutivos",
      "Acuerdo de split-dollar",
      "401(k)",
      "Plan de compensación diferida no calificado"
    ],
    "correctIndex": 2,
    "explanation": "El 401(k) es calificado; los otros son ejemplos de no calificados.",
    "source": "Capítulo 4 — Guía de Estudio",
    "categoryName": "Capítulo 4"
  },
  {
    "question": "¿Cuál es la edad mínima para retirar fondos sin penalidad?",
    "answer": "59 ½",
    "hint": "59 ½",
    "options": [
      "55",
      "59 ½",
      "65",
      "70 ½"
    ],
    "correctIndex": 1,
    "explanation": "Antes de 59 ½ hay penalidad del 10% (salvo excepciones).",
    "source": "Capítulo 4 — Guía de Estudio",
    "categoryName": "Capítulo 4"
  },
  {
    "question": "¿Qué plan está disponible para organizaciones sin fines de lucro?",
    "answer": "403(b)",
    "hint": "403(b)",
    "options": [
      "SEP IRA",
      "403(b)",
      "Keogh",
      "Roth IRA"
    ],
    "correctIndex": 1,
    "explanation": "El 403(b) es para escuelas, universidades, iglesias y 501(c)(3). (El 457 también aplica a algunas 501(c)(3).).",
    "source": "Capítulo 4 — Guía de Estudio",
    "categoryName": "Capítulo 4"
  },
  {
    "question": "Si ves \"pensión tradicional\" en el examen, debes pensar en:",
    "answer": "Plan de beneficio definido",
    "hint": "Plan de beneficio definido",
    "options": [
      "Plan de aportación definida",
      "Plan de beneficio definido",
      "Roth IRA",
      "Plan no calificado"
    ],
    "correctIndex": 1,
    "explanation": "Pensión tradicional = beneficio definido.",
    "source": "Capítulo 4 — Guía de Estudio",
    "categoryName": "Capítulo 4"
  },
  {
    "question": "¿En qué plan SOLO aporta el empleador?",
    "answer": "SEP IRA",
    "hint": "SEP IRA",
    "options": [
      "SIMPLE IRA",
      "401(k)",
      "SEP IRA",
      "Roth IRA"
    ],
    "correctIndex": 2,
    "explanation": "SEP IRA: solo aporta el empleador.",
    "source": "Capítulo 4 — Guía de Estudio",
    "categoryName": "Capítulo 4"
  },
  {
    "question": "En un Roth IRA, las aportaciones se hacen:",
    "answer": "Después de impuestos",
    "hint": "Después de impuestos",
    "options": [
      "Antes de impuestos",
      "Después de impuestos",
      "Solo por el empleador",
      "Con retención del 20%"
    ],
    "correctIndex": 1,
    "explanation": "En el Roth aportas con dinero ya tributado.",
    "source": "Capítulo 4 — Guía de Estudio",
    "categoryName": "Capítulo 4"
  },
  {
    "question": "¿Cuál plan es exclusivo de empleados del gobierno estatal/local y algunas 501(c)(3)?",
    "answer": "457",
    "hint": "457",
    "options": [
      "401(k)",
      "Keogh",
      "457",
      "SIMPLE IRA"
    ],
    "correctIndex": 2,
    "explanation": "Plan 457: gobierno estatal/local y algunas 501(c)(3).",
    "source": "Capítulo 4 — Guía de Estudio",
    "categoryName": "Capítulo 4"
  },
  {
    "question": "¿Qué característica tienen los planes NO calificados?",
    "answer": "Pueden favorecer a ejecutivos o empleados clave",
    "hint": "Pueden favorecer a ejecutivos o...",
    "options": [
      "Están regulados por ERISA",
      "Pueden favorecer a ejecutivos o empleados clave",
      "Las aportaciones son deducibles",
      "Deben cubrir a todos los empleados"
    ],
    "correctIndex": 1,
    "explanation": "Los no calificados son \"los especiales\": selectivos.",
    "source": "Capítulo 4 — Guía de Estudio",
    "categoryName": "Capítulo 4"
  },
  {
    "question": "En un traspaso (rollover), ¿cuánto retiene el administrador y cuánto tiempo hay para volver a depositar?",
    "answer": "20% y 60 días",
    "hint": "20% y 60 días",
    "options": [
      "10% y 30 días",
      "20% y 60 días",
      "Nada y 31 días",
      "25% y 90 días"
    ],
    "correctIndex": 1,
    "explanation": "Traspaso: retención del 20% y 60 días.",
    "source": "Capítulo 4 — Guía de Estudio",
    "categoryName": "Capítulo 4"
  },
  {
    "question": "¿Cuál de los siguientes describe un plan no contributario?",
    "answer": "El empleador paga el 100% y debe cubrir al 100% de los empleados elegibles",
    "hint": "El empleador paga el 100%...",
    "options": [
      "El empleado paga el 100% de la prima",
      "Empleado y empleador pagan 50% cada uno",
      "El empleador paga el 100% y debe cubrir al 100% de los empleados elegibles",
      "Requiere 75% de participación"
    ],
    "correctIndex": 2,
    "explanation": "No contributario: 100% de la prima y 100% de participación.",
    "source": "Capítulo 4 — Guía de Estudio",
    "categoryName": "Capítulo 4"
  },
  {
    "question": "En el seguro de vida de grupo, ¿quién es el dueño de la póliza maestra?",
    "answer": "El empleador",
    "hint": "El empleador",
    "options": [
      "Cada empleado",
      "El empleador",
      "El sindicato",
      "La aseguradora"
    ],
    "correctIndex": 1,
    "explanation": "El empleador es dueño de la póliza maestra; cada empleado recibe un certificado.",
    "source": "Capítulo 4 — Guía de Estudio",
    "categoryName": "Capítulo 4"
  },
  {
    "question": "¿Cuántos días tiene un empleado para convertir su seguro de grupo en una póliza individual?",
    "answer": "31",
    "hint": "31",
    "options": [
      "10",
      "30",
      "31",
      "60"
    ],
    "correctIndex": 2,
    "explanation": "31 días, sin examen médico, a vida entera.",
    "source": "Capítulo 4 — Guía de Estudio",
    "categoryName": "Capítulo 4"
  },
  {
    "question": "Un asegurado de 72 años, sano, vende su póliza a un inversionista. Es una:",
    "answer": "Liquidación de contrato vitalicio (life settlement)",
    "hint": "Liquidación de contrato vitalicio (life...",
    "options": [
      "Liquidación viática",
      "Liquidación de contrato vitalicio (life settlement)",
      "Cesión colateral",
      "Conversión"
    ],
    "correctIndex": 1,
    "explanation": "Life settlement: asegurado mayor, no necesariamente enfermo.",
    "source": "Capítulo 4 — Guía de Estudio",
    "categoryName": "Capítulo 4"
  },
  {
    "question": "En una liquidación viática, ¿quién representa al asegurado (viator)?",
    "answer": "El broker",
    "hint": "El broker",
    "options": [
      "El proveedor",
      "El producer",
      "El broker",
      "La aseguradora"
    ],
    "correctIndex": 2,
    "explanation": "Broker = trabaja para el asegurado.",
    "source": "Capítulo 4 — Guía de Estudio",
    "categoryName": "Capítulo 4"
  },
  {
    "question": "En el seguro de persona clave, ¿cuál afirmación es correcta?",
    "answer": "La empresa es dueña, beneficiaria y pagadora; el beneficio es libre de impuestos",
    "hint": "La empresa es dueña, beneficiaria...",
    "options": [
      "Las primas son deducibles como gasto de negocio",
      "La familia del empleado es la beneficiaria",
      "La empresa es dueña, beneficiaria y pagadora; el beneficio es libre de impuestos",
      "No requiere interés asegurable"
    ],
    "correctIndex": 2,
    "explanation": "Primas no deducibles; beneficio libre de impuestos; no genera derecho para la familia.",
    "source": "Capítulo 4 — Guía de Estudio",
    "categoryName": "Capítulo 4"
  },
  {
    "question": "¿Qué significa OASDI?",
    "answer": "Old Age, Survivors, and Disability Insurance",
    "hint": "Old Age, Survivors, and Disability...",
    "options": [
      "Old Age, Survivors, and Disability Insurance",
      "Official Annuity and Savings Deposit Insurance",
      "Old Age Savings and Dividend Income",
      "Ninguna"
    ],
    "correctIndex": 0,
    "explanation": "Seguro de Vejez, Sobrevivencia e Invalidez.",
    "source": "Capítulo 4 — Guía de Estudio",
    "categoryName": "Capítulo 4"
  },
  {
    "question": "¿Cuántos créditos necesita un trabajador para estar completamente asegurado en el Seguro Social?",
    "answer": "40",
    "hint": "40",
    "options": [
      "6",
      "13",
      "20",
      "40"
    ],
    "correctIndex": 3,
    "explanation": "40 créditos (10 años de trabajo).",
    "source": "Capítulo 4 — Guía de Estudio",
    "categoryName": "Capítulo 4"
  },
  {
    "question": "¿Cuál de estos SÍ es tributable?",
    "answer": "Los intereses ganados en pagos en cuotas del beneficio",
    "hint": "Los intereses ganados en pagos...",
    "options": [
      "Un préstamo sobre la póliza",
      "El beneficio por muerte pagado a un beneficiario nombrado",
      "Los intereses ganados en pagos en cuotas del beneficio",
      "Dividendos recibidos como reembolso de primas"
    ],
    "correctIndex": 2,
    "explanation": "Los intereses ganados sí tributan.",
    "source": "Capítulo 4 — Guía de Estudio",
    "categoryName": "Capítulo 4"
  },
  {
    "question": "Una póliza se convierte en MEC cuando:",
    "answer": "El dueño mete demasiado dinero demasiado rápido y falla el 7-pay test",
    "hint": "El dueño mete demasiado dinero...",
    "options": [
      "Se paga en 7 años exactos",
      "El dueño mete demasiado dinero demasiado rápido y falla el 7-pay test",
      "El asegurado cumple 59 ½",
      "Se cambia el beneficiario"
    ],
    "correctIndex": 1,
    "explanation": "Demasiado dinero demasiado rápido → falla el 7-pay test → MEC.",
    "source": "Capítulo 4 — Guía de Estudio",
    "categoryName": "Capítulo 4"
  },
  {
    "question": "¿Qué constituye una transacción de seguros según la ley de Florida?",
    "answer": "Solicitar o inducir un contrato, negociar, ejecutar/emitir una póliza y atender asuntos posteriores (cambios, reclamos). Obtener la licencia personal NO es una transacción de seguros.",
    "hint": "Solicitar, negociar, emitir, dar servicio",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 5 Parte 1 — Guía de Estudio",
    "categoryName": "Capítulo 5 - Parte 1"
  },
  {
    "question": "¿Cuál es la diferencia entre aseguradora Doméstica, Foránea y Extranjera?",
    "answer": "Doméstica: constituida en Florida. Foránea (Foreign): constituida en otro estado de EE.UU. Extranjera (Alien): constituida fuera de EE.UU.",
    "hint": "FL vs. otro estado EE.UU. vs. otro país",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 5 Parte 1 — Guía de Estudio",
    "categoryName": "Capítulo 5 - Parte 1"
  },
  {
    "question": "¿Cuál es la diferencia entre una aseguradora de Acciones (Stock) y una Mutual?",
    "answer": "De acciones: pertenece a accionistas y emite pólizas no participantes. Mutual: pertenece a los asegurados y emite pólizas participantes (pueden pagar dividendos no garantizados).",
    "hint": "Stock = no participantes; Mutual = participantes",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 5 Parte 1 — Guía de Estudio",
    "categoryName": "Capítulo 5 - Parte 1"
  },
  {
    "question": "¿Qué es el Certificado de Autoridad?",
    "answer": "Licencia emitida por la OIR que autoriza legalmente a una aseguradora a operar en Florida (aseguradora autorizada o admitida).",
    "hint": "Permiso oficial para operar en FL",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 5 Parte 1 — Guía de Estudio",
    "categoryName": "Capítulo 5 - Parte 1"
  },
  {
    "question": "¿Qué funciones cumplen el CFO, el DFS y la OIR en Florida?",
    "answer": "El CFO encabeza el Departamento de Servicios Financieros (DFS), que regula y licencia a los agentes. La Oficina de Regulación de Seguros (OIR), dirigida por el Comisionado, supervisa aseguradoras, tarifas y solvencia.",
    "hint": "DFS = agentes; OIR = aseguradoras y tarifas",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 5 Parte 1 — Guía de Estudio",
    "categoryName": "Capítulo 5 - Parte 1"
  },
  {
    "question": "¿Qué es FLAHIGA y qué NO puede hacer un agente respecto a ella?",
    "answer": "Florida Life and Health Insurance Guaranty Association: fondo financiado por aseguradoras autorizadas que protege a asegurados si una aseguradora quiebra. Es ilegal usar FLAHIGA como argumento de venta.",
    "hint": "Solo insolvencia; prohibido usarla para vender",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 5 Parte 1 — Guía de Estudio",
    "categoryName": "Capítulo 5 - Parte 1"
  },
  {
    "question": "¿Qué requiere un agente con licencia en Florida para poder gestionar seguros legalmente?",
    "answer": "Debe estar nombrado (appointed) por al menos una aseguradora autorizada; sin nombramiento no puede vender ni recibir comisiones.",
    "hint": "Licencia + nombramiento activo",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 5 Parte 1 — Guía de Estudio",
    "categoryName": "Capítulo 5 - Parte 1"
  },
  {
    "question": "¿Cuántas horas de Educación Continua (CE) necesita un agente en Florida?",
    "answer": "24 horas cada 2 años (incluyendo 4 horas de actualización de leyes y ética). Agentes con 6+ años de licencia cumplen requisitos reducidos según estatuto.",
    "hint": "24 horas cada 2 años",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 5 Parte 1 — Guía de Estudio",
    "categoryName": "Capítulo 5 - Parte 1"
  },
  {
    "question": "¿Cuál es el plazo para notificar al DFS un cambio de dirección o una condena por delito grave?",
    "answer": "30 días para notificar al DFS cualquier cambio de nombre, dirección, correo electrónico o una condena por delito grave (pena de 1 año o más, incluso en otro estado).",
    "hint": "Plazo de 30 días al DFS",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 5 Parte 1 — Guía de Estudio",
    "categoryName": "Capítulo 5 - Parte 1"
  },
  {
    "question": "¿Por cuánto tiempo debe el agente conservar registros de transacciones de pólizas en Florida?",
    "answer": "Al menos 3 años para registros de transacciones de primas y pólizas (5 años en ciertos documentos de reemplazo y anualidades según Cap. 6).",
    "hint": "Mínimo 3 años para registros de transacciones",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 5 Parte 1 — Guía de Estudio",
    "categoryName": "Capítulo 5 - Parte 1"
  },
  {
    "question": "¿A quién se puede pagar o compartir comisiones en Florida?",
    "answer": "Únicamente a otro agente que tenga licencia vigente y esté nombrado en la misma línea de seguros.",
    "hint": "Solo a agentes licenciados y nombrados",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 5 Parte 1 — Guía de Estudio",
    "categoryName": "Capítulo 5 - Parte 1"
  },
  {
    "question": "¿Quién acepta notificaciones legales (service of process) en nombre de una aseguradora en Florida?",
    "answer": "El Director de Finanzas (CFO) de Florida es el agente legal designado para recibir notificaciones legales de las aseguradoras.",
    "hint": "El CFO (Director de Finanzas)",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 5 Parte 1 — Guía de Estudio",
    "categoryName": "Capítulo 5 - Parte 1"
  },
  {
    "question": "¿Con qué frecuencia examina el regulador los libros de una aseguradora doméstica en Florida?",
    "answer": "Al menos una vez cada 5 años (o con mayor frecuencia si el regulador lo considera necesario).",
    "hint": "Al menos cada 5 años",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 5 Parte 1 — Guía de Estudio",
    "categoryName": "Capítulo 5 - Parte 1"
  },
  {
    "question": "¿Cuántas veces puede un aspirante presentar el examen estatal de Florida en un año?",
    "answer": "Máximo 5 intentos dentro de un período de 12 meses.",
    "hint": "Máximo 5 intentos en 12 meses",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 5 Parte 1 — Guía de Estudio",
    "categoryName": "Capítulo 5 - Parte 1"
  },
  {
    "question": "¿Qué es el plazo de aprobación de formularios de pólizas ante la OIR?",
    "answer": "Las aseguradoras deben presentar los formularios para aprobación; si la OIR no responde dentro de 30 días, el formulario se considera aprobado.",
    "hint": "Plazo de 30 días",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 5 Parte 1 — Guía de Estudio",
    "categoryName": "Capítulo 5 - Parte 1"
  },
  {
    "question": "¿Cuál de las siguientes NO es una transacción de seguros?",
    "answer": "Obtener la licencia de seguros de vida",
    "hint": "Obtener la licencia de seguros...",
    "options": [
      "Tomar la aplicación de un cliente",
      "Atender la llamada de un cliente que quiere cambiar su beneficiario",
      "Obtener la licencia de seguros de vida",
      "Emitir la póliza"
    ],
    "correctIndex": 2,
    "explanation": "Sacar la licencia es un trámite personal con el Estado, no una transacción.",
    "source": "Capítulo 5 Parte 1 — Guía de Estudio",
    "categoryName": "Capítulo 5 - Parte 1"
  },
  {
    "question": "Una aseguradora con casa matriz en Texas que vende pólizas en Florida es, en Florida, un asegurador:",
    "answer": "Foráneo",
    "hint": "Foráneo",
    "options": [
      "Doméstico",
      "Foráneo",
      "Extranjero",
      "No autorizado"
    ],
    "correctIndex": 1,
    "explanation": "Foráneo = casa matriz en otro estado de EE.UU.",
    "source": "Capítulo 5 Parte 1 — Guía de Estudio",
    "categoryName": "Capítulo 5 - Parte 1"
  },
  {
    "question": "Una aseguradora con sede en Inglaterra que vende en Florida es un asegurador:",
    "answer": "Extranjero (Alien)",
    "hint": "Extranjero (Alien)",
    "options": [
      "Doméstico",
      "Foráneo",
      "Extranjero (Alien)",
      "Fraternal"
    ],
    "correctIndex": 2,
    "explanation": "Extranjero (Alien) = casa matriz en otro país.",
    "source": "Capítulo 5 Parte 1 — Guía de Estudio",
    "categoryName": "Capítulo 5 - Parte 1"
  },
  {
    "question": "En un asegurador mutual, los dueños son:",
    "answer": "Los titulares de pólizas",
    "hint": "Los titulares de pólizas",
    "options": [
      "Los accionistas",
      "Los titulares de pólizas",
      "Los miembros de una logia",
      "El estado de Florida"
    ],
    "correctIndex": 1,
    "explanation": "Mutuales: los dueños son los asegurados.",
    "source": "Capítulo 5 Parte 1 — Guía de Estudio",
    "categoryName": "Capítulo 5 - Parte 1"
  },
  {
    "question": "Los dividendos de una aseguradora mutual:",
    "answer": "Son reembolsos de primas y no son gravables",
    "hint": "Son reembolsos de primas y...",
    "options": [
      "Son utilidades y pagan impuestos",
      "Son reembolsos de primas y no son gravables",
      "Están garantizados",
      "Solo se pagan a los accionistas"
    ],
    "correctIndex": 1,
    "explanation": "En las mutuales, el dividendo es reembolso de prima.",
    "source": "Capítulo 5 Parte 1 — Guía de Estudio",
    "categoryName": "Capítulo 5 - Parte 1"
  },
  {
    "question": "¿Qué tipo de aseguradora entrega certificados de membresía en lugar de pólizas?",
    "answer": "Fraternal",
    "hint": "Fraternal",
    "options": [
      "De acciones",
      "Mutual",
      "Fraternal",
      "Extranjera"
    ],
    "correctIndex": 2,
    "explanation": "Fraternales: certificados de membresía.",
    "source": "Capítulo 5 Parte 1 — Guía de Estudio",
    "categoryName": "Capítulo 5 - Parte 1"
  },
  {
    "question": "¿Quién emite el Certificado de Autoridad a las aseguradoras?",
    "answer": "La OIR",
    "hint": "La OIR",
    "options": [
      "El DFS",
      "La OFR",
      "La OIR",
      "Pearson VUE"
    ],
    "correctIndex": 2,
    "explanation": "La OIR aprueba los Certificados de Autoridad.",
    "source": "Capítulo 5 Parte 1 — Guía de Estudio",
    "categoryName": "Capítulo 5 - Parte 1"
  },
  {
    "question": "Un agente vende una póliza de un asegurador no autorizado en Florida. Comete:",
    "answer": "Un delito de 3er grado",
    "hint": "Un delito de 3er grado",
    "options": [
      "Una falta administrativa sin multa",
      "Un delito de 3er grado",
      "Nada, si el cliente firma",
      "Un delito de 1er grado"
    ],
    "correctIndex": 1,
    "explanation": "Vender pólizas de un no autorizado = delito de 3er grado.",
    "source": "Capítulo 5 Parte 1 — Guía de Estudio",
    "categoryName": "Capítulo 5 - Parte 1"
  },
  {
    "question": "¿Quién regula directamente a los agentes de seguros en Florida?",
    "answer": "El CFO a través del DFS",
    "hint": "El CFO a través del...",
    "options": [
      "El CFO a través del DFS",
      "La OFR",
      "El Fiscal General",
      "Pearson VUE"
    ],
    "correctIndex": 0,
    "explanation": "CFO + DFS → regulan agentes.",
    "source": "Capítulo 5 Parte 1 — Guía de Estudio",
    "categoryName": "Capítulo 5 - Parte 1"
  },
  {
    "question": "¿Quiénes forman la Comisión de Servicios Financieros?",
    "answer": "Gobernador, CFO, Fiscal General y Comisionado de Agricultura",
    "hint": "Gobernador, CFO, Fiscal General y...",
    "options": [
      "El CFO y el Comisionado de Seguros",
      "Gobernador, CFO, Fiscal General y Comisionado de Agricultura",
      "Los presidentes de las aseguradoras",
      "El DFS y la OFR"
    ],
    "correctIndex": 1,
    "explanation": "Gobernador, CFO, Fiscal General y Comisionado de Agricultura.",
    "source": "Capítulo 5 Parte 1 — Guía de Estudio",
    "categoryName": "Capítulo 5 - Parte 1"
  },
  {
    "question": "Una aseguradora quiere subir sus primas. ¿A quién debe pedir aprobación?",
    "answer": "A la OIR",
    "hint": "A la OIR",
    "options": [
      "Al DFS",
      "A la OIR",
      "A la OFR",
      "Al Gobernador"
    ],
    "correctIndex": 1,
    "explanation": "La OIR revisa tasas y formularios.",
    "source": "Capítulo 5 Parte 1 — Guía de Estudio",
    "categoryName": "Capítulo 5 - Parte 1"
  },
  {
    "question": "¿Cada cuánto deben revisarse los libros de las aseguradoras, y quién paga el costo?",
    "answer": "Al menos cada 5 años; la aseguradora",
    "hint": "Al menos cada 5 años;...",
    "options": [
      "Cada año; el estado",
      "Al menos cada 5 años; la aseguradora",
      "Cada 10 años; los agentes",
      "Solo si hay quejas; el consumidor"
    ],
    "correctIndex": 1,
    "explanation": "Al menos cada 5 años; el costo lo paga la aseguradora.",
    "source": "Capítulo 5 Parte 1 — Guía de Estudio",
    "categoryName": "Capítulo 5 - Parte 1"
  },
  {
    "question": "¿Cuál es el límite total por persona del Fondo de Garantía (vida + anualidades)?",
    "answer": "$300,000",
    "hint": "$300,000",
    "options": [
      "$100,000",
      "$250,000",
      "$300,000",
      "$500,000"
    ],
    "correctIndex": 2,
    "explanation": "$300,000 por persona en total.",
    "source": "Capítulo 5 Parte 1 — Guía de Estudio",
    "categoryName": "Capítulo 5 - Parte 1"
  },
  {
    "question": "Un agente menciona el Fondo de Garantía para convencer a un cliente de comprar. Esto es:",
    "answer": "Una violación de la ley",
    "hint": "Una violación de la ley",
    "options": [
      "Una buena práctica de venta",
      "Obligatorio",
      "Una violación de la ley",
      "Permitido solo con anualidades"
    ],
    "correctIndex": 2,
    "explanation": "Nunca se puede usar el Fondo de Garantía como argumento de venta.",
    "source": "Capítulo 5 Parte 1 — Guía de Estudio",
    "categoryName": "Capítulo 5 - Parte 1"
  },
  {
    "question": "¿Cuánto dura como máximo una licencia temporal?",
    "answer": "6 meses (180 días)",
    "hint": "6 meses (180 días)",
    "options": [
      "30 días",
      "90 días",
      "6 meses (180 días)",
      "1 año, renovable"
    ],
    "correctIndex": 2,
    "explanation": "Máximo 6 meses (180 días) y no se renueva.",
    "source": "Capítulo 5 Parte 1 — Guía de Estudio",
    "categoryName": "Capítulo 5 - Parte 1"
  },
  {
    "question": "Un consultor independiente que no está nombrado por ninguna aseguradora y cobra una tarifa fija por contrato escrito es un:",
    "answer": "Agente no afiliado",
    "hint": "Agente no afiliado",
    "options": [
      "Ajustador público",
      "Agente no afiliado",
      "Agente temporal",
      "Corredor de viáticos"
    ],
    "correctIndex": 1,
    "explanation": "Agente no afiliado: consultor independiente con tarifa fija.",
    "source": "Capítulo 5 Parte 1 — Guía de Estudio",
    "categoryName": "Capítulo 5 - Parte 1"
  },
  {
    "question": "¿Cuántas veces se puede presentar el examen de licencia en 12 meses?",
    "answer": "5",
    "hint": "5",
    "options": [
      "3",
      "4",
      "5",
      "Ilimitadas"
    ],
    "correctIndex": 2,
    "explanation": "Máximo 5 intentos en 12 meses.",
    "source": "Capítulo 5 Parte 1 — Guía de Estudio",
    "categoryName": "Capítulo 5 - Parte 1"
  },
  {
    "question": "Un agente con licencia NO puede vender pólizas hasta que:",
    "answer": "Una aseguradora lo nombre",
    "hint": "Una aseguradora lo nombre",
    "options": [
      "Complete la educación continua",
      "Una aseguradora lo nombre",
      "Pasen 90 días",
      "La OFR lo apruebe"
    ],
    "correctIndex": 1,
    "explanation": "Licencia sin nombramiento = licencia sin carro.",
    "source": "Capítulo 5 Parte 1 — Guía de Estudio",
    "categoryName": "Capítulo 5 - Parte 1"
  },
  {
    "question": "¿Con quién puede compartir comisiones un agente?",
    "answer": "Con agentes con licencia y nombramiento en la misma compañía",
    "hint": "Con agentes con licencia y...",
    "options": [
      "Con cualquier familiar",
      "Con su asistente sin licencia",
      "Con agentes con licencia y nombramiento en la misma compañía",
      "Con el cliente"
    ],
    "correctIndex": 2,
    "explanation": "Solo con agentes con licencia y nombramiento en la misma compañía.",
    "source": "Capítulo 5 Parte 1 — Guía de Estudio",
    "categoryName": "Capítulo 5 - Parte 1"
  },
  {
    "question": "¿Cuántas horas de educación continua debe completar un agente cada 2 años (con menos de 6 años de licencia)?",
    "answer": "24",
    "hint": "24",
    "options": [
      "20",
      "24",
      "40",
      "5"
    ],
    "correctIndex": 1,
    "explanation": "24 horas cada 2 años (20 si tiene más de 6 años de licencia).",
    "source": "Capítulo 5 Parte 1 — Guía de Estudio",
    "categoryName": "Capítulo 5 - Parte 1"
  },
  {
    "question": "Un agente cambia de dirección de residencia. ¿En qué plazo debe avisar al DFS?",
    "answer": "30 días",
    "hint": "30 días",
    "options": [
      "10 días",
      "30 días",
      "60 días",
      "90 días"
    ],
    "correctIndex": 1,
    "explanation": "Cambios se notifican al DFS en 30 días.",
    "source": "Capítulo 5 Parte 1 — Guía de Estudio",
    "categoryName": "Capítulo 5 - Parte 1"
  },
  {
    "question": "Un agente de Texas se muda a Florida. ¿Dentro de cuántos días debe pedir la transferencia de su licencia?",
    "answer": "90",
    "hint": "90",
    "options": [
      "30",
      "60",
      "90",
      "180"
    ],
    "correctIndex": 2,
    "explanation": "Dentro de los 90 días de mudarse.",
    "source": "Capítulo 5 Parte 1 — Guía de Estudio",
    "categoryName": "Capítulo 5 - Parte 1"
  },
  {
    "question": "Si un agente pasa 48 meses sin nombramiento:",
    "answer": "Su licencia se cancela",
    "hint": "Su licencia se cancela",
    "options": [
      "Debe pagar una multa de $250",
      "Su licencia se cancela",
      "Recibe una licencia temporal",
      "No pasa nada"
    ],
    "correctIndex": 1,
    "explanation": "48 meses sin nombramiento → se cancela la licencia.",
    "source": "Capítulo 5 Parte 1 — Guía de Estudio",
    "categoryName": "Capítulo 5 - Parte 1"
  },
  {
    "question": "¿Por cuánto tiempo mínimo debe un agente guardar los registros de sus transacciones?",
    "answer": "3 años",
    "hint": "3 años",
    "options": [
      "1 año",
      "3 años",
      "5 años",
      "7 años"
    ],
    "correctIndex": 1,
    "explanation": "Al menos 3 años.",
    "source": "Capítulo 5 Parte 1 — Guía de Estudio",
    "categoryName": "Capítulo 5 - Parte 1"
  },
  {
    "question": "¿Cuál es la diferencia entre Twisting (conmutación) y Churning (rotación)?",
    "answer": "Twisting: inducir con engaño a reemplazar una póliza por otra de OTRA compañía. Churning: reemplazar una póliza por otra de la MISMA compañía sin beneficio para el cliente solo para ganar comisión.",
    "hint": "Twisting = otra compañía + engaño; Churning = misma compañía",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 5 Parte 2 — Guía de Estudio",
    "categoryName": "Capítulo 5 - Parte 2"
  },
  {
    "question": "¿Qué es el Sliding (deslizamiento o agregación)?",
    "answer": "Mentir al cliente diciendo que un producto adicional es obligatorio por ley, o cobrarle una cobertura extra sin su consentimiento informado.",
    "hint": "Vender cobertura extra con engaño o sin permiso",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 5 Parte 2 — Guía de Estudio",
    "categoryName": "Capítulo 5 - Parte 2"
  },
  {
    "question": "¿Qué es el Rebating (descuento indebido) y qué NO cuenta como rebating?",
    "answer": "Ofrecer al cliente un incentivo económico fuera de la póliza (parte de la comisión, dinero, favores) para inducir la compra. Los dividendos de una aseguradora mutual NO son rebating.",
    "hint": "Incentivo fuera de póliza; dividendos NO son rebating",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 5 Parte 2 — Guía de Estudio",
    "categoryName": "Capítulo 5 - Parte 2"
  },
  {
    "question": "¿Qué es el Negocio Controlado (Controlled Business)?",
    "answer": "Pólizas vendidas principalmente sobre la vida del propio agente, su familia o su empleador. No se puede obtener o mantener la licencia principalmente para negocio controlado.",
    "hint": "Pólizas propias/familiares en exceso",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 5 Parte 2 — Guía de Estudio",
    "categoryName": "Capítulo 5 - Parte 2"
  },
  {
    "question": "¿Cuál es la diferencia entre Mala Representación (Misrepresentation) y Difamación (Defamation)?",
    "answer": "Mala representación: hacer declaraciones falsas sobre tu propia póliza o prometer dividendos garantizados. Difamación: hacer declaraciones falsas y maliciosas sobre la solidez financiera de una competidora.",
    "hint": "Tu póliza vs. la competencia",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 5 Parte 2 — Guía de Estudio",
    "categoryName": "Capítulo 5 - Parte 2"
  },
  {
    "question": "¿Qué es la Ocultación (Concealment)?",
    "answer": "Omitir intencionalmente un hecho material que la otra parte tiene derecho a conocer; callar algo relevante a propósito.",
    "hint": "Callar un hecho material a propósito",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 5 Parte 2 — Guía de Estudio",
    "categoryName": "Capítulo 5 - Parte 2"
  },
  {
    "question": "¿Qué implica la Responsabilidad Fiduciaria del agente?",
    "answer": "El agente maneja dinero de clientes y aseguradoras en confianza: debe contabilizarlo, entregarlo puntualmente y NUNCA mezclar fondos personales con primas (commingling).",
    "hint": "Prohibido mezclar fondos (commingling)",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 5 Parte 2 — Guía de Estudio",
    "categoryName": "Capítulo 5 - Parte 2"
  },
  {
    "question": "¿Qué es la Discriminación Injusta en seguros?",
    "answer": "Cobrar primas distintas o dar condiciones diferentes a personas dentro de la misma clasificación de riesgo y expectativa de vida.",
    "hint": "Trato desigual en la misma clase de riesgo",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 5 Parte 2 — Guía de Estudio",
    "categoryName": "Capítulo 5 - Parte 2"
  },
  {
    "question": "¿Qué prácticas constituyen Coerción, Boicot o Intimidación?",
    "answer": "Presionar o acordar acciones que restrinjan la libre competencia o fuerzan a un consumidor a comprar un seguro con una aseguradora específica (ej. para aprobar un préstamo).",
    "hint": "Restringir competencia o forzar compra",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 5 Parte 2 — Guía de Estudio",
    "categoryName": "Capítulo 5 - Parte 2"
  },
  {
    "question": "¿Cuándo es motivo de suspensión o revocación una violación a la ley de seguros?",
    "answer": "Cuando existe intención o conducta dolosa ('a sabiendas'), fraude, tergiversación, falta de competencia o incumplimiento de órdenes del DFS. Un error 'sin saberlo' no suele ser causa automática.",
    "hint": "Requiere conducta dolosa o 'a sabiendas'",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 5 Parte 2 — Guía de Estudio",
    "categoryName": "Capítulo 5 - Parte 2"
  },
  {
    "question": "¿Qué consecuencias legales conllevan Twisting, Churning y Fraude en Florida?",
    "answer": "Pueden resultar en suspensión o revocación de licencia, multas administrativas severas y remisión al fiscal general como delito grave (felony).",
    "hint": "Multas, revocación y delito grave",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 5 Parte 2 — Guía de Estudio",
    "categoryName": "Capítulo 5 - Parte 2"
  },
  {
    "question": "¿Qué es una Práctica de Reclamaciones Injusta?",
    "answer": "Denegar un reclamo sin realizar una investigación razonable, retrasar pagos sin justificación o tergiversar disposiciones de la póliza al procesar un reclamo.",
    "hint": "Denegar sin investigar o retrasar pagos",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 5 Parte 2 — Guía de Estudio",
    "categoryName": "Capítulo 5 - Parte 2"
  },
  {
    "question": "Un agente convence a un cliente de cancelar su póliza con la Aseguradora A para comprar una en la Aseguradora B, exagerando los beneficios de la nueva. Esto es:",
    "answer": "Twisting",
    "hint": "Twisting",
    "options": [
      "Churning",
      "Twisting",
      "Sliding",
      "Coerción"
    ],
    "correctIndex": 1,
    "explanation": "Twisting = cambiar de compañía con engaño.",
    "source": "Capítulo 5 Parte 2 — Guía de Estudio",
    "categoryName": "Capítulo 5 - Parte 2"
  },
  {
    "question": "Un agente cambia a su cliente de una póliza universal a otra universal de la misma compañía solo para ganar una nueva comisión. Esto es:",
    "answer": "Churning",
    "hint": "Churning",
    "options": [
      "Twisting",
      "Rebating",
      "Churning",
      "Difamación"
    ],
    "correctIndex": 2,
    "explanation": "Churning = cambiar dentro de la misma compañía por comisión.",
    "source": "Capítulo 5 Parte 2 — Guía de Estudio",
    "categoryName": "Capítulo 5 - Parte 2"
  },
  {
    "question": "¿Qué convierte un error en fraude?",
    "answer": "La intención deliberada de engañar para obtener un beneficio económico",
    "hint": "La intención deliberada de engañar...",
    "options": [
      "Que lo cometa el cliente",
      "La intención deliberada de engañar para obtener un beneficio económico",
      "Que sea en un reclamo",
      "Que el monto pase de $1,000"
    ],
    "correctIndex": 1,
    "explanation": "La intención material y deliberada de engañar para un beneficio indebido.",
    "source": "Capítulo 5 Parte 2 — Guía de Estudio",
    "categoryName": "Capítulo 5 - Parte 2"
  },
  {
    "question": "Según la ley de Florida, ¿qué porcentaje máximo del negocio de un agente puede ser \"controlado\"?",
    "answer": "50%",
    "hint": "50%",
    "options": [
      "25%",
      "50%",
      "70%",
      "100%"
    ],
    "correctIndex": 1,
    "explanation": "No más del 50%.",
    "source": "Capítulo 5 Parte 2 — Guía de Estudio",
    "categoryName": "Capítulo 5 - Parte 2"
  },
  {
    "question": "Un agente deposita las primas de sus clientes en su cuenta personal. Esto es una violación de:",
    "answer": "La responsabilidad fiduciaria",
    "hint": "La responsabilidad fiduciaria",
    "options": [
      "La responsabilidad fiduciaria",
      "La educación continua",
      "La ley de reemplazo",
      "El negocio controlado"
    ],
    "correctIndex": 0,
    "explanation": "Mezclar primas con fondos personales viola la responsabilidad fiduciaria.",
    "source": "Capítulo 5 Parte 2 — Guía de Estudio",
    "categoryName": "Capítulo 5 - Parte 2"
  },
  {
    "question": "Un agente dice que la compañía competidora está casi en bancarrota, sabiendo que no es cierto. Esto es:",
    "answer": "Difamación",
    "hint": "Difamación",
    "options": [
      "Mala representación",
      "Ocultación",
      "Difamación",
      "Twisting"
    ],
    "correctIndex": 2,
    "explanation": "Mentir sobre la competencia = difamación.",
    "source": "Capítulo 5 Parte 2 — Guía de Estudio",
    "categoryName": "Capítulo 5 - Parte 2"
  },
  {
    "question": "Un agente le asegura a un cliente que \"esta póliza siempre pagará dividendos\". Esto es:",
    "answer": "Mala representación",
    "hint": "Mala representación",
    "options": [
      "Difamación",
      "Mala representación",
      "Coerción",
      "Sliding"
    ],
    "correctIndex": 1,
    "explanation": "Mentir sobre tu propia póliza = mala representación.",
    "source": "Capítulo 5 Parte 2 — Guía de Estudio",
    "categoryName": "Capítulo 5 - Parte 2"
  },
  {
    "question": "El solicitante no menciona que es fumador. Esto es:",
    "answer": "Ocultación",
    "hint": "Ocultación",
    "options": [
      "Ocultación",
      "Rebating",
      "Churning",
      "Difamación"
    ],
    "correctIndex": 0,
    "explanation": "Callar un hecho material = ocultación.",
    "source": "Capítulo 5 Parte 2 — Guía de Estudio",
    "categoryName": "Capítulo 5 - Parte 2"
  },
  {
    "question": "En Florida, ¿hasta cuánto pueden valer los regalos promocionales por persona al año?",
    "answer": "$100",
    "hint": "$100",
    "options": [
      "$25",
      "$50",
      "$100",
      "$250"
    ],
    "correctIndex": 2,
    "explanation": "Hasta $100 por persona al año.",
    "source": "Capítulo 5 Parte 2 — Guía de Estudio",
    "categoryName": "Capítulo 5 - Parte 2"
  },
  {
    "question": "\"Si no compras este seguro de vida, no te apruebo el préstamo.\" Esto es:",
    "answer": "Coerción",
    "hint": "Coerción",
    "options": [
      "Rebating",
      "Coerción",
      "Sliding",
      "Discriminación"
    ],
    "correctIndex": 1,
    "explanation": "Condicionar o presionar = coerción.",
    "source": "Capítulo 5 Parte 2 — Guía de Estudio",
    "categoryName": "Capítulo 5 - Parte 2"
  },
  {
    "question": "Un agente agrega una cobertura de muerte accidental sin el consentimiento del cliente. Esto es:",
    "answer": "Sliding",
    "hint": "Sliding",
    "options": [
      "Sliding",
      "Twisting",
      "Churning",
      "Coerción"
    ],
    "correctIndex": 0,
    "explanation": "Agregar coberturas sin consentimiento = sliding.",
    "source": "Capítulo 5 Parte 2 — Guía de Estudio",
    "categoryName": "Capítulo 5 - Parte 2"
  },
  {
    "question": "¿Cuál de estos SÍ es discriminación injusta?",
    "answer": "Negarse a vender porque la persona es divorciada",
    "hint": "Negarse a vender porque la...",
    "options": [
      "Cobrar más a un fumador",
      "Cobrar más a alguien de 60 que a un joven",
      "Cobrar más a un piloto que a un oficinista",
      "Negarse a vender porque la persona es divorciada"
    ],
    "correctIndex": 3,
    "explanation": "El estado civil no es un factor de riesgo válido.",
    "source": "Capítulo 5 Parte 2 — Guía de Estudio",
    "categoryName": "Capítulo 5 - Parte 2"
  },
  {
    "question": "¿En cuántos días debe la aseguradora reconocer un reclamo después de la prueba de pérdida?",
    "answer": "30",
    "hint": "30",
    "options": [
      "10",
      "14",
      "30",
      "60"
    ],
    "correctIndex": 2,
    "explanation": "30 días desde la prueba de pérdida.",
    "source": "Capítulo 5 Parte 2 — Guía de Estudio",
    "categoryName": "Capítulo 5 - Parte 2"
  },
  {
    "question": "¿Qué penalidad tiene actuar como agente sin licencia?",
    "answer": "Delito grave de 3er grado",
    "hint": "Delito grave de 3er grado",
    "options": [
      "Multa administrativa de $500",
      "Delito grave de 3er grado",
      "Desacato al tribunal",
      "Delito menor"
    ],
    "correctIndex": 1,
    "explanation": "Delito grave de 3er grado + suspensión de todas las licencias.",
    "source": "Capítulo 5 Parte 2 — Guía de Estudio",
    "categoryName": "Capítulo 5 - Parte 2"
  },
  {
    "question": "¿Cuál es la multa por twisting o churning voluntario?",
    "answer": "$75,000 – $250,000",
    "hint": "$75,000 – $250,000",
    "options": [
      "$500 – $3,500",
      "$5,000 – $50,000",
      "$75,000 – $250,000",
      "Hasta $1,000"
    ],
    "correctIndex": 2,
    "explanation": "Voluntario: $75,000 – $250,000.",
    "source": "Capítulo 5 Parte 2 — Guía de Estudio",
    "categoryName": "Capítulo 5 - Parte 2"
  },
  {
    "question": "¿A qué productos SÍ aplica la Ley de Solicitación de Seguros de Vida de Florida y a cuáles NO?",
    "answer": "SÍ aplica a vida a término, vida entera y vida universal. NO aplica a anualidades, seguro de vida de grupo ni vida variable.",
    "hint": "Sí: término, entera, universal; No: anualidades, grupo, variable",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 6 — Guía de Estudio",
    "categoryName": "Capítulo 6"
  },
  {
    "question": "¿Cuál es la diferencia entre la Guía del Comprador y el Resumen de la Póliza?",
    "answer": "Guía del Comprador: folleto genérico y educativo entregado durante la solicitud. Resumen de la Póliza: documento personalizado con cifras reales del contrato entregado con la póliza.",
    "hint": "Guía = genérica en solicitud; Resumen = personalizado en entrega",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 6 — Guía de Estudio",
    "categoryName": "Capítulo 6"
  },
  {
    "question": "¿Cuáles son los deberes del agente y de las aseguradoras bajo la Norma de Reemplazo en Florida?",
    "answer": "El agente entrega y firma con el cliente el Aviso de Reemplazo y lista las pólizas existentes. La nueva aseguradora notifica a la existente y guarda archivos 3 años. La aseguradora existente tiene 10 días para enviar un resumen de la póliza actual.",
    "hint": "Aviso firmado; aseguradora actual = 10 días",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 6 — Guía de Estudio",
    "categoryName": "Capítulo 6"
  },
  {
    "question": "¿A qué pólizas NO aplica la Norma de Reemplazo en Florida?",
    "answer": "No aplica a seguros industriales, seguros de crédito, seguros de vida de grupo ni productos variables (estos últimos siguen normas de valores).",
    "hint": "Industriales, crédito, grupo, variables",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 6 — Guía de Estudio",
    "categoryName": "Capítulo 6"
  },
  {
    "question": "¿Qué exige la regla de Pertinencia de Anualidades (Suitability) en Florida?",
    "answer": "Antes de recomendar una anualidad, el agente debe recopilar información financiera, edad, horizonte y objetivos del cliente para asegurarse de que el producto sea adecuado, especialmente para consumidores mayores (65+).",
    "hint": "Evaluar idoneidad financiera, foco en seniors",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 6 — Guía de Estudio",
    "categoryName": "Capítulo 6"
  },
  {
    "question": "¿Cuál es el límite máximo en artículos promocionales permitidos en Florida?",
    "answer": "Hasta $100 en artículos promocionales, educativos o de cortesía, siempre que NO estén condicionados a la compra de una póliza.",
    "hint": "Máximo $100 sin condicionar compra",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 6 — Guía de Estudio",
    "categoryName": "Capítulo 6"
  },
  {
    "question": "¿Por cuánto tiempo deben conservarse los documentos de pertinencia de anualidades en Florida?",
    "answer": "5 años a partir de la transacción de la anualidad.",
    "hint": "5 años",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 6 — Guía de Estudio",
    "categoryName": "Capítulo 6"
  },
  {
    "question": "¿Qué exige la protección de Destinatario Secundario (Secondary Addressee) en Florida?",
    "answer": "Cuando el dueño o asegurado tiene 64 años o más, debe ofrecerse designar a una segunda persona para recibir avisos de cancelación por falta de pago y evitar pérdidas accidentales.",
    "hint": "Edad 64+; aviso a segunda persona",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 6 — Guía de Estudio",
    "categoryName": "Capítulo 6"
  },
  {
    "question": "¿Cuáles son las reglas de publicidad y uso de términos en la Ley de Solicitación?",
    "answer": "Prohíbe presentar una póliza de seguro de vida como 'plan de ahorros' o 'inversión' y prohíbe implicar que el agente es un planificador financiero independiente si solo cobra comisiones por venta.",
    "hint": "No llamar ahorro/inversión a un seguro de vida",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 6 — Guía de Estudio",
    "categoryName": "Capítulo 6"
  },
  {
    "question": "¿Cuál es el propósito del Código de Ética de NAIFA?",
    "answer": "Promover la conducta profesional del agente: poner siempre el interés del cliente primero, presentar hechos con veracidad, mantener competencia profesional y respetar las leyes y a otros colegas.",
    "hint": "Interés del cliente primero y veracidad",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 6 — Guía de Estudio",
    "categoryName": "Capítulo 6"
  },
  {
    "question": "¿Cómo protege la ley de Florida a los consumidores mayores (65+) en la compra de anualidades?",
    "answer": "Exige divulgación clara de cargos por rescate y consecuencias fiscales, prohíbe tácticas de presión, aplica período de mirada gratis ampliado (21 días en anualidades en FL) y exige revisión de pertinencia.",
    "hint": "Divulgación clara, pertinencia y protección senior",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 6 — Guía de Estudio",
    "categoryName": "Capítulo 6"
  },
  {
    "question": "¿Cuál es el plazo del Período de Mirada Gratis (Free Look) en Florida para pólizas de vida?",
    "answer": "14 días para pólizas nuevas de seguro de vida y 30 días cuando se trata de un reemplazo.",
    "hint": "14 días nuevas / 30 días reemplazo",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 6 — Guía de Estudio",
    "categoryName": "Capítulo 6"
  },
  {
    "question": "¿Cuándo debe la aseguradora existente enviar el resumen de la póliza tras recibir un aviso de reemplazo?",
    "answer": "Dentro de los 10 días siguientes a recibir el aviso, para que el dueño pueda comparar ambas pólizas.",
    "hint": "Dentro de 10 días",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 6 — Guía de Estudio",
    "categoryName": "Capítulo 6"
  },
  {
    "question": "¿Cuál es el plazo de conversión en un seguro de vida de grupo en Florida?",
    "answer": "31 días después de terminar la elegibilidad o empleo para convertir a póliza individual sin evidencia de asegurabilidad; durante esos 31 días la cobertura continúa vigente.",
    "hint": "31 días con cobertura vigente",
    "options": null,
    "correctIndex": null,
    "explanation": null,
    "source": "Capítulo 6 — Guía de Estudio",
    "categoryName": "Capítulo 6"
  },
  {
    "question": "¿Cuál de estos productos SÍ está sujeto a la Ley de Solicitación de Seguro de Vida?",
    "answer": "Póliza de vida a término",
    "hint": "Póliza de vida a término",
    "options": [
      "Anualidad",
      "Seguro de grupo",
      "Póliza de vida a término",
      "Vida variable"
    ],
    "correctIndex": 2,
    "explanation": "Aplica a término, vida entera y universal; no a anualidades, grupo ni variables.",
    "source": "Capítulo 6 — Guía de Estudio",
    "categoryName": "Capítulo 6"
  },
  {
    "question": "¿Quién prepara el Resumen de la Póliza?",
    "answer": "La compañía aseguradora",
    "hint": "La compañía aseguradora",
    "options": [
      "El agente",
      "La NAIC",
      "La compañía aseguradora",
      "El cliente"
    ],
    "correctIndex": 2,
    "explanation": "Lo prepara la aseguradora, no el agente.",
    "source": "Capítulo 6 — Guía de Estudio",
    "categoryName": "Capítulo 6"
  },
  {
    "question": "¿Cuándo se entrega el Resumen de la Póliza?",
    "answer": "Junto con la póliza, al momento de la entrega",
    "hint": "Junto con la póliza, al...",
    "options": [
      "Con la solicitud",
      "Junto con la póliza, al momento de la entrega",
      "30 días después",
      "Solo si el cliente lo pide"
    ],
    "correctIndex": 1,
    "explanation": "Viaja con la póliza al momento de la entrega.",
    "source": "Capítulo 6 — Guía de Estudio",
    "categoryName": "Capítulo 6"
  },
  {
    "question": "La Guía del Comprador es:",
    "answer": "Una publicación genérica y educativa",
    "hint": "Una publicación genérica y educativa",
    "options": [
      "Una publicidad de la aseguradora",
      "Un documento personalizado del contrato",
      "Una publicación genérica y educativa",
      "Parte de la solicitud"
    ],
    "correctIndex": 2,
    "explanation": "Es genérica y educativa, preparada por la NAIC.",
    "source": "Capítulo 6 — Guía de Estudio",
    "categoryName": "Capítulo 6"
  },
  {
    "question": "¿Quién es responsable de verificar la veracidad médica de lo que declara el cliente?",
    "answer": "El departamento de suscripción (underwriting)",
    "hint": "El departamento de suscripción (underwriting)",
    "options": [
      "El agente",
      "El departamento de suscripción (underwriting)",
      "El DFS",
      "El beneficiario"
    ],
    "correctIndex": 1,
    "explanation": "Esa función es del underwriting del asegurador.",
    "source": "Capítulo 6 — Guía de Estudio",
    "categoryName": "Capítulo 6"
  },
  {
    "question": "¿Cuál es el valor máximo de un artículo promocional?",
    "answer": "$100",
    "hint": "$100",
    "options": [
      "$25",
      "$50",
      "$100",
      "$250"
    ],
    "correctIndex": 2,
    "explanation": "No pueden superar $100.",
    "source": "Capítulo 6 — Guía de Estudio",
    "categoryName": "Capítulo 6"
  },
  {
    "question": "La ley de pertinencia (Suitability) aplica a:",
    "answer": "Anualidades",
    "hint": "Anualidades",
    "options": [
      "Seguros de término",
      "Anualidades",
      "Seguros de grupo",
      "Seguros de crédito"
    ],
    "correctIndex": 1,
    "explanation": "Suitability in Annuity Transactions (§ 627.4554).",
    "source": "Capítulo 6 — Guía de Estudio",
    "categoryName": "Capítulo 6"
  },
  {
    "question": "En Florida, ¿a partir de qué edad se considera a alguien consumidor de edad avanzada?",
    "answer": "65",
    "hint": "65",
    "options": [
      "60",
      "62",
      "65",
      "70"
    ],
    "correctIndex": 2,
    "explanation": "65 años o más.",
    "source": "Capítulo 6 — Guía de Estudio",
    "categoryName": "Capítulo 6"
  },
  {
    "question": "¿Por cuánto tiempo guarda la aseguradora los archivos de reemplazo?",
    "answer": "3 años",
    "hint": "3 años",
    "options": [
      "1 año",
      "3 años",
      "5 años",
      "10 años"
    ],
    "correctIndex": 1,
    "explanation": "3 años.",
    "source": "Capítulo 6 — Guía de Estudio",
    "categoryName": "Capítulo 6"
  },
  {
    "question": "¿A cuál NO le aplica la ley de reemplazo?",
    "answer": "Seguro de grupo",
    "hint": "Seguro de grupo",
    "options": [
      "Vida entera individual",
      "Universal individual",
      "Seguro de grupo",
      "Término individual"
    ],
    "correctIndex": 2,
    "explanation": "No aplica a industriales, crédito, grupo ni variables.",
    "source": "Capítulo 6 — Guía de Estudio",
    "categoryName": "Capítulo 6"
  },
  {
    "question": "La aseguradora actual recibe aviso de que su póliza será reemplazada. ¿En cuántos días debe enviar el resumen al titular?",
    "answer": "10",
    "hint": "10",
    "options": [
      "10",
      "14",
      "30",
      "60"
    ],
    "correctIndex": 0,
    "explanation": "Dentro de los 10 días.",
    "source": "Capítulo 6 — Guía de Estudio",
    "categoryName": "Capítulo 6"
  },
  {
    "question": "¿Cuánto puede postergar la aseguradora un préstamo de póliza (si no es para pagar prima)?",
    "answer": "6 meses",
    "hint": "6 meses",
    "options": [
      "30 días",
      "3 meses",
      "6 meses",
      "1 año"
    ],
    "correctIndex": 2,
    "explanation": "Hasta 6 meses.",
    "source": "Capítulo 6 — Guía de Estudio",
    "categoryName": "Capítulo 6"
  },
  {
    "question": "En Florida, al divorciarse, la designación del cónyuge como beneficiario:",
    "answer": "Se anula automáticamente, salvo que el asegurado diga por escrito que la mantiene",
    "hint": "Se anula automáticamente, salvo que...",
    "options": [
      "Se mantiene siempre",
      "Se anula automáticamente, salvo que el asegurado diga por escrito que la mantiene",
      "Pasa a los hijos",
      "Requiere orden judicial"
    ],
    "correctIndex": 1,
    "explanation": "Se anula con el divorcio, salvo declaración por escrito.",
    "source": "Capítulo 6 — Guía de Estudio",
    "categoryName": "Capítulo 6"
  },
  {
    "question": "La cláusula de fideicomiso pródigo (derroche) protege el beneficio contra:",
    "answer": "Los acreedores del beneficiario",
    "hint": "Los acreedores del beneficiario",
    "options": [
      "Los impuestos",
      "Los acreedores del beneficiario",
      "Que el beneficiario lo malgaste",
      "La inflación"
    ],
    "correctIndex": 1,
    "explanation": "Protege contra acreedores; no contra el deseo de malgastar.",
    "source": "Capítulo 6 — Guía de Estudio",
    "categoryName": "Capítulo 6"
  },
  {
    "question": "El destinatario secundario:",
    "answer": "Solo recibe copias de avisos importantes",
    "hint": "Solo recibe copias de avisos...",
    "options": [
      "Puede cambiar al beneficiario",
      "Recibe el beneficio si muere el asegurado",
      "Solo recibe copias de avisos importantes",
      "Paga las primas atrasadas"
    ],
    "correctIndex": 2,
    "explanation": "No tiene derechos sobre la póliza, solo recibe avisos.",
    "source": "Capítulo 6 — Guía de Estudio",
    "categoryName": "Capítulo 6"
  },
  {
    "question": "\"Mismo monto de cobertura, póliza a término, menor tiempo, sin más primas\" describe:",
    "answer": "Término extendido",
    "hint": "Término extendido",
    "options": [
      "Seguro saldado reducido",
      "Término extendido",
      "Valor en efectivo",
      "Préstamo automático"
    ],
    "correctIndex": 1,
    "explanation": "Término extendido.",
    "source": "Capítulo 6 — Guía de Estudio",
    "categoryName": "Capítulo 6"
  },
  {
    "question": "¿Cuál es el número de créditos requeridos para ser asegurado completamente para los beneficios por incapacidad de Seguro Social?",
    "answer": "40",
    "hint": "40",
    "options": [
      "40",
      "4",
      "30",
      "10"
    ],
    "correctIndex": 0,
    "explanation": "En el Seguro Social, 40 créditos (10 años de trabajo) hacen al trabajador completamente asegurado, con derecho a todos los beneficios, incluida la incapacidad. Guía Cap. 4.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Si un empleado quiere obtener una cobertura grupal fuera del período de la inscripción abierta, para reducir la selección adversa, el asegurador puede",
    "answer": "Requerir la evidencia de la asegurabilidad.",
    "hint": "Requerir la evidencia de la...",
    "options": [
      "Aumentar los requisitos médicos por miembros existentes.",
      "Requerir la evidencia de la asegurabilidad.",
      "Requerir una prima más alta.",
      "Extender el período abierto de la inscripción."
    ],
    "correctIndex": 1,
    "explanation": "Fuera de la inscripción abierta, el asegurador puede pedir evidencia de asegurabilidad para reducir la selección adversa. Guía Cap. 4.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál de los siguientes describe en una mejor manera cuál es el período de anualidad?",
    "answer": "El período del tiempo durante el cual el dinero que fue acumulado se convierte en pagos del ingreso",
    "hint": "El período del tiempo durante...",
    "options": [
      "El período del tiempo durante el cual el dinero se acumula en una anualidad",
      "El período del tiempo a partir del período de acumulación al período del anualización",
      "El período del tiempo a partir de la fecha eficaz del contrato a la fecha de la terminación",
      "El período del tiempo durante el cual el dinero que fue acumulado se convierte en pagos del ingreso"
    ],
    "correctIndex": 3,
    "explanation": "La anualidad tiene dos períodos: acumulación, cuando el dinero crece, y anualización o liquidación, cuando lo acumulado se convierte en pagos de ingreso. Guía Cap. 2.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Un individuo solicitó una póliza de seguro y pagó la prima inicial. El asegurador emitió un recibo condicional. Cinco días más tarde tuvo que someterse a un examen médico. Si se emite la póliza, ¿cuál sería la fecha de vigencia de la póliza?",
    "answer": "La fecha de examen médico",
    "hint": "La fecha de examen médico",
    "options": [
      "La fecha de solicitud",
      "La fecha de emisión",
      "La fecha de entrega",
      "La fecha de examen médico"
    ],
    "correctIndex": 3,
    "explanation": "Si se pagó la prima con la solicitud y hay recibo condicional, la cobertura empieza en la fecha de la solicitud o del examen médico, lo que ocurra más tarde. Guía Cap. 1.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "La anualidad de jubilación de un par casado les paga $250 por mes. El esposo muere y su esposa continúa recibiendo $125.50 al mes mientras viva. Cuando la esposa muere, los pagos se detienen. ¿Qué opción eligieron?",
    "answer": "Mancomunada y de superviviente",
    "hint": "Mancomunada y de superviviente",
    "options": [
      "Anualidad mancomunada",
      "Vida directa",
      "Anualidad de reembolso de efectivo",
      "Mancomunada y de superviviente"
    ],
    "correctIndex": 3,
    "explanation": "La opción mancomunada y de superviviente cubre a dos personas y sigue pagando mientras viva al menos una. Al morir el primero, el pago puede reducirse, como de $250 a $125.50, y termina al morir el sobreviviente.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Bajo una póliza de vida entera de 20 pagos, para que la póliza pueda pagar el beneficio de muerte a un beneficiario, las primas deben ser pagadas",
    "answer": "Por 20 años o hasta la muerte, lo que ocurra primero.",
    "hint": "Por 20 años o hasta...",
    "options": [
      "Por al menos de 20 años.",
      "Por 20 años o hasta la muerte, lo que ocurra primero.",
      "Hasta que el dueño de la póliza tenga 65 años de edad.",
      "Hasta la edad de 100 del dueño de la póliza, cuando la póliza se madura."
    ],
    "correctIndex": 1,
    "explanation": "En vida entera de pago limitado, como 20 pagos, las primas se pagan durante ese plazo o hasta la muerte, lo que ocurra primero, y la cobertura sigue hasta los 100 años. Guía Cap. 2.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál de las siguientes partes de la póliza contiene la promesa de la compañía de pagar?",
    "answer": "Cláusula de aseguramiento",
    "hint": "Cláusula de aseguramiento",
    "options": [
      "Cláusula de aseguramiento",
      "Modo de prima",
      "Cláusula de contrato entero",
      "Derechos del dueño"
    ],
    "correctIndex": 0,
    "explanation": "La cláusula de aseguramiento es la promesa escrita de la aseguradora de pagar el beneficio por muerte. Guía Cap. 3.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Bajo una anualidad de vida directa, si el censualista muere antes de que la cantidad principal se pague hacia fuera, el beneficiario recibirá",
    "answer": "Nada; los pagos cesarán.",
    "hint": "Nada; los pagos cesarán.",
    "options": [
      "Nada; los pagos cesarán.",
      "El beneficio mínimo garantizado.",
      "El resto del principal.",
      "La cantidad pagó en la anualidad."
    ],
    "correctIndex": 0,
    "explanation": "En la anualidad de vida directa o pura, los pagos terminan al morir el censualista; el beneficiario no recibe el resto del principal. Guía Cap. 2.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Cuando el asegurado falleció, el beneficiario primario descubre que el asegurado eligió la opción de liquidación del interés solamente. ¿Qué significa esto?",
    "answer": "El beneficiario recibirá solamente los pagos del interés ganado por el beneficio de muerte.",
    "hint": "El beneficiario recibirá solamente los...",
    "options": [
      "El beneficiario recibirá la suma global, más interés.",
      "El beneficiario recibirá solamente los pagos del interés ganado por el beneficio de muerte.",
      "El beneficiario debe pagar interés al asegurador.",
      "El beneficiario primario recibirá el beneficio de muerte y los beneficiarios secundarios compartirán los pagos de interés."
    ],
    "correctIndex": 1,
    "explanation": "Con la opción de interés solamente, la aseguradora retiene el capital y paga al beneficiario solo los intereses. Guía Cap. 3.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Usar una designación de clase para los beneficiarios significa",
    "answer": "Nombrar los beneficiarios como un grupo.",
    "hint": "Nombrar los beneficiarios como un...",
    "options": [
      "Nombrar cada beneficiario por el nombre.",
      "Nombrar los bienes como el beneficiario.",
      "No tener beneficiarios designados.",
      "Nombrar los beneficiarios como un grupo."
    ],
    "correctIndex": 3,
    "explanation": "Una designación por clase nombra un grupo genérico, como “mis hijos”, en lugar de personas con nombre y apellido. Guía Cap. 3.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "El titular de una anualidad, que también es el pensionado, ha acumulado $100,000 en su anualidad de jubilación y ahora desea elegir la opción de pago que le proporcione la mayor cantidad mensual durante toda su vida. ¿Cuál de las siguientes opciones es la más adecuada para este pensionado?",
    "answer": "Vida directa",
    "hint": "Vida directa",
    "options": [
      "Ingreso vitalicio con período cierto",
      "Conjunta/sobreviviente",
      "Reembolso de pagos",
      "Vida directa"
    ],
    "correctIndex": 3,
    "explanation": "La anualidad de vida directa, o pura, paga el ingreso mensual más alto porque no garantiza pagos después de la muerte del censualista. Las opciones con período cierto, sobreviviente o reembolso reducen el pago mensual a cambio de esa garantía.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Ya que una póliza de seguro es un contrato entre un asegurador y un asegurado, debe cumplir con las leyes estatales que gobiernan los contratos que requieren todos los siguientes elementos EXCEPTO",
    "answer": "Condiciones.",
    "hint": "Condiciones.",
    "options": [
      "Propósito legal.",
      "Condiciones.",
      "Oferta y aceptación.",
      "Partes competentes."
    ],
    "correctIndex": 1,
    "explanation": "Los cuatro elementos de un contrato legal son oferta y aceptación, consideración, partes competentes y propósito legal. Las condiciones son un aspecto del contrato de seguro, no uno de esos cuatro elementos.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Por cuánto tiempo una compañía de seguros puede diferir una petición de préstamo de póliza?",
    "answer": "6 meses",
    "hint": "6 meses",
    "options": [
      "1 año",
      "60 días",
      "6 meses",
      "30 días"
    ],
    "correctIndex": 2,
    "explanation": "En Florida la aseguradora puede diferir el pago de un préstamo de póliza hasta 6 meses, salvo que el préstamo sea para pagar una prima pendiente. El interés máximo del préstamo es 10%.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "De acuerdo con la provisión de contrato entero, una póliza debe contener",
    "answer": "Una copia de la aplicación original para seguro.",
    "hint": "Una copia de la aplicación...",
    "options": [
      "Una página de declaración con el resumen de los asegurados.",
      "Una lista de los aseguradores anteriores del asegurado para las provisiones de indisputabilidad.",
      "La guía para seguros de vida del comprador.",
      "Una copia de la aplicación original para seguro."
    ],
    "correctIndex": 3,
    "explanation": "La disposición de contrato completo exige que la póliza incluya una copia de la solicitud original. Así el contrato queda formado por la póliza, la solicitud y los anexos, sin acuerdos externos.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Qué significa el término \"liquidez\" en una póliza de seguro de vida?",
    "answer": "Los valores de efectivo se pueden pedir prestados en cualquier momento.",
    "hint": "Los valores de efectivo se...",
    "options": [
      "El asegurado está recibiendo pagos cada mes en el retiro.",
      "El dueño de la póliza recibe cheques del dividendo cada año.",
      "El beneficio de muerte substituye los activos que habrían acumulado si el asegurado no había muerto.",
      "Los valores de efectivo se pueden pedir prestados en cualquier momento."
    ],
    "correctIndex": 3,
    "explanation": "La liquidez de una póliza de vida permanente significa que el dueño puede usar el valor en efectivo, por ejemplo mediante un préstamo, cuando lo necesite. Ese valor pertenece al dueño aunque la póliza caduque o se entregue.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Qué es verdad acerca del anexo de término de cónyuge?",
    "answer": "Es normalmente el seguro de término nivelado.",
    "hint": "Es normalmente el seguro de...",
    "options": [
      "La cobertura se permite hasta la edad de 75.",
      "Es el seguro de término disminuyendo.",
      "La cobertura se permite para un tiempo limitado.",
      "Es normalmente el seguro de término nivelado."
    ],
    "correctIndex": 3,
    "explanation": "El anexo de término de cónyuge añade cobertura temporal sobre la vida del cónyuge y, por lo general, se emite como seguro de término nivelado. No reduce el beneficio por muerte de la póliza base.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál de los siguientes describiría un documento jurídico que dictaría quién pueden comprar la parte de un socio difunto de un negocio y para qué cantidad?",
    "answer": "Un acuerdo de compra y venta",
    "hint": "Un acuerdo de compra y...",
    "options": [
      "Un acuerdo de dólar dividido",
      "Un acuerdo de ganancias y pérdidas",
      "Un acuerdo de persona clave",
      "Un acuerdo de compra y venta"
    ],
    "correctIndex": 3,
    "explanation": "Un acuerdo de compra y venta establece quién puede comprar la participación de un socio fallecido y por qué cantidad. Suele financiarse con una póliza de seguro de vida sobre cada socio.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál de los siguientes es verdad concerniente a una cláusula adicional de niños añadida a una póliza de seguro de vida permanente de un asegurado?",
    "answer": "Es la cobertura de término que es convertible a seguro permanente al cumplir el niño la máxima edad de cobertura o antes.",
    "hint": "Es la cobertura de término...",
    "options": [
      "Es seguro permanente.",
      "La póliza cubre solo a los hijos naturales del asegurado.",
      "Es la cobertura de término que es convertible a seguro permanente al cumplir el niño la máxima edad de cobertura o antes.",
      "Cada niño cubierto debe presentar prueba de asegurabilidad."
    ],
    "correctIndex": 2,
    "explanation": "El anexo de niños es cobertura de término sobre los hijos y suele poder convertirse en seguro permanente al llegar a la edad máxima de cobertura, sin una nueva prueba de asegurabilidad por cada niño. No es seguro permanente desde el inicio.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Un asegurado indica erróneamente su edad en el momento en que se realiza la solicitud de seguro de vida. Esta mala-declaración puede resultar en:",
    "answer": "Un ajuste de la cantidad de beneficio de muerte.",
    "hint": "Un ajuste de la cantidad...",
    "options": [
      "Ningún cambio en la póliza.",
      "Un ajuste de la cantidad de beneficio de muerte.",
      "Rescisión de la póliza.",
      "Caducidad automática de póliza."
    ],
    "correctIndex": 1,
    "explanation": "Si el asegurado declara mal su edad, la póliza no se cancela. La aseguradora ajusta el beneficio por muerte a lo que las primas pagadas habrían comprado con la edad correcta.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "El dueño de la póliza quiere asegurarse de que después de su muerte, el seguro de vida pagará una porción de los ingresos anuales a su esposa, pero que el principal se pagará a sus hijos cuando llegan a una cierta edad. ¿Qué opción de liquidación debería escoger?",
    "answer": "Opción de solo interés",
    "hint": "Opción de solo interés",
    "options": [
      "Opción de cantidad fija",
      "Mancomunado y de superviviente",
      "Ingreso de vida con período cierto",
      "Opción de solo interés"
    ],
    "correctIndex": 3,
    "explanation": "Con la opción de solo interés, la aseguradora retiene el capital y paga a la esposa únicamente los intereses. El principal puede entregarse después a los hijos cuando alcancen la edad prevista.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "El asegurado es también el dueño de la póliza de seguro de vida entera. ¿Qué edad debe cumplir el asegurado para poder recibir el valor suscrito de la póliza?",
    "answer": "100",
    "hint": "100",
    "options": [
      "100",
      "90",
      "70 1/2",
      "65"
    ],
    "correctIndex": 0,
    "explanation": "La vida entera madura a los 100 años: en esa edad el valor en efectivo iguala el valor suscrito y el dueño puede recibirlo. Por eso se dice que la cobertura permanente llega hasta los 100 años.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "El dueño de la póliza paga anualmente por el seguro de vida. Hasta ahora ha recibido un cheque no tributable de dividendos cada año. Ha decidido que preferiría usar sus dividendos para ayudarle a pagar su próxima prima. ¿Qué opción le permitiría hacer esto?",
    "answer": "Opción de pago de prima",
    "hint": "Opción de pago de prima",
    "options": [
      "Acumulación de interés",
      "Adición pagada",
      "Dividendo en efectivo",
      "Opción de pago de prima"
    ],
    "correctIndex": 3,
    "explanation": "La opción de pago o reducción de prima usa el dividendo para cubrir parte de la prima siguiente. El dividendo en efectivo se cobra aparte; la acumulación y la adición pagada no reducen la prima de inmediato.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Si un plan de jubilación o anualidad está \"calificado,\" quiere decir que",
    "answer": "Es aprobado por el IRS.",
    "hint": "Es aprobado por el IRS.",
    "options": [
      "Es aprobado por el IRS.",
      "No es cancelable.",
      "Tiene una sanción por retiro anticipado.",
      "Acepta contribuciones después de impuestos."
    ],
    "correctIndex": 0,
    "explanation": "Un plan calificado es el que reconoce el IRS y regula ERISA: las aportaciones pueden ser deducibles, el dinero crece con impuestos diferidos y los retiros tributan. Un plan no calificado no tiene esas ventajas fiscales plenas.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "La Ley Gramm-Leach-Bliley se promulgó para",
    "answer": "Proteger la información de antecedente crediticio archivado con una institución financiera.",
    "hint": "Proteger la información de antecedente...",
    "options": [
      "Permitirles a las compañías de seguro a tener acceso a la información médica por cuestiones de suscripción.",
      "Definir el seguro como un comercio interestatal.",
      "Proteger la información de antecedente crediticio archivado con una institución financiera.",
      "Permitirles a los clientes a tener acceso a informes de antecedente crediticio y privado."
    ],
    "correctIndex": 2,
    "explanation": "La Ley Gramm-Leach-Bliley protege la privacidad de la información financiera personal del consumidor, incluida la que una institución financiera conserva. No es la ley que cubre aseguradoras insolventes; eso corresponde a FLAHIGA.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál de los siguientes productos proporciona ingresos por un período específico de años o de por vida, y protege a una persona contra la pérdida de su dinero?",
    "answer": "Una anualidad",
    "hint": "Una anualidad",
    "options": [
      "Una anualidad",
      "Una póliza del grupo",
      "Una póliza de superviviente",
      "Una póliza de vida universal"
    ],
    "correctIndex": 0,
    "explanation": "La anualidad es el contrato que convierte el dinero en ingresos por un plazo o de por vida y protege contra el riesgo de sobrevivir a los propios ahorros. El seguro de vida, en cambio, protege sobre todo contra la muerte prematura.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Si una anualidad inmediata comprada con la cantidad suscrito a la muerte o con el valor de efectivo a la entrega, esto sería considerado un/una",
    "answer": "Opción de liquidación.",
    "hint": "Opción de liquidación.",
    "options": [
      "Opción de no caducidad.",
      "Intercambio no tributable.",
      "Transferencia.",
      "Opción de liquidación."
    ],
    "correctIndex": 3,
    "explanation": "Usar el beneficio por muerte o el valor de rescate para comprar una anualidad inmediata es una forma de liquidar el producto de la póliza. Por eso se considera una opción de liquidación, no de no caducidad.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Si a un propuesto asegurado se le otorga un recibo condicional y muere antes de que se emita la póliza, la compañía",
    "answer": "Pagará los beneficios de la póliza solamente si se emite la póliza con los datos disponibles.",
    "hint": "Pagará los beneficios de la...",
    "options": [
      "Pagará los beneficios de la póliza solamente si se emite la póliza con los datos disponibles.",
      "No pagará los beneficios de la póliza bajo ninguna circunstancia.",
      "Automáticamente pagará los beneficios de la póliza.",
      "Pagará los beneficios de la póliza con un límite ya establecido."
    ],
    "correctIndex": 0,
    "explanation": "El recibo condicional da cobertura temporal si se pagó la prima con la solicitud. Si el solicitante muere antes de la emisión, la compañía paga solo si, con la información disponible, el riesgo habría calificado para la póliza.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuándo una mala declaración en la solicitud de seguro se considera fraude?",
    "answer": "Si es intencional y material",
    "hint": "Si es intencional y material",
    "options": [
      "Cualquier mala declaración se considera fraude.",
      "Si es intencional y material",
      "Nunca: las declaraciones por el solicitante son sólo representaciones.",
      "Cuando la solicitud está incompleta"
    ],
    "correctIndex": 1,
    "explanation": "Una mala declaración se considera fraude cuando es intencional y material, es decir, cuando se hace a sabiendas y habría cambiado la decisión de la aseguradora. Un error involuntario no es fraude, aunque pueda ser una mala declaración material.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál de las siguientes afirmaciones es verdaderaera con respecto a una póliza de vida entera?",
    "answer": "El dueño de la póliza tiene derecho a préstamos de la póliza.",
    "hint": "El dueño de la póliza...",
    "options": [
      "Los valores en efectivo no están garantizados.",
      "La prima de la póliza se basa en la edad alcanzada.",
      "El dueño de la póliza tiene derecho a préstamos de la póliza.",
      "El beneficio por muerte puede aumentar o disminuir durante el período de la póliza."
    ],
    "correctIndex": 2,
    "explanation": "En la vida entera el dueño puede pedir préstamos usando el valor en efectivo como garantía. El monto nominal, la prima y el valor en efectivo están garantizados, y el beneficio por muerte no sube ni baja durante la póliza.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Una pareja casada tiene una póliza permanente que cubre la vida de ambos y paga el beneficio por muerte al fallecer el primer asegurado. ¿Qué tipo de póliza tienen?",
    "answer": "Vida mancomunada",
    "hint": "Vida mancomunada",
    "options": [
      "Ingreso familiar",
      "Vida mancomunada",
      "Vida de último sobreviviente",
      "Segundo en morir"
    ],
    "correctIndex": 1,
    "explanation": "La vida mancomunada, o conjunta, cubre dos vidas y paga el beneficio al fallecer el primero de los asegurados. La de último sobreviviente, o segundo en morir, paga cuando fallece el último.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál de los productos siguientes requiere una licencia de valores?",
    "answer": "Anualidad variable",
    "hint": "Anualidad variable",
    "options": [
      "Anualidad fija",
      "Anualidad de equidad indexada",
      "Anualidad variable",
      "Anualidad diferida"
    ],
    "correctIndex": 2,
    "explanation": "La anualidad variable invierte en una cuenta separada y el dueño asume el riesgo, por eso exige licencia de seguros y licencia de valores. La fija y la indexada no requieren licencia de valores.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "En una IRA tradicional, ¿los retiros antes de qué edad mínima se consideran anticipados y están sujetos a una penalización?",
    "answer": "59 1/2",
    "hint": "59 1/2",
    "options": [
      "71 1/2",
      "73",
      "59 1/2",
      "55"
    ],
    "correctIndex": 2,
    "explanation": "En una IRA tradicional, retirar antes de los 59 1/2 años se considera distribución anticipada: tributa como ingreso ordinario y, salvo excepciones, tiene una penalidad del 10%.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Todos los siguientes son los deberes y responsabilidades de los productores en el momento de la solicitud EXCEPTO",
    "answer": "Cambiar las declaraciones incorrectas escribiendo sus iniciales al lado de las correcciones.",
    "hint": "Cambiar las declaraciones incorrectas escribiendo...",
    "options": [
      "Probar si el solicitante está ocultando información.",
      "Cambiar las declaraciones incorrectas escribiendo sus iniciales al lado de las correcciones.",
      "Explicar la naturaleza de cualquier recibo entregado al solicitante.",
      "Cotejar para asegurarse que todas las preguntas han sido contestadas."
    ],
    "correctIndex": 1,
    "explanation": "El productor debe revisar que la solicitud esté completa, explicar cualquier recibo y no alterar las respuestas. Si hay un error, no lo corrige con sus iniciales: se tacha, se corrige y el cliente pone las suyas.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál de las siguientes es una anualidad a corto plazo que limita los montos pagados a un período fijo especificado hasta que se liquide un monto fijo especificado?",
    "answer": "Anualidad cierta",
    "hint": "Anualidad cierta",
    "options": [
      "Vida de reembolso",
      "Anualidad cierta",
      "Anualidad variable",
      "Anualidad fija"
    ],
    "correctIndex": 1,
    "explanation": "En la anualidad cierta, si el censualista muere, el beneficiario recibe lo que falte del período acordado. Guía Cap. 2.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "A un asegurado le será permitido el reactivar su póliza de seguro de vida caducada si se toma una acción en un cierto período de tiempo, y si proporciona prueba de asegurabilidad. Esto se puede hacer bajo la/el:",
    "answer": "Disposición de reinstalación.",
    "hint": "Disposición de reinstalación.",
    "options": [
      "Período de gracia.",
      "Cláusula indisputable.",
      "Disposición de reinstalación.",
      "Disposición de omisión de prima."
    ],
    "correctIndex": 2,
    "explanation": "La disposición de reinstalación permite reactivar una póliza caducada si se actúa dentro del plazo, se pagan las primas vencidas con intereses y se presenta prueba de asegurabilidad. En Florida ese plazo es de 2 años.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Las declaraciones falsas sobre la solicitud hechas involuntariamente por los asegurados que, si se descubren, alterarían la decisión de suscripción de la compañía de seguros, se denominan",
    "answer": "Mala declaraciones materiales.",
    "hint": "Mala declaraciones materiales.",
    "options": [
      "Garantías.",
      "Mala declaraciones materiales.",
      "Declaraciones fraudulentas.",
      "Errores comunes."
    ],
    "correctIndex": 1,
    "explanation": "Una mala declaración material es una declaración falsa que, de conocerse, habría cambiado la decisión de suscripción, aunque se haya hecho sin intención. Si además es intencional, puede constituir fraude.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Cuando un empleado termina la cobertura bajo la póliza de seguro grupal, la cobertura continúa en vigor",
    "answer": "Por 31 días.",
    "hint": "Por 31 días.",
    "options": [
      "Por 60 días.",
      "Hasta que el empleado pueda obtener cobertura bajo un nuevo plan grupal.",
      "Por 31 días.",
      "Hasta que el empleado notifique al proveedor de seguros grupales que se emite la póliza de conversión de cobertura."
    ],
    "correctIndex": 2,
    "explanation": "Cuando termina la cobertura de grupo, el empleado dispone de 31 días para convertirla en una póliza individual sin prueba de asegurabilidad. Durante ese plazo de conversión la cobertura continúa.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál es una definición de un contrato unilateral?",
    "answer": "Solamente un participante hace una promesa ejecutoria.",
    "hint": "Solamente un participante hace una...",
    "options": [
      "Un autor: la compañía escribió el contrato; el asegurado debe aceptarlo como escrita.",
      "Solamente un participante hace una promesa ejecutoria.",
      "Dos o más participantes entran un contrato que entienden que puede haber un intercambio desigual del valor.",
      "Si un partido hace una condición, el otro partido puede presentar una contraoferta."
    ],
    "correctIndex": 1,
    "explanation": "Un contrato unilateral es aquel en el que solo una parte hace una promesa legalmente exigible. En el seguro, solo la aseguradora está obligada a pagar si se cumplen las condiciones; el asegurado puede dejar de pagar.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Todas las declaraciones siguientes son verdades con respecto a los pagos de la anualidad de período fijo EXCEPTO",
    "answer": "Es una opción de la contingencia de la vida.",
    "hint": "Es una opción de la...",
    "options": [
      "Los pagos no están garantizados para la vida.",
      "Pagará el beneficio solamente por un período de tiempo señalado.",
      "El asegurador determina la cantidad para cada pago.",
      "Es una opción de la contingencia de la vida."
    ],
    "correctIndex": 3,
    "explanation": "El período fijo paga durante un plazo señalado y no es una opción de contingencia de vida: no garantiza pagos de por vida. El asegurador calcula la cantidad de cada pago según el capital y el plazo elegido.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Todas las siguientes son características de seguro de vida grupal EXCEPTO",
    "answer": "Las primas se determinan por la edad, sexo, ocupación de cada poseedor de certificado individual.",
    "hint": "Las primas se determinan por...",
    "options": [
      "Las primas se determinan por la edad, sexo, ocupación de cada poseedor de certificado individual.",
      "Los poseedores de certificados pueden convertirse a una póliza individual sin evidencia de asegurabilidad.",
      "Los individuos cubiertos bajo la póliza reciben un certificado de seguro.",
      "La cantidad de cubierta se determina de acuerdo a las reglas no discriminatorias."
    ],
    "correctIndex": 0,
    "explanation": "En el seguro de grupo la prima se calcula con la edad promedio del grupo y la proporción de hombres y mujeres, no con la edad, el sexo y la ocupación de cada certificado. Cada participante recibe un certificado, no una póliza individual.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Todos los siguientes son verdaderos con respecto a la Ley Federal de Informes Justos de Crédito EXCEPTO",
    "answer": "Los informes pueden ser enviados a cualquiera persona que lo solicite.",
    "hint": "Los informes pueden ser enviados...",
    "options": [
      "El cliente debe ser notificado si una acción adversa se toma como resultado de un informe.",
      "Los informes pueden ser enviados a cualquiera persona que lo solicite.",
      "Se aplica a los informes de crédito ordenados en relación con el seguro, la banca y el empleo.",
      "Los aseguradores no están obligados a dar a los clientes una copia del informe."
    ],
    "correctIndex": 1,
    "explanation": "La FCRA limita quién puede recibir un informe del consumidor; no se envía a cualquiera que lo pida. El consumidor debe ser notificado si hay una acción adversa y la ley aplica a informes usados para seguro, crédito y empleo.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "En la formación de un contrato de seguro, ¿cuándo ocurre una aceptación generalmente?",
    "answer": "Cuando un suscriptor del asegurador aprueba la cobertura",
    "hint": "Cuando un suscriptor del asegurador...",
    "options": [
      "Cuando el asegurado recibe la póliza",
      "Cuando el asegurador acepta una solicitud",
      "Cuando un suscriptor del asegurador aprueba la cobertura",
      "Cuando el asegurador recibe una solicitud"
    ],
    "correctIndex": 2,
    "explanation": "En el seguro, la oferta es la solicitud y la aceptación ocurre cuando el suscriptor de la aseguradora aprueba la cobertura. Recibir la solicitud o entregar la póliza no es, por sí solo, la aceptación.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Si una póliza de seguro de vida tiene una designación de beneficiario irrevocable,",
    "answer": "El beneficiario solo se puede cambiar con el permiso por escrito de beneficiario.",
    "hint": "El beneficiario solo se puede...",
    "options": [
      "El beneficiario no se puede cambiar por lo menos en dos años.",
      "El beneficiario solo se puede cambiar con el permiso por escrito de beneficiario.",
      "El dueño siempre puede cambiar al beneficiario a su libre voluntad.",
      "El beneficiario no se puede cambiar."
    ],
    "correctIndex": 1,
    "explanation": "Un beneficiario irrevocable solo se puede cambiar con su permiso escrito. Guía Cap. 3.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Según la Ley de Informes Imparciales de Crédito, todas las declaraciones siguientes son verdades EXCEPTO",
    "answer": "Si declinan a un aspirante para una póliza de seguro, no tiene ninguna derecha de saber cuál estaba en el informe.",
    "hint": "Si declinan a un aspirante...",
    "options": [
      "Si declinan a un aspirante para una póliza de seguro, no tiene ninguna derecha de saber cuál estaba en el informe.",
      "Se asegura de que las agencias de divulgación de consumidor sean justas en su tratamiento de consumidores.",
      "Protege a consumidores contra la circulación de la información inexacta.",
      "Los informes investigadores del consumidor se pueden utilizar para obtener la información sobre el carácter y reputación del aspirante."
    ],
    "correctIndex": 0,
    "explanation": "Si niegan una póliza por un informe del consumidor, el solicitante tiene derecho a conocer la fuente del informe. La FCRA exige trato justo y protege contra información inexacta; los informes investigativos pueden cubrir carácter y reputación.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál de las siguientes opciones describe mejor el Buró de Información Médica (\"MIB\" por sus siglas en inglés)?",
    "answer": "Es una organización sin fines de lucro que mantiene la información de asegurabilidad de los solicitantes para el seguro de vida y salud.",
    "hint": "Es una organización sin fines...",
    "options": [
      "Es una organización de los miembros que les protege a los asegurados contra las aseguradoras insolventes.",
      "Es una organización para la calificación de seguro de salud.",
      "Es una agencia gubernamental que reúne información médica de los asegurados de las compañías de seguros.",
      "Es una organización sin fines de lucro que mantiene la información de asegurabilidad de los solicitantes para el seguro de vida y salud."
    ],
    "correctIndex": 3,
    "explanation": "El MIB es una organización sin fines de lucro que mantiene información de asegurabilidad de solicitantes de seguro de vida y salud, para ayudar a detectar omisiones. No es una agencia del gobierno ni el fondo de garantía.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál de los siguientes ayudaría a evitar que una póliza de vida universal caduque?",
    "answer": "Prima objetiva",
    "hint": "Prima objetiva",
    "options": [
      "Prima ajustable",
      "Acumulación del seguro",
      "Cantidad suscrita",
      "Prima objetiva"
    ],
    "correctIndex": 3,
    "explanation": "En la vida universal, la prima objetiva es la prima recomendada para mantener la póliza vigente. Si el valor en efectivo no alcanza para cubrir el costo del seguro, la póliza puede caducar.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Si una compañía de seguros desea ordenar un reporte del consumidor para asistir en el proceso de aseguramiento, y si se ha proporcionado una notificación de prácticas de información de seguro, el reporte puede contener toda la siguiente información EXCEPTO",
    "answer": "La genealogía del aspirante.",
    "hint": "La genealogía del aspirante.",
    "options": [
      "El historial de crédito del aspirante.",
      "Los seguros anteriores del aspirante.",
      "La genealogía del aspirante.",
      "Los hábitos del aspirante."
    ],
    "correctIndex": 2,
    "explanation": "Un informe del consumidor puede incluir crédito, seguros anteriores, hábitos y carácter. La genealogía del solicitante no forma parte de esa información de suscripción.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál de las siguientes determina el valor en efectivo de una póliza de vida variable?",
    "answer": "El rendimiento de la cartera de la póliza",
    "hint": "El rendimiento de la cartera...",
    "options": [
      "Las garantías de la póliza",
      "El modo de prima",
      "La cuenta general del asegurador",
      "El rendimiento de la cartera de la póliza"
    ],
    "correctIndex": 3,
    "explanation": "En la vida variable el valor en efectivo depende del rendimiento de la cartera en la cuenta separada. No está garantizado por la cuenta general ni por el modo de prima.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Para productos variables, los activos subyacentes deben mantenerse en",
    "answer": "Una cuenta por separado.",
    "hint": "Una cuenta por separado.",
    "options": [
      "Una cuenta por separado.",
      "Una cuenta general.",
      "Una cuenta de mercado monetario",
      "Una cuenta de ingresos."
    ],
    "correctIndex": 0,
    "explanation": "Los productos variables deben mantener sus activos en una cuenta separada, independiente de la cuenta general. El dueño asume el riesgo de inversión y se requiere licencia de valores.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál de los siguientes mejor describe el seguro de término anual renovable?",
    "answer": "Es un seguro de término nivelado.",
    "hint": "Es un seguro de término...",
    "options": [
      "Proporciona el beneficio de muerte que aumenta anualmente.",
      "Ni la prima ni el beneficio de muerte es afectado por la edad del asegurado.",
      "Es un seguro de término nivelado.",
      "Requiere la prueba de la asegurabilidad en cada renovación."
    ],
    "correctIndex": 2,
    "explanation": "El término anual renovable es un término nivelado que se renueva cada año sin prueba de asegurabilidad, pero la prima sube con la edad alcanzada. El beneficio por muerte no aumenta cada año.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "El seguro de vida entera variable se basa en ¿qué tipo de prima?",
    "answer": "Fija nivelada",
    "hint": "Fija nivelada",
    "options": [
      "Flexible",
      "Graduada",
      "Creciente",
      "Fija nivelada"
    ],
    "correctIndex": 3,
    "explanation": "La vida entera variable conserva la prima fija y nivelada de la vida entera. Lo variable es el valor en efectivo y el posible aumento del beneficio, no la forma de pagar la prima.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "A fin de que un grupo de deudores pueda calificar para un seguro de vida grupal, ¿cuál debería ser el número mínimo de participantes que se unan al plan todos los años?",
    "answer": "100",
    "hint": "100",
    "options": [
      "25",
      "10",
      "100",
      "50"
    ],
    "correctIndex": 2,
    "explanation": "En Florida, un grupo de deudores puede asegurarse solo si recibe al menos 100 nuevos participantes al año, o se espera razonablemente que los reciba en el primer año de la póliza.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál de los términos siguientes describe un acto de hacer de declaraciones falsas sobre la condición financiera de cualquier asegurador y que se calculan para dañar a cualquier persona contratada al negocio del seguro?",
    "answer": "Difamación",
    "hint": "Difamación",
    "options": [
      "Conmutación",
      "Socavación",
      "Difamación",
      "Calumnia"
    ],
    "correctIndex": 2,
    "explanation": "Hacer declaraciones maliciosamente críticas sobre otra aseguradora es difamación. Guía Cap. 5 Parte 2.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál de los siguientes debe obtener un asegurador para poder tramitar seguro dentro de un estado en particular?",
    "answer": "Certificado de autoridad",
    "hint": "Certificado de autoridad",
    "options": [
      "Licencia de asegurador",
      "Certificado de autoridad",
      "Certificado de productor",
      "Licencia de entidad de negocios"
    ],
    "correctIndex": 1,
    "explanation": "Para tramitar seguros en un estado, la aseguradora necesita un certificado de autoridad. En Florida lo emite la Oficina de Regulación de Seguros; sin él, la compañía no está autorizada.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál de los siguientes es un ejemplo de deber fiduciario de un productor?",
    "answer": "La confianza que un cliente deposita en el productor en lo que respecta al manejo de las primas",
    "hint": "La confianza que un cliente...",
    "options": [
      "La obligación de decir la verdad a lo mejor de su conocimiento",
      "Una obligación de declarar todos los hechos conocidos sobre la póliza que el productor está vendiendo",
      "La confianza que un cliente deposita en el productor en lo que respecta al manejo de las primas",
      "El deber de basar todas las transacciones en el principio de la Buena Fe"
    ],
    "correctIndex": 2,
    "explanation": "El deber fiduciario nace de la confianza: el productor recibe las primas como fondos en fideicomiso y debe entregarlas a la aseguradora. Mezclarlas con dinero personal viola esa responsabilidad.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Todos los siguientes son ejemplos de descuento por un agente EXCEPTO",
    "answer": "Ofrecerle a un posible asegurado un descuento por una póliza múltiple.",
    "hint": "Ofrecerle a un posible asegurado...",
    "options": [
      "Cualquier incentivo para comprar lo que no está especificado en la póliza.",
      "Darle a posible asegurados tarjetas de regalos de $100 a cambio de la compra de una póliza.",
      "Ofrecerle a un posible asegurado un descuento por una póliza múltiple.",
      "Devolver parte de la prima al asegurado como agradecimiento por la compra del seguro."
    ],
    "correctIndex": 2,
    "explanation": "El descuento, o rebating, es dar un incentivo que no está especificado en la póliza, como devolver parte de la prima o regalar tarjetas a cambio de la compra. Un descuento por póliza múltiple previsto en la tarifa no es rebating.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Si una aseguradora menciona la Asociación de Garantía de Vida y Salud en una publicidad se considera como algo",
    "answer": "Prohibido.",
    "hint": "Prohibido.",
    "options": [
      "Permitido, siempre y cuando la aseguradora le pague a la asociación la tarifa publicitaria.",
      "Mandatorio.",
      "Prohibido.",
      "Que se promueve."
    ],
    "correctIndex": 2,
    "explanation": "Ninguna aseguradora puede usar la Asociación de Garantía, en Florida la FLAHIGA, como argumento de venta o publicidad. Mencionarlo en un anuncio está prohibido.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "En las pólizas de vida emitidas en este estado, se les permite a las aseguradoras cobrar intereses durante el período de gracia de la póliza por el número de días transcurridos antes del pago de la prima. ¿Cuál es la tasa de interés anual máxima?",
    "answer": "8%",
    "hint": "8%",
    "options": [
      "10%",
      "15%",
      "8%",
      "6%"
    ],
    "correctIndex": 2,
    "explanation": "En Florida el período de gracia es de 30 días y la compañía puede cobrar mora de hasta 8% anual por los días transcurridos antes del pago. El 10% es el máximo del préstamo de póliza, no de la mora.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál de los siguientes es un otro término para un asegurador autorizado?",
    "answer": "Admitido",
    "hint": "Admitido",
    "options": [
      "Certificado",
      "Admitido",
      "Licenciado",
      "Legal"
    ],
    "correctIndex": 1,
    "explanation": "Un asegurador autorizado también se llama admitido: tiene certificado de autoridad y puede vender legalmente en el estado. No autorizado, no aprobado o no admitido significa que no tiene ese certificado.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Qué declaración NO es verdadera en lo que al resumen de la póliza se refiere?",
    "answer": "Debe ser combinada con una presentación de venta.",
    "hint": "Debe ser combinada con una...",
    "options": [
      "Debe incluir el nombre genérico de la póliza básica y de cada cláusula adicional.",
      "Debe incluir la fecha en la que se prepara el resumen de la póliza.",
      "Debe ser combinada con una presentación de venta.",
      "Generalmente se la entrega a los solicitantes antes de que acepten la prima inicial."
    ],
    "correctIndex": 2,
    "explanation": "El resumen de la póliza incluye el nombre genérico de la póliza y de cada anexo, y la fecha en que se prepara. No debe combinarse con una presentación de venta; es un documento aparte de la Guía del Comprador.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Un cliente con un contrato de seguro de vida existente está considerando cambiarlo por un contrato nuevo. ¿Qué regulación de seguros de Florida debería consultar el agente de seguros de dicho cliente?",
    "answer": "La Ley de Reemplazo de Florida",
    "hint": "La Ley de Reemplazo de...",
    "options": [
      "La Ley de Solicitud de Seguros de Vida de Florida",
      "La Ley de Reemplazo de Florida",
      "La Asociación de Garantía de Seguros de Vida de Florida",
      "El Código de Ética de la Asociación de Seguros"
    ],
    "correctIndex": 1,
    "explanation": "Si el cliente va a cambiar una póliza existente por otra, aplica la Ley de Reemplazo de Florida. Esa norma exige avisos y comparaciones para proteger al dueño antes del cambio.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál debería ser la edad mínima de un consumidor para que el reglamento para las recomendaciones de anualidad puedan ser aplicadas?",
    "answer": "65 años de edad",
    "hint": "65 años de edad",
    "options": [
      "50 años de edad",
      "62 años de edad",
      "65 años de edad",
      "70 años de edad"
    ],
    "correctIndex": 2,
    "explanation": "En Florida, las reglas de pertinencia de anualidades protegen de forma especial al consumidor de 65 años o más, considerado de edad avanzada. A esa edad también aplica el tope de 10% en el cargo de rescate.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Bajo circunstancias especiales, los requisitos de educación continua podrán prorrogarse más allá del período de 2 años por un período máximo de",
    "answer": "12 meses.",
    "hint": "12 meses.",
    "options": [
      "9 meses.",
      "3 meses.",
      "12 meses.",
      "6 meses."
    ],
    "correctIndex": 2,
    "explanation": "Los requisitos de educación continua se cumplen cada 2 años. Guía Cap. 5 Parte 1.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Un empleado tendrá que pagar impuestos por el costo del seguro de vida grupal pagado por el empleador, si el monto de la cobertura supera ¿qué cantidad?",
    "answer": "$50,000",
    "hint": "$50,000",
    "options": [
      "$25,000",
      "$15,000",
      "$50,000",
      "$10,000"
    ],
    "correctIndex": 2,
    "explanation": "Si el seguro de vida de grupo supera $50,000, el costo del exceso se considera ingreso tributable para el empleado. Hasta $50,000, el costo de la cobertura no se suma a su ingreso.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Cuando una póliza de seguro de vida establece que el beneficiario recibirá los pagos en determinados plazos o para un número de años determinado, ¿qué provisión previene al beneficiario cambiar o pedir prestado de los pagos a plazos?",
    "answer": "Provisión de derroche",
    "hint": "Provisión de derroche",
    "options": [
      "Provisión de préstamo",
      "Provisión de derroche",
      "Opción de liquidación",
      "Provisión de beneficio acelerado"
    ],
    "correctIndex": 1,
    "explanation": "La provisión de derroche, o spendthrift, impide que el beneficiario cambie la forma de pago, ceda o adelante los pagos a plazos. Así el beneficio llega según lo pactado y queda protegido frente a acreedores.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Un asegurador publica los folletos de intimidación que retratan la competición del asegurador como financieramente y profesionalmente inestable. ¿Cuál de los siguientes mejor describe este acto?",
    "answer": "Ilegal bajo todas circunstancias",
    "hint": "Ilegal bajo todas circunstancias",
    "options": [
      "Legal, a condición de que los otros aseguradores son derechos pagados para el uso de sus nombres",
      "Ilegal hasta que la Asociación de la Garantía lo endosa",
      "Ilegal bajo todas circunstancias",
      "Legal, a condición de que la información puede ser verificada"
    ],
    "correctIndex": 2,
    "explanation": "Publicar folletos que presentan a la competencia como inestable para intimidar o restringir el comercio es ilegal en cualquier circunstancia. No se vuelve lícito porque la información se pueda verificar.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Dos individuos están en la misma clase de riesgo y de edad; todavía, pagan diversas tarifas para sus pólizas de seguro debido a un factor insignificante. ¿Cómo se llama esta práctica comercial desleal?",
    "answer": "Discriminación",
    "hint": "Discriminación",
    "options": [
      "Selección adversa",
      "Discriminación",
      "Mala-representación",
      "Ley de números grandes"
    ],
    "correctIndex": 1,
    "explanation": "La discriminación injusta ocurre cuando personas de la misma clase de riesgo y edad pagan tarifas distintas por un factor que no justifica la diferencia. Edad, salud y ocupación sí pueden influir en la prima.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Cuando los gemelos aplicaron para seguranza de vida con una compañía de seguros, la compañía halló que, aunque ninguno fuma y los dos comparten estilos de vida muy similares, uno de los gemelos estaba en una posición financiera mejor que el otro. Por eso, la compañía cobró más a él para su seguranza. Éste práctica se llama",
    "answer": "Discriminación.",
    "hint": "Discriminación.",
    "options": [
      "Conmutación.",
      "Selección adversa.",
      "Discriminación.",
      "Negocio controlado."
    ],
    "correctIndex": 2,
    "explanation": "Cobrar más a uno de dos gemelos solo porque está en mejor posición financiera, sin diferencia de riesgo, es discriminación. La selección adversa es otra cosa: es la tendencia de los peores riesgos a buscar más seguro.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Qué regla aplicaría si un agente se entera de que un solicitante va a cambiar una póliza vieja por dinero y usar los fondos para comprar un seguro nuevo?",
    "answer": "Regla de Reemplazo",
    "hint": "Regla de Reemplazo",
    "options": [
      "Regla de Conversión",
      "Regla de Revelación",
      "Regla de Reinstalación",
      "Regla de Reemplazo"
    ],
    "correctIndex": 3,
    "explanation": "Si una póliza vieja se entrega, se cancela o se usa para financiar una nueva, hay reemplazo y aplica la regla de reemplazo. El agente debe entregar el aviso correspondiente y listar las pólizas afectadas.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Para legalmente tramitar seguros en este estado, la aseguradora debe obtener ¿cuál de los siguientes?",
    "answer": "Certificado de autoridad",
    "hint": "Certificado de autoridad",
    "options": [
      "Poder legal",
      "Licencia de negocios",
      "Certificado de poder",
      "Certificado de autoridad"
    ],
    "correctIndex": 3,
    "explanation": "Para tramitar seguros legalmente en Florida, la aseguradora debe obtener un certificado de autoridad de la OIR. Ese certificado es la licencia de la compañía, distinta de la licencia del agente.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "(en inglés) Which of the following authorities grants and revokes licenses?",
    "answer": "Department of Financial Services",
    "hint": "Department of Financial Services",
    "options": [
      "Federal Insurance Bureau",
      "Guaranty Association",
      "National Association of Insurance Commissioners (NAIC)",
      "Department of Financial Services"
    ],
    "correctIndex": 3,
    "explanation": "En Florida, el Department of Financial Services (DFS) otorga y revoca las licencias de seguros. Guía Cap. 5 Parte 1.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "El solicitante que, a sabiendas, no ha comuniqué un hecho que ayudaría a una compañía de hacer una buena decisión con respecto a la cobertura, es culpable de",
    "answer": "Ocultación.",
    "hint": "Ocultación.",
    "options": [
      "Fraude.",
      "Incumplimiento de garantía.",
      "Renuncia.",
      "Ocultación."
    ],
    "correctIndex": 3,
    "explanation": "La ocultación es callar a sabiendas un hecho material que ayudaría a la aseguradora a decidir sobre la cobertura. No es lo mismo que una mala representación, que consiste en afirmar algo falso.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "En Florida, ¿cuál es la multa máxima por cada violación intencional de cualquier estatuto relacionado con métodos desleales de competencia y prácticas desleales o engañosas?",
    "answer": "$100,000",
    "hint": "$100,000",
    "options": [
      "$75,000",
      "$100,000",
      "$12,500",
      "$25,000"
    ],
    "correctIndex": 1,
    "explanation": "En Florida, la multa máxima por cada violación intencional de las normas sobre métodos desleales y prácticas engañosas es de $100,000. Las violaciones no intencionales tienen un tope menor, de $12,500.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿A quién protege la provisión de anuncio secundario?",
    "answer": "Al asegurado mayor de 64 años",
    "hint": "Al asegurado mayor de 64...",
    "options": [
      "Al asegurado mayor de 64 años",
      "Beneficiarios contingentes (secundario)",
      "Al asegurador",
      "Al asegurado cuya póliza está siendo sustituida"
    ],
    "correctIndex": 0,
    "explanation": "El anuncio o destinatario secundario protege al asegurado de 64 años o más: puede designar a otra persona para que reciba copia de avisos de falta de pago o caducidad. Esa persona no adquiere derechos sobre la póliza.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Las aseguradoras reemplazantes deben conservar copias del aviso de reemplazo y de todas las comunicaciones escritas durante al menos",
    "answer": "3 años.",
    "hint": "3 años.",
    "options": [
      "3 años.",
      "1 año.",
      "5 años.",
      "4 años."
    ],
    "correctIndex": 0,
    "explanation": "La aseguradora reemplazante debe conservar copias del aviso de reemplazo y de las comunicaciones escritas durante al menos 3 años. Ese es el plazo de archivo de reemplazo en Florida.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál es la multa máxima por la primera infracción por no notificar al Departamento el cambio de nombre o dirección por parte del agente?",
    "answer": "$250",
    "hint": "$250",
    "options": [
      "$100",
      "$1,000",
      "$250",
      "$500"
    ],
    "correctIndex": 2,
    "explanation": "Si el agente no notifica al Departamento un cambio de nombre o dirección, la multa máxima por la primera infracción es de $250. Si reincide, la multa mínima es de $500.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Con cuál de las siguientes leyes se espera que los agentes de seguros de vida con licencia estén familiarizados?",
    "answer": "Todas las leyes y regulaciones de seguros",
    "hint": "Todas las leyes y regulaciones...",
    "options": [
      "El Código de Ética de la Asociación de Seguros y Asesores Financieros de Florida",
      "Las leyes de Reemplazo de Seguros de Vida de Florida",
      "Las leyes de Solicitud de Seguros de Vida de Florida",
      "Todas las leyes y regulaciones de seguros"
    ],
    "correctIndex": 3,
    "explanation": "El agente debe conocer todas las leyes y regulaciones de seguros aplicables; la ignorancia no lo exime. El código de ética, la ley de reemplazo y la de solicitación forman parte de ese conjunto, pero no lo agotan.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Un agente entrega una póliza de seguro de vida a un posible asegurado. El asegurado toma la decisión de no aceptar la póliza. ¿Cuántos días puede tomarse el asegurado para devolver la póliza y obtener un reembolso total de la prima?",
    "answer": "14",
    "hint": "14",
    "options": [
      "21",
      "14",
      "10",
      "7"
    ],
    "correctIndex": 1,
    "explanation": "En Florida el período de mirada gratis de una póliza nueva es de 14 días desde la entrega. Si el asegurado devuelve la póliza en ese plazo, recibe el reembolso total de la prima.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Quién examina los libros y registros de las compañías de seguros en Florida?",
    "answer": "Director Financiero",
    "hint": "Director Financiero",
    "options": [
      "Director Financiero",
      "Gobernador",
      "NAIC",
      "Comisionado adjunto"
    ],
    "correctIndex": 0,
    "explanation": "En Florida, el Director Financiero y la OIR revisan los libros y registros de las aseguradoras al menos cada 5 años, y el costo de esa revisión lo paga la aseguradora.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuáles son las dos partes que conforman los contratos de seguros?",
    "answer": "Los aseguradores y los dueños de pólizas",
    "hint": "Los aseguradores y los dueños...",
    "options": [
      "Los productores y los consumidores",
      "Los aseguradores y los dueños de pólizas",
      "Los abogados de las partes involucradas en un contrato",
      "Los productores y los aseguradores"
    ],
    "correctIndex": 1,
    "explanation": "Las dos partes del contrato de seguro son el asegurador y el dueño de la póliza. El productor representa al asegurador, pero no es parte del contrato.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Todos los siguientes son requisitos generales para la licencia de un agente EXCEPTO",
    "answer": "Tener un diploma de escuela secundaria.",
    "hint": "Tener un diploma de escuela...",
    "options": [
      "Tener un diploma de escuela secundaria.",
      "Ser hallado competente y confiable.",
      "Ser un residente del estado.",
      "Pasar una verificación de antecedentes criminales."
    ],
    "correctIndex": 0,
    "explanation": "Para la licencia de agente en Florida se exige ser mayor de 18 años, residente, competente y confiable, y pasar la verificación de antecedentes. No se exige un diploma de escuela secundaria.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Un agente se apropió indebidamente de fondos de primas por un monto de $50,000. El agente ha cometido un",
    "answer": "Delito grave de segundo grado.",
    "hint": "Delito grave de segundo grado.",
    "options": [
      "Delito grave de tercer grado.",
      "Delito menor de primer grado.",
      "Delito grave de primer grado.",
      "Delito grave de segundo grado."
    ],
    "correctIndex": 3,
    "explanation": "Apropiarse de primas es un delito graduado por el monto. Entre $20,000 y menos de $100,000, como $50,000, es delito grave de segundo grado; $100,000 o más es de primer grado.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "La edad mínima para comprar el seguro de vida en Florida es",
    "answer": "15",
    "hint": "15",
    "options": [
      "15",
      "21",
      "No hay un mínimo de edad.",
      "18"
    ],
    "correctIndex": 0,
    "explanation": "En Florida, una persona de 15 años o más puede contratar un seguro de vida o una anualidad sobre su propia vida. Para obtener la licencia de agente se requieren 18 años.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Un asegurado presenta un formulario de prueba de pérdida dentro de los 10 días de la pérdida. La compañía de seguros, sin embargo, no reconoce el formulario durante 3 meses. ¿Cuál de las siguientes violaciones ha comprometido a la aseguradora?",
    "answer": "Práctica desleal de liquidación de reclamaciones",
    "hint": "Práctica desleal de liquidación de...",
    "options": [
      "Demora inapropiada",
      "Descuentos",
      "Arraste",
      "Práctica desleal de liquidación de reclamaciones"
    ],
    "correctIndex": 3,
    "explanation": "No reconocer un reclamo a tiempo, como ignorar durante meses una prueba de pérdida presentada a los 10 días, es una práctica desleal de liquidación de reclamaciones. La aseguradora debe reconocer el reclamo dentro de 30 días.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuándo comienza el período de vistazo gratis en una póliza de seguro de vida?",
    "answer": "Cuando se le entrega la póliza al asegurado",
    "hint": "Cuando se le entrega la...",
    "options": [
      "Cuando se le entrega la póliza al asegurado",
      "Cuando la póliza es emitida",
      "Cuando el asegurado paga la primera prima",
      "Cuando el asegurado firma la póliza"
    ],
    "correctIndex": 0,
    "explanation": "El período de mirada gratis comienza cuando se entrega la póliza al asegurado, no cuando se emite ni cuando se firma. En Florida dura 14 días para pólizas nuevas.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Qué término describe los beneficios de una póliza de seguro de vida en la que el dueño de la póliza no abdica automáticamente, incluso si la póliza se expira?",
    "answer": "Valores de no caducidad",
    "hint": "Valores de no caducidad",
    "options": [
      "Valores en efectivo",
      "Valores permanentes",
      "Valores garantizados",
      "Valores de no caducidad"
    ],
    "correctIndex": 3,
    "explanation": "Los valores de no caducidad garantizan que el dueño no pierde el valor en efectivo si deja de pagar: puede tomarlo en efectivo, como seguro saldado reducido o como término extendido.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Bajo qué condiciones la prueba de asegurabilidad NO será necesaria para un empleado que quiera inscribirse en un plan de seguro grupal?",
    "answer": "Si el empleado se inscribe dentro de un cierto período de tiempo",
    "hint": "Si el empleado se inscribe...",
    "options": [
      "El empleado nunca tendrá que presentar pruebas de asegurabilidad para poder inscribirse en un plan grupal.",
      "Si el empleado ha mantenido una cobertura de seguro constante",
      "Si el empleado ha sido aprobado para otras pólizas de seguro en el pasado",
      "Si el empleado se inscribe dentro de un cierto período de tiempo"
    ],
    "correctIndex": 3,
    "explanation": "Si el empleado se inscribe durante el período de elegibilidad o inscripción abierta, por lo general no necesita prueba de asegurabilidad. Fuera de ese plazo, la aseguradora puede pedirla para reducir la selección adversa.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál de los siguientes NO es verdad con respecto al período de acumulación en una anualidad?",
    "answer": "No ocurriría en una anualidad diferida.",
    "hint": "No ocurriría en una anualidad...",
    "options": [
      "Es el período durante el cual el censualista hace los pagos en una anualidad.",
      "No ocurriría en una anualidad diferida.",
      "También se conoce como el período de pago en la anualidad.",
      "Es el período durante el cual los pagos de la anualidad ganan interés."
    ],
    "correctIndex": 1,
    "explanation": "El período de acumulación es cuando el dueño aporta y el dinero crece con intereses; ocurre precisamente en la anualidad diferida. Decir que no ocurre en una diferida es falso.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Todas las declaraciones siguientes son verdades con respecto a los pagos para una cantidad fija EXCEPTO",
    "answer": "Los pagos pararán cuando el censualista muere.",
    "hint": "Los pagos pararán cuando el...",
    "options": [
      "El valor de la cuenta y las ganancias del futuro determinará el período para los pagos.",
      "Esta opción paga cantidad específica hasta que se agotan los fondos.",
      "Los pagos pararán cuando el censualista muere.",
      "El censualista puede seleccionar la cantidad de cada pago."
    ],
    "correctIndex": 2,
    "explanation": "En la cantidad fija, el censualista elige el monto de cada pago y el plazo dura hasta agotar los fondos, según el valor de la cuenta y las ganancias futuras. Los pagos no se detienen solo porque el censualista muera: el resto pasa al beneficiario.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál de las siguientes NO es correcto sobre una póliza de término nivelado de 20 años por $100,000?",
    "answer": "Al final de 20 años, el valor en efectivo de la póliza será igual a $100,000.",
    "hint": "Al final de 20 años,...",
    "options": [
      "Al final de 20 años, el valor en efectivo de la póliza será igual a $100,000.",
      "La póliza expirará al final del período de 20 años.",
      "Si el asegurado muere antes del vencimiento de la póliza, el beneficiario recibirá $ 100,000.",
      "Las primas de la póliza se mantendrán niveladas durante 20 años."
    ],
    "correctIndex": 0,
    "explanation": "El término nivelado no acumula valor en efectivo. A los 20 años la póliza vence, la prima se mantuvo nivelada y el beneficiario cobra $100,000 solo si la muerte ocurre durante el plazo.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál es otro nombre para el seguro de vida entera sensitiva a intereses?",
    "answer": "Vida de asunción actual",
    "hint": "Vida de asunción actual",
    "options": [
      "Vida de asunción actual",
      "Vida a término",
      "Vida variable",
      "Vida ajustable"
    ],
    "correctIndex": 0,
    "explanation": "La vida entera sensible a intereses también se llama vida de asunción actual. La aseguradora puede ajustar la prima según inversiones, gastos y mortalidad; esa es su rasgo distintivo.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Un asegurado compra una póliza de Término Nivelado de 5 años, con un valor suscrito de $10,000. La póliza también contiene la Opción de Convertibilidad y de Renovabilidad. Cuando el asegurado renueve la póliza en 5 años, ¿qué va a pasar con la prima?",
    "answer": "Aumentará porque el asegurado será 5 años mayor que cuando la compró originalmente.",
    "hint": "Aumentará porque el asegurado será...",
    "options": [
      "Aumentará cada año durante el nuevo término de 5 años porque el valor nominal aumenta cada año.",
      "Disminuirá por el nuevo término de 5 años porque el asegurado ahora es un riesgo más pequeño a la compañía.",
      "Permanecerá igual por otro término de 5 años.",
      "Aumentará porque el asegurado será 5 años mayor que cuando la compró originalmente."
    ],
    "correctIndex": 3,
    "explanation": "Al renovar un término nivelado de 5 años, la prima del nuevo período se basa en la edad alcanzada, por eso aumenta. La renovación no exige prueba de asegurabilidad, pero el precio sí cambia con la edad.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "El componente de la protección por muerte del seguro de vida universal es siempre",
    "answer": "Término renovable anualmente.",
    "hint": "Término renovable anualmente.",
    "options": [
      "Vida ajustable.",
      "Término renovable anualmente.",
      "Término decreciente.",
      "Vida entera."
    ],
    "correctIndex": 1,
    "explanation": "En la vida universal, la protección por muerte se estructura como término renovable anualmente y el resto de la prima alimenta el valor en efectivo. La prima es flexible, no fija.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "El término \"fijo\" en una anualidad fija se refiere a todos los siguientes EXCEPTO",
    "answer": "El beneficio de muerte",
    "hint": "El beneficio de muerte",
    "options": [
      "La cantidad y período de los pagos",
      "Los pagos iguales de anualidad",
      "Una tasa de interés garantiza",
      "El beneficio de muerte"
    ],
    "correctIndex": 3,
    "explanation": "En una anualidad fija, lo fijo es la tasa de interés garantizada y la forma de los pagos. El beneficio por muerte de la anualidad no es lo que define el término fijo.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "El seguro de vida de término de rendimiento del plazo de la prima se escribe como ¿qué tipo de cobertura de término?",
    "answer": "En aumento",
    "hint": "En aumento",
    "options": [
      "En aumento",
      "Renovable",
      "Nivelado",
      "Decreciente"
    ],
    "correctIndex": 0,
    "explanation": "El término con devolución de prima se escribe como cobertura en aumento porque el beneficio crece para incluir las primas que se devolverían. Si el asegurado sobrevive al plazo, se reembolsan las primas pagadas.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuáles de los términos siguientes están asociados directamente con la manera en la que una anualidad es financiada?",
    "answer": "Suma total o pagos periódicos",
    "hint": "Suma total o pagos periódicos",
    "options": [
      "Disminuyente o creciente",
      "Suma total o pagos periódicos",
      "Renovable o convertible",
      "Inmediata o diferida"
    ],
    "correctIndex": 1,
    "explanation": "Una anualidad se financia con una suma total o prima única, o con pagos periódicos. Inmediata o diferida describe cuándo empiezan los pagos, no cómo se financia el contrato.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿A qué se refiere \"nivelado\" en seguro de término nivelado?",
    "answer": "Beneficio por muerte",
    "hint": "Beneficio por muerte",
    "options": [
      "Tasa de interés",
      "Período de cobertura",
      "Valor de efectivo",
      "Beneficio por muerte"
    ],
    "correctIndex": 3,
    "explanation": "En el término nivelado, lo nivelado es el beneficio por muerte durante todo el plazo. La prima también suele mantenerse fija, pero la palabra nivelado se refiere a la cantidad suscrita.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "El dueño de la póliza de vida ajustable quiere aumentar el beneficio de muerte. ¿Cuál de las siguientes frases es cierta en referencia a este cambio?",
    "answer": "El beneficio de muerte puede ser aumentado al proveer evidencia de asegurabilidad.",
    "hint": "El beneficio de muerte puede...",
    "options": [
      "El beneficio de muerte no puede ser aumentado.",
      "El beneficio de muerte puede ser aumentado al proveer evidencia de asegurabilidad.",
      "El beneficio de muerte puede ser aumentado solamente cuando la póliza haya desarrollado un valor nominal.",
      "El beneficio de muerte puede ser aumentado solamente cambiando la póliza existente por una nueva."
    ],
    "correctIndex": 1,
    "explanation": "En una póliza de vida ajustable, aumentar el beneficio por muerte exige evidencia de asegurabilidad, porque el riesgo de la aseguradora crece. Bajar la cobertura no requiere esa prueba.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿En cuál de los siguientes tipos de pólizas se le permite al dueño de la póliza omitir los pagos de primas, siempre que no exista valor en efectivo suficiente en la póliza para cubrir el monto de la prima?",
    "answer": "Vida universal",
    "hint": "Vida universal",
    "options": [
      "Vida ajustable",
      "Vida universal",
      "Vida flexible",
      "Vida variable"
    ],
    "correctIndex": 1,
    "explanation": "La vida universal permite omitir o variar primas mientras el valor en efectivo alcance para cubrir el costo del seguro. Si el valor no alcanza, la póliza puede caducar.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Debajo de cuál de las opciones de anualidad siguientes el censualista selecciona el período para los beneficios, y el asegurador se determina cuánto será cada pago?",
    "answer": "Plazos a período fijo",
    "hint": "Plazos a período fijo",
    "options": [
      "Plazos a período fijo",
      "Reembolso de efectivo",
      "Plazos a cantidad fija",
      "Reembolso de plazos"
    ],
    "correctIndex": 0,
    "explanation": "En el período fijo, el censualista elige el plazo y la aseguradora calcula cuánto será cada pago para liquidar el capital y los intereses en ese tiempo. En la cantidad fija ocurre lo contrario: se fija el pago y varía el plazo.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál de los siguientes NO es un tipo de seguro de vida entera?",
    "answer": "Término nivelado",
    "hint": "Término nivelado",
    "options": [
      "Prima única",
      "Pago limitado",
      "Vida entera nivelada",
      "Término nivelado"
    ],
    "correctIndex": 3,
    "explanation": "El término nivelado es seguro temporal, no vida entera. Prima única, pago limitado y vida entera de prima nivelada sí son formas de vida entera.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Todos los siguientes son verdades concerniente a la convertibilidad de la póliza de seguro de vida de término EXCEPTO",
    "answer": "A la conversión, el beneficio de muerte de la póliza permanente se reducirá un 50%.",
    "hint": "A la conversión, el beneficio...",
    "options": [
      "La evidencia de asegurabilidad no es requerida.",
      "A la conversión, el beneficio de muerte de la póliza permanente se reducirá un 50%.",
      "La mayoría de las pólizas de término tienen una opción de convertibilidad.",
      "A la conversión, la prima de la póliza permanente estará basada en la edad alcanzada."
    ],
    "correctIndex": 1,
    "explanation": "Al convertir un término, el beneficio de la póliza permanente no se reduce a la mitad. No se pide evidencia de asegurabilidad y la prima nueva se basa en la edad alcanzada o, según la póliza, en la edad original.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Un asegurado compró una póliza de seguro de vida de la compañía A. El agente le dijo que, dependiendo de las inversiones y factores de gastos, los valores en efectivo podrían cambiar de lo que están estimados en la póliza al momento de emisión. Esta póliza es de",
    "answer": "Vida entera sensitiva a intereses.",
    "hint": "Vida entera sensitiva a intereses.",
    "options": [
      "Término renovable anual.",
      "Vida entera sensitiva a intereses.",
      "Vida de crédito.",
      "Vida ajustable."
    ],
    "correctIndex": 1,
    "explanation": "Si los valores en efectivo pueden cambiar según inversiones y gastos, se trata de vida entera sensible a intereses, o de asunción actual. La prima no es completamente fija.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Todos los siguientes serían distintos entre los planes de jubilación calificados y no calificados EXCEPTO",
    "answer": "Impuestos sobre acumulación.",
    "hint": "Impuestos sobre acumulación.",
    "options": [
      "Impuestos sobre las contribuciones.",
      "Impuestos sobre acumulación.",
      "Requisitos de aprobación del IRS.",
      "Impuestos sobre retiros de fondos."
    ],
    "correctIndex": 1,
    "explanation": "Tanto los planes calificados como los no calificados acumulan con impuestos diferidos. Lo que cambia es el tratamiento de las aportaciones, la aprobación del IRS y, en muchos casos, la forma de gravar los retiros.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál de los siguientes tipos de anualidad generalmente proporciona el mayor ingreso mensual?",
    "answer": "Vida directa",
    "hint": "Vida directa",
    "options": [
      "Mancomunada y de superviviente",
      "Vida directa",
      "Reembolso de plazos",
      "Vida con un período cierto de 10 años"
    ],
    "correctIndex": 1,
    "explanation": "La vida directa paga el ingreso mensual más alto porque los pagos terminan al morir el censualista y no hay garantía para un beneficiario. Cualquier garantía adicional reduce el pago mensual.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Si una póliza incluye un período de vistazo gratis de al menos 10 días, la Guía del Comprador puede entregarse al solicitante no más tarde que",
    "answer": "Con la póliza.",
    "hint": "Con la póliza.",
    "options": [
      "Al emitir la póliza.",
      "Con la póliza.",
      "Antes de llenar una solicitud de seguro.",
      "Antes de aceptar una prima inicial."
    ],
    "correctIndex": 1,
    "explanation": "Si la póliza concede un período de mirada gratis de al menos 10 días con reembolso total, la Guía del Comprador puede entregarse junto con la póliza. El cliente todavía puede revisarla y devolverla.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál de los siguientes beneficiarios nombrados NO estaría capacitado para recibir el beneficio de muerte directamente en el caso de la muerte del asegurado?",
    "answer": "Un hijo del asegurado menor de edad",
    "hint": "Un hijo del asegurado menor...",
    "options": [
      "La esposa actual del asegurado difunto",
      "Un hijo del asegurado menor de edad",
      "Un socio de negocios del asegurado",
      "La exesposa del asegurado difunto"
    ],
    "correctIndex": 1,
    "explanation": "Un hijo menor de edad no puede recibir directamente el beneficio por muerte; hace falta un tutor o un arreglo legal. El cónyuge, un socio o la excónyuge sí pueden ser beneficiarios y cobrar.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál de los siguientes es una declaración que está garantizada para ser verdad, y si es falsa puede practicar una abertura un contrato de seguro?",
    "answer": "Garantía",
    "hint": "Garantía",
    "options": [
      "Indemnidad",
      "Representación",
      "Garantía",
      "Ocultación"
    ],
    "correctIndex": 2,
    "explanation": "Una garantía es una declaración que debe ser absolutamente verdadera; si es falsa, puede anular el contrato. Las respuestas de la solicitud de vida son representaciones, que se creen verdaderas según el leal saber del solicitante.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál de las siguientes pólizas permite retiros o entregas parciales?",
    "answer": "Vida universal",
    "hint": "Vida universal",
    "options": [
      "Vida universal",
      "Vida entera de 20 pagos",
      "Vida variable",
      "Término creciente"
    ],
    "correctIndex": 0,
    "explanation": "La vida universal permite retiros o entregas parciales del valor en efectivo. El retiro es definitivo, reduce el beneficio por muerte y puede tributar si supera las primas pagadas.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Todas las declaraciones siguientes concernientes a un plan no calificado patrocinado por el empleado son ciertas EXCEPTO",
    "answer": "El empleador puede recibir una deducción de impuestos por cualquier contribución hecha al plan.",
    "hint": "El empleador puede recibir una...",
    "options": [
      "El plan no está aprobado para tratamiento favorable de impuestos por el IRS.",
      "El empleador puede recibir una deducción de impuestos por cualquier contribución hecha al plan.",
      "El plan puede discriminar en cuanto a quien puede participar.",
      "El plan es un método legal de acumular dinero para necesidades de jubilación."
    ],
    "correctIndex": 1,
    "explanation": "En un plan no calificado, el empleador no deduce las aportaciones como en un plan calificado. El plan no tiene aprobación fiscal plena del IRS y puede diseñarse de forma selectiva.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Bajo la Ley de Informes Imparciales de Crédito, las personas rechazadas por el seguro debido a la información contenida en un informe del consumidor",
    "answer": "Debe ser informado de la fuente del informe.",
    "hint": "Debe ser informado de la...",
    "options": [
      "Tienen derecho a obtener una copia del informe de la parte que lo ordenó.",
      "Se les debe avisar que una copia del informe está disponible para cualquiera que lo solicite.",
      "Pueden demandar a la agencia de informes para obtener datos inexactos corregidos.",
      "Debe ser informado de la fuente del informe."
    ],
    "correctIndex": 3,
    "explanation": "Si niegan el seguro por un informe del consumidor, la FCRA exige informar al solicitante de la fuente del informe. Así puede pedir la corrección de datos inexactos.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál de las siguientes explica el derecho del titular de la póliza a cambiar de beneficiarios, elegir opciones de pago de beneficios, y asignar la póliza?",
    "answer": "Derecho de propiedad",
    "hint": "Derecho de propiedad",
    "options": [
      "Contrato completo",
      "Derecho de asignación",
      "Cláusula de consideración",
      "Derecho de propiedad"
    ],
    "correctIndex": 3,
    "explanation": "El derecho de propiedad permite al dueño cambiar beneficiarios, elegir opciones de liquidación y ceder la póliza. Esos derechos pertenecen al dueño, no al beneficiario.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "El término \"ilustración\" en una póliza de seguro de vida se refiere a",
    "answer": "Una presentación de los elementos no garantizados de la póliza.",
    "hint": "Una presentación de los elementos...",
    "options": [
      "Una descripción de los beneficios y garantías de la póliza.",
      "Los cuadros y gráficos.",
      "Una presentación de los elementos no garantizados de la póliza.",
      "Las imágenes que acompañan a la póliza."
    ],
    "correctIndex": 2,
    "explanation": "Una ilustración presenta los elementos no garantizados de la póliza, como valores proyectados. No es la descripción de las garantías ni un adorno gráfico.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Los beneficios de muerte pagables a un beneficiario bajo una póliza de seguro de vida son generalmente:",
    "answer": "Libres de impuestos de ingreso por el Gobierno Federal.",
    "hint": "Libres de impuestos de ingreso...",
    "options": [
      "Libres de impuestos de ingreso si son más de $10,000.",
      "Libre de impuestos de ingreso si son menos de $10,000.",
      "Libres de impuestos de ingreso por el Gobierno Federal.",
      "Sujetos a pagar impuestos de ingresos por el Gobierno Federal."
    ],
    "correctIndex": 2,
    "explanation": "El beneficio por muerte pagado a un beneficiario está, por regla general, libre del impuesto federal sobre la renta, cualquiera que sea el monto. Los intereses que genere después sí pueden tributar.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Qué tipo de prima tienen las pólizas de vida universal y vida universal variable?",
    "answer": "Flexible",
    "hint": "Flexible",
    "options": [
      "Fija nivelada",
      "Flexible",
      "Creciente",
      "Disminuyente"
    ],
    "correctIndex": 1,
    "explanation": "La vida universal y la vida universal variable tienen prima flexible: el dueño puede ajustar cuánto paga, dentro de los límites de la póliza. La vida entera y la vida entera variable usan prima fija.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál de las siguientes normas fiscales se aplica a las pólizas de seguro de vida patrocinadas por el empleador?",
    "answer": "Las primas pagadas por el empleador para la cobertura de los empleados constituyen un gasto empresarial deducible de impuestos.",
    "hint": "Las primas pagadas por el...",
    "options": [
      "Los préstamos sobre la póliza están sujetos a impuestos para la empresa.",
      "Los valores en efectivo de la póliza nunca están sujetos a impuestos para los asegurados.",
      "Las primas pagadas por el empleador para la cobertura de los empleados constituyen un gasto empresarial deducible de impuestos.",
      "Los beneficio por muerte recibidas por los beneficiarios del empleado están sujetos a impuestos."
    ],
    "correctIndex": 2,
    "explanation": "Las primas que el empleador paga por el seguro de vida de grupo de sus empleados son un gasto empresarial deducible. El beneficio por muerte que recibe el beneficiario del empleado, por regla general, no tributa.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Como un suscriptor de campo, un agente es responsable por todos los siguientes deberes EXCEPTO",
    "answer": "Emitir la póliza requerida.",
    "hint": "Emitir la póliza requerida.",
    "options": [
      "Emitir la póliza requerida.",
      "Ayudar a prevenir la selección adversa.",
      "Obtener las firmas apropiadas en la solicitud para el seguro.",
      "Solicitar negocios que califiquen dentro de los reglamentos del asegurador."
    ],
    "correctIndex": 0,
    "explanation": "El agente de campo no emite la póliza: eso lo hace la aseguradora. Sí debe solicitar negocios dentro de las reglas de suscripción, obtener las firmas y ayudar a prevenir la selección adversa.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Si el dueño de la póliza, el asegurado y el beneficiario bajo una póliza de seguro de vida son tres personas distintas, ¿quién tiene los derechos de propiedad?",
    "answer": "El dueño de la póliza",
    "hint": "El dueño de la póliza",
    "options": [
      "El asegurado y el dueño de la póliza",
      "El beneficiario",
      "El asegurado",
      "El dueño de la póliza"
    ],
    "correctIndex": 3,
    "explanation": "Los derechos de propiedad pertenecen al dueño de la póliza, aunque el asegurado y el beneficiario sean otras personas. El dueño nombra beneficiarios, pide préstamos y puede ceder la póliza.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Qué parte de una solicitud de seguro contendría información sobre causas de la muerte de parientes difuntos?",
    "answer": "Información Médica",
    "hint": "Información Médica",
    "options": [
      "Información Médica",
      "Informe del agente",
      "Información General",
      "Informe de inspección"
    ],
    "correctIndex": 0,
    "explanation": "Las causas de muerte de parientes forman parte de la información médica de la solicitud, que es la Parte II. La Parte I es general y la Parte III es el informe del agente.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Una cesión absoluta es",
    "answer": "Una transferencia de todos los derechos de la propiedad en una póliza.",
    "hint": "Una transferencia de todos los...",
    "options": [
      "Un cambio del beneficiario.",
      "Una transferencia de todos los derechos de la propiedad en una póliza.",
      "Un cambio del asegurador.",
      "Una transferencia de algunos de los derechos de la propiedad en una póliza."
    ],
    "correctIndex": 1,
    "explanation": "La cesión absoluta transfiere de forma permanente todos los derechos de propiedad de la póliza a un nuevo dueño. La cesión colateral solo transfiere algunos derechos, como garantía de un préstamo.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Un asegurado tiene una póliza de vida entera de prima continua. Le gustaría utilizar los dividendos para pagar la póliza más temprano de lo que hubiera sido posible de otra forma. ¿Qué opción de dividendos pudiera utilizar el asegurado?",
    "answer": "Opción pagada",
    "hint": "Opción pagada",
    "options": [
      "Acumulación de interés",
      "Reducción de prima",
      "Término de un año",
      "Opción pagada"
    ],
    "correctIndex": 3,
    "explanation": "La opción de póliza pagada usa los dividendos para saldar la póliza antes de lo previsto, de modo que deje de exigirse el pago de primas. Reducir la prima o comprar término de un año no deja la póliza totalmente pagada.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál es el plazo para presentar informes de actividad sospechosa relevante?",
    "answer": "Dentro de los 30 días del descubrimiento inicial",
    "hint": "Dentro de los 30 días...",
    "options": [
      "Dentro de los 90 días de la transacción sospechosa",
      "Dentro de los 30 días de la transacción sospechosa",
      "Dentro de los 30 días del descubrimiento inicial",
      "Dentro de los 90 días del descubrimiento inicial"
    ],
    "correctIndex": 2,
    "explanation": "Bajo la Ley Patriota, el informe de actividad sospechosa debe presentarse dentro de los 30 días del descubrimiento inicial. El umbral del reporte es una actividad sospechosa de $5,000 o más.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál es el propósito del seguro de persona clave?",
    "answer": "Reducir el riesgo de una pérdida financiera debida a la muerte de un empleado clave",
    "hint": "Reducir el riesgo de una...",
    "options": [
      "Proporcionar seguro a familias de empleados clave",
      "Reducir el riesgo de una pérdida financiera debida a la muerte de un empleado clave",
      "Asegurar los beneficios de jubilación disponibles a los empleados clave",
      "Mantener una cuenta que asegure que el dueño de una compañía permanezca solvente"
    ],
    "correctIndex": 1,
    "explanation": "El seguro de persona clave protege a la empresa de la pérdida financiera si muere un empleado clave. La empresa es dueña, beneficiaria y pagadora; el dinero puede cubrir reemplazo, capacitación o deudas.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál de los siguientes NO es la consideración en una póliza?",
    "answer": "La solicitud dada a un asegurado prospectivo",
    "hint": "La solicitud dada a un...",
    "options": [
      "Algo de valor intercambiado entre los participantes",
      "La solicitud dada a un asegurado prospectivo",
      "La promesa de pagar por las pérdidas cubiertas",
      "La cantidad de primas pagadas con la solicitud"
    ],
    "correctIndex": 1,
    "explanation": "La consideración es el intercambio de valor: el asegurado paga la prima y da sus declaraciones, y la aseguradora promete pagar las pérdidas cubiertas. Entregar la solicitud en blanco no es la consideración.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál de la siguiente información se mencionará en la cláusula de consideración de una póliza de seguro de vida?",
    "answer": "La cantidad del pago de la prima",
    "hint": "La cantidad del pago de...",
    "options": [
      "Las condiciones de asegurabilidad",
      "La cantidad del pago de la prima",
      "Las partes envueltas en el contrato",
      "El período de tiempo permitido para el pago de la prima"
    ],
    "correctIndex": 1,
    "explanation": "La consideración del asegurado es pagar la prima y dar las declaraciones de la solicitud; la de la aseguradora es prometer el pago del beneficio. Guía Cap. 1 y Cap. 3.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál es la ventaja del término extendido como la opción de no caducidad?",
    "answer": "Ofrece la cantidad más alta de protección del seguro.",
    "hint": "Ofrece la cantidad más alta...",
    "options": [
      "Puede ser convertido a una anualidad fija.",
      "Permite que la cobertura continúe más allá de la fecha de madurez.",
      "Madura a la edad de 100.",
      "Ofrece la cantidad más alta de protección del seguro."
    ],
    "correctIndex": 3,
    "explanation": "El término extendido usa el valor en efectivo para comprar seguro a término por el mismo monto nominal, durante el tiempo que ese valor alcance. Por eso ofrece la protección más alta entre las opciones de no caducidad, aunque sea temporal.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "En una póliza de seguro médico participante emitida por una compañía mutua de seguros, los dividendos pagados a los asegurados están",
    "answer": "No gravables ya que el IRS los trata como una devolución de una parte de la prima pagada.",
    "hint": "No gravables ya que el...",
    "options": [
      "Gravables como ingreso ordinario.",
      "No gravables ya que el IRS los trata como una devolución de una parte de la prima pagada.",
      "Garantizados.",
      "Pagados a una tasa fija cada año."
    ],
    "correctIndex": 1,
    "explanation": "Los dividendos de una póliza participante se tratan como devolución de prima no usada, por eso no tributan. No están garantizados; solo tributan los intereses que esos dividendos generen si se acumulan.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Cuando el asegurado selecciona la opción de no caducidad de término extendido, el valor en efectivo se utilizará para comprar un seguro de término con ¿qué cantidad suscrita?",
    "answer": "Igual a la póliza original por el período de tiempo que pueda comprar el valor en efectivo",
    "hint": "Igual a la póliza original...",
    "options": [
      "En menores cantidades por el resto del término de 100 años de la póliza",
      "La misma cantidad que la póliza original menos el valor en efectivo",
      "Igual a la póliza original por el período de tiempo que pueda comprar el valor en efectivo",
      "Igual al valor en efectivo entregado por la otra póliza"
    ],
    "correctIndex": 2,
    "explanation": "Con el término extendido, el valor en efectivo compra un seguro a término por el mismo monto nominal, durante el tiempo que ese valor alcance a pagar. Guía Cap. 3.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Un individuo ha estado haciendo pagos de prima periódicos en una anualidad. El ingreso de la anualidad está programado para comenzar después de 1 año después de la compra de la anualidad. ¿Qué clase de anualidad es?",
    "answer": "Diferida",
    "hint": "Diferida",
    "options": [
      "Fijada",
      "Inmediata",
      "Diferida",
      "De prima flexible"
    ],
    "correctIndex": 2,
    "explanation": "Una anualidad diferida empieza a pagar después de 12 meses. Guía Cap. 2.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Todas las siguientes declaraciones son verdaderas concerniente al seguro grupal EXCEPTO",
    "answer": "Cada participante recibe una póliza.",
    "hint": "Cada participante recibe una póliza.",
    "options": [
      "Cada participante recibe una póliza.",
      "Los grupos pequeños tales como sindicatos son elegibles para el seguro colectivo.",
      "El patrocinador del grupo es el dueño de la póliza.",
      "Los participantes en un plan del seguro colectivo reciben certificados del seguro."
    ],
    "correctIndex": 0,
    "explanation": "En el seguro de grupo cada participante recibe un certificado, no una póliza. El patrocinador es el dueño de la póliza maestra, y grupos como los sindicatos pueden ser elegibles.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Todas las siguientes declaraciones son verdaderas concerniente a la opción de acumulación de interés EXCEPTO",
    "answer": "El interés no es tributable ya que permanece dentro de la póliza de seguro.",
    "hint": "El interés no es tributable...",
    "options": [
      "El interés se acredita a una tasa especificada por la póliza.",
      "El dividendo anual se retiene por la compañía.",
      "El poseedor de la póliza tiene el derecho de retirar la acumulación en cualquier momento.",
      "El interés no es tributable ya que permanece dentro de la póliza de seguro."
    ],
    "correctIndex": 3,
    "explanation": "Con la acumulación de interés, la compañía retiene el dividendo y le acredita intereses a la tasa de la póliza; el dueño puede retirar lo acumulado. Esos intereses sí son tributables, aunque el dividendo en sí no lo sea.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Si un asegurado retira una parte del valor suscrito en forma de beneficios acelerados debido a una enfermedad terminal, ¿cómo afectará eso al beneficio de muerte pagadero de la póliza?",
    "answer": "El beneficio de muerte será más pequeño.",
    "hint": "El beneficio de muerte será...",
    "options": [
      "El beneficio de muerte será más grande.",
      "El beneficio por muerte será el mismo que el valor suscrito original.",
      "El beneficio de muerte será más pequeño.",
      "El beneficio de muerte se perderá."
    ],
    "correctIndex": 2,
    "explanation": "Los beneficios acelerados adelantan dinero del beneficio por muerte, así que el pago final al beneficiario queda más pequeño. Guía Cap. 3.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "El número mínimo de los créditos requeridos para ser actualmente aseguró para los beneficios por incapacidad de Seguro Social es",
    "answer": "6 créditos.",
    "hint": "6 créditos.",
    "options": [
      "6 créditos.",
      "10 créditos.",
      "4 créditos.",
      "40 créditos."
    ],
    "correctIndex": 0,
    "explanation": "El estatus de asegurado actual o parcial requiere entre 6 y 13 créditos. Da beneficios limitados y no equivale a estar completamente asegurado. Guía Cap. 4.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Contratos preparados por una sola parte y sometidos a la otra parte en bases de tómalo-o- déjalo se clasifican como contratos",
    "answer": "De adhesión.",
    "hint": "De adhesión.",
    "options": [
      "Aleatorios.",
      "De obligación.",
      "De adhesión.",
      "Unilaterales."
    ],
    "correctIndex": 2,
    "explanation": "Un contrato de adhesión lo prepara una sola parte y la otra solo puede aceptarlo o rechazarlo. En el seguro, la aseguradora redacta el contrato y cualquier ambigüedad se interpreta a favor del asegurado.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Una póliza pagará el beneficio por muerte si el asegurado muere durante el período de pago de prima de 20 años, y no pagará nada si la muerte ocurra después del período de 20 años. ¿Qué tipo de póliza es?",
    "answer": "Término nivelado",
    "hint": "Término nivelado",
    "options": [
      "Vida ordinaria",
      "Término nivelado",
      "Término a la edad especificada",
      "Vida entera con pago limitado"
    ],
    "correctIndex": 1,
    "explanation": "Si la póliza paga solo si la muerte ocurre durante un plazo de 20 años y nada después, es término nivelado. La vida entera de pago limitado sigue cubriendo después de terminar los pagos, hasta los 100 años.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Cuando un asegurado bajo una póliza de seguro de vida murió, el beneficiario designado recibe la cantidad suscrita de la póliza, así como la devolución de todas las primas pagadas. ¿Qué anexo (cláusula adicional) tiene la póliza?",
    "answer": "Devolución de prima",
    "hint": "Devolución de prima",
    "options": [
      "Devolución de prima",
      "Costo de vida",
      "Muerte accidental",
      "Término decreciente"
    ],
    "correctIndex": 0,
    "explanation": "El anexo de devolución de prima paga el beneficio por muerte y, además, devuelve las primas pagadas. Por eso el beneficiario recibe la cantidad suscrita más esas primas.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "En una transferencia directa, ¿cómo es el dinero transferido de un plan a la nueva?",
    "answer": "De un administrador a otro administrador",
    "hint": "De un administrador a otro...",
    "options": [
      "De un administrador a otro administrador",
      "Del participante al nuevo plan",
      "Del administrador al participante",
      "Del plan original al administrador original"
    ],
    "correctIndex": 0,
    "explanation": "En una transferencia directa, el dinero pasa de un administrador a otro administrador, sin pasar por las manos del participante. No hay retención del 20% ni riesgo de perder el plazo de 60 días.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Qué es lo que los individuos utilizan para transferir el riesgo de pérdida a un grupo más grande?",
    "answer": "Seguro",
    "hint": "Seguro",
    "options": [
      "Exposición",
      "Interés asegurable",
      "Indemnidad",
      "Seguro"
    ],
    "correctIndex": 3,
    "explanation": "El seguro es el mecanismo por el cual una persona transfiere el riesgo de pérdida a un grupo más grande. Cada asegurado paga una prima y el fondo común cubre a quien sufre la pérdida.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Una póliza de seguro de vida tiene un propósito legal si ambos de ¿cuáles de los siguientes elementos existen?",
    "answer": "Interés asegurable y consentimiento",
    "hint": "Interés asegurable y consentimiento",
    "options": [
      "El dueño y beneficiarios designados",
      "Oferta y contra oferta",
      "Aseguramiento y reciprocidad",
      "Interés asegurable y consentimiento"
    ],
    "correctIndex": 3,
    "explanation": "Para que un contrato de seguro tenga propósito legal deben existir interés asegurable y consentimiento. El interés asegurable es la posibilidad de pérdida financiera, y el consentimiento debe ser válido.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Un individuo compró una póliza de vida mancomunada por $100,000 para sí mismo y su esposa. Ocho años después, él murió en un accidente automovilístico. ¿Cuánto recibirá su esposa de la póliza?",
    "answer": "$100,000",
    "hint": "$100,000",
    "options": [
      "$200,000",
      "$50,000",
      "Nada",
      "$100,000"
    ],
    "correctIndex": 3,
    "explanation": "La vida mancomunada paga el beneficio completo al morir el primero de los asegurados. Si la póliza es de $100,000, la esposa recibe $100,000 cuando él fallece.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál de los siguientes describe de mejor forma el concepto de que el asegurado paga una pequeña cantidad de prima por una gran cantidad de riesgo por la compañía de seguro?",
    "answer": "Aleatorio",
    "hint": "Aleatorio",
    "options": [
      "Subrogación",
      "Adhesión",
      "Garantía",
      "Aleatorio"
    ],
    "correctIndex": 3,
    "explanation": "El contrato aleatorio implica un intercambio desigual: el asegurado paga una prima pequeña y la compañía asume un riesgo mucho mayor. Si no ocurre la pérdida, la compañía puede no pagar nada.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Una póliza de seguro que solo requiere el pago de una prima a su implementación, proporciona la protección de seguro por la vida del asegurado, y madura a la edad de 100 años del asegurado se llama",
    "answer": "Vida entera de prima única.",
    "hint": "Vida entera de prima única.",
    "options": [
      "Contrato de Dotación Modificada.",
      "Vida entera de prima única.",
      "Vida entera de prima escalonada.",
      "Vida de término nivelado."
    ],
    "correctIndex": 1,
    "explanation": "La prima única financia la póliza completa desde el primer día, por eso crea valor en efectivo de inmediato. Guía Cap. 2.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Cuando un asegurado hace las declaraciones verdaderas en la solicitud y paga la prima requerida, es conocido como",
    "answer": "Consideración",
    "hint": "Consideración",
    "options": [
      "Contrato de adherencia",
      "Propósito legal",
      "Consideración",
      "Aceptación"
    ],
    "correctIndex": 2,
    "explanation": "La consideración del asegurado es pagar la prima y dar las declaraciones de la solicitud; la de la aseguradora es prometer el pago del beneficio. Guía Cap. 1 y Cap. 3.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuáles de los tipos siguientes de riesgo darán lugar a la prima más alta?",
    "answer": "Un riesgo subestándar",
    "hint": "Un riesgo subestándar",
    "options": [
      "Un riesgo preferido",
      "Todos los riesgos pagan las primas iguales.",
      "Un riesgo subestándar",
      "Un riesgo estándar"
    ],
    "correctIndex": 2,
    "explanation": "El riesgo subestándar, o clasificado, es de mayor riesgo y paga la prima más alta. El preferido paga menos y el estándar paga la prima promedio.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Durante qué período de anualidad el dinero acumulado se convierte en una corriente del ingreso?",
    "answer": "Período de anualización",
    "hint": "Período de anualización",
    "options": [
      "Período de conversión",
      "Período de anualización",
      "Período de amortización",
      "Período de pago"
    ],
    "correctIndex": 1,
    "explanation": "La anualidad tiene dos períodos: acumulación, cuando el dinero crece, y anualización o liquidación, cuando lo acumulado se convierte en pagos de ingreso. Guía Cap. 2.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuáles dos términos están asociados directamente con la prima?",
    "answer": "Nivelada o flexible",
    "hint": "Nivelada o flexible",
    "options": [
      "Renovable o convertible",
      "Fija o variable",
      "De término o permanente",
      "Nivelada o flexible"
    ],
    "correctIndex": 3,
    "explanation": "Las primas pueden ser niveladas, como en la vida entera y el término nivelado, o flexibles, como en la vida universal. Renovable y convertible describen opciones de la póliza, no el tipo de prima.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál de los siguientes NO es uno de los tres tipos de cobertura a término según lo que ocurre con el valor suscrito durante el plazo de la póliza?",
    "answer": "Renovable",
    "hint": "Renovable",
    "options": [
      "Nivelado",
      "Renovable",
      "Creciente",
      "Disminuyente"
    ],
    "correctIndex": 1,
    "explanation": "Según lo que ocurre con el valor suscrito, el término puede ser nivelado, creciente o disminuyente. Renovable describe el derecho a continuar la cobertura, no el comportamiento del monto.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál opción es verdadera con respecto a las opciones de no caducidad?",
    "answer": "Requieren ser incluidas en la póliza por ley estatal.",
    "hint": "Requieren ser incluidas en la...",
    "options": [
      "Requieren ser incluidas en la póliza por ley estatal.",
      "Una tabla que demuestra las opciones de no caducidad se debe incluir en la póliza por un período mínimo de 10 años.",
      "Son provisiones opcionales.",
      "Los dueños de pólizas no tienen la autoridad de ejercer las opciones de no caducidad."
    ],
    "correctIndex": 0,
    "explanation": "Las opciones de no caducidad son disposiciones obligatorias: la ley estatal exige incluirlas en las pólizas con valor en efectivo. El dueño puede elegir entre rescate, saldado reducido y término extendido.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Las contribuciones de empleador hechas a un plan calificado",
    "answer": "Son sujetas a requerimientos de adquisición de derechos.",
    "hint": "Son sujetas a requerimientos de...",
    "options": [
      "Pueden discriminar en favor de los empleados valiosos.",
      "Hechas después de impuestos.",
      "Son imponibles anualmente como sueldo.",
      "Son sujetas a requerimientos de adquisición de derechos."
    ],
    "correctIndex": 3,
    "explanation": "Las aportaciones del empleador a un plan calificado están sujetas a adquisición de derechos, o vesting. El plan no puede discriminar a favor de empleados altamente pagados y las aportaciones no se hacen después de impuestos.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Un asegurado ha elegido la opción de liquidación de \"renta conjunta y supervivencia de dos tercios\". ¿Qué significa esto para los beneficiarios?",
    "answer": "El beneficiario que sobrevive continuará recibiendo los dos tercios del beneficio pagado cuando el asegurado estaba vivo.",
    "hint": "El beneficiario que sobrevive continuará...",
    "options": [
      "El beneficiario recibirá los dos tercios de la suma global primero, y un tercio restante será pagado en un cierto plazo.",
      "El beneficiario que sobrevive continuará recibiendo los dos tercios del beneficio pagado cuando el asegurado estaba vivo.",
      "Uno de los beneficiarios recibirá un tercio y el otro los dos tercios de los ingresos cuando el asegurado muera.",
      "El beneficiario recibirá los dos tercios del beneficio total, con un tercio final pagadero cuando el primer beneficiario muera."
    ],
    "correctIndex": 1,
    "explanation": "En la renta conjunta y de supervivencia de dos tercios, al morir uno de los dos el sobreviviente sigue recibiendo dos tercios del pago que se hacía cuando ambos vivían. El ingreso continúa de por vida para el sobreviviente.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Si un asegurado utiliza continuamente la opción de préstamo automático de prima para pagar la prima de la póliza,",
    "answer": "La póliza terminará cuando el valor en efectivo se reduce a nada.",
    "hint": "La póliza terminará cuando el...",
    "options": [
      "La cantidad suscrita de la póliza será reducida por la cantidad del préstamo automático de prima.",
      "El asegurador aumentará la cantidad de prima.",
      "El valor de efectivo continuará aumentando.",
      "La póliza terminará cuando el valor en efectivo se reduce a nada."
    ],
    "correctIndex": 3,
    "explanation": "Si el préstamo automático de prima se usa una y otra vez, el valor en efectivo se va agotando. Cuando ese valor llega a cero, la póliza termina.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál de los siguientes protege al asegurado contra un lapso no intencional de la póliza debido a un no pago de prima?",
    "answer": "Préstamo automático de prima",
    "hint": "Préstamo automático de prima",
    "options": [
      "Opción de seguro pagado reducido",
      "Préstamo automático de prima",
      "Restablecimiento",
      "Término extendido"
    ],
    "correctIndex": 1,
    "explanation": "El préstamo automático de prima evita una caducidad no intencional: si la prima no se paga al terminar el período de gracia, la aseguradora toma un préstamo del valor en efectivo para cubrirla, si hay valor suficiente.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál de las siguientes pólizas se clasificaría como un contrato tradicional de prima nivelada?",
    "answer": "Vida directa (nivelada)",
    "hint": "Vida directa (nivelada)",
    "options": [
      "Vida universal",
      "Vida universal variable",
      "Vida directa (nivelada)",
      "Vida ajustable"
    ],
    "correctIndex": 2,
    "explanation": "La vida directa, u ordinaria, es el contrato tradicional de prima nivelada: la prima y el beneficio se mantienen fijos de por vida. La universal y la ajustable permiten cambiar la prima o la cobertura.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Un padre compra una póliza de seguro de vida a su hija y agrega la enmienda del beneficio de pagador. ¿En cuál de los siguientes escenarios la enmienda renunciará el pago de prima?",
    "answer": "Si el padre se incapacita por más de 6 meses",
    "hint": "Si el padre se incapacita...",
    "options": [
      "Si el padre se incapacita por lo menos un año",
      "Si la hija se incapacita por más de 3 meses",
      "Si la hija se incapacita por cualquier tiempo",
      "Si el padre se incapacita por más de 6 meses"
    ],
    "correctIndex": 3,
    "explanation": "El beneficio del pagador se activa si quien paga la póliza del menor muere o queda incapacitado. La espera habitual de la incapacidad es de 6 meses; si el padre se incapacita por más de ese tiempo, la aseguradora asume las primas.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Una persona asegurada bajo una póliza de seguro de vida colectiva puede hacer una asignación de todo o parte de los incidentes de la propiedad conferida a los asegurados por la póliza o por la ley, a cualquiera de los siguientes EXCEPTO",
    "answer": "Al titular de la póliza.",
    "hint": "Al titular de la póliza.",
    "options": [
      "Al titular de la póliza.",
      "Al beneficiario.",
      "Un miembro de la familia.",
      "Un prestamista."
    ],
    "correctIndex": 0,
    "explanation": "El asegurado de grupo puede ceder sus derechos a un beneficiario, un familiar o un prestamista. No puede cederlos al titular de la póliza, que ya es el dueño del contrato maestro.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál de las siguientes NO constituye una mala declaración pertinente a las prácticas injustas de comercio?",
    "answer": "Hacer comparaciones entre diferentes pólizas",
    "hint": "Hacer comparaciones entre diferentes pólizas",
    "options": [
      "Afirmar que los competidores arbitrariamente incrementarán sus primas cada año",
      "Exagerar los beneficios que provista la póliza",
      "Indicar que la póliza de seguro es una parte de la acción",
      "Hacer comparaciones entre diferentes pólizas"
    ],
    "correctIndex": 3,
    "explanation": "Comparar pólizas de forma honesta no es mala representación. Sí lo es exagerar beneficios, decir que la póliza es una acción o afirmar que los competidores subirán las primas de forma arbitraria.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál de los siguientes documentos deberá ser presentado al solicitante o al titular de la póliza durante el proceso de reemplazo?",
    "answer": "Aviso Concerniente al Reemplazo",
    "hint": "Aviso Concerniente al Reemplazo",
    "options": [
      "Ilustraciones",
      "Formulario de Autorización de Divulgación",
      "Aviso Concerniente al Reemplazo",
      "Guía del Comprador y Resumen de la Póliza"
    ],
    "correctIndex": 2,
    "explanation": "En un reemplazo, el agente debe entregar al solicitante el Aviso Concerniente al Reemplazo, firmado por ambos. También debe listar las pólizas que se van a reemplazar.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál de las declaraciones siguientes es INCORRECTA?",
    "answer": "La sustitución de pólizas de seguros con el propósito de ganar comisiones es legal.",
    "hint": "La sustitución de pólizas de...",
    "options": [
      "Es ilegal estar implicado en cualquier actividad del boicoteo, coerción, o intimidación que se piensa para restringir comercio de la feria o para crear un monopolio.",
      "La discriminación en tarifas, primas, beneficios de póliza, etc. para las personas dentro de la misma clase o con la misma esperanza de vida es ilegal.",
      "La sustitución de pólizas de seguros con el propósito de ganar comisiones es legal.",
      "Es ilegal mala-representar la naturaleza o los hechos verdaderos de una póliza a o de sus beneficios para inducir a un asegurado que entregue una póliza y la substituya por otra."
    ],
    "correctIndex": 2,
    "explanation": "Sustituir pólizas solo para ganar comisiones es churning, y es ilegal. También son ilegales el boicot, la discriminación entre personas de la misma clase y tergiversar una póliza para inducir un reemplazo.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Cuando una aseguradora termina con el nombramiento de un agente, la aseguradora debe hacer todo lo siguiente EXCEPTO",
    "answer": "Proporcionar un aviso previo de 30 días al Comisionado.",
    "hint": "Proporcionar un aviso previo de...",
    "options": [
      "Presentar una notificación por escrito al departamento de seguros dentro de los 30 días de la terminación.",
      "Proporcionar un aviso previo de 30 días al Comisionado.",
      "Asegurarse que los derechos contractuales de los agentes no sean violados.",
      "Proporcionar al agente un aviso previo de 60 días."
    ],
    "correctIndex": 1,
    "explanation": "Al terminar un nombramiento, la aseguradora debe avisar por escrito al Departamento dentro de los 30 días y, por regla general, dar al agente 60 días de aviso previo. No se exige un aviso previo de 30 días al Comisionado.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Quién podría recibir dividendos de un asegurador mutuo?",
    "answer": "Dueños de pólizas",
    "hint": "Dueños de pólizas",
    "options": [
      "Suscriptores",
      "Tenedores de acciones",
      "Agentes",
      "Dueños de pólizas"
    ],
    "correctIndex": 3,
    "explanation": "En una compañía mutua, los dueños de las pólizas pueden recibir dividendos, que son un reembolso de prima no garantizado. Los accionistas reciben utilidades en una compañía de acciones, no en una mutua.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál de las siguientes NO es verdad con respecto a un certificado de autoridad?",
    "answer": "Es necesario únicamente para aseguradoras extranjeras y ajenas.",
    "hint": "Es necesario únicamente para aseguradoras...",
    "options": [
      "Es publicado por el Departamento de Seguro del estado.",
      "Puede ser necesario para realizar transacciones comerciales de seguros en un estado específico.",
      "Es necesario únicamente para aseguradoras extranjeras y ajenas.",
      "Es equivalente a una licencia del seguro."
    ],
    "correctIndex": 2,
    "explanation": "El certificado de autoridad lo necesitan todas las aseguradoras que operan en el estado, no solo las foráneas y ajenas. Lo emite la autoridad de seguros y equivale a la licencia de la compañía.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Si una persona acumula más horas de educación continua de las necesarias para cumplir con los requisitos para un período de 2 años, ¿qué sucederá?",
    "answer": "Las horas extras se contarán para el próximo período.",
    "hint": "Las horas extras se contarán...",
    "options": [
      "Las horas extras se contarán para el próximo período.",
      "Las horas extras serán reembolsadas monetariamente.",
      "Las horas extras no contarán para los requisitos del próximo período.",
      "No pasará nada, las horas no serán reembolsadas o deducidas de las horas del próximo período."
    ],
    "correctIndex": 0,
    "explanation": "Si el agente acumula más horas de educación continua de las necesarias, puede contarlas para el siguiente período. Guía Cap. 5 Parte 1.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Durante el reemplazo del seguro de vida, un asegurador que reemplace debe hacer ¿cuál de los siguientes?",
    "answer": "Obtener una lista de todas las pólizas de seguro de vida que serán reemplazadas",
    "hint": "Obtener una lista de todas...",
    "options": [
      "Designar un nuevo productor para una póliza reemplazada",
      "Garantizar un reemplazo de cada existente póliza",
      "Le enviar una copia de la Notificación acerca del Reemplazo al Departamento de Seguros",
      "Obtener una lista de todas las pólizas de seguro de vida que serán reemplazadas"
    ],
    "correctIndex": 3,
    "explanation": "La aseguradora reemplazante debe obtener una lista de todas las pólizas de vida que serán reemplazadas. También notifica a la aseguradora actual y conserva los archivos de reemplazo durante 3 años.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿En cuál de las siguientes situaciones es legal limitar la cobertura basándose en el estado civil?",
    "answer": "Nunca es legal limitar la cobertura basándose en el estado civil",
    "hint": "Nunca es legal limitar la...",
    "options": [
      "Un divorcio 6 meses antes o después de aplicar para el seguro",
      "Nunca es legal limitar la cobertura basándose en el estado civil",
      "Un número excesivo de divorcios, como lo está definido por el código de seguros",
      "Separación legal durante el proceso de la aplicación"
    ],
    "correctIndex": 1,
    "explanation": "Nunca es legal limitar la cobertura por el estado civil. Negarse a vender o cancelar porque la persona es soltera, divorciada o viuda es discriminación injusta.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "En una transacción de seguros, ¿quién es el principal?",
    "answer": "El asegurador",
    "hint": "El asegurador",
    "options": [
      "El suscriptor",
      "El asegurador",
      "El dueño de la póliza",
      "El productor"
    ],
    "correctIndex": 1,
    "explanation": "En una transacción de seguros, el principal es el asegurador. El productor actúa como su representante; el dueño de la póliza es la otra parte del contrato.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Toda la información siguiente sobre un cliente debe ser utilizado para determinar la idoneidad de anualidad, EXCEPTO",
    "answer": "Edad del beneficiario.",
    "hint": "Edad del beneficiario.",
    "options": [
      "Edad del beneficiario.",
      "Experiencia financiera.",
      "Estado de impuestos.",
      "Ingreso anual."
    ],
    "correctIndex": 0,
    "explanation": "La pertinencia de una anualidad se evalúa con la edad, el ingreso, la situación fiscal, la experiencia financiera y la tolerancia al riesgo del cliente. La edad del beneficiario no es uno de esos factores.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál de las siguientes declaraciones está entre las regulaciones establecidas por la Ley de Sustitución de Florida?",
    "answer": "Proporcionar una declaración escrita de comparación y resumen",
    "hint": "Proporcionar una declaración escrita de...",
    "options": [
      "Proporcionar una declaración escrita de comparación y resumen",
      "Explicar los procedimientos utilizados al proponer un seguro",
      "Definir el comportamiento empresarial apropiado e inapropiado",
      "Devolver la propiedad a su estado original, antes del momento de la pérdida"
    ],
    "correctIndex": 0,
    "explanation": "La Ley de Reemplazo de Florida exige proporcionar una declaración escrita de comparación y un resumen para que el dueño pueda contrastar la póliza actual con la propuesta.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Un productor que no separa el dinero de la prima de sus propios fondos personales es culpable de",
    "answer": "Mezcla.",
    "hint": "Mezcla.",
    "options": [
      "Mezcla.",
      "Robo",
      "Malversación",
      "Hurto."
    ],
    "correctIndex": 0,
    "explanation": "Mezclar las primas con fondos personales viola la responsabilidad fiduciaria del productor. Guía Cap. 5 Parte 2.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Por cuánto tiempo deben las aseguradoras mantener los registros de la información obtenida de los consumidores mayores y otra información utilizada en la formulación de recomendaciones que sirvieron de base para las transacciones de seguros?",
    "answer": "Durante 5 años después de que la transacción de seguro se ha completado por la aseguradora",
    "hint": "Durante 5 años después de...",
    "options": [
      "Durante 3 años",
      "Durante 10 años después de la recomendación inicial",
      "Durante 5 años después de que la transacción de seguro se ha completado por la aseguradora",
      "Durante 6 años después del primer contacto con el consumidor"
    ],
    "correctIndex": 2,
    "explanation": "La información obtenida de consumidores mayores y usada para recomendar una transacción de seguro debe conservarse durante 5 años después de completada la transacción.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Si un titular de licencia cambia su dirección de residencia, ¿dentro de cuántos días se debe notificar al Departamento?",
    "answer": "30",
    "hint": "30",
    "options": [
      "45",
      "30",
      "15",
      "El Departamento sólo necesita ser notificado si cambia la dirección de negocios de un individuo."
    ],
    "correctIndex": 1,
    "explanation": "Si el licenciatario cambia su dirección de residencia, debe notificarlo al Departamento dentro de 30 días. El mismo plazo aplica a cambios de nombre y otros datos de contacto.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál de los siguientes productos de seguro estarán sujetos a la regulación de la solicitación de seguro de vida?",
    "answer": "Póliza de seguro de término",
    "hint": "Póliza de seguro de término",
    "options": [
      "Póliza de seguro grupal",
      "Póliza de seguro de crédito",
      "Póliza de seguro de término",
      "Anualidad"
    ],
    "correctIndex": 2,
    "explanation": "La Ley de Solicitación de Seguros de Vida de Florida aplica a pólizas de término, vida entera y universal. No aplica a anualidades, seguros de grupo ni seguros de vida variables.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "A fin de mantener una licencia de seguros, un agente necesitará satisfacer los requisitos de educación continua de Florida de",
    "answer": "24 horas cada 2 años.",
    "hint": "24 horas cada 2 años.",
    "options": [
      "10 horas cada año.",
      "24 horas cada 2 años.",
      "20 horas cada año.",
      "20 horas cada 2 años."
    ],
    "correctIndex": 1,
    "explanation": "Para mantener la licencia en Florida hay que completar 24 horas de educación continua cada 2 años. Guía Cap. 5 Parte 1.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Quiénes podrían compartir las comisiones de la venta de pólizas?",
    "answer": "Solo los agentes con licencia en la misma línea de autoridad.",
    "hint": "Solo los agentes con licencia...",
    "options": [
      "Solo los agentes con licencia en la misma línea de autoridad.",
      "Agentes con licencia entre sí.",
      "Solo los agentes designados por la misma aseguradora.",
      "Nadie: no se permite compartir comisiones."
    ],
    "correctIndex": 0,
    "explanation": "Las comisiones solo pueden compartirse entre agentes con licencia en la misma línea de autoridad. No se pueden pagar ni compartir con personas sin licencia.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "En el estado de Florida, es ilegal que las comisiones de un licenciatario de negocios controlados excedan ¿qué porcentaje del total en un año?",
    "answer": "50%",
    "hint": "50%",
    "options": [
      "50%",
      "20%",
      "60%",
      "35%"
    ],
    "correctIndex": 0,
    "explanation": "En Florida, el negocio controlado no puede superar el 50% del total en un año. Controlado significa pólizas sobre el propio agente, su familia inmediata o sus socios.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "El cliente de un agente necesita un seguro adicional que la propia aseguradora del agente no puede proporcionar. El agente tiene que solicitar una cobertura adicional a otra entidad aseguradora autorizada. Esta cobertura se conoce como",
    "answer": "En exceso.",
    "hint": "En exceso.",
    "options": [
      "Autorizado.",
      "Rechazado.",
      "En exceso.",
      "Negocio controlado."
    ],
    "correctIndex": 2,
    "explanation": "Cuando la aseguradora del agente no puede dar la cobertura que el cliente necesita y se coloca en otra aseguradora autorizada, esa cobertura se llama en exceso. No es negocio controlado ni una póliza rechazada.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál de los siguientes sería un ejemplo de una situación en la cual un productor está implicado en una práctica comercial injusta de descuento?",
    "answer": "Decirle a un cliente que su primera prima sea renunciada si el cliente compra la póliza del productor.",
    "hint": "Decirle a un cliente que...",
    "options": [
      "Fabricación de declaraciones engañosas sobre un competidor",
      "Decirle a un cliente que su primera prima sea renunciada si el cliente compra la póliza del productor.",
      "Inducir al asegurado que caiga una póliza a favor de otra cuando no está en el mejor interés del asegurado",
      "Cargando a un cliente una prima más alta para la misma póliza que a un otro cliente en la misma clase de asegurados"
    ],
    "correctIndex": 1,
    "explanation": "Decir que se perdona la primera prima si el cliente compra es descuento, o rebating: un incentivo que no está en la póliza. Difamar a un competidor, inducir un reemplazo perjudicial o cobrar de más a alguien de la misma clase son otras prácticas desleales.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Considering the principles of liquidity, how would the policyowner use today's cash values in a life insurance policy? (Según el principio de liquidez, ¿cómo usaría el dueño de la póliza los valores en efectivo de hoy?)",
    "answer": "Use it for emergency expenses",
    "hint": "Use it for emergency expenses",
    "options": [
      "Secure a car loan next year",
      "Use it for emergency expenses",
      "Make a down payment on a home in 5 years",
      "Fund a retirement"
    ],
    "correctIndex": 1,
    "explanation": "La liquidez permite usar hoy el valor en efectivo para un gasto de emergencia. No es un plan para financiar el retiro dentro de años ni para un pago inicial futuro.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuáles de las personas siguientes serían probables establecer un plan de pensión simplificada del empleado (\"SEP\")?",
    "answer": "Empleadores pequeños",
    "hint": "Empleadores pequeños",
    "options": [
      "Los ancianos",
      "Empleadores pequeños",
      "Personal militar",
      "Individuos y familias de ingreso bajo"
    ],
    "correctIndex": 1,
    "explanation": "El SEP está diseñado para empleadores pequeños y personas autoempleadas. Solo aporta el empleador, hasta el 25% del salario, y el dinero va a una IRA a nombre de cada empleado.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál de las siguientes es la principal fuente de información usada por una aseguradora para evaluar un riesgo del asegurado para el seguro de vida?",
    "answer": "Solicitud de seguro",
    "hint": "Solicitud de seguro",
    "options": [
      "Solicitud de seguro",
      "Informe del Agente",
      "Análisis de riesgo",
      "Ley de números grandes"
    ],
    "correctIndex": 0,
    "explanation": "La solicitud es la fuente principal: ahí el solicitante declara edad, salud, ocupación y hábitos. El informe del agente es solo la Parte III de la solicitud y es complementario. Guía Cap. 1, pág. 2. Fuentes de suscripción: la solicitud es la principal.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál de las siguientes pólizas se puede describir como una póliza de vida ajustable con prima flexible?",
    "answer": "Vida Universal",
    "hint": "Vida Universal",
    "options": [
      "Vida Universal",
      "Vida Entera",
      "Vida de Crédito",
      "Vida de Término"
    ],
    "correctIndex": 0,
    "explanation": "La vida universal es una póliza ajustable con prima flexible: el dueño puede cambiar el pago y, dentro de límites, la cobertura. La vida entera tiene prima y beneficio fijos.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál de los siguientes es consideración por parte del asegurador?",
    "answer": "Pagar un reclamo",
    "hint": "Pagar un reclamo",
    "options": [
      "Cantidades de primas disminuyentes",
      "Pagar un reclamo",
      "Aseguramiento",
      "Pagar la prima"
    ],
    "correctIndex": 1,
    "explanation": "La consideración es lo que cada parte entrega. La del asegurador es su promesa de pagar los reclamos; la del asegurado es pagar la prima. La asegurabilidad es una condición que se evalúa, no algo que se entrega. Guía Cap. 1, pág. 5 y Cap. 3, pág. 7. Consideración (asegurador = promesa de pagar reclamos).",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Un asegurado compra una póliza de seguro de vida y designa a sus padres como beneficiarios. Puede cambiar a sus beneficiarios en cualquier momento. ¿Qué tipo de designación del beneficiario tiene esta póliza?",
    "answer": "Revocable",
    "hint": "Revocable",
    "options": [
      "Primario",
      "Irrevocable",
      "Contingente",
      "Revocable"
    ],
    "correctIndex": 3,
    "explanation": "Si el dueño puede cambiar a los beneficiarios en cualquier momento, la designación es revocable. Una designación irrevocable solo se cambia con el permiso escrito del beneficiario.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Todos los siguientes son verdaderos sobre el seguro de vida de grupo EXCEPTO",
    "answer": "El empleador es el beneficiario.",
    "hint": "El empleador es el beneficiario.",
    "options": [
      "El empleador es el beneficiario.",
      "Por lo general, no se requiere evidencia de asegurabilidad.",
      "Por lo general, se escribe como seguro a término anual renovable.",
      "Los empleados son los asegurados."
    ],
    "correctIndex": 0,
    "explanation": "En el seguro de grupo el empleador es el dueño de la póliza maestra, no el beneficiario. Los empleados son los asegurados, suelen cubrirse con término anual renovable y por lo general no presentan examen médico.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Un asegurador envía una póliza de seguro por correo. Cuando el asegurador renuncia al control de la póliza, la póliza se considera",
    "answer": "Entregada.",
    "hint": "Entregada.",
    "options": [
      "Entregada.",
      "Emitida.",
      "Enviada.",
      "Cedida. (en inglés: Relinquished)"
    ],
    "correctIndex": 0,
    "explanation": "Es la entrega constructiva: cuando la aseguradora suelta el control de la póliza (por ejemplo, al enviarla por correo) se considera entregada aunque el cliente aún no la tenga. 'Relinquished' solo repite la pregunta; 'cedida' es una asignación que hace el dueño. Guía Cap. 1, pág. 4. Entrega de la póliza (constructive delivery).",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál de los siguientes es verdad con respecto a una anualidad de vida mancomunada?",
    "answer": "Los pagos paran en la primera muerte.",
    "hint": "Los pagos paran en la...",
    "options": [
      "Los pagos paran en la última muerte.",
      "Los pagos van al censualista que sobrevive después de la primera muerte.",
      "Los pagos van a un beneficiario sobre la última muerte.",
      "Los pagos paran en la primera muerte."
    ],
    "correctIndex": 3,
    "explanation": "En la anualidad de vida mancomunada, los pagos se detienen en la primera muerte. Si se quiere que el sobreviviente siga cobrando, hay que elegir la opción mancomunada y de superviviente.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Como suscriptor de campo de una aseguradora, un productor tiene todas las siguientes responsabilidades EXCEPTO",
    "answer": "Emitir pólizas a nombre de la aseguradora.",
    "hint": "Emitir pólizas a nombre de...",
    "options": [
      "Emitir pólizas a nombre de la aseguradora.",
      "Completar solicitudes.",
      "Solicitar contratos de seguros.",
      "Cobrar la prima."
    ],
    "correctIndex": 0,
    "explanation": "El productor completa solicitudes, solicita contratos y puede cobrar la prima, pero no emite pólizas a nombre de la aseguradora. La emisión corresponde a la compañía.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cómo varían las primas de las pólizas de vida variable universal de las de las pólizas de vida entera variable?",
    "answer": "Las primas son flexibles.",
    "hint": "Las primas son flexibles.",
    "options": [
      "Las primas son flexibles.",
      "Las primas son niveladas.",
      "Las primas disminuyen automáticamente durante la vigencia de la póliza.",
      "Las primas aumentan automáticamente durante la vigencia de la póliza."
    ],
    "correctIndex": 0,
    "explanation": "La vida universal variable tiene primas flexibles, como la universal. La vida entera variable conserva la prima fija y nivelada de la vida entera.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál de las siguientes NO es una exclusión estándar en las pólizas de seguro de vida?",
    "answer": "Incapacidad",
    "hint": "Incapacidad",
    "options": [
      "Ocupación peligrosa",
      "Incapacidad",
      "Aviación",
      "Guerra y servicio militar"
    ],
    "correctIndex": 1,
    "explanation": "Las exclusiones estándar incluyen guerra o servicio militar, aviación y ocupaciones peligrosas. La incapacidad no es una exclusión del beneficio por muerte; de hecho, existe el anexo de exención de prima.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Cuando murió la esposa de J, el comenzó a recibir beneficios en la cantidad fija de su elección. Se le dijo que recibiría pagos por esta cantidad hasta que los beneficios se agotaran y que si el moría, el beneficiario contingente recibiría el resto de los pagos por la misma cantidad. ¿Qué opción de liquidación usó J?",
    "answer": "Cantidad fija",
    "hint": "Cantidad fija",
    "options": [
      "Período fijo",
      "Mancomunado y último sobreviviente",
      "Cantidad fija",
      "Solo interés"
    ],
    "correctIndex": 2,
    "explanation": "En la opción de cantidad fija se define el monto de cada pago y el plazo varía hasta agotar el beneficio. Guía Cap. 3.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál de los siguientes calificaría como una transacción sospechosa y requeriría que se presente un SAR?",
    "answer": "Múltiples transferencias bancarias de la cuenta en la cantidad de $5,000",
    "hint": "Múltiples transferencias bancarias de la...",
    "options": [
      "Una extracción única en la cantidad de $20,000",
      "Depósitos mensuales en la cuenta en la cantidad de $4,000",
      "Extracciones mensuales en la cantidad de $3,000",
      "Múltiples transferencias bancarias de la cuenta en la cantidad de $5,000"
    ],
    "correctIndex": 3,
    "explanation": "La Ley Patriota exige reportar actividad sospechosa de $5,000 o más. Varias transferencias de $5,000 pueden indicar estructuración y requieren un SAR; un retiro único grande no es, por sí solo, el supuesto del reporte.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "En el caso de que el beneficiario de una anualidad fallezca durante el periodo de acumulación y hay un beneficiario nombrado en la anualidad, los beneficios de la anualidad se le pagarán",
    "answer": "Al beneficiario nombrado.",
    "hint": "Al beneficiario nombrado.",
    "options": [
      "Al pariente más cercano.",
      "Al beneficiario nombrado.",
      "A la compañía de seguros.",
      "Al patrimonio del titular de la anualidad."
    ],
    "correctIndex": 1,
    "explanation": "Si el censualista o el titular muere durante la acumulación y hay un beneficiario nombrado, el valor de la anualidad se paga a ese beneficiario. No pasa primero al pariente más cercano ni se queda la compañía.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Los dividendos recibidos en pólizas de seguro de vida participantes son",
    "answer": "No tributables ya que se acreditan a las primas no usadas.",
    "hint": "No tributables ya que se...",
    "options": [
      "Tributables ya que se acreditan a la inversión.",
      "Tributables ya que se acreditan a las primas no usadas.",
      "No tributables ya que se acreditan a la inversión.",
      "No tributables ya que se acreditan a las primas no usadas."
    ],
    "correctIndex": 3,
    "explanation": "El dividendo de una póliza participante es una devolución de la prima que se pagó de más, no una ganancia de inversión. Por eso no tributa. Solo tributan los intereses que esos dividendos generen. Guía Cap. 4, pág. 15 y Cap. 3, pág. 16. Dividendos = devolución de prima no usada (no tributables).",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Las respuestas a las preguntas en una solicitud de seguro se llaman declaraciones verídicas, y como tales,",
    "answer": "Se creen para ser verdades al mejor del conocimiento del aspirante.",
    "hint": "Se creen para ser verdades...",
    "options": [
      "No son verdades.",
      "Son garantías.",
      "Se creen para ser verdades al mejor del conocimiento del aspirante.",
      "Son absolutamente verdades."
    ],
    "correctIndex": 2,
    "explanation": "Las respuestas de la solicitud son representaciones: se creen verdaderas según el mejor conocimiento del solicitante. Las garantías, que deben ser absolutamente ciertas, no se usan en las solicitudes de vida. Guía Cap. 1, pág. 2 (y repaso pág. 7). Representaciones vs. garantías.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "El beneficiario de la anualidad paga su prima de anualidad en el catorceno día de cada mes. ¿Cuál de los siguientes enunciados describe de mejor forma este arreglo?",
    "answer": "Nivelado",
    "hint": "Nivelado",
    "options": [
      "Nivelado",
      "Simple",
      "Suma global",
      "Flexible"
    ],
    "correctIndex": 0,
    "explanation": "Pagar la misma cantidad el mismo día de cada mes es una prima nivelada. No es flexible, porque el monto no cambia, ni de suma global, porque no se paga todo de una vez.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Dónde se invierten las primas de anualidades fijas?",
    "answer": "Una cuenta general",
    "hint": "Una cuenta general",
    "options": [
      "Una cuenta separada",
      "Una anualidad variable",
      "Una cuenta general",
      "Un fondo de cercar"
    ],
    "correctIndex": 2,
    "explanation": "Las primas de una anualidad fija se invierten en la cuenta general de la aseguradora, que garantiza la tasa. La cuenta separada corresponde a los productos variables.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál de los siguientes indica la persona sobre cuya vida se determina la cantidad del ingreso de la anualidad?",
    "answer": "El censualista",
    "hint": "El censualista",
    "options": [
      "El asegurado",
      "El dueño",
      "El censualista",
      "El beneficiario"
    ],
    "correctIndex": 2,
    "explanation": "En una anualidad, la persona sobre cuya vida se calculan los pagos es el censualista (annuitant). 'Asegurado' es un término del seguro de vida, no de la anualidad. Guía Cap. 2 Tal Cual, pág. 10. Censualista (annuitant).",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "En una solicitud de seguro de vida, todas las siguientes firmas son requeridas EXCEPTO",
    "answer": "El suscriptor de la oficina central.",
    "hint": "El suscriptor de la oficina...",
    "options": [
      "El asegurado.",
      "El agente.",
      "El dueño (si es diferente al asegurado).",
      "El suscriptor de la oficina central."
    ],
    "correctIndex": 3,
    "explanation": "Firman la solicitud el asegurado, el dueño (si es otra persona) y el agente. El suscriptor de la oficina central solo la revisa después para aprobar o rechazar el riesgo; no firma. Guía Cap. 1, pág. 2. Firmas necesarias: cliente, agente y dueño.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Quién puede solicitar los cambios en los pagos de primas, valor nominal, préstamos y planes de pólizas?",
    "answer": "El dueño de la póliza",
    "hint": "El dueño de la póliza",
    "options": [
      "El productor",
      "El beneficiario",
      "El dueño de la póliza",
      "El beneficiario contingente"
    ],
    "correctIndex": 2,
    "explanation": "Solo el dueño de la póliza puede pedir cambios de prima, valor nominal, préstamos o planes. El productor y los beneficiarios no tienen esos derechos de propiedad.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Una póliza de vida entera que genera un valor en efectivo inmediato es una póliza de",
    "answer": "Prima única.",
    "hint": "Prima única.",
    "options": [
      "Pago limitado.",
      "Prima continua.",
      "Vida variable.",
      "Prima única."
    ],
    "correctIndex": 3,
    "explanation": "La prima única financia la póliza completa desde el primer día, por eso crea valor en efectivo de inmediato. Guía Cap. 2.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Seguro variable y anualidades variables están regulados por",
    "answer": "SEC, FINRA, y Departamento de Seguros.",
    "hint": "SEC, FINRA, y Departamento de...",
    "options": [
      "Departamentos de seguros sólo.",
      "NAIC.",
      "SEC y FINRA sólo.",
      "SEC, FINRA, y Departamento de Seguros."
    ],
    "correctIndex": 3,
    "explanation": "Los productos variables son a la vez un valor (inversión) y un seguro. La SEC y FINRA regulan la parte de valores y el Departamento de Seguros del estado regula la parte de seguro. La palabra 'sólo' deja a uno por fuera. Guía Cap. 2 Tal Cual, pág. 12. Variables: regulación doble (SEC/FINRA + estado).",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "S set up an individual retirement account that her employer is now contributing to. Her employer's contributions are not included in her gross income. What kind of retirement plan does S have? (S abrió una IRA a la que ahora aporta su empleador; esos aportes no se incluyen en su ingreso bruto. ¿Qué plan tiene?)",
    "answer": "Simplified Employee Pension (SEP)",
    "hint": "Simplified Employee Pension (SEP)",
    "options": [
      "401(k)",
      "SIMPLE",
      "Simplified Employee Pension (SEP)",
      "HR-10 (Keogh)"
    ],
    "correctIndex": 2,
    "explanation": "En un SEP, el empleador aporta a la IRA del empleado y esas aportaciones no se incluyen en el ingreso bruto del empleado. El SIMPLE, en cambio, recibe aportes del empleado y del empleador.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál de las siguientes enmiendas paga al beneficiario un beneficio de muerte que sea doble o triple la cantidad suscrita si la muerte del asegurado fue causada por un accidente según lo definido en la póliza?",
    "answer": "Muerte accidental",
    "hint": "Muerte accidental",
    "options": [
      "Asegurabilidad garantizada",
      "Muerte accidental",
      "Doble indemnización",
      "Peligro cubierto"
    ],
    "correctIndex": 1,
    "explanation": "El anexo de muerte accidental paga un beneficio adicional, a menudo el doble o el triple, si la muerte resulta de un accidente según la definición de la póliza. También se le llama doble indemnización cuando paga el doble.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "An aleatory contract is based on what kind of exchange? (Un contrato aleatorio se basa en qué tipo de intercambio?)",
    "answer": "Unequal exchange of values",
    "hint": "Unequal exchange of values",
    "options": [
      "Exchange of equal obligations",
      "Equal amounts for pay in and pay out",
      "Balanced benefits",
      "Unequal exchange of values"
    ],
    "correctIndex": 3,
    "explanation": "Un contrato aleatorio depende de un evento incierto: el asegurado paga relativamente poco y puede recibir mucho, o nada. Por eso el intercambio de valores es desigual. Guía Cap. 1, pág. 6. Aspectos únicos: contrato aleatorio.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Qué tipo de seguro podría realizar la función de la acumulación de valor en efectivo?",
    "answer": "Vida entera",
    "hint": "Vida entera",
    "options": [
      "Vida entera",
      "Vida de crédito",
      "Vida de término",
      "Término creciente"
    ],
    "correctIndex": 0,
    "explanation": "La vida entera acumula valor en efectivo. El término, incluido el creciente, y el seguro de crédito no acumulan ese ahorro.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "What is the cost of coverage based on for group life insurance? (¿En qué se basa el costo del seguro de vida de grupo?)",
    "answer": "The average age and the ratio of men to women",
    "hint": "The average age and the...",
    "options": [
      "The ratio of men to women",
      "The insureds' individual ages",
      "The average age",
      "The average age and the ratio of men to women"
    ],
    "correctIndex": 3,
    "explanation": "El costo del seguro de vida de grupo se basa en la edad promedio del grupo y en la proporción de hombres y mujeres. No se calcula con la edad individual de cada asegurado.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál disposición puede ser añadida a una póliza de vida permanente, sin costo alguno, que asegura que la póliza no caducará mientras haya valor en efectivo?",
    "answer": "Préstamo automático de prima",
    "hint": "Préstamo automático de prima",
    "options": [
      "Modo de primas",
      "Préstamo automático de prima",
      "Primas vencidas",
      "Solicitud para reducir primas"
    ],
    "correctIndex": 1,
    "explanation": "El préstamo automático de prima puede añadirse a una póliza permanente y evita la caducidad mientras haya valor en efectivo suficiente para cubrir la prima. Se activa después del período de gracia.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál es el término usado para el período de tiempo durante el cual un censualista hace pagos en una anualidad?",
    "answer": "Período de acumulación",
    "hint": "Período de acumulación",
    "options": [
      "Período de anualidad",
      "Período de edificación de prima",
      "Período de acumulación",
      "Período de \"loading\""
    ],
    "correctIndex": 2,
    "explanation": "El período durante el cual se hacen pagos a la anualidad es el período de acumulación. Después viene la anualización, cuando lo acumulado se convierte en pagos de ingreso.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "A life insurance policy qualifies as a Modified Endowment Contract (MEC) if the amount of premium paid exceeds the amount that would have provided paid-up insurance in how many years? (Una póliza se vuelve MEC si la prima pagada supera lo que la habría dejado pagada en cuántos años?)",
    "answer": "7 years",
    "hint": "7 years",
    "options": [
      "7 years",
      "5 years",
      "3 years",
      "The life of the policy"
    ],
    "correctIndex": 0,
    "explanation": "La prueba de los 7 pagos del IRS: si en los primeros 7 años se paga más de lo necesario para dejar la póliza pagada en 7 años, se convierte en MEC y pierde ventajas fiscales. Guía Cap. 4, pág. 15. MEC: prueba de 7 pagos.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Un asegurado y su esposa han tenido recientemente un niño. ¿Qué enmienda permitiría que aseguraran a este niño por un período de tiempo limitado en una cantidad especificada?",
    "answer": "La enmienda a término para hijos",
    "hint": "La enmienda a término para...",
    "options": [
      "La enmienda de pagador",
      "La enmienda a término para hijos",
      "La enmienda de término de cónyuge",
      "La enmienda de otro asegurado"
    ],
    "correctIndex": 1,
    "explanation": "El anexo de término para hijos cubre específicamente a los niños por un tiempo limitado y un monto fijo. Cuando hay una opción específica y otra general ('otro asegurado'), gana la específica. Guía Cap. 3, pág. 4–5. Anexo de término para hijos.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál de los siguientes elementos de un contrato de seguro requiere un pago de prima?",
    "answer": "Consideración",
    "hint": "Consideración",
    "options": [
      "Propósito legal",
      "Oferta y aceptación",
      "Partes competentes",
      "Consideración"
    ],
    "correctIndex": 3,
    "explanation": "La consideración del asegurado es pagar la prima y dar las declaraciones de la solicitud; la de la aseguradora es prometer el pago del beneficio. Guía Cap. 1 y Cap. 3.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál de los siguientes NO permitiría el pago de Beneficios de Muerte Acelerados?",
    "answer": "Incapacidad permanentemente",
    "hint": "Incapacidad permanentemente",
    "options": [
      "Enfermedad terminal",
      "Incapacidad permanentemente",
      "Exigir un trasplante de órganos para el asegurado para sobrevivir",
      "Institucionalización permanente"
    ],
    "correctIndex": 1,
    "explanation": "Los beneficios acelerados se adelantan por enfermedad terminal, confinamiento o una condición grave como la necesidad de un trasplante. Una incapacidad permanente, por sí sola, no es el supuesto típico de ese adelanto.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Qué significa la aplicación de contrato de adhesión?",
    "answer": "Puesto que el asegurado no participa en la preparación del contrato, cualquier ambigüedad sería resuelta en el favor del asegurado.",
    "hint": "Puesto que el asegurado no...",
    "options": [
      "El asegurado no recibe más del valor de la pérdida.",
      "El poseedor del contrato tiene los poderes máximos de promesa.",
      "El asegurador puede ir a otro para que lo represente.",
      "Puesto que el asegurado no participa en la preparación del contrato, cualquier ambigüedad sería resuelta en el favor del asegurado."
    ],
    "correctIndex": 3,
    "explanation": "En un contrato de adhesión la aseguradora escribe todo y el cliente solo lo acepta o lo rechaza. Como el cliente no redactó nada, cualquier ambigüedad se interpreta a su favor. Guía Cap. 1, pág. 6. Contrato de adhesión.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál distribución de una póliza dotal modificada está sujeta a impuestos como ingreso al momento de ser recibida al grado que el valor en efectivo del contrato exceda su inversión antes del pago?",
    "answer": "Ambos, entrega parcial en efectivo y préstamo de póliza",
    "hint": "Ambos, entrega parcial en efectivo...",
    "options": [
      "Ninguno, ni entrega parcial en efectivo ni préstamo de póliza",
      "Entrega parcial en efectivo",
      "Ambos, entrega parcial en efectivo y préstamo de póliza",
      "Préstamo de póliza"
    ],
    "correctIndex": 2,
    "explanation": "En un MEC el IRS trata como distribución gravable todo lo que se saque por encima de lo invertido: tanto los retiros parciales como los préstamos, con orden LIFO y 10% de penalidad antes de 59½. Guía Cap. 4, pág. 15. MEC: retiros Y préstamos tributan (LIFO).",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Bajo qué circunstancia recibiría el beneficio de muerte el beneficiario contingente?",
    "answer": "Si el beneficiario primario muere antes del asegurado",
    "hint": "Si el beneficiario primario muere...",
    "options": [
      "Si el beneficiario primario muere antes del asegurado",
      "Si está designado por el beneficiario principal",
      "Si el beneficiario terciario muere antes del asegurado",
      "Si está designado por el asegurado"
    ],
    "correctIndex": 0,
    "explanation": "El contingente es el suplente: cobra solo si el primario ya murió cuando muere el asegurado. Estar designado es requisito para todos los beneficiarios, no la condición para que el contingente cobre. Guía Cap. 3, pág. 11. Beneficiario contingente.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Un empleado ha ganado 6 cuartos de cobertura durante los 13 cuartos anteriores. ¿Qué estado de la cobertura el empleado tiene con Seguridad Social?",
    "answer": "Asegurado actualmente",
    "hint": "Asegurado actualmente",
    "options": [
      "Sin seguro",
      "Asegurado con condiciones",
      "Asegurado actualmente",
      "Asegurado totalmente"
    ],
    "correctIndex": 2,
    "explanation": "Actualmente asegurado (currently insured) significa tener 6 trimestres de cobertura en los últimos 13. Totalmente asegurado son 40 trimestres. 'Asegurado con condiciones' no existe. Guía Cap. 4, pág. 14. Seguro Social: actualmente asegurado (6 de 13) vs. totalmente (40).",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál de las siguientes es una razón admisible para que una compañía pueda disputar el pago de una reclamación basada en declaraciones de la solicitud?",
    "answer": "Creen que la solicitud contiene información engañosa.",
    "hint": "Creen que la solicitud contiene...",
    "options": [
      "Creen que la solicitud contiene información engañosa.",
      "Creen que el individuo murió demasiado pronto después de solicitar la póliza.",
      "No desean pagar el beneficio de muerte porque ya han pagado la cantidad prevista de beneficios de muerte este año.",
      "Creen que la solicitud es efectiva."
    ],
    "correctIndex": 0,
    "explanation": "Durante el período de incontestabilidad, la aseguradora puede disputar el pago si la solicitud contiene información engañosa o materialmente falsa. No puede negar el reclamo solo porque la muerte ocurrió pronto o porque ya pagó otros beneficios ese año.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál de los siguientes es verdad con respecto a la opción de liquidación de la anualidad pura?",
    "answer": "Proporciona el beneficio mensual más alto.",
    "hint": "Proporciona el beneficio mensual más...",
    "options": [
      "Garantiza el ingreso por un período de tiempo especificado.",
      "El beneficiario recibirá un reembolso del principal.",
      "Proporciona el beneficio mensual más alto.",
      "Garantiza que todos los ingresos serán pagados."
    ],
    "correctIndex": 2,
    "explanation": "La anualidad pura (vida directa) no garantiza nada después de la muerte del censualista. Como la aseguradora no asume esa garantía, puede pagar el monto mensual más alto. Guía Cap. 2 Tal Cual, pág. 11. Anualidad pura (vida directa) = pago mensual más alto.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Tras recibir una herencia en un solo pago, una persona desea utilizar el dinero para generar ingresos de por vida. Esta persona compra una anualidad y desea comenzar a recibir los pagos dentro de dos meses. ¿Qué tipo de anualidad le permitiría lograrlo?",
    "answer": "Anualidad inmediata con prima única",
    "hint": "Anualidad inmediata con prima única",
    "options": [
      "Anualidad inmediata con prima única",
      "Anualidad inmediata con prima flexible",
      "Anualidad diferida con prima única",
      "Anualidad diferida con prima flexible"
    ],
    "correctIndex": 0,
    "explanation": "La herencia se paga de una sola vez (prima única) y los pagos empiezan en 2 meses, es decir, antes de 12 meses (inmediata). Solo 'inmediata con prima única' cumple las dos condiciones. Hoja adicional Cap. 2, pág. 2 (inmediata <12 meses). SPIA.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál de los siguientes sería verdad de las opciones de liquidación de período fijo y de la cantidad fija?",
    "answer": "Ambos garantizan que el principal y el interés serán pagados completamente.",
    "hint": "Ambos garantizan que el principal...",
    "options": [
      "La cantidad de instalaciones disminuye después de cierto período del tiempo.",
      "La cantidad de pagos se basa en la expectativa de vida del beneficiario.",
      "Ambos garantizan que el principal y el interés serán pagados completamente.",
      "Ambos garantizan los pagos para la vida del beneficiario."
    ],
    "correctIndex": 2,
    "explanation": "Tanto el período fijo como la cantidad fija garantizan que se paguen el principal y los intereses. Ninguna de las dos garantiza pagos de por vida; esa es la renta vitalicia.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cómo distribuye el seguro las consecuencias financieras de pérdidas individuales?",
    "answer": "Transfiere el riesgo a todos los asegurados.",
    "hint": "Transfiere el riesgo a todos...",
    "options": [
      "Retiene las consecuencias financieras.",
      "Transfiere el riesgo a asociados del asegurado.",
      "Transfiere el riesgo a todos los asegurados.",
      "Transfiere el riesgo a un número menor de personas."
    ],
    "correctIndex": 2,
    "explanation": "El seguro reparte la pérdida de uno entre todos los asegurados: cada uno paga una prima pequeña y de ese fondo común se paga al que sufre la pérdida. Funciona mejor con más personas (ley de los grandes números).· Transferencia de riesgo / riesgo compartido.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Toda la información siguiente debe ser incluida en una solicitud de seguro de vida EXCEPTO",
    "answer": "Pólizas de seguro de salud en vigor.",
    "hint": "Pólizas de seguro de salud...",
    "options": [
      "El informe del agente, en su caso.",
      "Información médica sobre el solicitante.",
      "Seguro de vida con otras compañías de seguros.",
      "Pólizas de seguro de salud en vigor."
    ],
    "correctIndex": 3,
    "explanation": "La solicitud tiene la Parte I general (que incluye otros seguros de vida), la Parte II médica y la Parte III, el informe del agente. Los seguros de salud vigentes no son relevantes para un seguro de vida. Guía Cap. 1, pág. 2. Partes de la solicitud (I general, II médica, III agente).",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Bajo la Ley de Informes Imparciales de Crédito, si un consumidor cuestiona la exactitud de la información contenida en un informe de investigación o del consumidor, la agencia de informes debe",
    "answer": "Responder a la queja de consumidor.",
    "hint": "Responder a la queja de...",
    "options": [
      "Mandar una copia certificada del informe en si al consumidor.",
      "Defender el informe si la agencia considera que es exacto.",
      "Responder a la queja de consumidor.",
      "Cambiar el informe."
    ],
    "correctIndex": 2,
    "explanation": "Bajo la FCRA, si el consumidor disputa su informe, la agencia está obligada a responder: reinvestigar y corregir si resulta erróneo. No basta con defenderlo, y no se cambia sin investigar. Guía Cap. 1, pág. 3. FCRA: la agencia debe responder/reinvestigar.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "En una póliza de seguro de vida variable, todos los siguientes activos se mantienen en la cuenta general de la compañía de seguros EXCEPTO",
    "answer": "Los valores de rescate en efectivo.",
    "hint": "Los valores de rescate en...",
    "options": [
      "Cantidades por beneficios incidentales",
      "Reservas de cantidad suscrito.",
      "Reservas de mortalidad.",
      "Los valores de rescate en efectivo."
    ],
    "correctIndex": 3,
    "explanation": "En una póliza variable el valor en efectivo se invierte en la cuenta separada porque sube y baja con el mercado. Las reservas y beneficios que la aseguradora garantiza se quedan en su cuenta general. Guía Cap. 2 Tal Cual, pág. 9 y 12. Variable: valor en efectivo en cuenta separada.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál de las declaraciones siguientes es verdad con respecto a planes SIMPLE?",
    "answer": "Las contribuciones y las ganancias son diferidas de impuestos hasta que los fondos se retiren.",
    "hint": "Las contribuciones y las ganancias...",
    "options": [
      "El empleador puede contribuir hasta el 5% de la remuneración anual del empleado.",
      "El empleado no puede contribuir al plan.",
      "Las contribuciones y las ganancias son diferidas de impuestos hasta que los fondos se retiren.",
      "El empleador no puede contribuir al plan."
    ],
    "correctIndex": 2,
    "explanation": "En el SIMPLE aportan tanto el empleado (de su sueldo) como el empleador (obligado, match hasta 3%). Es un plan calificado: aportes y ganancias crecen con impuestos diferidos hasta que se retiran. Guía Cap. 4, pág. 5. SIMPLE (empleado y empleador aportan; match hasta 3%).",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál de los siguientes NO es verdad con respecto a una anualidad diferida?",
    "answer": "Los pagos del ingreso comienzan en el plazo de un año de la fecha de la compra.",
    "hint": "Los pagos del ingreso comienzan...",
    "options": [
      "Se utiliza para acumular los fondos para el retiro.",
      "Puede ser comprado con una sola suma global.",
      "Los pagos del ingreso comienzan en el plazo de un año de la fecha de la compra.",
      "La anualidad incrementa diferido de impuestos."
    ],
    "correctIndex": 2,
    "explanation": "Una anualidad diferida empieza a pagar después de 12 meses de la compra; si empieza dentro de un año, es inmediata. Por eso C es la afirmación falsa que pide la pregunta. Hoja adicional Cap. 2, pág. 2. Diferida: pagos después de 12 meses.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Un par casado desea incluir a la familia entera en su póliza de vida entera bajo una sola enmienda. ¿Cuál de las enmiendas siguientes los ayudará a alcanzar esa meta?",
    "answer": "Término de familia",
    "hint": "Término de familia",
    "options": [
      "Término de otros asegurados",
      "Término de familia",
      "Término de niños",
      "Término inclusivo"
    ],
    "correctIndex": 1,
    "explanation": "El anexo de término familiar cubre al cónyuge y a todos los hijos en un solo anexo, que es justo lo que pide la pareja. Es más específico que 'otros asegurados'. Guía Cap. 3, pág. 5. Anexo de término familiar.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál de los siguientes tiene el derecho de cambiar una opción de liquidación en una póliza de seguro de vida?",
    "answer": "El dueño de la póliza en cualquier momento durante la vida del asegurado",
    "hint": "El dueño de la póliza...",
    "options": [
      "Un beneficiario después de la muerte del dueño de la póliza",
      "Un beneficiario en cualquier momento",
      "El asegurado",
      "El dueño de la póliza en cualquier momento durante la vida del asegurado"
    ],
    "correctIndex": 3,
    "explanation": "El dueño de la póliza puede cambiar la opción de liquidación en cualquier momento mientras el asegurado viva. El beneficiario no puede cambiarla a su antojo, sobre todo si hay cláusula de derroche.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Debido a una lesión, un asegurado no ha podido trabajar por 9 meses. Pagó la prima de la póliza de su seguro de vida durante los primeros 6 meses de incapacidad, pero no tuvo que pagar nada durante los 3 meses restantes, pero la póliza permaneció vigente. La póliza incluye",
    "answer": "Enmienda de exoneración de prima.",
    "hint": "Enmienda de exoneración de prima.",
    "options": [
      "Opciones sin riesgo de pérdida.",
      "Beneficios de asegurabilidad garantizada.",
      "Enmienda de exoneración de prima.",
      "Cláusula de facilidad de pagos."
    ],
    "correctIndex": 2,
    "explanation": "La exención de prima libera al asegurado del pago si queda totalmente incapacitado, tras una espera habitual de 6 meses. Por eso pagó 6 meses y luego la póliza siguió vigente sin que él pagara.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál de los siguientes está garantizado bajo una póliza de seguro de vida variable?",
    "answer": "Beneficio por muerte mínimo",
    "hint": "Beneficio por muerte mínimo",
    "options": [
      "Beneficio por muerte mínimo",
      "Rendimiento de las acciones",
      "Valor en efectivo",
      "Tasa de interés"
    ],
    "correctIndex": 0,
    "explanation": "En una póliza variable el valor en efectivo, el rendimiento y la tasa dependen del mercado. Lo único garantizado es un beneficio por muerte mínimo. Guía Cap. 2 Tal Cual, pág. 9. Vida variable: solo garantiza beneficio por muerte mínimo.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál de las siguientes son características del seguro de vida de término nivelado?",
    "answer": "Protección temporera, renovabilidad, ningún valor en efectivo",
    "hint": "Protección temporera, renovabilidad, ningún valor...",
    "options": [
      "Cobertura hasta la edad de 100 años, valor en efectivo, y primas altas",
      "Protección temporera, renovabilidad, ningún valor en efectivo",
      "Opción de ajustar la prima, y aumentos automáticos en el valor nominal a cierta edad",
      "Provisiones de no caducidad y beneficios en vida"
    ],
    "correctIndex": 1,
    "explanation": "El término nivelado da protección temporal, puede ser renovable y no tiene valor en efectivo. La cobertura hasta los 100 años y el ahorro interno corresponden a la vida permanente.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "La provisión que dispone el acuerdo básico entre el asegurador y el asegurado e indica la promesa del asegurador de pagar el beneficio de muerte sobre la muerte del asegurado se llama",
    "answer": "Cláusula de Seguro.",
    "hint": "Cláusula de Seguro.",
    "options": [
      "Declaraciones.",
      "Pago de Reclamos.",
      "Cláusula de Seguro.",
      "Consideración."
    ],
    "correctIndex": 2,
    "explanation": "La cláusula de seguro (insuring clause) es la provisión escrita en la póliza que establece el acuerdo básico y la promesa de pagar. La consideración es un elemento del contrato, no una cláusula. Guía Cap. 3, pág. 7. Cláusula de seguro (insuring clause).",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Todos los siguientes podrían ser considerados como descuentos si se ofrecen a un asegurado en la venta de seguro EXCEPTO",
    "answer": "Dividendos de un asegurador mutuo",
    "hint": "Dividendos de un asegurador mutuo",
    "options": [
      "Dividendos de un asegurador mutuo",
      "Una oferta de empleo.",
      "Oferta de participación en comisiones generadas por la venta.",
      "Acciones, valores o bonos."
    ],
    "correctIndex": 0,
    "explanation": "Rebating es dar al cliente algo de valor que no está en la póliza para inducir la compra (empleo, parte de la comisión, acciones). Los dividendos de una mutual están en el contrato y son para todos, así que no lo son. Guía Cap. 5 Parte 2, pág. 7. Rebating: dividendos de mutual NO son descuento.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Dos personas de la misma edad, estado de salud y esperanza de vida se aplican para la cobertura de seguro individual. Cuando las pólizas son emitidas por la misma compañía de seguros, las primas son diferentes en función de la raza de los asegurados. ¿Qué esto se llama?",
    "answer": "Discriminación injusta",
    "hint": "Discriminación injusta",
    "options": [
      "Discriminación injusta",
      "Aseguramiento negligente",
      "Difamación",
      "Mala-representación"
    ],
    "correctIndex": 0,
    "explanation": "Cobrar primas distintas a personas del mismo riesgo solo por su raza es discriminación injusta. La raza no es un factor de riesgo permitido para fijar la tarifa.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Una aseguradora ha recogido recientemente información de un consumidor mayor, y utilizó dicha información para hacer recomendaciones con respecto a las transacciones de seguro. ¿Durante cuántos años se debe mantener esta información después de que la transacción se ha completado?",
    "answer": "5 años",
    "hint": "5 años",
    "options": [
      "10 años",
      "1 año",
      "5 años",
      "3 años"
    ],
    "correctIndex": 2,
    "explanation": "La información de consumidores mayores usada para hacer recomendaciones debe conservarse 5 años después de completada la transacción. Ese es el plazo de la norma de pertinencia en Florida.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál de los siguientes NO es considerado elegible para un seguro de vida grupal?",
    "answer": "Una cooperativa de crédito que necesita la cobertura sólo para sus mejores 10 empleados",
    "hint": "Una cooperativa de crédito que...",
    "options": [
      "Un grupo deudor",
      "Un sindicato",
      "Un grupo de empleador público con 5 miembros",
      "Una cooperativa de crédito que necesita la cobertura sólo para sus mejores 10 empleados"
    ],
    "correctIndex": 3,
    "explanation": "El seguro de grupo debe cubrir a todos los miembros elegibles; escoger solo a los 10 mejores empleados es selección. Grupos deudores, sindicatos y empleadores, aun pequeños, sí son elegibles. Guía Cap. 4, pág. 9 / Cap. 6, pág. 10. Grupos elegibles: no se puede escoger solo a algunos.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Dentro de cuántos días después de recibir una comunicación escrita de reemplazo debe una aseguradora existente proporcionarle al dueño de póliza un resumen de la póliza?",
    "answer": "10 días",
    "hint": "10 días",
    "options": [
      "7 días",
      "10 días",
      "5 días",
      "15 días"
    ],
    "correctIndex": 1,
    "explanation": "Cuando la aseguradora existente recibe el aviso de reemplazo, tiene 10 días para enviar al dueño un resumen de su póliza para que compare. Guía Cap. 6, pág. 7. Aseguradora existente: resumen en 10 días.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿En qué capacidad se mantendrán las primas cobradas por parte de la compañía de seguro por un agente?",
    "answer": "Fiduciaria",
    "hint": "Fiduciaria",
    "options": [
      "Descuento",
      "Debito",
      "Fiduciaria",
      "Seguridad"
    ],
    "correctIndex": 2,
    "explanation": "Las primas que cobra el agente se mantienen en capacidad fiduciaria: son fondos en fideicomiso y deben entregarse a quien corresponda. No son dinero personal del agente.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Un titular de póliza que compre una póliza de seguro individual y luego pida un reembolso dentro de las 2 semanas posteriores a la entrega de la póliza recibirá",
    "answer": "Un reembolso total de prima.",
    "hint": "Un reembolso total de prima.",
    "options": [
      "Un reembolso total de prima.",
      "Ningún reembolso de prima.",
      "Un reembolso parcial de prima.",
      "Un reembolso solo de la prima no devengada."
    ],
    "correctIndex": 0,
    "explanation": "Dos semanas son 14 días, el período de mirada gratis en Florida. Si el dueño devuelve la póliza dentro de ese plazo desde la entrega, recibe el reembolso total de la prima.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "El cónyuge del dueño de la póliza fue designado como el principal beneficiario de una póliza de seguro de vida emitido 3 años atrás. El año pasado, la pareja se divorció. ¿Cuál de las siguientes afirmaciones es cierta con respecto a la designación de beneficiario de su ex cónyuge?",
    "answer": "La designación será anulada.",
    "hint": "La designación será anulada.",
    "options": [
      "La designación será anulada.",
      "La designación no se verá afectada por el divorcio.",
      "La designación se cambiará a irrevocable.",
      "La designación se cambiará por beneficiario secundario."
    ],
    "correctIndex": 0,
    "explanation": "En Florida, designar al cónyuge como beneficiario se anula automáticamente con el divorcio, salvo que el asegurado deje por escrito que desea mantenerlo. La póliza en sí no se cancela.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuántas horas de educación continua debe completar un agente recién licenciado cada 2 años?",
    "answer": "24",
    "hint": "24",
    "options": [
      "24",
      "20",
      "10",
      "32"
    ],
    "correctIndex": 0,
    "explanation": "Los requisitos de educación continua se cumplen cada 2 años. Guía Cap. 5 Parte 1.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál de los siguientes tipos de pólizas NO estaría sujeto a las regulaciones de solicitación de seguro de vida?",
    "answer": "Anualidades",
    "hint": "Anualidades",
    "options": [
      "Seguro de vida a término",
      "Pólizas de seguro de vida universal.",
      "Anualidades",
      "Pólizas ofrecidas por una sociedad fraternal de beneficencia."
    ],
    "correctIndex": 2,
    "explanation": "Las anualidades no están sujetas a la Ley de Solicitación de Seguros de Vida. Esa ley sí aplica al término, la vida entera y la universal.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Todo lo siguiente podría calificar como un grupo para el propósito de comprar seguro de vida grupal EXCEPTO",
    "answer": "Una asociación con 35 personas.",
    "hint": "Una asociación con 35 personas.",
    "options": [
      "Un sindicato.",
      "Una asociación con 35 personas.",
      "Un fideicomiso de empleador múltiple.",
      "Un empleador individual con 14 empleados."
    ],
    "correctIndex": 1,
    "explanation": "Una asociación califica como grupo solo si tiene al menos 100 miembros, así que con 35 no califica. Sindicatos, fideicomisos de varios empleadores y empleadores de cualquier tamaño sí califican. Guía Cap. 4, pág. 9. Asociación: mínimo 100 miembros.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Si un agente quiere representar a más de un asegurador, ¿cuál de las siguientes afirmaciones será verdad?",
    "answer": "El agente debe ser nombrado por cada asegurador.",
    "hint": "El agente debe ser nombrado...",
    "options": [
      "No se requieren citas.",
      "El agente debe recibir una cita de varias líneas por parte del Departamento.",
      "El agente sólo necesitaría una cita del asegurador más grande.",
      "El agente debe ser nombrado por cada asegurador."
    ],
    "correctIndex": 3,
    "explanation": "Si el agente representa a más de un asegurador, debe estar nombrado por cada uno. Un solo nombramiento no cubre a todas las compañías.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Todos los siguientes son verdaderos con respecto a las responsabilidades fiduciarias de un productor EXCEPTO",
    "answer": "Los productores pueden mezclar fondos personales con fondos de la empresa.",
    "hint": "Los productores pueden mezclar fondos...",
    "options": [
      "Todo el dinero debe ser contabilizado y pagado a la parte apropiada.",
      "Un productor que no paga los fondos fiduciarios a la compañía representada es culpable de robo.",
      "Los productores pueden mezclar fondos personales con fondos de la empresa.",
      "Un productor que reciba dinero para la venta o negociación de un contrato de seguro debe mantener los fondos en una cuenta fiduciaria separada."
    ],
    "correctIndex": 2,
    "explanation": "El deber fiduciario prohíbe mezclar las primas con el dinero personal (commingling). Contabilizar todo, considerar robo no entregarlas y usar una cuenta separada sí son deberes. Guía Cap. 5 Parte 2, pág. 4. Fiduciaria: prohibido mezclar fondos.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Un agente aconseja a asegurado que él substituya su póliza de seguro de vida por una otra póliza similar. El agente está aconsejando esto, sin embargo, para el propósito único de ganar a una comisión. ¿Qué violación el agente ha confiado?",
    "answer": "\"Churning\"",
    "hint": "\"Churning\"",
    "options": [
      "Publicidad falsa",
      "Conmutación",
      "Fraude de reemplazo",
      "\"Churning\""
    ],
    "correctIndex": 3,
    "explanation": "Reemplazar una póliza por otra similar, sin beneficio para el cliente y solo para ganar comisión, es churning. Twisting (conmutación) implica engaño o tergiversación para hacer el cambio. Guía Cap. 5 Parte 2, pág. 2–3. Churning (solo para ganar comisión) vs. twisting (engaño).",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "El Agente R es acusado de cometer un delito en otro estado, y es condenado a 1 año de prisión. ¿Quién está obligado a informar de los cargos al Departamento de Servicios Financieros de Florida?",
    "answer": "El Agente R",
    "hint": "El Agente R",
    "options": [
      "El tribunal",
      "El Agente R",
      "Los cargos no necesitan ser divulgados debido a que el delito fue cometido en otro estado.",
      "La policía estatal"
    ],
    "correctIndex": 1,
    "explanation": "El propio agente debe reportar al DFS, dentro de 30 días, una condena por un delito con pena de 1 año o más, aunque haya ocurrido en otro estado. No es tarea del tribunal ni de la policía. Guía Cap. 5 Parte 1, pág. 14. El agente reporta cargos de delito grave en 30 días.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Durante qué período un nuevo asegurado de una póliza de vida tiene derecho a revisar la póliza y devolverla para obtener un reembolso completo?",
    "answer": "Dentro de 14 días después de la entrega de la póliza",
    "hint": "Dentro de 14 días después...",
    "options": [
      "Dentro de los 14 días anteriores a su fecha de vigencia",
      "Después de recibir la póliza, pero solo con la aprobación previa del agente",
      "Dentro de 14 días después de la entrega de la póliza",
      "Dentro de los 30 días de la compra"
    ],
    "correctIndex": 2,
    "explanation": "El nuevo asegurado puede revisar la póliza y devolverla dentro de 14 días después de la entrega, con reembolso completo. No necesita la aprobación previa del agente.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Entre la gente en la misma clase y esperanza de vida, ¿cuál de los factores siguientes se puede utilizar para influir en las tarifas de las primas?",
    "answer": "Ocupación",
    "hint": "Ocupación",
    "options": [
      "Ascendencia",
      "Ocupación",
      "Estado civil",
      "Raza"
    ],
    "correctIndex": 1,
    "explanation": "Entre personas de la misma clase y esperanza de vida, la ocupación sí puede influir en la prima si representa un riesgo real, como un piloto o un bombero. La raza, la ascendencia y el estado civil no pueden usarse para discriminar.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Según los términos de la póliza o de un acuerdo entre el asegurado, el titular de la póliza colectiva, y la aseguradora; la persona asegurada no podrá hacer ¿cuál de las siguientes cosas?",
    "answer": "Asignar una prima adecuada como lo prefiera",
    "hint": "Asignar una prima adecuada como...",
    "options": [
      "Asignar la totalidad o una parte de la propiedad",
      "Ejercer el privilegio de conversión",
      "Asignar una prima adecuada como lo prefiera",
      "Reservar el derecho de nombrar a un beneficiario"
    ],
    "correctIndex": 2,
    "explanation": "La prima la determina siempre la aseguradora; el asegurado no puede asignarla 'como lo prefiera'. Sí puede ceder su cobertura, convertirla y nombrar beneficiario. Guía Cap. 4, pág. 9–11 / Cap. 6, pág. 10. Seguro de grupo: el asegurado no fija la prima.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Una compañía de seguros que es propiedad de los asegurados se le llama",
    "answer": "Compañía mutua.",
    "hint": "Compañía mutua.",
    "options": [
      "Compañías de acciones.",
      "Asegurador fraternal.",
      "Intercambios recíprocos.",
      "Compañía mutua."
    ],
    "correctIndex": 3,
    "explanation": "Una compañía mutua es propiedad de sus asegurados, los dueños de pólizas. Una compañía de acciones es propiedad de los accionistas.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Qué regulación de seguros de Florida estableció un esquema de comportamiento empresarial apropiado e inapropiado para los agentes de seguros de vida?",
    "answer": "La Ley de Solicitud de Seguros de Vida de Florida",
    "hint": "La Ley de Solicitud de...",
    "options": [
      "La Asociación de Garantía de Seguros de Florida",
      "La Ley de Solicitud de Seguros de Vida de Florida",
      "La Ley de Reemplazo de Florida",
      "El Código de Ética de la Asociación de Seguros y Asesores Financieros de Florida"
    ],
    "correctIndex": 1,
    "explanation": "La Ley de Solicitación de Seguros de Vida de Florida establece qué conductas son apropiadas o no para el agente al vender. FLAHIGA solo es un fondo para cuando una aseguradora quiebra. Guía Cap. 6, pág. 2–3. Ley de Solicitación de Seguros de Vida.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "En una póliza de vida de grupo con un beneficio de muerte de más de $ 50,000",
    "answer": "Costo de la prima por encima de $50,000 está sujeta a impuestos como ingreso para el empleado.",
    "hint": "Costo de la prima por...",
    "options": [
      "Costo de la prima está sujeta a impuestos para el empleador.",
      "Costo de la prima está diferido de impuestos.",
      "Costo de la prima por encima de $50,000 está sujeta a impuestos como ingreso para el empleado.",
      "Costo de la prima por debajo de $50,000 está sujeta a impuestos como ingresos de los asegurados."
    ],
    "correctIndex": 2,
    "explanation": "En el seguro de vida de grupo, el costo de la cobertura hasta $50,000 no tributa. El costo de la parte que excede los $50,000 se suma al ingreso del empleado y paga impuestos. Guía Cap. 4, pág. 10. Regla de los $50,000 en grupo.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "En el estado de Florida, ¿cuál de las siguientes entidades del gobierno es responsable de la administración y la regulación de los seguros?",
    "answer": "El Departamento de los Servicios Financieros",
    "hint": "El Departamento de los Servicios...",
    "options": [
      "La Asociación de Garantías de Seguros de Florida",
      "La Oficina de Investigaciones de Agencias y Agentes",
      "El Departamento de los Servicios Financieros",
      "El Comisionado"
    ],
    "correctIndex": 2,
    "explanation": "El Departamento de Servicios Financieros (DFS), bajo el CFO, administra y regula los seguros y a los agentes en Florida. FLAHIGA solo paga en quiebras y el Comisionado dirige la OIR. Guía Cap. 5 Parte 1, pág. 5–7. CFO / DFS / OIR / FLAHIGA.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "La licencia de un agente puede suspenderse, cancelarse o revocarse por todos los siguientes motivos EXCEPTO",
    "answer": "Sin saberlo, asegurar en exceso cualquier riesgo de seguro de propiedad.",
    "hint": "Sin saberlo, asegurar en exceso...",
    "options": [
      "Tergiversar cualquier póliza de seguro.",
      "Sin saberlo, asegurar en exceso cualquier riesgo de seguro de propiedad.",
      "Obtener una licencia para realizar negocios controlados únicamente.",
      "Venta de un valor no registrado que requería registro."
    ],
    "correctIndex": 1,
    "explanation": "Para suspender una licencia tiene que haber mala conducta o intención. Asegurar en exceso 'sin saberlo' no tiene intención, así que no es motivo. Tergiversar, sacar licencia solo para negocio controlado y vender valores no registrados sí lo son. Guía Cap. 5 Parte 2, pág. 2 y 4–5. Causas de suspensión: \"sin saberlo\" no es violación (sí \"a sabiendas\").",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Por cuánto tiempo requiere la ley que los agentes mantengan los registros de las transacciones correspondientes a los pagos de primas?",
    "answer": "3 años",
    "hint": "3 años",
    "options": [
      "5 años",
      "3 años",
      "2 años",
      "4 años"
    ],
    "correctIndex": 1,
    "explanation": "La ley exige que el agente guarde los registros de sus transacciones (pagos de primas, pólizas) por al menos 3 años. Guía Cap. 5 Parte 1, pág. 15. Registros de transacciones del agente: 3 años.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Un asegurado no declaró intencionalmente un hecho material en la solicitud por el seguro. Esto sería considerado",
    "answer": "Ocultación.",
    "hint": "Ocultación.",
    "options": [
      "Ocultación.",
      "Mala-representación.",
      "Coerción.",
      "Evitación."
    ],
    "correctIndex": 0,
    "explanation": "No declarar a propósito un hecho importante es ocultación: callarse. Mala representación es decir algo falso. Guía Cap. 5 Parte 2, pág. 6–7. Ocultación (callar un hecho material).",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Garantizar futuros dividendos se considera un acto injusto o engañoso conocido como",
    "answer": "Mala representación.",
    "hint": "Mala representación.",
    "options": [
      "Conmutación.",
      "Mala representación.",
      "Declaraciones financieras falsas",
      "Descuento."
    ],
    "correctIndex": 1,
    "explanation": "Los dividendos futuros nunca están garantizados. Prometerlos es dar información falsa sobre la póliza, es decir, mala representación.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Un agente ha completado 28 horas de educación continua para renovar su licencia. Tras la renovación, se da cuenta de que ella tiene 4 horas adicionales de crédito. ¿Qué pasará con esas horas extras?",
    "answer": "Serán traspasadas al siguiente período de dos años.",
    "hint": "Serán traspasadas al siguiente período...",
    "options": [
      "Se perderán.",
      "El agente puede recibir un reembolso por las horas extras.",
      "Se aplicarán como crédito extra para darle mayor importancia al agente ante el Departamento.",
      "Serán traspasadas al siguiente período de dos años."
    ],
    "correctIndex": 3,
    "explanation": "En Florida las horas de educación continua que sobran se traspasan al siguiente período de dos años; no se pierden ni se reembolsan.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Cuando los agentes, corredores, o solicitantes manejan las primas del asegurador, están actuando en ¿qué capacidad?",
    "answer": "Como un fiduciario",
    "hint": "Como un fiduciario",
    "options": [
      "Una persona física",
      "Como un fiduciario",
      "Como un agente administrativo general",
      "Representante legal con poder"
    ],
    "correctIndex": 1,
    "explanation": "Quien maneja las primas de la aseguradora las tiene en confianza, como dinero ajeno, así que actúa como fiduciario.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Durante cuánto tiempo deben las aseguradoras existentes conservar registros de las notificaciones de reemplazo?",
    "answer": "3 años",
    "hint": "3 años",
    "options": [
      "3 años",
      "2 años",
      "Las aseguradoras existentes no están obligadas a conservar estos registros.",
      "7 años"
    ],
    "correctIndex": 0,
    "explanation": "Las aseguradoras deben conservar los registros de las notificaciones de reemplazo durante 3 años.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Se emiten a los participantes bajo un plan de seguro de vida colectivo grupal",
    "answer": "Certificados de seguro.",
    "hint": "Certificados de seguro.",
    "options": [
      "Pólizas maestras.",
      "Certificados de seguro.",
      "Ambas pólizas y certificados.",
      "Los números de identificación de los participantes."
    ],
    "correctIndex": 1,
    "explanation": "En el seguro de grupo, el dueño (empleador) recibe la póliza maestra y cada participante recibe un certificado de seguro como prueba de su cobertura.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál de los siguientes términos se refiere a la solicitación, negociación, ejecución o asesoría relacionada con un contrato de seguro?",
    "answer": "Transacción de seguros",
    "hint": "Transacción de seguros",
    "options": [
      "Interés asegurable",
      "Publicidad",
      "Transacción de seguros",
      "Rescisión"
    ],
    "correctIndex": 2,
    "explanation": "Transacción de seguros es el término legal que incluye solicitar, negociar, ejecutar o asesorar sobre un contrato de seguro.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Según el reglamento de reemplazo de los seguros de vida, el reemplazo de seguro de vida se define como un proceso en el que",
    "answer": "Una nueva póliza se compra y una vieja póliza se convierte en póliza reducida prepagada.",
    "hint": "Una nueva póliza se compra...",
    "options": [
      "Una nueva póliza se compra y una vieja póliza se convierte en póliza reducida prepagada.",
      "Una póliza caducada sea repuesta en un tiempo determinado.",
      "Seguro de término se cambia a la póliza de vida entera.",
      "Una póliza de vida ordinaria se convierte en una póliza de seguro de vida universal."
    ],
    "correctIndex": 0,
    "explanation": "Hay reemplazo cuando se compra una póliza nueva y la vieja se cancela, se entrega o se convierte en seguro reducido prepagado. Restablecer o convertir dentro de la misma póliza no lo es.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Un asegurador que opera para uno o más fines sociales, educativos, benéficos, o religiosos en beneficio de sus miembros se conoce como un asegurador",
    "answer": "Fraternal.",
    "hint": "Fraternal.",
    "options": [
      "Recíproco.",
      "Mutuo.",
      "Fraternal.",
      "De acciones."
    ],
    "correctIndex": 2,
    "explanation": "Un asegurador fraternal es una organización sin fines de lucro (social, educativa, benéfica o religiosa) que asegura solo a sus miembros.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Si un asegurador designa a un representante de servicio al cliente, ¿en cuál de las siguientes entidades necesita ser registrada la cita del agente?",
    "answer": "En el Departamento.",
    "hint": "En el Departamento.",
    "options": [
      "NAIC",
      "En ninguna. Sólo los nombramientos de agentes y tasadores deben ser registrados",
      "En el Departamento.",
      "Asociación de Garantía"
    ],
    "correctIndex": 2,
    "explanation": "Todos los nombramientos, incluido el de un representante de servicio al cliente, se registran ante el Departamento (DFS).",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Un asegurador incorporado bajo las leyes de otro estado, pero haciendo negocios en este estado se considera",
    "answer": "Extranjero. (= foráneo)",
    "hint": "Extranjero. (= foráneo)",
    "options": [
      "Multinacional.",
      "Extranjero. (= foráneo)",
      "Extranjero.",
      "Doméstico."
    ],
    "correctIndex": 1,
    "explanation": "Una aseguradora constituida en otro estado de EE.UU. que hace negocios aquí es foránea. Si fuera de otro país sería extranjera, y en su propio estado, doméstica.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Si un asegurado de una póliza de seguro de vida tiene 64 años de edad o más, el asegurador debe informarle de ¿cuál de los siguientes?",
    "answer": "El derecho del asegurado de designar un destinatario secundario para recibir una copia de los avisos de caducidad de póliza",
    "hint": "El derecho del asegurado de...",
    "options": [
      "El derecho del asegurado a un período extendido de vistazo gratis",
      "El derecho del asegurado a una copia en letra grande de la póliza si es necesario",
      "El derecho del asegurado de designar un destinatario secundario para recibir una copia de los avisos de caducidad de póliza",
      "El derecho del asegurado a nombrar a un fiduciario para ejercer los derechos de propiedad bajo la póliza"
    ],
    "correctIndex": 2,
    "explanation": "Para asegurados de 64 años o más, la aseguradora debe informarles de su derecho a designar un destinatario secundario que reciba copia de los avisos de caducidad, para evitar que la póliza se pierda por olvido.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál es el requisito de edad mínima para ingresar a un contrato de seguro de vida en este estado?",
    "answer": "15",
    "hint": "15",
    "options": [
      "16",
      "18",
      "15",
      "21"
    ],
    "correctIndex": 2,
    "explanation": "En Florida una persona puede contratar un seguro de vida o anualidad desde los 15 años; para ser agente se necesitan 18.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál de los siguientes se requeriría para completar los requisitos de licencias para productores?",
    "answer": "Un representante de servicio al cliente que discute las pólizas",
    "hint": "Un representante de servicio al...",
    "options": [
      "Un supervisor de agencia, cuyas acciones no incluyen la venta de seguros",
      "Un funcionario de un asegurador que no recibe comisiones",
      "Un representante de servicio al cliente que discute las pólizas",
      "Una persona cuyas actividades se limiten a la publicidad de seguros"
    ],
    "correctIndex": 2,
    "explanation": "Requiere licencia quien discute o explica pólizas con clientes, como un representante de servicio al cliente. Supervisores que no venden, funcionarios sin comisión y la publicidad no la requieren.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Si un licenciatario cambia su dirección, ¿dentro de cuántos días debe notificar al departamento?",
    "answer": "30",
    "hint": "30",
    "options": [
      "30",
      "15",
      "90",
      "10"
    ],
    "correctIndex": 0,
    "explanation": "Cualquier cambio de dirección se notifica al Departamento dentro de 30 días.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "En un plan grupal de solo empleador, ¿cuál es el nombre de la póliza que se le emite al empleador?",
    "answer": "Contrato maestro",
    "hint": "Contrato maestro",
    "options": [
      "Contrato entre empleador y asegurador",
      "Contrato maestro",
      "Certificado de seguro",
      "Certificado de autoridad"
    ],
    "correctIndex": 1,
    "explanation": "En un plan de un solo empleador, al empleador se le emite el contrato maestro. Cada empleado recibe un certificado de seguro, no el contrato maestro.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál de los siguientes es verdad con respecto a la prima en pólizas del término?",
    "answer": "La prima es nivelada por el término de la póliza.",
    "hint": "La prima es nivelada por...",
    "options": [
      "La prima es nivelada por el término de la póliza.",
      "La prima en las pólizas de seguro de término no se basa en la edad del asegurado.",
      "Solamente el término nivelado tiene una prima nivelada.",
      "Término disminuyente tendrá una prima que disminuye."
    ],
    "correctIndex": 0,
    "explanation": "En las pólizas de término, la prima es nivelada durante el plazo, salvo en el anual renovable, donde sube cada año. En el término decreciente baja el beneficio, no la prima.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál de las siguientes es una clasificación de riesgo utilizadas por los suscriptores de seguros de vida?",
    "answer": "Estándar (normal)",
    "hint": "Estándar (normal)",
    "options": [
      "Excelente",
      "Pobre",
      "Arriesgado",
      "Estándar (normal)"
    ],
    "correctIndex": 3,
    "explanation": "Los suscriptores clasifican el riesgo como preferido, estándar o subestándar. Estándar, o normal, es el riesgo promedio, con prima promedio.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál es el otro término para la opción de liquidación del \"pago en efectivo\"?",
    "answer": "Suma global",
    "hint": "Suma global",
    "options": [
      "Cantidad principal",
      "Cantidad suscrita",
      "Suma global",
      "Producto"
    ],
    "correctIndex": 2,
    "explanation": "El pago en efectivo del beneficio por muerte también se llama suma global: se entrega todo de una vez. Es la opción de liquidación por defecto si no se elige otra.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál es la ventaja de reinstalación de una póliza en vez de solicitar una nueva?",
    "answer": "La edad original se utiliza para determinar la prima.",
    "hint": "La edad original se utiliza...",
    "options": [
      "Los valores de efectivo han ganado interés mientras que la póliza fue caducada.",
      "La prueba de la asegurabilidad no se requiere.",
      "La edad original se utiliza para determinar la prima.",
      "La cantidad suscrita puede ser aumentada."
    ],
    "correctIndex": 2,
    "explanation": "La ventaja de reinstalar, en vez de comprar una póliza nueva, es que se conserva la edad original para calcular la prima. Hay que pagar atrasos con intereses y presentar prueba de asegurabilidad.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Un asegurado y su esposa tienen una colisión de frente. El marido muere inmediatamente, y la esposa muere 10 días más adelante. La compañía paga el beneficio de muerte a los bienes del asegurado. Esto indica que la póliza de seguro de vida tenía una disposición de",
    "answer": "Desastre común.",
    "hint": "Desastre común.",
    "options": [
      "Segundo en morir.",
      "Muerte accidental.",
      "Vida de último sobreviviente.",
      "Desastre común."
    ],
    "correctIndex": 3,
    "explanation": "Si el asegurado y el beneficiario mueren en el mismo accidente y el beneficio se paga al patrimonio del asegurado, operó la cláusula de desastre común. Se asume que el beneficiario murió primero.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál de los siguientes aspirantes NO calificaría para un plan Keogh?",
    "answer": "Alguien quien trabaja 400 horas al año.",
    "hint": "Alguien quien trabaja 400 horas...",
    "options": [
      "Alguien quien trabaja para un individuo auto empleado.",
      "Alguien quien trabaja 400 horas al año.",
      "Alguien quien ha sido empleado por más de 12 meses.",
      "Alguien quien es mayor de 25 años de edad."
    ],
    "correctIndex": 1,
    "explanation": "Los planes calificados pueden excluir a quien no cumple 1,000 horas al año. Quien trabaja solo 400 horas no calificaría para participar en un Keogh.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál de las siguientes declaraciones referentes a acuerdos de compra y venta es verdad?",
    "answer": "Normalmente se fundan con una póliza de seguro de vida.",
    "hint": "Normalmente se fundan con una...",
    "options": [
      "Normalmente se fundan con una póliza de seguro de vida.",
      "Pagan en el caso de una emergencia médica.",
      "Las primas son deducibles como gastos de negocios.",
      "Los beneficios recibidos se consideran un ingreso gravable."
    ],
    "correctIndex": 0,
    "explanation": "Los acuerdos de compra y venta normalmente se financian con seguro de vida sobre los socios. Las primas no son deducibles como las de un gasto ordinario, y el beneficio se usa para comprar la parte del socio fallecido.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Si se toman los beneficios de seguro de vida en una suma global, estos se obtienen",
    "answer": "Libres de impuestos federales.",
    "hint": "Libres de impuestos federales.",
    "options": [
      "Sin interés.",
      "Deducibles de impuestos.",
      "Parcialmente libres de impuestos.",
      "Libres de impuestos federales."
    ],
    "correctIndex": 3,
    "explanation": "Si el beneficiario cobra el beneficio de vida en suma global, ese monto está libre del impuesto federal sobre la renta. No es una deducción: simplemente no se incluye como ingreso gravable.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "El asegurado se suicidó 6 meses después de su póliza de seguro de vida se publicó. El asegurador va a",
    "answer": "Reembolsar la prima.",
    "hint": "Reembolsar la prima.",
    "options": [
      "Pagar el beneficio completo al beneficiario.",
      "Pagar nada.",
      "Reembolsar la prima.",
      "Pagar el valor efectivo de la póliza."
    ],
    "correctIndex": 2,
    "explanation": "Si el suicidio ocurre dentro de los primeros 2 años de la póliza, la aseguradora no paga el beneficio por muerte y reembolsa las primas. Después de 2 años, el suicidio ya no es exclusión.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿En qué momento una póliza puede entrar en vigor?",
    "answer": "Cuando la primera prima se paga y la póliza ha sido entregada",
    "hint": "Cuando la primera prima se...",
    "options": [
      "Cuando la solicitud es firmada y el cheque se le da al agente al momento de la solicitud",
      "Cuando la primera prima se paga y la póliza ha sido entregada",
      "Después de que el asegurador evalúa la póliza",
      "Cuando el asegurador aprueba la solicitud"
    ],
    "correctIndex": 1,
    "explanation": "Si la prima no se pagó con la solicitud, la póliza entra en vigor cuando se paga la primera prima y se entrega el contrato. Si la prima se pagó con la solicitud y hubo recibo condicional, la cobertura puede empezar antes, según las condiciones de ese recibo.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Qué tipo de prima tiene una póliza de Vida Ordinaria?",
    "answer": "Una prima nivelada por toda la vida del asegurado",
    "hint": "Una prima nivelada por toda...",
    "options": [
      "Una prima nivelada por toda la vida del asegurado",
      "Una prima anual en aumento para la duración de la vida del asegurado",
      "Una prima anual decreciente para la duración de la vida del asegurado",
      "Una prima anual variable para la duración de la vida del asegurado"
    ],
    "correctIndex": 0,
    "explanation": "La vida ordinaria es vida entera de prima continua: se paga una prima nivelada durante toda la vida del asegurado. El beneficio y la prima no cambian.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "El tipo de póliza que se puede cambiar a partir de una póliza que no acumula valor en efectivo por otra que lo hace es una póliza de",
    "answer": "Término convertible.",
    "hint": "Término convertible.",
    "options": [
      "Término decreciente.",
      "Término convertible.",
      "Término renovable.",
      "Vida entera."
    ],
    "correctIndex": 1,
    "explanation": "El término convertible permite cambiar una póliza sin valor en efectivo por una permanente que sí lo acumula, sin prueba de asegurabilidad. Renovable solo continúa el mismo término.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál de las siguientes características de la póliza de vida entera de equidad indexada NO es fija?",
    "answer": "Crecimiento del valor en efectivo",
    "hint": "Crecimiento del valor en efectivo",
    "options": [
      "Periodo de la póliza",
      "Crecimiento del valor en efectivo",
      "Prima",
      "Beneficio de muerte"
    ],
    "correctIndex": 1,
    "explanation": "En la vida entera de equidad indexada, la prima, el plazo y el beneficio por muerte son fijos; lo que no es fijo es el crecimiento del valor en efectivo, ligado a un índice y protegido por un piso mínimo.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "El propósito de la Ley de Informes Justos de Crédito es",
    "answer": "Proteger a consumidores contra la circulación de la información personal o financiera inexacta u obsoleta.",
    "hint": "Proteger a consumidores contra la...",
    "options": [
      "Proteger a consumidores contra la selección adversa.",
      "Proteger a consumidores contra la circulación de la información personal o financiera inexacta u obsoleta.",
      "Asegurar que consumidores reciben una copia de los informes investigativos del consumidor.",
      "Asegurar la cobertura para todos los aspirantes."
    ],
    "correctIndex": 1,
    "explanation": "La FCRA protege al consumidor contra la circulación de información personal o financiera inexacta u obsoleta. No garantiza cobertura a todos los solicitantes ni impide la selección adversa.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "En el caso de que un solicitante haya entregado una solicitud incompleta, ¿cuál sería la acción correcta que el asegurador debería tomar?",
    "answer": "Devolver la solicitud al solicitante para que la complete",
    "hint": "Devolver la solicitud al solicitante...",
    "options": [
      "Preguntarle al productor quién solicitó la póliza para que la complete y la vuelva a firmar",
      "Completar los espacios en blanco según el mejor conocimiento del asegurador",
      "Emitir una póliza de todas formas debido a que la solicitud ya ha sido entregada",
      "Devolver la solicitud al solicitante para que la complete"
    ],
    "correctIndex": 3,
    "explanation": "Si la solicitud está incompleta, la aseguradora debe devolverla para que el solicitante la complete. No se emite la póliza ni se rellenan los espacios en blanco por cuenta propia.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Al momento en que un asegurado compró su póliza de seguro de vida, agregó una cláusula adicional que le permitía comprar seguro adicional en el futuro sin tener que comprobar asegurabilidad. Esta cláusula adicional se llama",
    "answer": "Asegurabilidad garantizada.",
    "hint": "Asegurabilidad garantizada.",
    "options": [
      "Asegurabilidad garantizada.",
      "Renuncia del costo de seguro.",
      "Beneficios acelerados.",
      "Costo de vida."
    ],
    "correctIndex": 0,
    "explanation": "La asegurabilidad garantizada permite comprar cobertura adicional en fechas futuras o eventos como casarse, sin prueba de asegurabilidad. El costo de vida ajusta el monto por inflación, que es otra cosa.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál es el propósito de un recibo condicional?",
    "answer": "Tiene como finalidad brindar cobertura en una fecha anterior a la emisión de la póliza.",
    "hint": "Tiene como finalidad brindar cobertura...",
    "options": [
      "Se otorga únicamente a los solicitantes que repagan la prima total.",
      "Sirve como prueba de que el solicitante ha sido determinado asegurable.",
      "Tiene como finalidad brindar cobertura en una fecha anterior a la emisión de la póliza.",
      "Garantiza que una póliza será emitida por la cantidad pedida en la solicitud."
    ],
    "correctIndex": 2,
    "explanation": "El recibo condicional busca dar cobertura desde una fecha anterior a la emisión de la póliza, si se cumplen las condiciones. No garantiza que la póliza se emita ni prueba por sí solo que el riesgo ya fue aceptado.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "La tasa de interés actual de una anualidad indexada a acciones a menudo se basa en",
    "answer": "Un índice como \"Standard y Poor's 500\".",
    "hint": "Un índice como \"Standard y...",
    "options": [
      "Las vueltas de la cuenta separada de la compañía de seguros.",
      "El portafolio individual de los valores del censualista.",
      "Las inversiones de la cuenta general de la compañía de seguros.",
      "Un índice como \"Standard y Poor's 500\"."
    ],
    "correctIndex": 3,
    "explanation": "En una anualidad indexada a acciones, la tasa se basa en un índice como el S&P 500, con un piso de protección. No depende de una cuenta separada ni de un portafolio elegido por el censualista.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál de los siguientes documentos entregados al dueño de la póliza incluye información sobre la prima, el valor de rescate, el valor en efectivo y el beneficio por muerte para años específicos de la póliza?",
    "answer": "El resumen de la póliza",
    "hint": "El resumen de la póliza",
    "options": [
      "Una carta sobre el reemplazo",
      "La guía del comprador",
      "El resumen de la póliza",
      "Una notificación sobre la privacidad"
    ],
    "correctIndex": 2,
    "explanation": "El resumen de la póliza muestra, para esa póliza concreta, la prima, el valor de rescate, el valor en efectivo y el beneficio por muerte en años específicos. La Guía del Comprador es genérica y educativa.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Qué disposición en una póliza de seguro extiende la cobertura más allá de la fecha de vencimiento de la prima?",
    "answer": "Período de gracia",
    "hint": "Período de gracia",
    "options": [
      "Relevo o renuncia de pago de prima",
      "Préstamos automáticos de prima",
      "Término para examinar la póliza",
      "Período de gracia"
    ],
    "correctIndex": 3,
    "explanation": "El período de gracia extiende la cobertura más allá de la fecha de vencimiento de la prima: 30 días en una póliza individual de vida en Florida. Si el asegurado muere en ese plazo, se paga el beneficio menos la prima pendiente.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál de los siguientes está correcto referente a los impuestos de las primas en el seguro de vida de persona clave?",
    "answer": "Las primas no son deducibles de impuestos como un costo de negocio.",
    "hint": "Las primas no son deducibles...",
    "options": [
      "Las primas no son deducibles de impuestos como un costo de negocio.",
      "Las primas son deducibles de impuestos como un costo de negocio.",
      "Las primas son deducibles de impuestos por el empleado clave.",
      "Las primas son imponibles para el empleado."
    ],
    "correctIndex": 0,
    "explanation": "En el seguro de persona clave, las primas no son deducibles como gasto del negocio y el beneficio por muerte no tributa. Guía Cap. 4.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "En pólizas de seguro, el asegurado no está legalmente comprometido a ninguna acción en particular en el contrato, pero el asegurador está legalmente obligado a pagar las pérdidas cubiertas por la póliza. ¿Qué característica del contrato describe esto?",
    "answer": "Unilateral",
    "hint": "Unilateral",
    "options": [
      "Unilateral",
      "Aleatorio",
      "Condicional",
      "Unidireccional"
    ],
    "correctIndex": 0,
    "explanation": "Un contrato de seguro es unilateral: solo la aseguradora está legalmente obligada a cumplir. Guía Cap. 1.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál de los siguientes es verdad de un plan calificado?",
    "answer": "Tiene una ventaja de impuesto para el patrón y el empleado.",
    "hint": "Tiene una ventaja de impuesto...",
    "options": [
      "Puede discriminar a favor de empleados altamente pagados.",
      "Tiene una ventaja de impuesto para el patrón y el empleado.",
      "No necesita tener un horario que concede.",
      "Puede permitir contribuciones ilimitadas."
    ],
    "correctIndex": 1,
    "explanation": "Un plan calificado da ventaja fiscal al empleador y al empleado: aportaciones deducibles, crecimiento diferido y reglas de no discriminación. Debe tener un calendario de adquisición de derechos y límites de aportación.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Todos los siguientes son los usos personales de seguros de vida EXCEPTO",
    "answer": "Acuerdo de compra y venta.",
    "hint": "Acuerdo de compra y venta.",
    "options": [
      "conservación de bienes.",
      "Protección del sobreviviente.",
      "Creación de bienes.",
      "Acuerdo de compra y venta."
    ],
    "correctIndex": 3,
    "explanation": "Los usos personales del seguro de vida incluyen proteger a los sobrevivientes, crear patrimonio y conservarlo. El acuerdo de compra y venta es un uso de negocios, no personal.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Los valores de no caducidad garantizan ¿cuál de los siguientes para el dueño de la póliza?",
    "answer": "Que no se pierda el valor en efectivo",
    "hint": "Que no se pierda el...",
    "options": [
      "Que los dividendos se pagarán anualmente",
      "Que el beneficio por muerte se pagará en un solo pago",
      "Que las primas de las pólizas no aumentarán",
      "Que no se pierda el valor en efectivo"
    ],
    "correctIndex": 3,
    "explanation": "Los valores de no caducidad garantizan que el dueño no pierde el valor en efectivo si la póliza caduca o se entrega. No garantizan dividendos ni que las primas nunca aumenten.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Un empleado está asegurado bajo el plan de seguros de vida de su empleador. Si termina su cobertura de grupo, ¿cuál de las siguientes afirmaciones NO es correcta?",
    "answer": "El asegurado puede optar convertir el seguro individual a término o permanente.",
    "hint": "El asegurado puede optar convertir...",
    "options": [
      "El asegurado puede optar convertir el seguro individual a término o permanente.",
      "El asegurado no necesitaría comprobar asegurabilidad para su póliza de conversión.",
      "La prima por la cobertura individual será basada en la edad cumplida del asegurado.",
      "El asegurado puede convertir la cobertura a una póliza individual dentro de los 31 días."
    ],
    "correctIndex": 0,
    "explanation": "Al convertir la cobertura de grupo, la nueva póliza debe ser de vida entera, no de término. La conversión se hace en 31 días, sin prueba de asegurabilidad, y la prima se basa en la edad alcanzada.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál de las siguientes pólizas ha requerida una cantidad marginal del IRS o la separación del valor en efectivo y el beneficio de muerte?",
    "answer": "Vida universal - Opción A",
    "hint": "Vida universal - Opción A",
    "options": [
      "Vida universal - Opción B",
      "Vida universal variable",
      "Vida universal ajustada al Índice de Precios del Consumidor",
      "Vida universal - Opción A"
    ],
    "correctIndex": 3,
    "explanation": "En la Opción A de vida universal, el beneficio es nivelado y el valor en efectivo forma parte de esa suma. El IRS exige un margen entre el valor en efectivo y el beneficio por muerte para que el contrato siga siendo seguro de vida; por eso se habla de separar ambos valores.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál de los siguientes es una característica de una anualidad variable?",
    "answer": "Las cantidades del pago de beneficio no están garantizadas.",
    "hint": "Las cantidades del pago de...",
    "options": [
      "La tasa de interés está garantizada.",
      "Las cantidades del pago de beneficio no están garantizadas.",
      "La licencia de los valores no se requiere.",
      "Los pagos en la anualidad se mantienen en la cuenta general de la compañía."
    ],
    "correctIndex": 1,
    "explanation": "En una anualidad variable, los pagos no están garantizados porque dependen de la cuenta separada. Se requiere licencia de valores y el dinero no se queda en la cuenta general.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál de las siguientes pólizas es un ejemplo de seguro de vida con pagos limitados?",
    "answer": "Vida pagada a la edad de 65 años",
    "hint": "Vida pagada a la edad...",
    "options": [
      "Término renovable a la edad de 70 años",
      "Vida de término nivelado",
      "Vida pagada a la edad de 65 años",
      "Vida entera"
    ],
    "correctIndex": 2,
    "explanation": "Vida pagada a los 65 años es pago limitado: las primas terminan a esa edad y la cobertura sigue hasta los 100. El término renovable no es vida con pagos limitados.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "La cláusula de una póliza de seguro de vida que previene que una compañía aseguradora niegue el pago de un reclamo de beneficio por muerte después de un período específico de tiempo se conoce como la cláusula de",
    "answer": "Incontestabilidad.",
    "hint": "Incontestabilidad.",
    "options": [
      "Aseguramiento.",
      "Incontestabilidad.",
      "Mala declaración de edad.",
      "Reinstalación."
    ],
    "correctIndex": 1,
    "explanation": "La cláusula de incontestabilidad impide que la aseguradora niegue un reclamo por errores de la solicitud después de 2 años. Las excepciones son el fraude intencional y el error de edad o sexo.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuándo debe existir el interés asegurable en una póliza de seguro de vida?",
    "answer": "En el momento de la solicitud",
    "hint": "En el momento de la...",
    "options": [
      "En el momento de la pérdida",
      "Cuando se entrega la póliza",
      "En el momento de la solicitud",
      "Cuando hay un cambio del beneficiario"
    ],
    "correctIndex": 2,
    "explanation": "En el seguro de vida, el interés asegurable debe existir en el momento de la solicitud. No hace falta que exista al momento de la muerte.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Todas las siguientes son opciones de no caducidad EXCEPTO",
    "answer": "Interés solamente.",
    "hint": "Interés solamente.",
    "options": [
      "Término extendido.",
      "Interés solamente.",
      "Seguro saldado reducido.",
      "Valor de rescate en efectivo."
    ],
    "correctIndex": 1,
    "explanation": "Las opciones de no caducidad son término extendido, seguro saldado reducido y valor de rescate en efectivo. Interés solamente es una opción de liquidación del beneficio por muerte, no de no caducidad.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Los beneficios de Social Security están disponibles a cónyuges supervivientes hasta que el niño más joven cumpla la edad de 16. Los beneficios son otra vez disponibles para el cónyuge después de cumplir la edad de 60. ¿Cómo se llama el período en el cual el cónyuge superviviente no recibe beneficios?",
    "answer": "Período de Suspensión.",
    "hint": "Período de Suspensión.",
    "options": [
      "Período de Suspensión.",
      "Período de anualización.",
      "Cancelación.",
      "Exoneración de prima."
    ],
    "correctIndex": 0,
    "explanation": "El período de suspensión, o período inactivo, va desde que el hijo menor cumple 16 años hasta que el cónyuge sobreviviente cumple 60. En ese lapso el cónyuge no recibe beneficios de Seguro Social.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál de los siguientes modos de pago de primas incurrirá en el pago total más bajo?",
    "answer": "Anualmente",
    "hint": "Anualmente",
    "options": [
      "Los pagos a tiempo no generan tarifas de servicios.",
      "Anualmente",
      "Mensualmente",
      "Trimestralmente"
    ],
    "correctIndex": 1,
    "explanation": "Pagar la prima anualmente produce el costo total más bajo, porque los modos más frecuentes suelen llevar recargo. Mensual y trimestral resultan más caros al año.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál de los siguientes tiene una distinción clave entre el producto del seguro de vida variable entera y el seguro de vida universal variable?",
    "answer": "El seguro de vida variable entera tiene un beneficio garantizado por fallecimiento.",
    "hint": "El seguro de vida variable...",
    "options": [
      "El seguro de vida entera permite pólizas de préstamos sobre el valor al contado.",
      "El seguro de vida universal variable tiene una prima fija.",
      "El seguro de vida variable entera tiene un beneficio garantizado por fallecimiento.",
      "El seguro de vida universal variable está regulado solamente por FINRA."
    ],
    "correctIndex": 2,
    "explanation": "La vida entera variable garantiza un beneficio por muerte mínimo. La universal variable no da esa misma garantía fija: el beneficio es variable y la prima es flexible.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál de los siguientes es verdadero sobre una designación de clase?",
    "answer": "No identifican a los beneficiarios por nombre.",
    "hint": "No identifican a los beneficiarios...",
    "options": [
      "Los beneficiarios deben ser parte de la familia inmediata del asegurado.",
      "No está permitida.",
      "No identifican a los beneficiarios por nombre.",
      "Determina la sucesión de beneficiarios."
    ],
    "correctIndex": 2,
    "explanation": "Una designación por clase nombra un grupo genérico, como “mis hijos”, en lugar de personas con nombre y apellido. Guía Cap. 3.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Un solicitante firma una solicitud para una póliza de seguro de vida de $25,000, paga la prima inicial y recibe un recibo condicional. Si el solicitante muere al día siguiente, ¿cuál de las siguientes afirmaciones es cierta?",
    "answer": "El beneficiario recibirá el beneficio completo por muerte si se determina que el solicitante calificó para la póliza.",
    "hint": "El beneficiario recibirá el beneficio...",
    "options": [
      "La solicitud será anulada.",
      "La prima se reembolsaría a su patrimonio ya que la póliza no se emitió.",
      "El beneficiario recibirá el beneficio completo por muerte si se determina que el solicitante calificó para la póliza.",
      "La demanda de muerte será rechazada."
    ],
    "correctIndex": 2,
    "explanation": "Con recibo condicional y prima pagada, si el solicitante muere al día siguiente el beneficiario cobra el beneficio completo solo si se determina que el solicitante calificaba para la póliza.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "El beneficio de muerte bajo la Opción B de Vida Universal",
    "answer": "Aumenta gradualmente cada año en la cantidad que el valor efectivo aumenta.",
    "hint": "Aumenta gradualmente cada año en...",
    "options": [
      "Aumenta gradualmente cada año en la cantidad que el valor efectivo aumenta.",
      "Disminuye por la cantidad que el valor efectivo aumenta.",
      "Aumenta durante los años primeros, y entonces se nivela.",
      "Permanece nivelado."
    ],
    "correctIndex": 0,
    "explanation": "En la Opción B de vida universal, el beneficio por muerte es la suma asegurada más el valor en efectivo. Por eso el beneficio aumenta a medida que crece el valor en efectivo.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Bajo qué circunstancias puede el nombramiento de un agente ser transferido a otra persona?",
    "answer": "Bajo ninguna circunstancia",
    "hint": "Bajo ninguna circunstancia",
    "options": [
      "Cuando otra persona trabaja para la misma aseguradora que efectúa el nombramiento",
      "Bajo ninguna circunstancia",
      "Con la aprobación por escrito del Comisionado",
      "Si la licencia del agente ha sido suspendida temporalmente"
    ],
    "correctIndex": 1,
    "explanation": "El nombramiento de un agente no se puede transferir a otra persona bajo ninguna circunstancia. Cada agente debe tener su propio nombramiento vigente.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Qué nivel de autoridad se le da a la Oficina de Regulación de Seguros en relación con el examen de las actividades de la aseguradora para determinar el cumplimiento de las leyes de Prácticas Comerciales Desleales?",
    "answer": "Absoluta",
    "hint": "Absoluta",
    "options": [
      "Civil",
      "Limitada",
      "Voluntaria",
      "Absoluta"
    ],
    "correctIndex": 3,
    "explanation": "La OIR tiene autoridad plena para examinar las actividades de la aseguradora y verificar el cumplimiento de las leyes de prácticas comerciales desleales. Esa supervisión de las compañías le corresponde a la OIR.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Un asegurador que posee un certificado de autoridad en el estado en que hace transacciones de seguro se considera un asegurador",
    "answer": "Autorizado.",
    "hint": "Autorizado.",
    "options": [
      "Autorizado.",
      "Certificado.",
      "Autoasegurador.",
      "Local."
    ],
    "correctIndex": 0,
    "explanation": "Una aseguradora con certificado de autoridad en el estado donde opera se considera autorizada, o admitida. Sin ese certificado es no autorizada y no puede vender legalmente.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Un asegurado adquirió una póliza de seguro hace 5 años. El año pasado recibió de la compañía de seguros un cheque de dividendo que no era gravable. Este año no lo ha recibido. ¿Con qué tipo de compañía de seguros contrató el asegurado la póliza?",
    "answer": "Mutua",
    "hint": "Mutua",
    "options": [
      "Organización de servicios no lucrativa",
      "Acciones",
      "Mutua",
      "Recíproca"
    ],
    "correctIndex": 2,
    "explanation": "Si el asegurado recibió un dividendo no gravable, la póliza es de una compañía mutua. Los dividendos de una mutua son reembolso de prima y no están garantizados cada año.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál de los siguientes describe de mejor forma a una compañía de seguro que se ha formado dentro de las leyes del estado?",
    "answer": "Doméstica",
    "hint": "Doméstica",
    "options": [
      "Doméstica",
      "Extranjera",
      "Ajena",
      "Foránea"
    ],
    "correctIndex": 0,
    "explanation": "Una compañía formada bajo las leyes de este estado es doméstica. Foránea es la de otro estado de EE.UU.; ajena o extranjera es la de otro país.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuáles son las 2 oficinas de la Comisión de Servicios Financieros?",
    "answer": "La Oficina de Regulación Financiera y la Oficina de Regulación de Seguros",
    "hint": "La Oficina de Regulación Financiera...",
    "options": [
      "La Oficina de Regulación Financiera y la Oficina de Regulación de Seguros",
      "La Oficina de Regulación de Seguros y de la Asociación Nacional de Comisionados de Seguros (NAIC por sus siglas en inglés)",
      "La Oficina Legislativa y la Oficina de Tribunal Estatal",
      "El Departamento de Seguros y el Departamento de Finanzas"
    ],
    "correctIndex": 0,
    "explanation": "La Comisión de Servicios Financieros supervisa dos oficinas: la Oficina de Regulación de Seguros y la Oficina de Regulación Financiera. La NAIC no es una de esas oficinas estatales.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "(vino en inglés) An insurance company is domiciled in Montana and transacts insurance in Wyoming. Which term best describes the insurer's classification in Wyoming?",
    "answer": "Foreign",
    "hint": "Foreign",
    "options": [
      "Domestic",
      "Foreign",
      "Unauthorized",
      "Alien"
    ],
    "correctIndex": 1,
    "explanation": "Una aseguradora domiciliada en Montana que opera en Wyoming es foránea en Wyoming, porque viene de otro estado de EE.UU. Doméstica sería solo en Montana; ajena sería de otro país.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál de los siguientes se requeriría a obtener una licencia de productor de seguros?",
    "answer": "Un empleado asalariado que anuncia y solicita seguro",
    "hint": "Un empleado asalariado que anuncia...",
    "options": [
      "Una persona cuyas actividades se limitan a producir anuncios de seguros",
      "Un empleado asalariado a tiempo completo que proporciona información para un seguro grupal",
      "El director de una compañía de seguros responsable por asuntos de índole ejecutivo, administrativo y de gerencia",
      "Un empleado asalariado que anuncia y solicita seguro"
    ],
    "correctIndex": 3,
    "explanation": "Quien anuncia y solicita seguros necesita licencia de productor. No la necesitan quienes solo producen anuncios, dan información administrativa de un plan grupal o ejercen funciones ejecutivas sin vender.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Un empleador ofrece el seguro de vida grupal a los empleados por un monto de $10,000. ¿Cuál de las siguientes afirmaciones es cierta?",
    "answer": "El costo de la cobertura es un gasto deducible por el empleador.",
    "hint": "El costo de la cobertura...",
    "options": [
      "El costo de la cobertura es un gasto deducible por el empleador.",
      "El valor del seguro será deducido de la compensación de los empleados.",
      "El costo de la cobertura pagado por el empleador es deducible de impuestos por los empleados.",
      "El costo de la cobertura pagado por el empleador se grava a los empleados."
    ],
    "correctIndex": 0,
    "explanation": "Si el empleador ofrece $10,000 de seguro de grupo, el costo es un gasto deducible para el empleador. Como no supera $50,000, ese costo no se grava al empleado.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál de los siguientes describe mejor la práctica comercial injusta de la difamación?",
    "answer": "Fabricación de declaraciones orales despectivas sobre la condición financiera de un otro asegurador",
    "hint": "Fabricación de declaraciones orales despectivas...",
    "options": [
      "Fabricación de declaraciones orales despectivas sobre la condición financiera de un otro asegurador",
      "Rechazo tratar de otros aseguradores",
      "Publicación del material de publicidad falso",
      "Suponiendo el nombre y la identidad de otra persona"
    ],
    "correctIndex": 0,
    "explanation": "Hacer declaraciones maliciosamente críticas sobre otra aseguradora es difamación. Guía Cap. 5 Parte 2.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Si un empleador decide cambiar su póliza de seguro de vida a una similar pero con otra aseguradora, ¿cuál de lo siguiente describe la medida en que las regulaciones de reemplazo sean puestas en efecto?",
    "answer": "Las regulaciones de reemplazo no se aplicarán en esta situación.",
    "hint": "Las regulaciones de reemplazo no...",
    "options": [
      "El número de empleados cubiertos por la póliza determinará qué regulaciones de reemplazo se requerirán.",
      "Se aplicarán regulaciones especiales de reemplazo para corporaciones.",
      "Las regulaciones de reemplazo no se aplicarán en esta situación.",
      "El tipo de póliza de seguro de vida obtenida determinará qué regulaciones de reemplazo serán requeridas."
    ],
    "correctIndex": 2,
    "explanation": "Las reglas de reemplazo no aplican al seguro de grupo. Si el empleador cambia la póliza grupal por otra similar con otra aseguradora, no se activan esas regulaciones.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál de los siguientes sería un ejemplo de una práctica desleal de liquidación de reclamaciones?",
    "answer": "No reconocer un reclamo dentro de los 30 días",
    "hint": "No reconocer un reclamo dentro...",
    "options": [
      "Ofrecer una liquidación rápida ante un reclamo",
      "No reconocer un reclamo dentro de los 30 días",
      "Sugerir negociaciones en la liquidación del reclamo",
      "Negar un reclamo dentro de los 10 días de la recepción de la prueba de pérdida"
    ],
    "correctIndex": 1,
    "explanation": "No reconocer un reclamo dentro de los 30 días de la prueba de pérdida es una práctica desleal de liquidación. Negar un reclamo después de investigarlo, o negociar de buena fe, no es por sí solo esa violación.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Qué es una aseguradora foránea?",
    "answer": "Una aseguradora con una oficina en otro estado",
    "hint": "Una aseguradora con una oficina...",
    "options": [
      "Una aseguradora con agentes licenciados que sean ciudadanos en más de un país",
      "Una aseguradora con agentes con licencia que hacen negocios en otros países",
      "Una aseguradora con una oficina en otro estado",
      "Una aseguradora con oficina en otro país"
    ],
    "correctIndex": 2,
    "explanation": "Una aseguradora foránea es la que tiene su oficina principal en otro estado. Si la oficina está en otro país, es ajena o extranjera.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Bajo un plan colectivo, los Certificados de Seguro deben incluir toda la siguiente información EXCEPTO",
    "answer": "El nombre del agente que redacta.",
    "hint": "El nombre del agente que...",
    "options": [
      "El número de póliza.",
      "Una descripción de la protección del seguro.",
      "El nombre del asegurado.",
      "El nombre del agente que redacta."
    ],
    "correctIndex": 3,
    "explanation": "El certificado de seguro de grupo incluye el número de póliza, el nombre del asegurado y una descripción de la protección. No tiene que incluir el nombre del agente que lo redactó.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál de los siguientes es un ejemplo de las responsabilidades fiduciarias de un agente?",
    "answer": "Enviar las primas a la compañía de seguros rápidamente",
    "hint": "Enviar las primas a la...",
    "options": [
      "Ofrecer coberturas adicionales a sus clientes",
      "Hacer un análisis de las coberturas de los clientes",
      "Les ayudar a sus clientes a hacer reclamos",
      "Enviar las primas a la compañía de seguros rápidamente"
    ],
    "correctIndex": 3,
    "explanation": "Enviar las primas a la aseguradora con prontitud es un deber fiduciario. El agente tiene esos fondos en confianza y no puede retenerlos ni mezclarlos con los suyos.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál de las siguientes actividades sería una violación suficiente como para autorizar el rechazo, revocación o suspensión de la licencia de un agente de seguros?",
    "answer": "Falsificar una firma en una solicitud",
    "hint": "Falsificar una firma en una...",
    "options": [
      "No vender suficientes pólizas de seguro en un año",
      "Uso de drogas recreativas legales",
      "Falsificar una firma en una solicitud",
      "Recibir múltiples multas por exceso de velocidad"
    ],
    "correctIndex": 2,
    "explanation": "Falsificar una firma en una solicitud es causa suficiente para rechazar, suspender o revocar la licencia. No vender un número mínimo de pólizas no es, por sí solo, esa causa.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Qué tipo de póliza da certificados del seguro a los asegurados?",
    "answer": "Seguro de grupo",
    "hint": "Seguro de grupo",
    "options": [
      "Anualidad no calificada",
      "Cualquier seguro",
      "Seguro individual",
      "Seguro de grupo"
    ],
    "correctIndex": 3,
    "explanation": "El seguro de grupo es el que entrega certificados a los asegurados. El dueño recibe la póliza maestra; en el seguro individual se emite una póliza al dueño.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Si un licenciatario no logra mantener un nombramiento con una compañía de seguros dentro de los 48 meses posteriores a que la fecha de la licencia se hiciera efectiva resultará en",
    "answer": "Expiración de la licencia.",
    "hint": "Expiración de la licencia.",
    "options": [
      "Una multa por la compañía de seguros",
      "Una multa por el Departamento de Seguros.",
      "Una pena de hasta 6 meses de prisión.",
      "Expiración de la licencia."
    ],
    "correctIndex": 3,
    "explanation": "Si en 48 meses, es decir 4 años, el licenciatario no mantiene un nombramiento, la licencia expira o se cancela. Tener licencia sin nombramiento no permite hacer transacciones.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál de las siguientes fechas se deben mencionar en el resumen de la póliza?",
    "answer": "La fecha en la que se preparó el resumen.",
    "hint": "La fecha en la que...",
    "options": [
      "La fecha en la que se emitió la póliza.",
      "La fecha en la que se preparó el resumen.",
      "La fecha en la que el productor obtuvo la licencia.",
      "La fecha en la que se firmó la solicitud."
    ],
    "correctIndex": 1,
    "explanation": "El resumen de la póliza debe mencionar la fecha en que se preparó. Esa fecha identifica el documento que se entrega con la póliza.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Cualquier estímulo ofrecido al asegurado en la venta de los productos del seguro que no se especifica en la póliza es una práctica ilegal conocida como",
    "answer": "Descuento.",
    "hint": "Descuento.",
    "options": [
      "Publicidad falsa.",
      "Conmutación.",
      "Descuento.",
      "Coerción."
    ],
    "correctIndex": 2,
    "explanation": "Cualquier estímulo en la venta que no esté especificado en la póliza es descuento, o rebating. La conmutación es un reemplazo mediante engaño, y la coerción es obligar a comprar.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Cuando una póliza colectiva termina, cada persona asegurada bajo la póliza tendrá derecho a tener una póliza individual si el asegurado ha estado asegurado por la póliza colectiva por lo menos durante ¿cuántos años antes de la terminación de la póliza?",
    "answer": "5 años",
    "hint": "5 años",
    "options": [
      "5 años",
      "1 años",
      "7 años",
      "3 años"
    ],
    "correctIndex": 0,
    "explanation": "Si el empleador cancela todo el plan grupal, el empleado puede convertir a una póliza individual solo si estuvo asegurado al menos 5 años. Si el empleado deja el grupo, el plazo de conversión es de 31 días y no exige esos 5 años.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Qué tipo de mala-representación persuade un asegurado cancelar, caducar, o cambiar pólizas a partir de la una a otra, a su detrimento?",
    "answer": "Conmutación",
    "hint": "Conmutación",
    "options": [
      "Cambio",
      "Promoción engañosa",
      "Conmutación",
      "Descuentos"
    ],
    "correctIndex": 2,
    "explanation": "La conmutación, o twisting, es la mala representación que induce al asegurado a cancelar, caducar o cambiar de póliza en su perjuicio. El churning es el reemplazo dentro de la misma compañía solo para ganar comisión.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cómo se financian las Asociaciones de Garantía de Seguros?",
    "answer": "Por sus miembros, los aseguradores autorizados",
    "hint": "Por sus miembros, los aseguradores...",
    "options": [
      "Por el gobierno",
      "Por sus miembros, los aseguradores autorizados",
      "Por el Departamento de Seguros",
      "Por NAIC"
    ],
    "correctIndex": 1,
    "explanation": "Las asociaciones de garantía, como FLAHIGA, se financian con aportes de sus miembros, las aseguradoras autorizadas. No las financia el gobierno ni la NAIC.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Cuando el Departamento de Servicios Financieros emite una orden para rehabilitar a una aseguradora nacional, ¿qué les permite hacer la orden?",
    "answer": "Tomar posesión de la propiedad de la aseguradora y dirigir el negocio de la aseguradora",
    "hint": "Tomar posesión de la propiedad...",
    "options": [
      "Solicitar a la Asociación de Garantía la cobertura de cualquier reclamación contra la aseguradora",
      "Tomar posesión inmediata de la propiedad de la aseguradora y liquidar su negocio y activos",
      "Enviar inmediatamente una solicitud al tribunal para que se ordene la liquidación",
      "Tomar posesión de la propiedad de la aseguradora y dirigir el negocio de la aseguradora"
    ],
    "correctIndex": 3,
    "explanation": "Una orden de rehabilitación permite tomar posesión de la propiedad de la aseguradora y dirigir su negocio, para intentar salvarla. La liquidación, en cambio, cierra la compañía y reparte sus activos.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál de los siguientes es un acuerdo entre un asegurado y un asegurador, en donde el asegurador acuerda indemnizar al asegurado por pérdidas específicas a cambio de una prima?",
    "answer": "El contrato de seguro",
    "hint": "El contrato de seguro",
    "options": [
      "Reciprocidad",
      "El contrato de seguro",
      "La cláusula de indemnización",
      "La garantía de seguro"
    ],
    "correctIndex": 1,
    "explanation": "El contrato de seguro es el acuerdo por el cual el asegurador se compromete a indemnizar pérdidas específicas a cambio de una prima. Esa es la definición básica del contrato.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Los certificados de cobertura se emiten a/al",
    "answer": "Participantes en un plan grupal.",
    "hint": "Participantes en un plan grupal.",
    "options": [
      "Participantes en un plan grupal.",
      "Empleador.",
      "Dueños de un plan.",
      "Titulares de pólizas de seguros de vida."
    ],
    "correctIndex": 0,
    "explanation": "Los certificados de cobertura se emiten a los participantes del plan grupal. El empleador o patrocinador recibe la póliza maestra.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál es la diferencia principal entre una compañía de acciones y una compañía mutua?",
    "answer": "Propiedad",
    "hint": "Propiedad",
    "options": [
      "Cantidad de beneficios",
      "Tipos de pólizas emitidas",
      "Número de agentes",
      "Propiedad"
    ],
    "correctIndex": 3,
    "explanation": "La diferencia principal entre una compañía de acciones y una mutua es la propiedad: accionistas frente a dueños de pólizas. De ahí se derivan el control y el tipo de dividendos.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Qué es el reaseguro?",
    "answer": "Un acuerdo entre una aseguradora cedente y una aseguradora que asume",
    "hint": "Un acuerdo entre una aseguradora...",
    "options": [
      "Un acuerdo entre una aseguradora y un asegurado",
      "Un acuerdo entre una aseguradora cedente y una aseguradora que asume",
      "Un acuerdo entre la aseguradora de origen y la aseguradora cedente",
      "Un acuerdo entre una aseguradora doméstica y una extranjera"
    ],
    "correctIndex": 1,
    "explanation": "El reaseguro es un acuerdo entre una aseguradora cedente y una aseguradora que asume parte del riesgo. No es un contrato entre la aseguradora y el asegurado.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "El beneficio de no caducidad pagado entrará en vigencia según lo especificado en la póliza, a menos que la persona habilitada elija otra opción disponible ¿dentro de cuántos días después de la fecha de vencimiento de la prima en mora?",
    "answer": "60",
    "hint": "60",
    "options": [
      "60",
      "30",
      "15",
      "90"
    ],
    "correctIndex": 0,
    "explanation": "Si el dueño no elige otra opción de no caducidad dentro de 60 días después del vencimiento de la prima en mora, entra en vigor la opción predeterminada de la póliza, que suele ser el término extendido.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "La Oficina de Regulación de Seguros es responsable de todas las siguientes actividades aseguradoras EXCEPTO",
    "answer": "Emisión de valores.",
    "hint": "Emisión de valores.",
    "options": [
      "Liquidación de Viáticos.",
      "Emisión de valores.",
      "Financiamiento de primas.",
      "Formularios de pólizas."
    ],
    "correctIndex": 1,
    "explanation": "La OIR aprueba formularios, supervisa el financiamiento de primas y regula la liquidación de viáticos. La emisión de valores corresponde a la regulación financiera, no a la OIR.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Si ni el titular de la póliza ni el beneficiario eligen una opción de liquidación en una póliza de seguro de vida, ¿cómo se pagarán los beneficios?",
    "answer": "En una suma global",
    "hint": "En una suma global",
    "options": [
      "En cuotas mensuales por un periodo de tiempo determinado",
      "En cantidades iguales hasta que se agoten los fondos",
      "Como ingreso de por vida para el beneficiario",
      "En una suma global"
    ],
    "correctIndex": 3,
    "explanation": "Si ni el dueño ni el beneficiario eligen una opción de liquidación, el beneficio se paga en suma global. Esa es la forma de pago por defecto.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Una anualidad se compra con una suma global en mayo y comienza a pagar al beneficiario en julio. ¿Qué tipo de anualidad es?",
    "answer": "Inmediata de prima única",
    "hint": "Inmediata de prima única",
    "options": [
      "Diferida de prima única",
      "Inmediata de prima única",
      "De suma global",
      "Diferida con prima flexible"
    ],
    "correctIndex": 1,
    "explanation": "Se compró con un solo pago (prima única) y empieza a pagar en 2 meses, es decir, antes de 12 meses (inmediata). Por eso es inmediata de prima única. Hoja adicional Cap. 2, pág. 2 (inmediato < 12 meses / diferido > 12 meses).",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Todas las siguientes afirmaciones son ciertas con respecto al seguro a término EXCEPTO",
    "answer": "Tiene valor en efectivo y otros beneficios de vida.",
    "hint": "Tiene valor en efectivo y...",
    "options": [
      "Proporciona cobertura por un período de tiempo específico.",
      "Tiene valor en efectivo y otros beneficios de vida.",
      "También se conoce como seguro de vida puro.",
      "Proporciona protección pura contra la muerte."
    ],
    "correctIndex": 1,
    "explanation": "El seguro a término es protección pura por un plazo y no tiene valor en efectivo ni beneficios en vida. Decir que sí los tiene es falso.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Un asegurado se acaba de casar y quisiera adquirir una cobertura adicional en su póliza actual de seguro de vida. ¿Cuál de los siguientes características de pólizas le permitirá a un asegurado comprar cobertura adicional sin un comprobante de asegurabilidad?",
    "answer": "Anexo de asegurabilidad garantizada",
    "hint": "Anexo de asegurabilidad garantizada",
    "options": [
      "Cláusula de consideración",
      "Cláusula adicional de término para el cónyuge",
      "Anexo de asegurabilidad garantizada",
      "Opción de no caducidad"
    ],
    "correctIndex": 2,
    "explanation": "El anexo de asegurabilidad garantizada permite comprar cobertura adicional, por ejemplo al casarse, sin comprobante de asegurabilidad. El anexo de cónyuge cubre otra vida; no aumenta la cobertura del asegurado.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Cuando un empleado asegurado convierte la cobertura grupal a una póliza individual, la prima de la póliza individual se basará en su",
    "answer": "Edad alcanzada.",
    "hint": "Edad alcanzada.",
    "options": [
      "Edad alcanzada.",
      "Tarifa de grupo.",
      "Historial de reclamaciones.",
      "Edad de emission."
    ],
    "correctIndex": 0,
    "explanation": "Al convertir la cobertura grupal, la prima de la póliza individual se basa en la edad alcanzada del asegurado, no en la tarifa de grupo ni en la edad de emisión original.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Qué derecho le otorga la cláusula de cesión al dueño de la póliza de seguro de vida?",
    "answer": "Transferir los derechos de la póliza a otra persona",
    "hint": "Transferir los derechos de la...",
    "options": [
      "Cambiar la cantidad de cobertura detallada en la póliza",
      "Transferir los derechos de la póliza a otra persona",
      "Cambiar al asegurado en la póliza sin el consentimiento del asegurador",
      "Entregarle la póliza de seguro al asegurador"
    ],
    "correctIndex": 1,
    "explanation": "La cláusula de cesión permite al dueño transferir los derechos de la póliza a otra persona. No permite cambiar al asegurado sin consentimiento de la aseguradora.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Según la disposición de propiedad de una póliza de vida, el dueño de la póliza tiene derecho a hacer todo lo siguiente EXCEPTO",
    "answer": "Establecer la tarifa de la prima.",
    "hint": "Establecer la tarifa de la...",
    "options": [
      "Asignar la póliza.",
      "Establecer la tarifa de la prima.",
      "Obtener préstamos de póliza.",
      "Designar un beneficiario."
    ],
    "correctIndex": 1,
    "explanation": "El dueño puede asignar la póliza, pedir préstamos y designar beneficiarios. La tarifa de la prima la fija la aseguradora, no el dueño. Guía Cap. 3, pág. 7. Derecho del titular (la tarifa la fija la aseguradora).",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Si un asegurado y el beneficiario primario fallecen como resultado del mismo accidente, los beneficios se pagarán como si el beneficiario principal hubiera fallecido primero. ¿Qué cláusula de la póliza describe esto?",
    "answer": "Desastre común",
    "hint": "Desastre común",
    "options": [
      "Derroche",
      "Liquidación",
      "Desastre común",
      "Mancomunado y sobreviviente"
    ],
    "correctIndex": 2,
    "explanation": "Si asegurado y beneficiario primario mueren en el mismo accidente, se asume que el primario murió primero y el beneficio pasa al contingente. Guía Cap. 3.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Se puede utilizar un plan SIMPLE para cubrir hasta cuántos empleados?",
    "answer": "100",
    "hint": "100",
    "options": [
      "50",
      "100",
      "150",
      "1,000"
    ],
    "correctIndex": 1,
    "explanation": "El SIMPLE IRA está pensado para empresas con 100 empleados o menos. Aportan el empleado y el empleador.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "En los seguros de vida entera, los valores en efectivo y las provisiones para préstamos se conocen como",
    "answer": "Beneficios en vida.",
    "hint": "Beneficios en vida.",
    "options": [
      "Opciones de no caducidad.",
      "Beneficios acelerados por muerte.",
      "Beneficios en vida.",
      "Opciones de dividendos."
    ],
    "correctIndex": 2,
    "explanation": "El valor en efectivo y el derecho a préstamos son beneficios en vida de la vida entera: el dueño puede usarlos mientras el asegurado vive. Las opciones de no caducidad aplican cuando se deja de pagar.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "El beneficiario de una anualidad decide realizar aportaciones a su anualidad en cuotas fijas. Este tipo de opción de pago de primas se denomina",
    "answer": "Prima nivelada.",
    "hint": "Prima nivelada.",
    "options": [
      "Prima flexible.",
      "Prima nivelada.",
      "Prima diferida.",
      "Prima única."
    ],
    "correctIndex": 1,
    "explanation": "Aportar cuotas fijas a la anualidad es una prima nivelada. La prima flexible cambia; la prima única se paga de una sola vez.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "El IRS exige todo lo siguiente para un plan de jubilación calificado EXCEPTO",
    "answer": "Favorecer a los accionistas.",
    "hint": "Favorecer a los accionistas.",
    "options": [
      "Acatarse a los requisitos de adquisición de los derechos.",
      "Ser permanente.",
      "Ser explicado formalmente a los empleados.",
      "Favorecer a los accionistas."
    ],
    "correctIndex": 3,
    "explanation": "Un plan calificado no puede favorecer a accionistas ni a altos ejecutivos (regla de no discriminación). Sí debe ser permanente, explicado por escrito y cumplir las reglas de adquisición de derechos (vesting). Guía Cap. 4, pág. 3. Calificados (no discriminación, vesting, permanente, por escrito).",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Qué opción de no caducidad se aplicará automáticamente si el dueño de la póliza no elige ninguna?",
    "answer": "Término extendido",
    "hint": "Término extendido",
    "options": [
      "Seguro prepagado reducido",
      "Valor de rescate en efectivo",
      "Sólo interés",
      "Término extendido"
    ],
    "correctIndex": 3,
    "explanation": "Si el dueño no elige ninguna opción de no caducidad, la aseguradora aplica automáticamente el término extendido: usa el valor en efectivo para comprar seguro a término por el mismo monto. Guía Cap. 3, pág. 14. Opción automática de no caducidad = Término extendido.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál de los siguientes se requiere para que una póliza de vida tenga opción de préstamo?",
    "answer": "Tener valor en efectivo",
    "hint": "Tener valor en efectivo",
    "options": [
      "Tener valor en efectivo",
      "Haber estado en vigencia por más de 5 años",
      "Tener un beneficiario que sea una persona física",
      "Ser una póliza de seguro de vida a término"
    ],
    "correctIndex": 0,
    "explanation": "Para que una póliza tenga opción de préstamo debe tener valor en efectivo. El término no acumula ese valor, así que no permite préstamos.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cómo se podría clasificar a un hombre de 30 años en excelente condición física sin problemas médicos conocidos ni pasatiempos peligrosos para la suscripción de un seguro de vida?",
    "answer": "Riesgo preferido",
    "hint": "Riesgo preferido",
    "options": [
      "Riesgo mejorado",
      "Riesgo proporcional",
      "Riesgo preferido",
      "Riesgo estándar"
    ],
    "correctIndex": 2,
    "explanation": "Un hombre de 30 años en excelente salud, sin problemas médicos ni pasatiempos peligrosos, se clasifica como riesgo preferido y paga la prima más baja.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cómo se llama el documento que recoge un agente en el momento de la entrega de la póliza y que verifica que el asegurado no ha sufrido ninguna enfermedad desde que realizó la solicitud?",
    "answer": "Una Declaración de Buena Salud",
    "hint": "Una Declaración de Buena Salud",
    "options": [
      "Una Declaración de Buena Salud",
      "Un Acuerdo de Seguro.",
      "Una Guía del Comprador,",
      "Una Divulgación del Dueño de la Póliza"
    ],
    "correctIndex": 0,
    "explanation": "Si hubo retraso entre la solicitud y la entrega, la aseguradora puede pedir una declaración de buena salud que confirme que la salud del asegurado no cambió. Guía Cap. 1.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Un beneficiario de 55 años quiere retirar fondos de la anualidad. ¿En qué sanción, si corresponde, incurrirá esto?",
    "answer": "10%",
    "hint": "10%",
    "options": [
      "15%",
      "5%",
      "Ninguna multa",
      "10%"
    ],
    "correctIndex": 3,
    "explanation": "Retirar de una anualidad antes de los 59 1/2 años genera, por regla general, una penalidad del 10% sobre la parte tributable, además del impuesto ordinario. A los 55 años esa penalidad aplica, salvo una excepción.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cómo acumula valor en efectivo un contrato de dotación modificado?",
    "answer": "Impuesto diferido",
    "hint": "Impuesto diferido",
    "options": [
      "Imponible sobre las ganancias",
      "\"Ultimo en entrar, primero en salir\" (LIFO)",
      "Impuesto diferido",
      "Después de impuestos"
    ],
    "correctIndex": 2,
    "explanation": "Un MEC acumula valor en efectivo con impuestos diferidos, como cualquier póliza de vida. El LIFO aplica a los retiros, no a cómo se acumula el valor. Guía Cap. 4, pág. 15. MEC: acumula con impuesto diferido; RETIROS son LIFO + 10% antes de 59½.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "(vino en inglés) Which of the following is NOT a classification of insurance companies based on where they are incorporated?",
    "answer": "National",
    "hint": "National",
    "options": [
      "Alien",
      "National",
      "Foreign",
      "Domestic"
    ],
    "correctIndex": 1,
    "explanation": "Las aseguradoras se clasifican por el lugar de constitución como domésticas, foráneas o ajenas. National no es una de esas clasificaciones.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál de las siguientes transacciones de seguros de vida NO se permitiría por falta de interés asegurable?",
    "answer": "Un amigo que compra un seguro de vida a un amigo",
    "hint": "Un amigo que compra un...",
    "options": [
      "Una esposa que compra un seguro de vida a su marido",
      "Un amigo que compra un seguro de vida a un amigo",
      "Un empleador que compra un seguro sobre la vida de un empleado",
      "Un socio comercial que compra un seguro de vida en cualquier otro socio"
    ],
    "correctIndex": 1,
    "explanation": "El interés asegurable requiere que el comprador sufra una pérdida económica si el asegurado muere. Un amigo no la sufre; esposa, empleador y socio comercial sí. Guía Cap. 1, pág. 5. Interés asegurable (familia, socios, empleador sí; amigo no).",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "En una póliza de seguro de vida, ¿quién debe tener interés asegurable en el asegurado?",
    "answer": "Dueño de la póliza",
    "hint": "Dueño de la póliza",
    "options": [
      "Suscriptor",
      "Dueño de la póliza",
      "Productor",
      "Beneficiario"
    ],
    "correctIndex": 1,
    "explanation": "El dueño de la póliza debe tener interés asegurable en el asegurado al momento de la solicitud. El beneficiario no necesita interés asegurable.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "La opción de liquidación a plazo fijo",
    "answer": "Liquida tanto el capital como los intereses durante un período de tiempo específico.",
    "hint": "Liquida tanto el capital como...",
    "options": [
      "Paga solo el monto principal durante un período de tiempo específico.",
      "Garantiza ingresos durante toda la vida del beneficiario.",
      "Liquida tanto el capital como los intereses durante un período de tiempo específico.",
      "Paga el beneficio por fallecimiento en una suma global dentro de un período de tiempo específico."
    ],
    "correctIndex": 2,
    "explanation": "La opción de período fijo reparte el capital más los intereses durante el tiempo elegido. No paga solo el principal, no es de por vida y no es una suma global. Guía Cap. 3, pág. 15 (Opciones de liquidación). Cap. 2 Tal Cual, pág. 11 (Tiempo Fijo).",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Qué es la consideración por parte del asegurado en un contrato de seguro?",
    "answer": "El pago de la prima y las representaciones hechan en la solicitud",
    "hint": "El pago de la prima...",
    "options": [
      "La presentación del aviso de reclamación",
      "El pago de la prima y las representaciones hechan en la solicitud",
      "Transferencia de derechos de póliza a otra persona",
      "Garantías hechan en la solicitud"
    ],
    "correctIndex": 1,
    "explanation": "La consideración del asegurado es pagar la prima y dar las declaraciones de la solicitud; la de la aseguradora es prometer el pago del beneficio. Guía Cap. 1 y Cap. 3.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Quién elige dónde se invertirán las primas en las pólizas de vida variables?",
    "answer": "El dueño de la póliza",
    "hint": "El dueño de la póliza",
    "options": [
      "El agente",
      "La aseguradora",
      "El dueño de la póliza",
      "El suscriptor"
    ],
    "correctIndex": 2,
    "explanation": "En las pólizas de vida variable, el dueño elige las subcuentas donde se invierten las primas dentro de la cuenta separada. El agente y el suscriptor no toman esa decisión de inversión.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "El valor en efectivo de una póliza de vida entera será igual al monto nominal cuando el asegurado cumpla la edad",
    "answer": "100",
    "hint": "100",
    "options": [
      "100",
      "70 1/2",
      "59 1/2",
      "65"
    ],
    "correctIndex": 0,
    "explanation": "En la vida entera, el valor en efectivo iguala el monto nominal a los 100 años, cuando la póliza madura. Las edades 59 1/2 y 70 1/2 pertenecen a reglas de jubilación, no a la madurez de la póliza.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Si no se ha seleccionado ninguna opción de liquidación en el momento del fallecimiento del asegurado, ¿quién podrá decidir cómo se pagará el beneficio?",
    "answer": "El beneficiario",
    "hint": "El beneficiario",
    "options": [
      "El beneficiario",
      "El beneficio debe pagarse en una suma global.",
      "La compañía de seguros",
      "El tribunal"
    ],
    "correctIndex": 0,
    "explanation": "Si al morir el asegurado no se había elegido una opción de liquidación, el beneficiario puede decidir cómo recibir el beneficio. Si nadie elige, se paga en suma global.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "(número no visible en la captura) ¿Qué disposición del seguro grupal permite a un empleado cubierto por el plan grupal que decide terminar el empleo obtener cobertura individual sin evidencia de asegurabilidad?",
    "answer": "Conversión",
    "hint": "Conversión",
    "options": [
      "Renovación",
      "Conversión",
      "Reemplazo",
      "Renovabilidad garantizada"
    ],
    "correctIndex": 1,
    "explanation": "El privilegio de conversión permite que el empleado que sale del grupo convierta su cobertura en una póliza individual sin pruebas de asegurabilidad, normalmente dentro de 31 días. Guía Cap. 4, págs. 10–11. Privilegio de Conversión (31 días, sin examen).",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Una póliza de vida conjunta",
    "answer": "Fija la prima en función de la edad media de los asegurados.",
    "hint": "Fija la prima en función...",
    "options": [
      "Fija la prima en función de la edad media de los asegurados.",
      "Se usa para contrarrestar la responsabilidad del impuesto del patrimonio al fallecer el asegurado.",
      "Es un tipo de seguro de vida grupal.",
      "Paga un beneficio por muerte luego del fallecimiento del último asegurado."
    ],
    "correctIndex": 0,
    "explanation": "La vida conjunta, o mancomunada, fija la prima según la edad promedio de los asegurados y paga al fallecer el primero. La de último sobreviviente paga cuando muere el último.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál de las siguientes anualidades tiene una tasa de rendimiento mínima garantizada?",
    "answer": "Fija",
    "hint": "Fija",
    "options": [
      "Diferida",
      "Inmediata",
      "Variable",
      "Fija"
    ],
    "correctIndex": 3,
    "explanation": "La anualidad fija garantiza una tasa de rendimiento mínima. La variable no garantiza esa tasa; diferida e inmediata describen cuándo empiezan los pagos, no la garantía de interés.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Durante qué período se realizan los aportes mensuales a la anualidad?",
    "answer": "Período de acumulación",
    "hint": "Período de acumulación",
    "options": [
      "Período de distribución",
      "Período de anualidad",
      "Período de acumulación",
      "Período de pago"
    ],
    "correctIndex": 2,
    "explanation": "Los aportes mensuales a la anualidad se hacen durante el período de acumulación, cuando el dinero crece. La distribución o anualización viene después.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Para crecer libre de impuestos, la cuenta de una IRA Roth debe estar abierta durante al menos",
    "answer": "5 años.",
    "hint": "5 años.",
    "options": [
      "5 años.",
      "7 años.",
      "3 años.",
      "1 año."
    ],
    "correctIndex": 0,
    "explanation": "Para que las ganancias de una Roth IRA salgan libres de impuestos, la cuenta debe haber estado abierta al menos 5 años y el dueño debe tener 59 1/2 años o cumplir otra condición calificada.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Si una anualidad fija tiene una tasa de interés garantizada del 3%, el pensionado",
    "answer": "Nunca recibirá un interés a menos del 3%.",
    "hint": "Nunca recibirá un interés a...",
    "options": [
      "Siempre recibirá la tasa de interés ajustada por la inflación.",
      "Siempre recibirá la tasa de interés más 3%.",
      "Nunca recibirá un interés a menos del 3%.",
      "Nunca recibirá interés más de 3%."
    ],
    "correctIndex": 2,
    "explanation": "Si la anualidad fija garantiza 3%, el pensionado nunca recibirá menos de ese 3%. La aseguradora puede acreditar más, pero no menos que la tasa garantizada.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿A cuál de las siguientes pérdidas se aplicaría la cláusula adicional de Muerte Accidental?",
    "answer": "Muerte causada por una colisión de frente",
    "hint": "Muerte causada por una colisión...",
    "options": [
      "Ataque del corazón",
      "Accidente de subir de la montaña",
      "Muerte causada por una colisión de frente",
      "Muerte resultando de una incapacidad a largo plazo"
    ],
    "correctIndex": 2,
    "explanation": "El anexo de muerte accidental cubre una muerte causada por un accidente, como una colisión de frente. Un ataque al corazón o una muerte por incapacidad prolongada no son accidentes cubiertos por ese anexo.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿La expectativa de vida de qué persona se considera cuando se escribe una anualidad?",
    "answer": "Pensionado",
    "hint": "Pensionado",
    "options": [
      "La expectativa de vida no es un factor en las anualidades.",
      "Pensionado",
      "Propietario",
      "Beneficiario"
    ],
    "correctIndex": 1,
    "explanation": "Al emitir una anualidad se considera la expectativa de vida del pensionado o censualista, porque sobre su vida se calculan los pagos. El dueño y el beneficiario pueden ser otras personas.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Todo lo siguiente es cierto con respecto a una anualidad cierta EXCEPTO",
    "answer": "Los beneficios terminan con la muerte del pensionado.",
    "hint": "Los beneficios terminan con la...",
    "options": [
      "No existen contingencias de vida.",
      "Pagará hasta que se liquide una cantidad fija.",
      "Es una anualidad a corto plazo.",
      "Los beneficios terminan con la muerte del pensionado."
    ],
    "correctIndex": 3,
    "explanation": "En la anualidad cierta, si el censualista muere el beneficiario recibe lo que falte del período o de la cantidad pactada. Decir que los beneficios terminan con su muerte es falso.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Quién tiene derecho preferente al beneficio por fallecimiento de una póliza de seguro de vida?",
    "answer": "Beneficiario primario",
    "hint": "Beneficiario primario",
    "options": [
      "El patrimonio del asegurado",
      "Beneficiario primario",
      "Beneficiario contingente",
      "El dueño de la póliza"
    ],
    "correctIndex": 1,
    "explanation": "El beneficiario primario tiene el derecho preferente al beneficio por muerte. El contingente cobra solo si el primario ya no vive; si no hay beneficiarios, el dinero va al patrimonio del asegurado.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Bajo qué opción de liquidación el asegurador paga al beneficiario ingresos basándose únicamente en la ganancia sobre el producto a intervalos regulares, reteniendo al mismo tiempo el principal?",
    "answer": "Solo interés",
    "hint": "Solo interés",
    "options": [
      "Cantidad fija",
      "Período fijo",
      "Ingreso de por vida",
      "Solo interés"
    ],
    "correctIndex": 3,
    "explanation": "Con la opción de solo interés, la aseguradora retiene el principal y paga al beneficiario únicamente los intereses a intervalos regulares. El capital puede entregarse después.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Podrá establecerse un interés asegurable válido entre el asegurado y el",
    "answer": "Dueño de la póliza.",
    "hint": "Dueño de la póliza.",
    "options": [
      "Beneficiario.",
      "Dueño de la póliza.",
      "Productor.",
      "Suscriptor."
    ],
    "correctIndex": 1,
    "explanation": "El interés asegurable válido se establece entre el asegurado y el dueño de la póliza. El beneficiario no necesita tener interés asegurable.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Un ejemplo de STOLI sería",
    "answer": "Una persona sin un interés asegurable en el asegurado compra una póliza de seguro de vida.",
    "hint": "Una persona sin un interés...",
    "options": [
      "Un fideicomiso se usa para solventar la póliza de seguro de vida.",
      "Una persona sin un interés asegurable en el asegurado compra una póliza de seguro de vida.",
      "Un empleador compra una póliza de seguro de vida para un empleado clave.",
      "Un miembro de una familia compra una póliza de seguro de vida para otra persona que sea el cónyuge."
    ],
    "correctIndex": 1,
    "explanation": "STOLI (Stranger-Originated Life Insurance) es cuando un extraño sin interés asegurable inicia o compra la póliza como inversión. Usar un fideicomiso no es STOLI por sí solo. Guía Cap. 1, pág. 4 (y repaso pág. 7). STOLI.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Qué afirmación es VERDADERA con respecto a un plan 401(k)?",
    "answer": "La empresa podría aportar la misma cantidad que el empleado aporta al plan.",
    "hint": "La empresa podría aportar la...",
    "options": [
      "No hay un límite para contribuciones anuales.",
      "Es un plan de jubilación no calificado.",
      "La empresa podría aportar la misma cantidad que el empleado aporta al plan.",
      "Las contribuciones de los empleados son obligatorias."
    ],
    "correctIndex": 2,
    "explanation": "En un 401(k) el empleado decide cuánto aportar de su sueldo y la empresa puede igualar esa aportación, el llamado match. Es un plan calificado, con límites anuales, y la aportación del empleado no es obligatoria.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Una pareja casada quiere asegurarse de que su anualidad de jubilación proporcione beneficios mensuales por el resto de sus vidas. Cuando uno de ellos muere, al otro le gustaría seguir recibiendo beneficios. ¿Qué opción de pago de anualidad deberían elegir?",
    "answer": "Vida mancomunada y sobreviviente",
    "hint": "Vida mancomunada y sobreviviente",
    "options": [
      "Vida mancomunada y sobreviviente",
      "Vida mancomunada",
      "Vida directa",
      "Vida con período cierto"
    ],
    "correctIndex": 0,
    "explanation": "Si ambos quieren ingreso de por vida y que el sobreviviente siga cobrando, deben elegir vida mancomunada y sobreviviente. La vida mancomunada se detiene en la primera muerte.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Una “declaración absolutamente cierta” que determina la validez de una póliza de seguro es una",
    "answer": "Garantía.",
    "hint": "Garantía.",
    "options": [
      "Garantía.",
      "Enmienda.",
      "Divulgación.",
      "Representación material."
    ],
    "correctIndex": 0,
    "explanation": "Una garantía es una declaración absolutamente cierta de la que depende la validez de la póliza. Una representación solo se cree verdadera según el leal saber del solicitante.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Si un agente ofrece una recompensa en efectivo a un cliente potencial por comprar una póliza, el agente puede ser declarado culpable de",
    "answer": "Descuento.",
    "hint": "Descuento.",
    "options": [
      "Negocio controlado.",
      "Conmutación.",
      "Descuento.",
      "Coerción."
    ],
    "correctIndex": 2,
    "explanation": "Dar una recompensa en efectivo para que el cliente compre es rebating (descuento): un incentivo económico fuera de lo escrito en la póliza. Guía Cap. 5 Parte 2, pág. 7. Rebating (descuento).",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Respecto a la notificación secundaria, el titular de la póliza debe recibir la notificación al menos 21 días antes del vencimiento del período de gracia si la póliza de seguro de vida ofrece un período de gracia de más de",
    "answer": "51 días.",
    "hint": "51 días.",
    "options": [
      "30 días.",
      "60 días.",
      "51 días.",
      "31 días."
    ],
    "correctIndex": 2,
    "explanation": "Si la póliza da un período de gracia de más de 51 días, el aviso de caducidad debe enviarse al menos 21 días antes de que venza ese período. Guía Cap. 6, pág. 8–9. Destinatario secundario.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál de las siguientes leyes está diseñada para proteger a los asegurados en caso de que una aseguradora se vuelva insolvente?",
    "answer": "Ley de Rehabilitación y Liquidación de Aseguradoras",
    "hint": "Ley de Rehabilitación y Liquidación...",
    "options": [
      "Ley Gramm-Leach-Bliley",
      "Ley de Rehabilitación y Liquidación de Aseguradoras",
      "Ley de Responsabilidad de las Aseguradoras",
      "Ley de Informes de Crédito Justos"
    ],
    "correctIndex": 1,
    "explanation": "La Ley de Rehabilitación y Liquidación de Aseguradoras protege a los asegurados cuando una compañía se vuelve insolvente. Gramm-Leach-Bliley trata de privacidad, y la FCRA de informes de crédito.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál de las siguientes sería una razón legal para suspender la licencia de un productor?",
    "answer": "El productor obtiene una licencia para solicitar negocios controlados.",
    "hint": "El productor obtiene una licencia...",
    "options": [
      "El productor tiene una citación de \"conducir bajo la influencia del alcohol\".",
      "El productor se declara en quiebra.",
      "El productor no ha realizado contratos de seguro durante más de un año.",
      "El productor obtiene una licencia para solicitar negocios controlados."
    ],
    "correctIndex": 3,
    "explanation": "Obtener la licencia para solicitar negocio controlado es causa legal para suspenderla. El negocio controlado no puede pasar del 50%, y usarlo como propósito de la licencia está prohibido.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Las investigaciones relacionadas con los seguros son realizadas por",
    "answer": "La Oficina de Regulación de Seguros.",
    "hint": "La Oficina de Regulación de...",
    "options": [
      "La Asociación de Garantía de Seguros de Florida.",
      "El Gobernador.",
      "La Oficina de Regulación Financiera.",
      "La Oficina de Regulación de Seguros."
    ],
    "correctIndex": 3,
    "explanation": "La Oficina de Regulación de Seguros (OIR) realiza los exámenes e investigaciones de asuntos de seguros y aseguradoras. FLAHIGA no investiga; solo paga cuando una aseguradora es insolvente. Guía Cap. 5 Parte 1, pág. 6–7. OIR / CFO / DFS / OFR.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Hace 45 días, una compañía de seguros presentó un nuevo formulario de póliza ante la Oficina de Regulación de Seguros, pero aún no ha recibido notificación de aprobación/desaprobación. ¿Qué afirmación es verdadera?",
    "answer": "La tarifa se considera aprobada y puede utilizarse.",
    "hint": "La tarifa se considera aprobada...",
    "options": [
      "La aseguradora puede multar a la Oficina por incumplimiento del deber.",
      "La tarifa se considera aprobada y puede utilizarse.",
      "La aseguradora debe presentarla por segunda vez.",
      "La tarifa se considera rechazada y no puede utilizarse."
    ],
    "correctIndex": 1,
    "explanation": "La OIR tiene 30 días (más 15 de extensión) para aprobar o rechazar un formulario. Si no responde en ese tiempo, el formulario se considera aprobado y puede usarse. Guía Cap. 5 Parte 1, pág. 7. Aprobación de formularios OIR.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál es el cargo de rescate máximo que se puede imponer a un contrato de anualidad emitido a un consumidor de 65 años o más?",
    "answer": "10%",
    "hint": "10%",
    "options": [
      "3%",
      "10%",
      "No se permiten cargos de rescate para consumidores mayores.",
      "5%"
    ],
    "correctIndex": 1,
    "explanation": "A un consumidor de 65 años o más sí se le puede cobrar cargo de rescate en una anualidad, pero con un máximo de 10%, y debe desaparecer a más tardar en 10 años. Guía Cap. 6, pág. 6. Consumidores de 65+ / cargo de rescate.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Se considera que los agentes representan a",
    "answer": "Asegurador.",
    "hint": "Asegurador.",
    "options": [
      "Sí mismos.",
      "Asegurador.",
      "Propietarios de pólizas",
      "Asegurados."
    ],
    "correctIndex": 1,
    "explanation": "Los agentes representan al asegurador. Actúan en nombre de la compañía que los nombra, no como representantes del asegurado.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Las aseguradoras reemplazantes NO tienen que proporcionar una Guía del Comprador ni un Resumen de la Póliza antes de aceptar una prima inicial si",
    "answer": "La póliza contiene un período de inspección gratis de al menos 10 días.",
    "hint": "La póliza contiene un período...",
    "options": [
      "La póliza que se reemplaza tiene menos de 4 años.",
      "La póliza contiene un período de inspección gratis de al menos 10 días.",
      "El solicitante tiene actualmente una póliza con la aseguradora que lo reemplaza.",
      "El solicitante tiene dos o más pólizas reemplazadas."
    ],
    "correctIndex": 1,
    "explanation": "Si la póliza nueva tiene un Free Look de al menos 10 días con reembolso total, la Guía del Comprador y el Resumen de la Póliza pueden entregarse junto con la póliza, porque el cliente igual puede revisarla y cancelarla. Guía Cap. 6, pág. 4 y 6–7. Reemplazo / Guía del Comprador.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál de los siguientes NO es un propósito de la cláusula de despilfarro de una póliza de vida?",
    "answer": "Permitir que el beneficiario pueda cambiar a otra opción de liquidación cuando el asegurado fallezca.",
    "hint": "Permitir que el beneficiario pueda...",
    "options": [
      "Pagar el beneficio por muerte en pagos de una cantidad fija o pagos de período fijo.",
      "Evitar que el beneficiario gaste descuidadamente el beneficio por fallecimiento.",
      "Proteger los fondos de una póliza de los acreedores del dueño de la póliza.",
      "Permitir que el beneficiario pueda cambiar a otra opción de liquidación cuando el asegurado fallezca."
    ],
    "correctIndex": 3,
    "explanation": "La cláusula de despilfarro impide que el beneficiario cambie la opción de liquidación, ceda o adelante los pagos, para proteger el dinero de acreedores y del despilfarro. Permitir el cambio es justo lo contrario. Guía Cap. 6, pág. 9. Cláusula de despilfarro (spendthrift).",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál de los siguientes debe incluir el título “Declaración del Costo de la Póliza e Información de Beneficios”?",
    "answer": "Resumen de la póliza",
    "hint": "Resumen de la póliza",
    "options": [
      "Ilustración",
      "Solicitud",
      "Guía del comprador",
      "Resumen de la póliza"
    ],
    "correctIndex": 3,
    "explanation": "El Resumen de la Póliza lleva el título 'Declaración del Costo de la Póliza e Información de Beneficios' porque contiene los números específicos de esa póliza. La Guía del Comprador es genérica. Guía Cap. 6, pág. 4. Resumen de la póliza vs. Guía del Comprador.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "An insurer is incorporated in Kansas. Where would it be considered a domestic insurer? (Una aseguradora está constituida en Kansas. ¿Dónde se consideraría una aseguradora doméstica?)",
    "answer": "Kansas only",
    "hint": "Kansas only",
    "options": [
      "Any state in the U.S.",
      "Any state that has reciprocity with Kansas.",
      "Kansas only",
      "Kansas and adjacent states"
    ],
    "correctIndex": 2,
    "explanation": "Una aseguradora es doméstica solo en el estado donde se constituyó (Kansas). En los demás estados de EE.UU. es foránea. Guía Cap. 5 Parte 1, pág. 2–3. Doméstica / foránea / extranjera.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Para celebrar un contrato de anualidad en Florida, una persona debe tener al menos",
    "answer": "15 años de edad.",
    "hint": "15 años de edad.",
    "options": [
      "18 años de edad.",
      "59 1/2 años de edad.",
      "15 años de edad.",
      "65 años de edad."
    ],
    "correctIndex": 2,
    "explanation": "En Florida, una persona de 15 años o más puede celebrar un contrato de seguro de vida o de anualidad. La licencia de agente exige 18 años.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál es el propósito principal del reaseguro?",
    "answer": "Proteger a las aseguradoras contra pérdidas catastróficas",
    "hint": "Proteger a las aseguradoras contra...",
    "options": [
      "Proteger a las aseguradoras contra pérdidas catastróficas",
      "Crear nuevos productos de seguros",
      "Compartir información sobre los titulares de pólizas",
      "Eliminar la responsabilidad de una aseguradora"
    ],
    "correctIndex": 0,
    "explanation": "El propósito principal del reaseguro es proteger a las aseguradoras contra pérdidas catastróficas, cediendo parte del riesgo a otra compañía. No elimina por completo la responsabilidad de la cedente.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Las aseguradoras pueden diferir el pago de cualquier valor de rescate en efectivo de una póliza de seguro de vida por NO más de",
    "answer": "6 meses.",
    "hint": "6 meses.",
    "options": [
      "30 días.",
      "60 días.",
      "3 meses.",
      "6 meses."
    ],
    "correctIndex": 3,
    "explanation": "La aseguradora puede diferir el pago del valor de rescate o de un préstamo hasta 6 meses, para no tener que vender inversiones a la carrera. Guía Cap. 6, pág. 8 (y Cap. 3, pág. 17). Diferir valor de rescate o préstamo (6 meses).",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "El reparto de comisiones por parte de los agentes de seguros",
    "answer": "Sólo se permite cuando los agentes tienen licencia en la misma línea de autoridad.",
    "hint": "Sólo se permite cuando los...",
    "options": [
      "Se permite con cualquier persona que haya ayudado a solicitar o negociar el contrato de seguro.",
      "Sólo se permite cuando los agentes tienen licencia en la misma línea de autoridad.",
      "Nunca está permitido.",
      "Sólo se permite cuando los agentes son designados por la misma aseguradora."
    ],
    "correctIndex": 1,
    "explanation": "El reparto de comisiones solo se permite entre agentes con licencia en la misma línea de autoridad. No se puede compartir con cualquiera que haya ayudado a solicitar el contrato.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "An insurer incorporated in Texas that conducts business in California would be considered what type of insurer in California? (Una aseguradora constituida en Texas que hace negocios en California, ¿qué tipo de aseguradora sería en California?)",
    "answer": "Foreign insurer",
    "hint": "Foreign insurer",
    "options": [
      "Reciprocal insurer",
      "Foreign insurer",
      "Domestic insurer",
      "Alien insurer"
    ],
    "correctIndex": 1,
    "explanation": "Constituida en Texas y haciendo negocios en California: en California es foránea, porque viene de otro estado de EE.UU. Doméstica sería solo en Texas. Guía Cap. 5 Parte 1, pág. 2–3. Doméstica / foránea / extranjera.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Una práctica comercial desleal conocida como conmutación ocurre cuando una póliza se reemplaza",
    "answer": "Por una nueva póliza en detrimento del titular de la póliza.",
    "hint": "Por una nueva póliza en...",
    "options": [
      "Por una póliza que le paga al agente una comisión más alta.",
      "Con una nueva póliza que es lo mejor para el asegurado.",
      "Por una nueva póliza en detrimento del titular de la póliza.",
      "Dentro del año posterior a la compra."
    ],
    "correctIndex": 2,
    "explanation": "La conmutación (twisting) es reemplazar una póliza por otra mediante engaño o tergiversación, en perjuicio del dueño. El motivo suele ser la comisión, pero lo que la define es el daño al cliente. Guía Cap. 5 Parte 2, pág. 2–3. Conmutación (twisting).",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Durante cuánto tiempo deben las aseguradoras reemplazantes mantener registros de los reemplazos de pólizas?",
    "answer": "3 años",
    "hint": "3 años",
    "options": [
      "3 años",
      "Permanentemente",
      "5 años",
      "10 años"
    ],
    "correctIndex": 0,
    "explanation": "Las aseguradoras reemplazantes deben conservar los registros de reemplazo durante 3 años. Ese plazo está en la norma de reemplazo de Florida.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuándo debe un agente proporcionar un resumen de la póliza a un solicitante?",
    "answer": "Antes del pago inicial de la prima",
    "hint": "Antes del pago inicial de...",
    "options": [
      "Antes del pago inicial de la prima",
      "Dentro de los 7 días posteriores a la entrega de la póliza",
      "Dentro de los 30 días siguientes a la emisión de la póliza",
      "Dentro de los 10 días siguientes a la emisión de la póliza"
    ],
    "correctIndex": 0,
    "explanation": "La regla general es entregar el Resumen de la Póliza antes de aceptar la prima inicial, para que el cliente compare antes de pagar. La excepción es si hay Free Look; nunca días después de la entrega. Guía Cap. 6, pág. 4. Resumen de la póliza: cuándo.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Los agentes de seguros deben mantener registros de la información recopilada de los consumidores mayores utilizada para hacer recomendaciones de anualidades durante al menos ¿cuántos años después de que se completa la transacción de seguro?",
    "answer": "5 años",
    "hint": "5 años",
    "options": [
      "7 años",
      "3 años",
      "5 años",
      "2 años"
    ],
    "correctIndex": 2,
    "explanation": "Los agentes deben conservar al menos 5 años, después de completada la transacción, la información de consumidores mayores usada para recomendar anualidades.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "En Florida, el seguro de vida grupal es un plan que ofrece cobertura a",
    "answer": "Más de una persona bajo una sola póliza.",
    "hint": "Más de una persona bajo...",
    "options": [
      "Menos 5 personas bajo una póliza.",
      "Más de una persona bajo una sola póliza.",
      "51 y 100 personas bajo varias pólizas.",
      "Menos 10 personas bajo una póliza."
    ],
    "correctIndex": 1,
    "explanation": "El seguro de vida de grupo cubre a más de una persona bajo una sola póliza maestra; cada participante recibe un certificado. Guía Cap. 4, pág. 9. Seguro de grupo (póliza maestra).",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "El 30% de las comisiones que recibe un productor provienen de pólizas vendidas a la empresa donde trabaja el cónyuge del productor. Esto se considera",
    "answer": "Una práctica legal.",
    "hint": "Una práctica legal.",
    "options": [
      "Una práctica legal.",
      "Descuento.",
      "Una violación de las regulaciones de negocio controlado.",
      "Una violación de las prácticas comerciales justas."
    ],
    "correctIndex": 0,
    "explanation": "Si solo el 30% de las comisiones proviene de negocio controlado, la práctica es legal. El límite de Florida es 50%; por debajo de ese porcentaje no hay violación.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Qué sucede con una póliza de vida cuando finaliza el divorcio entre el titular de la póliza y el beneficiario?",
    "answer": "Se anulará la designación de beneficiario.",
    "hint": "Se anulará la designación de...",
    "options": [
      "Se anulará la designación de beneficiario.",
      "El excónyuge se convierte automáticamente en beneficiario revocable.",
      "El titular de la póliza deberá nombrar un nuevo beneficiario.",
      "Se cancelará la póliza y se reembolsarán todas las primas pagadas."
    ],
    "correctIndex": 0,
    "explanation": "Al finalizar el divorcio, la designación del excónyuge como beneficiario se anula en Florida, salvo que el titular haya dejado por escrito su deseo de mantenerla. La póliza no se cancela por el divorcio.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "En la solicitud de seguro de vida, ¿cuál de los siguientes contiene información genérica sobre las pólizas de vida?",
    "answer": "Guía del Comprador",
    "hint": "Guía del Comprador",
    "options": [
      "Formulario de Divulgación",
      "Guía del Comprador",
      "Solicitud",
      "Ilustración"
    ],
    "correctIndex": 1,
    "explanation": "La Guía del Comprador es un folleto genérico y educativo sobre los seguros de vida. La ilustración y el resumen contienen números de una póliza específica. Guía Cap. 6, pág. 4. Guía del Comprador = genérica.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Cualquier guía del comprador entregada en Florida debe cumplir con la Guía del Comprador adoptada por ¿cuál de los siguientes?",
    "answer": "La Asociación Nacional de Comisionados de Seguros (NAIC)",
    "hint": "La Asociación Nacional de Comisionados...",
    "options": [
      "La Asociación Nacional de Comisionados de Seguros (NAIC)",
      "La Oficina de Regulación de Seguros de Florida",
      "La Asociación de Garantía de Seguros de Florida",
      "La Comisión de Servicios Financieros"
    ],
    "correctIndex": 0,
    "explanation": "La Guía del Comprador es un folleto educativo preparado por la NAIC y adoptado por Florida. Guía Cap. 6.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "La práctica comercial desleal que implica hacer declaraciones falsas, maliciosamente críticas, y diseñadas para perjudicar a una compañía o agencia de seguros se conoce como",
    "answer": "Difamación.",
    "hint": "Difamación.",
    "options": [
      "Mala representación.",
      "Publicidad engañosa.",
      "Conmutación.",
      "Difamación."
    ],
    "correctIndex": 3,
    "explanation": "Hacer declaraciones maliciosamente críticas sobre otra aseguradora es difamación. Guía Cap. 5 Parte 2.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál de las siguientes es una función del Director Financiero?",
    "answer": "Emitir citaciones",
    "hint": "Emitir citaciones",
    "options": [
      "Establecer tarifas de seguros",
      "Redactar el reglamento de seguros",
      "Emitir citaciones",
      "Designar agentes"
    ],
    "correctIndex": 2,
    "explanation": "El Director Financiero puede emitir citaciones en el ejercicio de su autoridad. Quien no responde una citación del CFO se expone a una multa de $1,000.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Quién suele ser elegible para obtener cobertura a través de una sociedad de beneficios fraternales?",
    "answer": "Miembros de una logia u organización afiliada",
    "hint": "Miembros de una logia u...",
    "options": [
      "Pequeños empleadores",
      "Cualquier persona que presente una solicitud",
      "Miembros de una logia u organización afiliada",
      "Accionistas corporativos"
    ],
    "correctIndex": 2,
    "explanation": "Una sociedad de beneficios fraternales asegura a los miembros de una logia u organización afiliada. No vende al público en general ni a accionistas.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Qué tipo de póliza emite una compañía de acciones?",
    "answer": "No participantes",
    "hint": "No participantes",
    "options": [
      "Participantes",
      "Autoasegurados",
      "No participantes",
      "Garantizadas"
    ],
    "correctIndex": 2,
    "explanation": "Una compañía de acciones es propiedad de accionistas, que reciben las ganancias, así que emite pólizas no participantes. Las mutuas emiten participantes. Guía Cap. 5 Parte 1, pág. 4–5. Acciones = no participantes; mutual = participantes.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál de las siguientes personas estaría obligada a obtener una licencia de productor de seguros?",
    "answer": "Un empleado encargado de gestionar seguros a cambio de una comisión.",
    "hint": "Un empleado encargado de gestionar...",
    "options": [
      "Una persona que gestiona información relacionada con seguros de consumo masivo.",
      "Un empleado encargado de gestionar seguros a cambio de una comisión.",
      "Un director responsable de brindar asistencia técnica a los productores.",
      "Un empleado de una aseguradora encargado de tareas administrativas."
    ],
    "correctIndex": 1,
    "explanation": "Quien gestiona seguros a cambio de una comisión debe tener licencia de productor. Las tareas administrativas, la asistencia técnica o el manejo de información masiva no exigen esa licencia.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿La aseguradora reemplazante debe enviar un Formulario de Información Comparativa a los solicitantes que lo soliciten dentro de cuántos días de recibida la solicitud?",
    "answer": "5 días laborales",
    "hint": "5 días laborales",
    "options": [
      "3 días laborales",
      "5 días laborales",
      "30 días del calendario",
      "10 días del calendario"
    ],
    "correctIndex": 1,
    "explanation": "La aseguradora reemplazante debe enviar el Formulario de Información Comparativa dentro de 5 días laborales de recibir la solicitud. Guía Cap. 6, pág. 6–7. Reemplazo: Formulario Comparativo.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Si un asegurado muere sin pagar los préstamos pendientes de su póliza de vida entera, ¿cómo afectará eso al beneficio por muerte?",
    "answer": "Los montos de los préstamos se deducirán del beneficio por fallecimiento.",
    "hint": "Los montos de los préstamos...",
    "options": [
      "Los montos de los préstamos se deducirán del beneficio por fallecimiento.",
      "Se perderá el beneficio por muerte.",
      "Los préstamos pendientes de pago se cargarán al beneficiario.",
      "Se exonerán los préstamos."
    ],
    "correctIndex": 0,
    "explanation": "Si el asegurado muere sin pagar un préstamo de la póliza, el saldo más intereses se descuenta del beneficio por fallecimiento. Guía Cap. 3.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Las primas pagadas por el empleador en una póliza de seguro de vida grupal son",
    "answer": "Deducibles de impuestos por parte del empleador.",
    "hint": "Deducibles de impuestos por parte...",
    "options": [
      "Deducibles de impuestos por parte del empleador.",
      "Nunca tributables para el empleado.",
      "Siempre tributables para el empleado.",
      "Deducibles de impuestos por parte del empleado."
    ],
    "correctIndex": 0,
    "explanation": "Las primas que el empleador paga por el seguro de vida grupal son deducibles para el empleador. Para el empleado, el costo tributa solo si la cobertura supera $50,000.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Una póliza de seguro de persona clave pagará por ¿cuál de los siguientes?",
    "answer": "Costos para capacitar a un nuevo empleado",
    "hint": "Costos para capacitar a un...",
    "options": [
      "Costos para capacitar a un nuevo empleado",
      "Compensación de los trabajadores",
      "Pérdida de ingreso personal",
      "Costos de hospital del empleado clave"
    ],
    "correctIndex": 0,
    "explanation": "El seguro de persona clave puede usarse para cubrir los costos de capacitar o contratar a un reemplazo. No paga compensación laboral ni gastos de hospital del empleado.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Si algún cambio en la solicitud de seguro es necesario, el agente puede hacer todo lo siguiente EXCEPTO",
    "answer": "Borrar la respuesta incorrecta y escribir la respuesta correcta encima.",
    "hint": "Borrar la respuesta incorrecta y...",
    "options": [
      "Deshacerse de la solicitud y completar una solicitud nueva.",
      "Borrar la respuesta incorrecta y escribir la respuesta correcta encima.",
      "Rayar encima de la primera respuesta, escribir la respuesta correcta, y poner las iniciales del asegurado.",
      "Anotar en la aplicación el motivo del cambio."
    ],
    "correctIndex": 1,
    "explanation": "Nunca se borra una respuesta de la solicitud. Se puede tachar, corregir y pedir las iniciales, completar una solicitud nueva o anotar el motivo del cambio.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "La forma de anualidad de vida que paga beneficios por toda la vida y que también garantiza pagos por un mínimo de años es llamado:",
    "answer": "Ingreso vitalicio con período cierto.",
    "hint": "Ingreso vitalicio con período cierto.",
    "options": [
      "Conjunto y supervivencia.",
      "Pensión de vida conjunta.",
      "Ingreso de vida con reembolso.",
      "Ingreso vitalicio con período cierto."
    ],
    "correctIndex": 3,
    "explanation": "La anualidad de vida con período cierto paga de por vida y garantiza un mínimo de años al beneficiario. Guía Cap. 2.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "El censualista muere mientras que la anualidad todavía está en la etapa de la acumulación. ¿Cuál de los siguientes es verdad?",
    "answer": "El beneficiario del dueño recibirá el dinero pagado en la anualidad o el valor efectivo, cualquiera es mayor.",
    "hint": "El beneficiario del dueño recibirá...",
    "options": [
      "La compañía de seguros conservará el valor en efectivo y paga las primas al patrimonio del dueño de la anualidad.",
      "El patrimonio del dueño recibirá el dinero pagado en la anualidad.",
      "El beneficiario del dueño recibirá el dinero pagado en la anualidad o el valor efectivo, cualquiera es mayor.",
      "El dinero continuará creciendo diferido de impuestos hasta el período de la liquidación, y luego se pagará al beneficiario."
    ],
    "correctIndex": 2,
    "explanation": "Si el censualista muere durante la acumulación, el beneficiario recibe las primas pagadas o el valor en efectivo, lo que sea mayor. Esa es la garantía de muerte de la anualidad diferida antes de anualizar.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Un productor debe hacer todo lo siguiente cuando envía la póliza EXCEPTO",
    "answer": "Notificar al cliente acerca de las comisiones ganadas de la venta de la póliza.",
    "hint": "Notificar al cliente acerca de...",
    "options": [
      "Recoger cualquier prima debida.",
      "Notificar al cliente acerca de las comisiones ganadas de la venta de la póliza.",
      "Explicar todas las disposiciones, exclusiones y enmiendas.",
      "Explicar el procedimiento de clasificación si la póliza se clasificó diferente a la que se solicitó."
    ],
    "correctIndex": 1,
    "explanation": "Al entregar la póliza, el productor debe cobrar la prima pendiente, explicar disposiciones, exclusiones y anexos, y explicar si la póliza se clasificó distinto de lo solicitado. No está obligado a informar al cliente la comisión ganada.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál de los siguientes NO es verdad con respecto al censualista?",
    "answer": "El censualista no puede ser la misma persona que el dueño de la anualidad.",
    "hint": "El censualista no puede ser...",
    "options": [
      "El censualista debe ser una persona natural.",
      "La esperanza de vida del censualista se toma en la consideración para la anualidad.",
      "El censualista recibe los beneficios de la anualidad.",
      "El censualista no puede ser la misma persona que el dueño de la anualidad."
    ],
    "correctIndex": 3,
    "explanation": "El censualista debe ser una persona natural, su esperanza de vida determina los pagos y él recibe los beneficios. Sí puede ser la misma persona que el dueño de la anualidad; decir que no puede serlo es falso.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Quién es el dueño y quién es el beneficiario en una póliza de seguro de vida de persona clave?",
    "answer": "El empleador es el dueño y el beneficiario.",
    "hint": "El empleador es el dueño...",
    "options": [
      "La persona clave es el dueño y el empleador es el beneficiario.",
      "La persona clave es el dueño y el beneficiario.",
      "El empleador es el dueño y el beneficiario.",
      "El empleador es el dueño y la persona clave es el beneficiario."
    ],
    "correctIndex": 2,
    "explanation": "En el seguro de persona clave, el empleador es el dueño y el beneficiario, y también paga la prima. La familia del empleado no tiene derecho al beneficio.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál es verdadera acerca de la opción de no caducidad de valor de rescate en efectivo?",
    "answer": "Los fondos superiores a la prima pagada son tributables como ingreso ordinario.",
    "hint": "Los fondos superiores a la...",
    "options": [
      "La póliza sigue siendo activo por un tiempo después de que el dueño de la póliza opta por el valor en efectivo.",
      "El dueño de la póliza recibe el valor en efectivo original de la póliza.",
      "Los fondos superiores a la prima pagada son tributables como ingreso ordinario.",
      "Después de la entrega de efectivo, el asegurado está cubierto por un período de gracia de un mes."
    ],
    "correctIndex": 2,
    "explanation": "Al tomar el valor de rescate, la parte que supera las primas pagadas tributa como ingreso ordinario. La póliza termina y la aseguradora ya no debe el beneficio por muerte.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Pólizas de seguro no se forman a través de negociaciones, y un asegurado tiene poco que decir acerca de sus disposiciones. ¿Qué elemento de contrato describe esto?",
    "answer": "Adhesión",
    "hint": "Adhesión",
    "options": [
      "Personal",
      "Condicional",
      "Adhesión",
      "Unilateral"
    ],
    "correctIndex": 2,
    "explanation": "Si el contrato no se negocia y el asegurado solo puede aceptarlo o rechazarlo, es un contrato de adhesión. Lo redacta la aseguradora.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Qué tipo(s) de licencia es necesario para vender anualidades variables?",
    "answer": "Licencia del seguro de vida y licencia de valores",
    "hint": "Licencia del seguro de vida...",
    "options": [
      "Solamente licencia de valores",
      "Licencia del seguro de vida y licencia de valores",
      "No se requiere ninguna licencia",
      "Solamente licencia de seguro de vida"
    ],
    "correctIndex": 1,
    "explanation": "Para vender anualidades variables se necesitan la licencia de seguro de vida y la licencia de valores. Solo una de las dos no basta.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Un otro nombre para una clasificación un riesgo subestándar es",
    "answer": "Clasificado.",
    "hint": "Clasificado.",
    "options": [
      "Declinado.",
      "Controlado.",
      "Clasificado.",
      "Elevado."
    ],
    "correctIndex": 2,
    "explanation": "Un riesgo subestándar también se llama clasificado: es mayor riesgo y paga prima más alta. Declinado significa que la aseguradora rechazó el riesgo.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Las pólizas de seguros de vida iniciados por desconocidos son en oposición directa con el principio de",
    "answer": "Interés asegurable.",
    "hint": "Interés asegurable.",
    "options": [
      "Ley de números grandes.",
      "Interés asegurable.",
      "Indemnidad.",
      "Buena fe."
    ],
    "correctIndex": 1,
    "explanation": "Las pólizas iniciadas por desconocidos, como STOLI o IOLI, contradicen el principio de interés asegurable. Un extraño no sufre pérdida financiera si el asegurado muere.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál de los siguientes tipos de pólizas de seguro proveerá la cantidad más grande de protección por un período temporero durante el cual el asegurado tendrá recursos financieros limitados?",
    "answer": "Término",
    "hint": "Término",
    "options": [
      "Vida variable",
      "Anualidad",
      "Término",
      "Vida entera"
    ],
    "correctIndex": 2,
    "explanation": "El término da la mayor protección temporal por la prima más baja, útil cuando los recursos son limitados. No acumula valor en efectivo, pero cubre un monto alto durante el plazo.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál de las siguientes declaraciones del seguro de vida grupal está correcta?",
    "answer": "El costo de la cubierta está basado en la proporción de mujeres a hombres en el grupo.",
    "hint": "El costo de la cubierta...",
    "options": [
      "La póliza se puede convertir a una póliza de seguro individual de término.",
      "El patrocinador del grupo recibirá un certificado del seguro y los participantes consiguen un contrato maestro.",
      "El costo de la cubierta está basado en la proporción de mujeres a hombres en el grupo.",
      "Las primas son típicamente más altas que en una póliza individual porque no hay examen médico."
    ],
    "correctIndex": 2,
    "explanation": "El costo del seguro de grupo se basa en la edad promedio y en la proporción de mujeres y hombres del grupo. La conversión es a vida entera, no a término, y el patrocinador recibe el contrato maestro.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Qué componente de la póliza disminuye en el seguro de término decreciente?",
    "answer": "La cantidad suscrita",
    "hint": "La cantidad suscrita",
    "options": [
      "El dividendo",
      "La cantidad suscrita",
      "La prima",
      "El valor de efectivo"
    ],
    "correctIndex": 1,
    "explanation": "En el término decreciente disminuye la cantidad suscrita, no la prima. Por eso se usa para hipotecas y préstamos, cuya deuda baja con el tiempo.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál opción de no caducidad tiene la protección de seguro más alta?",
    "answer": "Término extendido",
    "hint": "Término extendido",
    "options": [
      "Término decreciente",
      "Saldado reducido",
      "Término extendido",
      "Conversión"
    ],
    "correctIndex": 2,
    "explanation": "El término extendido mantiene el mismo monto nominal y por eso ofrece la protección de seguro más alta entre las opciones de no caducidad. El saldado reducido baja el monto; el rescate termina la cobertura.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Un asegurado compró una póliza de seguro de vida sobre su propia vida, nombrando a su esposa como beneficiaria principal y a su hija como beneficiaria contingente. ¿Bajo qué circunstancias podría su hija recibir los beneficios de muerte?",
    "answer": "Si el beneficiario primario muriera antes que el asegurado",
    "hint": "Si el beneficiario primario muriera...",
    "options": [
      "Con el consentimiento escrito del beneficiario primario",
      "Cuando el asegurado muere, los beneficiarios primarios y contingentes comparten iguales beneficios de muerte.",
      "Si el asegurado muriera en un accidente",
      "Si el beneficiario primario muriera antes que el asegurado"
    ],
    "correctIndex": 3,
    "explanation": "La hija, beneficiaria contingente, cobra solo si la beneficiaria primaria murió antes que el asegurado. Mientras la primaria viva al momento de la muerte, ella recibe el beneficio.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "El seguro de término nivelado proporciona un beneficio de muerte nivelado y una prima nivelada durante el término de la póliza. Si la póliza se renueva al final de un período específico de tiempo, la prima de la póliza será",
    "answer": "Ajustada a la edad del asegurado al momento de renovación.",
    "hint": "Ajustada a la edad del...",
    "options": [
      "Descontada.",
      "Basada en la edad del asegurado cuando se emitió la póliza.",
      "Ajustada a la edad del asegurado al momento de renovación.",
      "Determinada por la salud del asegurado."
    ],
    "correctIndex": 2,
    "explanation": "Si el término nivelado se renueva, la prima se ajusta a la edad del asegurado al momento de la renovación. No se pide prueba de salud, pero el precio sube con la edad.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Si un contrato proporciona una cantidad definida de ingreso para dos o más personas con la terminación del ingreso a la muerte de la primera de las dos vidas, se llama",
    "answer": "Anualidad de vida mancomunada.",
    "hint": "Anualidad de vida mancomunada.",
    "options": [
      "Anualidad diferida.",
      "Anualidad mancomunada y de sobrevivientes.",
      "Anualidad pura.",
      "Anualidad de vida mancomunada."
    ],
    "correctIndex": 3,
    "explanation": "La anualidad de vida mancomunada paga a dos o más personas y el ingreso termina con la primera muerte. La mancomunada y de sobrevivientes sigue pagando mientras viva al menos una.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Al clasificar un riesgo, los suscriptores examinarán toda la siguiente información sobre el solicitante EXCEPTO",
    "answer": "El ingreso pasado.",
    "hint": "El ingreso pasado.",
    "options": [
      "La ocupación.",
      "El historial médico.",
      "La condición física actual.",
      "El ingreso pasado."
    ],
    "correctIndex": 3,
    "explanation": "Al clasificar un riesgo, el suscriptor revisa ocupación, historial médico, condición física, hábitos y conducta. El ingreso pasado no es uno de los factores de suscripción de vida.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "En una póliza de vida de último sobreviviente, ¿cuándo paga el asegurador el beneficio por muerte?",
    "answer": "Tras la última muerte",
    "hint": "Tras la última muerte",
    "options": [
      "Si el asegurado sobrevive a la edad de 100 años",
      "La mitad de la primera muerte, y la otra mitad en la segunda muerte",
      "Tras la última muerte",
      "Tras la primera muerte"
    ],
    "correctIndex": 2,
    "explanation": "La póliza de último sobreviviente paga el beneficio por muerte cuando fallece el último de los asegurados. No paga a la primera muerte ni reparte el beneficio en dos mitades.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿De quién es la responsabilidad de asegurarse de que una solicitud de seguro se complete completamente y correctamente?",
    "answer": "El productor (agente)",
    "hint": "El productor (agente)",
    "options": [
      "La compañía de seguros",
      "El beneficiario del solicitante",
      "El solicitante",
      "El productor (agente)"
    ],
    "correctIndex": 3,
    "explanation": "El productor es responsable de que la solicitud quede completa y correcta antes de enviarla. Una solicitud incompleta retrasa la emisión y debe devolverse.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Si la póliza desarrolla un valor en efectivo más rápidamente que un contrato de vida entera de siete pagos, es un/una",
    "answer": "Contrato de dotación modificada.",
    "hint": "Contrato de dotación modificada.",
    "options": [
      "Madurez.",
      "Anualidad no calificada.",
      "Contrato de dotación modificada.",
      "Póliza de beneficios acelerados."
    ],
    "correctIndex": 2,
    "explanation": "Si el valor en efectivo crece más rápido que en un contrato de vida de siete pagos, la póliza es un contrato de dotación modificada, o MEC. Pierde ventajas fiscales: los retiros y préstamos tributan en orden LIFO y pueden tener 10% de penalidad antes de 59 1/2.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "La disposición de préstamos de prima automáticos es activada al final de",
    "answer": "Período de gracia.",
    "hint": "Período de gracia.",
    "options": [
      "Período de la póliza.",
      "Período de gracia.",
      "Período de eliminación.",
      "Período de vistazo gratis."
    ],
    "correctIndex": 1,
    "explanation": "El préstamo automático de prima se activa al final del período de gracia, si la prima sigue sin pagarse y hay valor en efectivo suficiente. Así se evita la caducidad.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Un contrato del seguro debe contener todo los siguientes que se considerará legalmente vigente EXCEPTO",
    "answer": "Consentimiento del beneficio.",
    "hint": "Consentimiento del beneficio.",
    "options": [
      "Oferta y aceptación.",
      "Consentimiento del beneficio.",
      "Consideración.",
      "Partes competentes."
    ],
    "correctIndex": 1,
    "explanation": "Un contrato legalmente vigente necesita oferta y aceptación, consideración, partes competentes y propósito legal. El consentimiento del beneficio no es uno de esos elementos.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Todas las declaraciones siguientes son verdades concernientes a las anualidades calificadas de impuestos EXCEPTO",
    "answer": "Las contribuciones de los empleadores no son deducibles de impuestos.",
    "hint": "Las contribuciones de los empleadores...",
    "options": [
      "Deben cumplir con los requerimientos del IRS.",
      "Las contribuciones de los empleadores no son deducibles de impuestos.",
      "Se gravan los retiros.",
      "Las ganancias crecen diferidas de impuestos."
    ],
    "correctIndex": 1,
    "explanation": "En una anualidad calificada, las aportaciones del empleador sí son deducibles, el plan debe cumplir requisitos del IRS, las ganancias crecen diferidas y los retiros tributan. Decir que las aportaciones del empleador no son deducibles es falso.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Una anualidad protegida de impuestos es un plan de retiro con ventajas fiscales especiales disponible",
    "answer": "Solamente a ciertos grupos de empleados.",
    "hint": "Solamente a ciertos grupos de...",
    "options": [
      "Solamente a grupos de cierta edad.",
      "A cualquier persona.",
      "A ciertos grupos dependiendo de factores tales como raza, género, y edad.",
      "Solamente a ciertos grupos de empleados."
    ],
    "correctIndex": 3,
    "explanation": "Una anualidad o plan protegido de impuestos, es decir calificado, está disponible solo para ciertos grupos de empleados o para quienes cumplen las reglas del plan, no para cualquier persona sin restricción. Los 403(b), por ejemplo, son para escuelas, iglesias y organizaciones sin fines de lucro.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Durante el retiro parcial de una póliza de vida universal, ¿qué parte será tributable?",
    "answer": "Interés",
    "hint": "Interés",
    "options": [
      "Principal",
      "Interés",
      "Préstamo",
      "Valor efectivo"
    ],
    "correctIndex": 1,
    "explanation": "En un retiro parcial de vida universal, la parte tributable es el interés o ganancia, no el principal ya aportado. El retiro reduce el beneficio por muerte y no se devuelve.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Si un aspirante para una póliza de seguro de vida y la persona que se va a asegurar por la póliza son dos diferentes personas, el asegurador estaría preocupado por",
    "answer": "Que exista un interés asegurable entre los individuos.",
    "hint": "Que exista un interés asegurable...",
    "options": [
      "El tipo de póliza requerida.",
      "Quién va a pagar la prima.",
      "Que exista un interés asegurable entre los individuos.",
      "El género del aspirante."
    ],
    "correctIndex": 2,
    "explanation": "Si quien solicita la póliza y quien será asegurado son personas distintas, la aseguradora exige que exista interés asegurable entre ellas. Sin esa relación, el contrato no tiene propósito legal.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Un asegurado recibe un cheque anual de dividendos de su seguro de vida. ¿Qué término describe de mejor forma este arreglo?",
    "answer": "Dividendo en efectivo",
    "hint": "Dividendo en efectivo",
    "options": [
      "Aplicar dividendos contra pagos de primas",
      "Dividendo en efectivo",
      "Acumulación de interés",
      "La opción de dividendo anual"
    ],
    "correctIndex": 1,
    "explanation": "Recibir cada año un cheque por el dividendo es la opción de dividendo en efectivo. Las otras opciones usan el dividendo para reducir la prima o dejarlo acumulado con interés.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál de los siguientes NO es verdad con respecto a la opción de liquidación de la anualidad de vida con el mínimo garantizado?",
    "answer": "No garantiza que la cantidad principal será pagada a la muerte del pensionado.",
    "hint": "No garantiza que la cantidad...",
    "options": [
      "Los pagos se pueden hacer a plazos y como única devolución en efectivo.",
      "No garantiza que la cantidad principal será pagada a la muerte del pensionado.",
      "El beneficiario recibe el resto de la cantidad principal sobre la muerte del censualista.",
      "Es una opción de la contingencia de la vida."
    ],
    "correctIndex": 1,
    "explanation": "La anualidad de vida con mínimo garantizado, como el reembolso o el período cierto, sí garantiza que el principal restante se pague al beneficiario si el pensionado muere. Decir que no lo garantiza es falso; además es una opción de contingencia de vida.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál de los siguientes NO es un ejemplo del interés asegurable?",
    "answer": "Deudor en le vida del acreedor",
    "hint": "Deudor en le vida del...",
    "options": [
      "Socios de negocio en la vida del otro",
      "Niño en la vida del padre",
      "Deudor en le vida del acreedor",
      "Empleador en la vida de un empleado clave"
    ],
    "correctIndex": 2,
    "explanation": "El deudor no tiene interés asegurable en la vida del acreedor. Sí lo tienen los socios entre sí, el hijo en la vida del padre y el empleador en la de un empleado clave.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál de los siguientes productos protegerá a una persona de sobrevivir a su dinero?",
    "answer": "Anualidad",
    "hint": "Anualidad",
    "options": [
      "Anualidad",
      "Seguro de vida permanente",
      "Vida mancomunada y de sobreviviente",
      "Vida ajustable"
    ],
    "correctIndex": 0,
    "explanation": "La anualidad protege contra el riesgo de sobrevivir a los propios ahorros, porque puede pagar un ingreso de por vida. El seguro de vida protege sobre todo contra la muerte prematura.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "El tipo de opción de liquidación que paga a través de toda la vida de dos o más beneficiarios se llama:",
    "answer": "Mancomunada y sobreviviente.",
    "hint": "Mancomunada y sobreviviente.",
    "options": [
      "Período fijo.",
      "Mancomunada y sobreviviente.",
      "Cantidad fija.",
      "Vida mancomunada."
    ],
    "correctIndex": 1,
    "explanation": "La opción mancomunada y sobreviviente paga durante toda la vida de dos o más beneficiarios: al morir uno, el otro sigue cobrando. La vida mancomunada se detiene en la primera muerte.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Bajo qué opción de no caducidad paga la compañía el valor suscrito y no tiene más obligaciones con el dueño de la póliza?",
    "answer": "Valor de rescate en efectivo",
    "hint": "Valor de rescate en efectivo",
    "options": [
      "Término extendido",
      "Opciones pagadas.",
      "Saldado reducido",
      "Valor de rescate en efectivo"
    ],
    "correctIndex": 3,
    "explanation": "Con el valor de rescate en efectivo, el dueño termina la póliza y recibe el ahorro acumulado; la aseguradora ya no debe el beneficio por muerte. Guía Cap. 3.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "El asegurado designó a su esposa como beneficiaria de su póliza de seguro de vida. Para garantizar que su esposa tuviera ingresos vitalicios después de la muerte del asegurado, eligió la opción de liquidación de ingreso vitalicio. El monto de los pagos se determinará considerando todo lo siguiente EXCEPTO",
    "answer": "La edad del asegurado al momento de la muerte.",
    "hint": "La edad del asegurado al...",
    "options": [
      "La cantidad suscrita de la póliza.",
      "La edad del asegurado al momento de la muerte.",
      "La expectativa de vida de la beneficiaria.",
      "Las tasas de interés proyectadas."
    ],
    "correctIndex": 1,
    "explanation": "El pago de una renta vitalicia al beneficiario se calcula con la cantidad suscrita, la expectativa de vida de la beneficiaria y las tasas de interés proyectadas. La edad del asegurado al morir no determina ese pago, porque el ingreso se basa en la vida de quien lo recibe.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "El seguro es un contrato en el que una entidad busca proteger a otro de",
    "answer": "Pérdida.",
    "hint": "Pérdida.",
    "options": [
      "Exposición.",
      "Pérdida.",
      "Incertidumbre.",
      "Peligros."
    ],
    "correctIndex": 1,
    "explanation": "El seguro es un contrato en el que una entidad protege a otra frente a una pérdida. El riesgo se transfiere a cambio de una prima.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "A un plan 403(b), comúnmente se le refiere como un TSA, es disponible para usarse por",
    "answer": "Maestros y organizaciones no-lucrativas.",
    "hint": "Maestros y organizaciones no-lucrativas.",
    "options": [
      "Empleados postales.",
      "Maestros y organizaciones no-lucrativas.",
      "Trabajadores independientes.",
      "Trabajadores del gobierno."
    ],
    "correctIndex": 1,
    "explanation": "El 403(b), también llamado TSA, está disponible para maestros y organizaciones no lucrativas, además de escuelas e iglesias. No es el plan de los trabajadores independientes ni, en general, del gobierno postal.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Cuando un dueño de una póliza especifica la cantidad en dólares que cada plazo va a pagar, ¿cuál opción de liquidación es eso?",
    "answer": "Cantidad fija",
    "hint": "Cantidad fija",
    "options": [
      "Cantidad fija",
      "Término extendido",
      "Período de ingreso de vida",
      "Período fijo"
    ],
    "correctIndex": 0,
    "explanation": "En la opción de cantidad fija se define el monto de cada pago y el plazo varía hasta agotar el beneficio. Guía Cap. 3.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "El único beneficiario de una póliza de seguro de vida muere antes que el asegurado. Si el dueño de la póliza no hace cambios en los beneficiarios antes de su propia muerte, los beneficios de la póliza irán",
    "answer": "Al patrimonio del asegurado.",
    "hint": "Al patrimonio del asegurado.",
    "options": [
      "Al estado.",
      "Al patrimonio del asegurado.",
      "A la sucesión.",
      "Al patrimonio del beneficiario."
    ],
    "correctIndex": 1,
    "explanation": "Si no hay beneficiarios designados vivos al fallecer el asegurado, el beneficio pasa al patrimonio del asegurado. Guía Cap. 3.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál de los siguientes tipos de pólizas proporciona una protección permanente?",
    "answer": "Vida entera",
    "hint": "Vida entera",
    "options": [
      "Vida entera",
      "Vida de término",
      "Vida de crédito",
      "Vida grupal"
    ],
    "correctIndex": 0,
    "explanation": "La vida entera da protección permanente, hasta la muerte o los 100 años, y acumula valor en efectivo. El término, el crédito y el grupo típico son coberturas temporales.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Si un beneficiario quisiera la garantía de que los beneficios pagados del principal y los intereses se paguen por un periodo de 10 años antes de que se agoten, ¿qué opción de liquidación podría seleccionar el beneficiario?",
    "answer": "Período fijo",
    "hint": "Período fijo",
    "options": [
      "Interés solamente",
      "Vida con período cierto",
      "Cantidad fija",
      "Período fijo"
    ],
    "correctIndex": 3,
    "explanation": "Si el beneficiario quiere que el principal y los intereses se paguen durante 10 años, elige período fijo. En esa opción el plazo está definido y la aseguradora calcula el pago.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Un dueño de póliza no hace el pago de la prima que se debe en su póliza de seguro de vida entera después de que pasan dos períodos de gracia, pero la póliza permanece en vigor. ¿A qué disposición se debe esto?",
    "answer": "Préstamo automático de póliza",
    "hint": "Préstamo automático de póliza",
    "options": [
      "Período de indisputabilidad",
      "Asignación",
      "Renuncia de prima",
      "Préstamo automático de póliza"
    ],
    "correctIndex": 3,
    "explanation": "Si pasan dos períodos de gracia sin pago y la póliza sigue vigente, operó el préstamo automático de prima: la aseguradora tomó del valor en efectivo lo necesario para cubrir las primas.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Un anexo que puede adjuntarse a una póliza de seguro de vida que ajustará el monto nominal en función de un índice específico, como el Índice de Precios al Consumidor, se denomina un anexo de",
    "answer": "Costo de vida.",
    "hint": "Costo de vida.",
    "options": [
      "Beneficio acelerado.",
      "Necesidades de vida.",
      "Costo de vida.",
      "Pagador."
    ],
    "correctIndex": 2,
    "explanation": "El anexo de costo de vida ajusta el monto nominal según un índice, como el Índice de Precios al Consumidor, para que la cobertura no pierda poder adquisitivo.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál es el propósito de una opción de liquidación del período fijo?",
    "answer": "Proporcionar un ingreso garantizado por cierto período del tiempo",
    "hint": "Proporcionar un ingreso garantizado por...",
    "options": [
      "Proporcionar un ingreso garantizado por vida",
      "Proporcionar una cantidad garantizada de dinero cada mes",
      "Colocar la responsabilidad de la compañía de seguros rápidamente",
      "Proporcionar un ingreso garantizado por cierto período del tiempo"
    ],
    "correctIndex": 3,
    "explanation": "La opción de período fijo proporciona un ingreso garantizado durante un plazo determinado. No garantiza pagos de por vida ni una cantidad mensual elegida por el beneficiario; eso último es la cantidad fija.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Todos los siguientes concernientes a dividendos son verdad EXCEPTO",
    "answer": "Las cantidades de dividendos están garantizados en la póliza.",
    "hint": "Las cantidades de dividendos están...",
    "options": [
      "Resultados de inversión favorable generan dividendos más altos.",
      "Los costos de seguros más bajos generan dividendos más altos.",
      "Son el resultado de una experiencia de suscripción favorable.",
      "Las cantidades de dividendos están garantizados en la póliza."
    ],
    "correctIndex": 3,
    "explanation": "Los dividendos no están garantizados. Pueden ser mayores si hay mejor inversión, menores costos o una suscripción favorable, pero la póliza no promete una cantidad.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Puede un grupo que se formó con el único propósito de obtener un seguro grupal calificar para la cobertura?",
    "answer": "No, el grupo debe estar formado para un fin que no sea la obtención de un seguro colectivo.",
    "hint": "No, el grupo debe estar...",
    "options": [
      "Sí, cualquier grupo puede aplicar para cobertura de grupo.",
      "No, el grupo debe estar formado para un fin que no sea la obtención de un seguro colectivo.",
      "No, un grupo de individuos no puede aplicar para cobertura de grupo a menos que esté representado por una asociación o fideicomiso.",
      "Sí, pero solo si el grupo tiene más de 35 miembros."
    ],
    "correctIndex": 1,
    "explanation": "Un grupo formado solo para obtener seguro colectivo no califica. El grupo debe existir para un fin distinto del seguro.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Todos los siguientes serían considerados descuentos EXCEPTO",
    "answer": "Un agente distorsiona los beneficios de la póliza para convencer a un titular de la póliza de que reemplace la póliza.",
    "hint": "Un agente distorsiona los beneficios...",
    "options": [
      "Un agente distorsiona los beneficios de la póliza para convencer a un titular de la póliza de que reemplace la póliza.",
      "Un agente ofrece el uso de su casa del lago a la persona como estímulo de comprar.",
      "Un agente ofrece boletos a un juego del béisbol como estímulo para comprar seguro.",
      "Un agente ofrece compartir a su comisión con un asegurado."
    ],
    "correctIndex": 0,
    "explanation": "Distorsionar los beneficios para inducir un reemplazo es conmutación, no descuento. Ofrecer la casa del lago, boletos o parte de la comisión a cambio de la compra sí es descuento o rebating.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Un asegurado recibió una nueva póliza de seguro de vida hace 5 días, pero luego de una inspección más detallada de las provisiones de la póliza, decidió devolverla a la aseguradora. ¿Qué disposición permitiría el asegurado devolver la póliza para un reembolso total de la prima?",
    "answer": "Período de vistazo gratis",
    "hint": "Período de vistazo gratis",
    "options": [
      "Período de vistazo gratis",
      "Período de prueba",
      "Renuncia de la prima",
      "Período de gracia"
    ],
    "correctIndex": 0,
    "explanation": "Devolver la póliza a los 5 días está dentro del período de mirada gratis de 14 días en Florida, contado desde la entrega, y da derecho al reembolso total de la prima.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál de los siguientes describe mejor una mala representación?",
    "answer": "Emitir materiales de ventas con afirmaciones exageradas sobre los beneficios de una póliza de seguros",
    "hint": "Emitir materiales de ventas con...",
    "options": [
      "Hacer una declaración crítica maliciosa con la intención de dañar a otra persona",
      "Discriminar entre individuos de la misma clase de los asegurados",
      "Emitir materiales de ventas con afirmaciones exageradas sobre los beneficios de una póliza de seguros",
      "Hacer una declaración engañosa o falsa sobre una persona enganchó al negocio de seguro"
    ],
    "correctIndex": 2,
    "explanation": "La mala representación es dar información falsa o exagerada sobre la póliza, por ejemplo en materiales de venta. Una declaración maliciosa sobre otra persona del negocio es difamación.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál de las siguientes opciones es correcta con respecto a la cláusula de derroche en las pólizas de seguro de vida?",
    "answer": "Puede proteger los ingresos de la póliza contra acreedores del beneficiario.",
    "hint": "Puede proteger los ingresos de...",
    "options": [
      "Es igual que cláusula irrevocable de liquidación.",
      "Permite que el beneficiario seleccione una diversa opción de liquidación.",
      "Puede proteger los ingresos de la póliza contra acreedores del beneficiario.",
      "Se utiliza solamente cuando el beneficiario es un menor de edad."
    ],
    "correctIndex": 2,
    "explanation": "La cláusula de derroche puede proteger el producto de la póliza frente a los acreedores del beneficiario. No permite al beneficiario cambiar la opción de liquidación.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Si un agente de seguros está sirviendo en el ejército, ¿cuál de las siguientes afirmaciones es cierta?",
    "answer": "El agente no puede vender una póliza a otra persona en servicio militar activo de un rango inferior.",
    "hint": "El agente no puede vender...",
    "options": [
      "El agente no puede vender ninguna póliza durante su condición de servicio activo.",
      "El agente no puede vender una póliza a una persona fuera de la base militar.",
      "El agente no puede vender una póliza a otra persona en servicio militar activo de un rango inferior.",
      "El agente no puede vender ninguna póliza en tiempos de guerra o de conflicto."
    ],
    "correctIndex": 2,
    "explanation": "Un agente de vida que sirve en las Fuerzas Armadas no puede vender pólizas a un militar en servicio activo, o a su familia, si esa persona tiene un rango o grado de pago inferior.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Ningún formulario de póliza de seguro puede ser emitido, entregado, o utilizado en este estado a menos que haya sido",
    "answer": "Archivado y aprobado por la Oficina de Regulación de Seguros.",
    "hint": "Archivado y aprobado por la...",
    "options": [
      "Desarrollado por el Director Financiero.",
      "Revisado por la Oficina de Regulación de Seguros y aprobado por el Gobernador.",
      "Archivado y aprobado por la Oficina de Regulación de Seguros.",
      "Aprobado por la Oficina de Regulación de Seguros."
    ],
    "correctIndex": 2,
    "explanation": "Ningún formulario de póliza puede emitirse, entregarse o usarse en Florida si no ha sido archivado y aprobado por la Oficina de Regulación de Seguros.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Un agente ofrece a su cliente entradas gratuitas para un evento deportivo a cambio de la compra de una póliza de seguro. Si las entradas no estuvieran especificadas en la póliza, el agente sería considerado culpable de",
    "answer": "Descuentos.",
    "hint": "Descuentos.",
    "options": [
      "Coerción.",
      "Negocio controlado.",
      "Conmutación.",
      "Descuentos."
    ],
    "correctIndex": 3,
    "explanation": "Ofrecer entradas a un evento a cambio de comprar la póliza, si ese incentivo no está en el contrato, es descuento o rebating. No es coerción, porque no hay amenaza, ni conmutación.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "A un agente de seguros B, le gusta añadir coberturas adicionales a las pólizas de los solicitantes y cobrarles por este tipo de coberturas sin su conocimiento. El agente es culpable de",
    "answer": "\"Sliding\".",
    "hint": "\"Sliding\".",
    "options": [
      "Mala representación.",
      "Difamacion.",
      "\"Sliding\".",
      "Descuentos."
    ],
    "correctIndex": 2,
    "explanation": "Añadir coberturas y cobrarlas sin el conocimiento ni el consentimiento del cliente es sliding, o distorsión de la cobertura. El cliente termina pagando algo que no pidió.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál de las siguientes entidades les protege a los dueños de la póliza, asegurados, y beneficiarios de contratos de seguro cuando los aseguradores no pueden cumplir con las obligaciones contractuales por deterioro financiero?",
    "answer": "Asociaciones de Garantía de Seguros",
    "hint": "Asociaciones de Garantía de Seguros",
    "options": [
      "NAIC",
      "Asociaciones de Garantía de Seguros",
      "El Departamento de Seguros Estatal",
      "Agencia de Protección al Consumidor"
    ],
    "correctIndex": 1,
    "explanation": "Las asociaciones de garantía, en Florida la FLAHIGA para vida y salud, protegen a dueños, asegurados y beneficiarios cuando la aseguradora no puede cumplir por deterioro financiero.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Si un empleado es aceptado en un plan de seguro grupal, ¿qué participación tendrá el empleado?",
    "answer": "Titular del certificado",
    "hint": "Titular del certificado",
    "options": [
      "Dueño de la póliza",
      "Co-propietario",
      "Dependiente",
      "Titular del certificado"
    ],
    "correctIndex": 3,
    "explanation": "El empleado aceptado en un plan grupal es titular del certificado. El dueño de la póliza es el empleador o patrocinador del grupo.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Todos los anuncios son la responsabilidad del/de la",
    "answer": "Asegurador.",
    "hint": "Asegurador.",
    "options": [
      "Agente.",
      "Agencia de publicidad.",
      "Departamento de Seguros.",
      "Asegurador."
    ],
    "correctIndex": 3,
    "explanation": "Todos los anuncios de seguros son responsabilidad del asegurador. La compañía responde por la publicidad de sus productos, aunque la prepare un agente o una agencia.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál de las siguientes entidades no es una compañía de seguros, sino una organización formada para proporcionar seguro para los miembros de una logia afiliada u organización religiosa?",
    "answer": "Sociedad fraternal",
    "hint": "Sociedad fraternal",
    "options": [
      "Sociedad fraternal",
      "Compañía de acciones",
      "Compañía mutua",
      "Asociación recíproca"
    ],
    "correctIndex": 0,
    "explanation": "La sociedad fraternal no es una compañía de seguros ordinaria: es una organización que ofrece seguro a los miembros de una logia u organización religiosa o afín.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Si un reclamo es presentado sobre una póliza durante el período de gracia, se le permite a la aseguradora deducir la prima vencida y cobrar intereses. ¿Cuál es la tasa de interés máxima permitida?",
    "answer": "8%",
    "hint": "8%",
    "options": [
      "2%",
      "8%",
      "4%",
      "6%"
    ],
    "correctIndex": 1,
    "explanation": "Si el asegurado muere durante el período de gracia, la aseguradora puede descontar la prima vencida y cobrar mora de hasta 8% en Florida. El 10% es el máximo del préstamo de póliza.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "La cláusula que protege el producto de una póliza de seguro de vida de los acreedores después de la muerte del asegurado se conoce como",
    "answer": "La cláusula de derroche.",
    "hint": "La cláusula de derroche.",
    "options": [
      "La cláusula de protección del beneficiario.",
      "La cláusula de protección del beneficio.",
      "La cláusula de indisputabilidad.",
      "La cláusula de derroche."
    ],
    "correctIndex": 3,
    "explanation": "La cláusula de derroche protege el producto de la póliza frente a los acreedores después de la muerte del asegurado. El dinero no puede embargarse ni usarse como garantía de deuda.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Un productor de seguros vendió una póliza de seguros a su hermana. ¿Qué tipo de negocio es este?",
    "answer": "Controlado",
    "hint": "Controlado",
    "options": [
      "Interior",
      "Ilegal",
      "Controlado",
      "Personal"
    ],
    "correctIndex": 2,
    "explanation": "Vender una póliza a la hermana es negocio controlado, porque la familia inmediata entra en esa categoría. Es legal mientras el negocio controlado no supere el 50% del total.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Qué describe de mejor forma el acto de retener información material que sería crucial en las decisiones de suscripción?",
    "answer": "Ocultación",
    "hint": "Ocultación",
    "options": [
      "Dirigiendo",
      "Rompimiento de garantía",
      "Retención",
      "Ocultación"
    ],
    "correctIndex": 3,
    "explanation": "Retener información material que sería crucial para la suscripción es ocultación. El hecho material es cualquier dato que cambiaría la decisión de emitir o mantener el contrato.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Una aseguradora publica folletos intimidantes que reflejan a la competencia de la misma como financiera y profesionalmente inestable. La aseguradora tiene la esperanza que esta publicidad eliminará la competencia y, por lo tanto, crear un monopolio. ¿Cuál de las siguientes opciones describe mejor este acto?",
    "answer": "Ilegal",
    "hint": "Ilegal",
    "options": [
      "Legal, a condición de que a las otras aseguradoras se les paguen los derechos por el uso de sus nombres",
      "Legal, siempre y cuando la información sea verificable",
      "Legal, si la Asociación de Garantía lo respalda",
      "Ilegal"
    ],
    "correctIndex": 3,
    "explanation": "Publicar folletos intimidantes contra la competencia para eliminarla y crear un monopolio es ilegal. El boicot, la coerción y la intimidación que restringen el comercio están prohibidos.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Cuando el agente estaba repasando el seguro del asegurado de otra compañía, él hizo varias declaraciones verbales que eran críticas maliciosas sobre el otro asegurador. El agente puede ser encontrada culpable de",
    "answer": "Difamación.",
    "hint": "Difamación.",
    "options": [
      "Discriminación.",
      "Nada, a menos que las declaraciones eran por escrito",
      "Mala representación.",
      "Difamación."
    ],
    "correctIndex": 3,
    "explanation": "Hacer declaraciones maliciosamente críticas sobre otra aseguradora es difamación. Guía Cap. 5 Parte 2.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cómo debe responder un productor de reemplazo a un solicitante que desea reemplazar el seguro de vida existente?",
    "answer": "El agente debe proporcionar un aviso concerniente al reemplazo al solicitante.",
    "hint": "El agente debe proporcionar un...",
    "options": [
      "El agente no tiene más deberes.",
      "El agente debe proporcionar un aviso concerniente al reemplazo al solicitante.",
      "El agente debe recopilar las pólizas existentes y entregarlas a la aseguradora reemplazante.",
      "El agente debe involucrar a su supervisor en la transacción."
    ],
    "correctIndex": 1,
    "explanation": "El productor de reemplazo debe entregar al solicitante el aviso concerniente al reemplazo. Ese aviso se firma y se acompaña de la lista de pólizas afectadas.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "En las operaciones de seguros, responsabilidad fiduciaria se refiere a",
    "answer": "Manejando los fondos del asegurador en una capacidad confianza.",
    "hint": "Manejando los fondos del asegurador...",
    "options": [
      "Manejando un buen historial de crédito.",
      "Siendo responsable por la negligencia con respecto a las solicitudes de los clientes.",
      "Manejando los fondos del asegurador en una capacidad confianza.",
      "Mezclando las primas que se recogen de los asegurados con los fondos personales del agente."
    ],
    "correctIndex": 2,
    "explanation": "La responsabilidad fiduciaria consiste en manejar los fondos del asegurador en calidad de confianza. Mezclar las primas con fondos personales es precisamente la violación de ese deber.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál de las siguientes afirmaciones es cierta con respecto al nombramiento de un productor?",
    "answer": "Un productor puede tener varios nombramientos a la vez.",
    "hint": "Un productor puede tener varios...",
    "options": [
      "Un productor puede tener varios nombramientos a la vez.",
      "Un productor puede tener sólo un nombramiento.",
      "Un productor sólo necesita un nombramiento para todas las aseguradoras que represente.",
      "Un productor no está obligado a tener una cita con una aseguradora."
    ],
    "correctIndex": 0,
    "explanation": "Un productor puede tener varios nombramientos a la vez, uno por cada aseguradora que represente. Un solo nombramiento no cubre a todas las compañías.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Requisitos de educación continua se deben cumplir cada",
    "answer": "2 años.",
    "hint": "2 años.",
    "options": [
      "5 años.",
      "3 años.",
      "2 años.",
      "1 año."
    ],
    "correctIndex": 2,
    "explanation": "Los requisitos de educación continua se cumplen cada 2 años. Guía Cap. 5 Parte 1.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Si un asegurado muere durante el período de conversión de póliza grupal a individual, y antes de que la póliza individual entre en vigencia, ¿cómo se manejará la reclamación?",
    "answer": "La reclamación se pagará según la póliza de grupo.",
    "hint": "La reclamación se pagará según...",
    "options": [
      "La reclamación no se pagará.",
      "La reclamación se pagará según la póliza de grupo.",
      "La reclamación se pagará según la póliza individual una vez emitida.",
      "La reclamación solo se podrá pagar al patrimonio del asegurado."
    ],
    "correctIndex": 1,
    "explanation": "Si el asegurado muere durante el período de conversión y antes de que la póliza individual entre en vigor, el reclamo se paga según la póliza de grupo. La cobertura grupal sigue vigente durante esos 31 días.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál de las siguientes personas debe disponer de una licencia de productor de seguros?",
    "answer": "Una persona que negocia los contratos de seguros",
    "hint": "Una persona que negocia los...",
    "options": [
      "Una persona que toma nota de los mensajes relacionados con los reclamos",
      "Una persona que negocia los contratos de seguros",
      "Una persona que proporciona beneficios a los empleados",
      "Una persona que crea anuncios de seguro"
    ],
    "correctIndex": 1,
    "explanation": "Quien negocia contratos de seguro debe tener licencia de productor. Tomar recados de reclamos, administrar beneficios de empleados o crear anuncios no es negociar contratos.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál de las siguientes supervisa todas las divisiones y oficinas del Departamento de Servicios Financieros de Florida?",
    "answer": "El Director Financiero",
    "hint": "El Director Financiero",
    "options": [
      "El Comisionado Adjunto",
      "La Oficina de Regulación Financiera",
      "El Director Financiero",
      "La Oficina de Regulación de Seguros"
    ],
    "correctIndex": 2,
    "explanation": "El Director Financiero supervisa el Departamento de Servicios Financieros y, con ello, las divisiones y oficinas de ese departamento. La OIR y la OFR dependen de la Comisión de Servicios Financieros.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuánto dura el período de gracia en las pólizas de vida grupal emitidas en Florida?",
    "answer": "31 días",
    "hint": "31 días",
    "options": [
      "31 días",
      "14 días",
      "10 días",
      "30 días"
    ],
    "correctIndex": 0,
    "explanation": "En Florida, las pólizas de vida de grupo deben dar un período de gracia de 31 días para cualquier prima posterior a la primera. Durante ese plazo la cobertura por muerte continúa.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Al hacer negocios en este estado, un asegurador incorporado bajo las leyes de otro país es conocido como un asegurador",
    "answer": "Ajeno.",
    "hint": "Ajeno.",
    "options": [
      "Doméstico.",
      "Admitido.",
      "Extranjero.",
      "Ajeno."
    ],
    "correctIndex": 3,
    "explanation": "Una aseguradora constituida bajo las leyes de otro país es ajena, o extranjera, cuando hace negocios en Florida. Foránea sería la de otro estado de EE.UU.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Al reemplazar el seguro de vida, los deberes de la compañía de seguros reemplazante incluyen todos los siguientes EXCEPTO",
    "answer": "Mantener una copia de la Notificación sobre el Reemplazo y todas las propuestas de venta utilizadas durante al menos 5 años.",
    "hint": "Mantener una copia de la...",
    "options": [
      "Proporcionar a cada comprador una Guía del Comprador y un Resumen de la Póliza.",
      "Enviar de inmediato a la aseguradora existente una copia de la Notificación sobre el Reemplazo.",
      "Requerir que el agente presente una copia de la Notificación sobre el Reemplazo con la solicitud.",
      "Mantener una copia de la Notificación sobre el Reemplazo y todas las propuestas de venta utilizadas durante al menos 5 años."
    ],
    "correctIndex": 3,
    "explanation": "La reemplazante debe dar la Guía del Comprador y el resumen, exigir el aviso con la solicitud y enviarlo a la aseguradora existente. Conserva esos archivos 3 años, no 5; por eso es incorrecto decir que debe guardarlos al menos 5 años.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Un contrato de anualidad es emitido a un consumidor mayor de 65 años. ¿Cuál es el cargo máximo de rescate para un retiro de dinero permitido en esta anualidad?",
    "answer": "10%",
    "hint": "10%",
    "options": [
      "10%",
      "5%",
      "8%",
      "12%"
    ],
    "correctIndex": 0,
    "explanation": "En Florida, una anualidad vendida a un consumidor de 65 años o más no puede tener un cargo de rescate mayor del 10%. Ese cargo debe desaparecer a más tardar en 10 años.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Todo lo demás en igualdad de condiciones, ¿cuál de las siguientes NO será considerada discriminación injusta por el asegurador?",
    "answer": "Discriminar en los beneficios y las coberturas sobre la base de los hábitos y estilo de vida del asegurado",
    "hint": "Discriminar en los beneficios y...",
    "options": [
      "Cargar primas diferentes de los aspirantes con antecedentes de salud similares",
      "Cancelar la cobertura individual debido al estado civil del asegurado",
      "Asignar clasificaciones de riesgo diferentes a los solicitantes basado en la identidad de género",
      "Discriminar en los beneficios y las coberturas sobre la base de los hábitos y estilo de vida del asegurado"
    ],
    "correctIndex": 3,
    "explanation": "Diferenciar beneficios o coberturas según hábitos y estilo de vida, como el tabaquismo, no es discriminación injusta, porque esos factores sí afectan el riesgo. La raza, el estado civil o la identidad de género no pueden usarse para ese trato desigual.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Un individuo aplica para un seguro de vida. Dos años antes sufrió una lesión a la cabeza. Por esto no puede recordar segmentos de su pasado, pero es competente. Él se le hospitaliza por drogas, pero no menciona esta parte cuando aplica para seguro. El asegurador emite la póliza y nota su historial un año después. ¿Qué es lo más probable que suceda?",
    "answer": "La póliza del asegurado no será afectada.",
    "hint": "La póliza del asegurado no...",
    "options": [
      "La póliza del asegurado no será afectada.",
      "Ya que el asegurado actualmente no usa drogas, su póliza no será afectada.",
      "La póliza del asegurado será anulada.",
      "La compañía demandará al asegurado por cometer fraude."
    ],
    "correctIndex": 0,
    "explanation": "La ocultación exige callar a sabiendas un hecho material. Como el solicitante es competente pero no recuerda ese episodio por la lesión, la omisión no fue intencional y lo más probable es que la póliza no se vea afectada.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "El requerimiento de que los agentes no se mezclan el dinero de seguros con sus propios fondos se conoce como",
    "answer": "Responsabilidad fiduciaria.",
    "hint": "Responsabilidad fiduciaria.",
    "options": [
      "Responsabilidad expresa.",
      "Contabilidad de primas.",
      "Responsabilidad fiduciaria.",
      "Principio de contabilidad aceptado."
    ],
    "correctIndex": 2,
    "explanation": "La regla de no mezclar el dinero de seguros con los fondos propios del agente se llama responsabilidad fiduciaria. Las primas son fondos en fideicomiso.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Si un asegurador cumple los requerimientos financieros del estado y se aprueba para tramitar negocios en el estado, se le considera ser",
    "answer": "Autorizado.",
    "hint": "Autorizado.",
    "options": [
      "Autorizado.",
      "Certificado.",
      "Aprobado.",
      "Calificado."
    ],
    "correctIndex": 0,
    "explanation": "Si la aseguradora cumple los requisitos financieros del estado y se le aprueba para operar, se considera autorizada. Eso implica tener certificado de autoridad.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Si un agente aconseja a asegurado substituir una póliza de seguro solamente con el fin de hacer comisiones, el agente ha confiado",
    "answer": "Churning.",
    "hint": "Churning.",
    "options": [
      "Churning.",
      "Difamación.",
      "Coerción.",
      "Mala-representación."
    ],
    "correctIndex": 0,
    "explanation": "Aconsejar sustituir una póliza solo para ganar comisión es churning. Si además hay engaño para cambiar de compañía, se habla de conmutación o twisting.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "Con referencia a las partes en un contrato, ¿cuál de los siguientes NO describe a una parte competente?",
    "answer": "La persona debe tener al menos terminado la educación secundaria.",
    "hint": "La persona debe tener al...",
    "options": [
      "La persona no debe estar bajo la influencia del alcohol o la droga.",
      "La persona debe ser mayor de edad.",
      "La persona debe tener al menos terminado la educación secundaria.",
      "La persona debe ser mentalmente competente para entender el contrato. C LAVE DE RESPUESTAS Respuestas para comparar"
    ],
    "correctIndex": 2,
    "explanation": "Una parte competente debe ser mayor de edad, estar mentalmente capacitada y no estar bajo los efectos de alcohol o drogas. Haber terminado la educación secundaria no es un requisito de capacidad contractual.",
    "source": "Examen General (examen_general)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuál de las siguientes reglas se aplicaría si un agente sabe que un solicitante cobrará una póliza anterior y usará los fondos para comprar un nuevo seguro de vida?",
    "answer": "Ley de reemplazo",
    "hint": "Ley de reemplazo",
    "options": [
      "Ley de divulgación",
      "Regla de restablecimiento",
      "Ley de reemplazo",
      "Regla de conversión"
    ],
    "correctIndex": 2,
    "explanation": "Cobrar una póliza existente para usar ese dinero en una nueva es un reemplazo, así que aplica la ley de reemplazo con todos sus avisos y formularios.",
    "source": "Examen General (simulacro3)",
    "categoryName": "Examen General"
  },
  {
    "question": "El objetivo principal de la Ley Gramm-Leach-Bliley es",
    "answer": "Protección a la privacidad del consumidor.",
    "hint": "Protección a la privacidad del...",
    "options": [
      "Protección a los consumidores contra aseguradoras insolventes.",
      "Prevención contra fraude.",
      "Prevención contra actividades terroristas.",
      "Protección a la privacidad del consumidor."
    ],
    "correctIndex": 3,
    "explanation": "La Ley Gramm-Leach-Bliley protege la privacidad de la información financiera personal del consumidor. Las aseguradoras insolventes las cubre FLAHIGA. Guía Cap. 1, pág. 3 (junto a FCRA). Gramm-Leach-Bliley = privacidad financiera.",
    "source": "Examen General (simulacro1)",
    "categoryName": "Examen General"
  },
  {
    "question": "Los valores de no caducidad garantizan que",
    "answer": "El valor en efectivo de la póliza pertenece al asegurado incluso si la póliza caduca o se entrega.",
    "hint": "El valor en efectivo de...",
    "options": [
      "El valor en efectivo de la póliza pertenece al asegurado incluso si la póliza caduca o se entrega.",
      "Un beneficiario tiene derecho a elegir una opción de liquidación.",
      "Los dividendos de la póliza se pagan anualmente.",
      "Las primas de su póliza nunca aumentarán."
    ],
    "correctIndex": 0,
    "explanation": "Las opciones de no caducidad garantizan que el valor en efectivo es del dueño aunque la póliza caduque o se entregue: puede recibirlo en efectivo, como seguro reducido o como término extendido. Guía Cap. 3, pág. 14. No caducidad (no pierdes el valor en efectivo).",
    "source": "Examen General (simulacro1)",
    "categoryName": "Examen General"
  },
  {
    "question": "Esta cláusula prevé una exención de prima cuando el dueño de la póliza y el asegurado no son la misma persona:",
    "answer": "Beneficio de pagador.",
    "hint": "Beneficio de pagador.",
    "options": [
      "Vida mancomunada.",
      "Beneficio de pagador.",
      "Relevo de pago de prima.",
      "Exoneración del costo de seguro."
    ],
    "correctIndex": 1,
    "explanation": "El beneficio del pagador exime las primas si muere o se incapacita quien las paga cuando el dueño no es el asegurado (por ejemplo, un padre que paga la póliza de su hijo). 'Relevo de pago de prima' protege al asegurado. Guía Cap. 3, págs. 4–5. Beneficio del pagador (dueño ≠ asegurado) vs. Exención de prima (protege al asegurado).",
    "source": "Examen General (simulacro1)",
    "categoryName": "Examen General"
  },
  {
    "question": "A life insurance policy qualifies as a MEC if the amount of premium paid exceeds the amount that would have provided paid-up insurance in how many years? (¿En cuántos años?)",
    "answer": "7 years",
    "hint": "7 years",
    "options": [
      "7 years",
      "5 years",
      "3 years",
      "The life of the policy"
    ],
    "correctIndex": 0,
    "explanation": "Prueba de los 7 pagos (7-pay test): si en los primeros 7 años pagas más de lo necesario para dejar la póliza pagada, se vuelve MEC.",
    "source": "Examen General (complejas)",
    "categoryName": "Examen General"
  },
  {
    "question": "Tras recibir una herencia en un solo pago, una persona desea generar ingresos de por vida y comenzar a recibir los pagos dentro de dos meses. ¿Qué tipo de anualidad le permitiría lograrlo?",
    "answer": "Anualidad inmediata con prima única",
    "hint": "Anualidad inmediata con prima única",
    "options": [
      "Anualidad inmediata con prima única",
      "Anualidad inmediata con prima flexible",
      "Anualidad diferida con prima única",
      "Anualidad diferida con prima flexible"
    ],
    "correctIndex": 0,
    "explanation": "Un solo pago = prima única. Empieza en 2 meses (menos de 12) = inmediata.",
    "source": "Examen General (complejas)",
    "categoryName": "Examen General"
  },
  {
    "question": "Un agente aconseja al asegurado que sustituya su póliza de seguro de vida por otra póliza similar, con el propósito único de ganar una comisión. ¿Qué violación ha cometido el agente?",
    "answer": "“Churning”",
    "hint": "“Churning”",
    "options": [
      "Publicidad falsa",
      "Conmutación",
      "Fraude de reemplazo- intención material",
      "“Churning”"
    ],
    "correctIndex": 3,
    "explanation": "Churning = reemplazar una póliza por otra de la MISMA compañía solo para ganar comisión (con otra compañía sería twisting).",
    "source": "Examen General (complejas)",
    "categoryName": "Examen General"
  },
  {
    "question": "¿Cuáles anexos (riders) SÍ reducen el beneficio final por fallecimiento?",
    "answer": "Los beneficios acelerados en vida y el anexo de cuidado a largo plazo",
    "hint": "Adelantan dinero del beneficio por muerte",
    "options": [
      "La exención de prima y el beneficio del pagador",
      "Los beneficios acelerados en vida y el anexo de cuidado a largo plazo",
      "La muerte accidental (AD&D) y la asegurabilidad garantizada",
      "El anexo familiar y la devolución de primas"
    ],
    "correctIndex": 1,
    "explanation": "Los beneficios acelerados y el cuidado a largo plazo adelantan dinero del beneficio por muerte, así que reducen lo que recibe el beneficiario. La exención de prima, el beneficio del pagador, AD&D, la asegurabilidad garantizada, el anexo familiar y la devolución de primas no reducen ese beneficio.",
    "source": "Capítulo 3 — Apuntes y Cuadros Comparativos",
    "categoryName": "Capítulo 3"
  },
  {
    "question": "Si el asegurado queda totalmente incapacitado, ¿qué hace el anexo de Exención de Prima?",
    "answer": "La compañía paga las primas tras un período de espera habitual de 6 meses, sin reducir el beneficio por muerte",
    "hint": "La compañía paga la prima",
    "options": [
      "Cancela la póliza y devuelve el valor en efectivo",
      "Reduce el beneficio por muerte a la mitad",
      "La compañía paga las primas tras un período de espera habitual de 6 meses, sin reducir el beneficio por muerte",
      "Convierte la póliza en un seguro a término de un año"
    ],
    "correctIndex": 2,
    "explanation": "La exención de prima libera al asegurado del pago si queda totalmente incapacitado. Suele haber una espera de 6 meses. Solo mantiene la póliza vigente; no reduce el beneficio por muerte.",
    "source": "Capítulo 3 — Apuntes y Cuadros Comparativos",
    "categoryName": "Capítulo 3"
  },
  {
    "question": "En una póliza juvenil, si el padre o pagador muere o queda incapacitado, ¿qué anexo hace que la aseguradora asuma las primas?",
    "answer": "Beneficio del pagador",
    "hint": "Pólizas de niños",
    "options": [
      "Exención de prima",
      "Beneficio del pagador",
      "Asegurabilidad garantizada",
      "Devolución de primas"
    ],
    "correctIndex": 1,
    "explanation": "El beneficio del pagador se usa en pólizas juveniles: si quien paga muere o queda incapacitado, la aseguradora asume las primas hasta que el hijo llega a la mayoría de edad (21 o 25 años). La exención de prima protege al asegurado, no al pagador.",
    "source": "Capítulo 3 — Apuntes y Cuadros Comparativos",
    "categoryName": "Capítulo 3"
  },
  {
    "question": "Un asegurado se casa y quiere aumentar su cobertura. ¿Qué anexo le permite comprar más seguro sin examen médico?",
    "answer": "Comprar más cobertura en fechas futuras o eventos de vida sin presentar evidencia médica",
    "hint": "Más cobertura sin examen",
    "options": [
      "Cobrar el valor en efectivo sin cancelar la póliza",
      "Comprar más cobertura en fechas futuras o eventos de vida sin presentar evidencia médica",
      "Recibir el doble del beneficio si la muerte es accidental",
      "Devolver todas las primas si el asegurado sobrevive al plazo"
    ],
    "correctIndex": 1,
    "explanation": "La asegurabilidad garantizada permite aumentar la cobertura en fechas futuras o eventos como casarse o tener un hijo, sin pruebas médicas de asegurabilidad.",
    "source": "Capítulo 3 — Apuntes y Cuadros Comparativos",
    "categoryName": "Capítulo 3"
  },
  {
    "question": "¿Qué integra la disposición obligatoria de Contrato Completo?",
    "answer": "La póliza, una copia de la solicitud y los anexos (riders)",
    "hint": "Póliza + solicitud + anexos",
    "options": [
      "Solo la póliza y el recibo de prima",
      "La póliza, una copia de la solicitud y los anexos (riders)",
      "La Guía del Comprador y el informe del agente",
      "El MIB, el APS y la solicitud"
    ],
    "correctIndex": 1,
    "explanation": "El contrato completo está formado por la póliza, una copia de la solicitud y los anexos. Evita que la aseguradora imponga acuerdos externos o verbales.",
    "source": "Capítulo 3 — Apuntes y Cuadros Comparativos",
    "categoryName": "Capítulo 3"
  },
  {
    "question": "¿Cuánto dura el Período de Gracia y qué ocurre si el asegurado muere durante ese tiempo?",
    "answer": "30 días; la aseguradora paga el beneficio menos la prima pendiente",
    "hint": "30 días",
    "options": [
      "10 días; no se paga ningún beneficio",
      "14 días; se paga el beneficio completo sin descuento",
      "30 días; la aseguradora paga el beneficio menos la prima pendiente",
      "60 días; se aplica el préstamo automático de inmediato"
    ],
    "correctIndex": 2,
    "explanation": "El período de gracia da 30 días adicionales para pagar una prima vencida sin perder cobertura. Si el asegurado fallece en esos 30 días, se paga el beneficio menos la prima pendiente.",
    "source": "Capítulo 3 — Apuntes y Cuadros Comparativos",
    "categoryName": "Capítulo 3"
  },
  {
    "question": "Si pasa el período de gracia y la prima sigue sin pagarse, ¿qué hace el Préstamo Automático de Prima (APL)?",
    "answer": "Si pasa el período de gracia sin pago, la aseguradora toma un préstamo del valor en efectivo para cubrir la prima, si hay valor suficiente",
    "hint": "Evita la caducidad",
    "options": [
      "Cancela la póliza el mismo día del vencimiento",
      "Si pasa el período de gracia sin pago, la aseguradora toma un préstamo del valor en efectivo para cubrir la prima, si hay valor suficiente",
      "Aumenta la prima el año siguiente",
      "Convierte la póliza en seguro saldado reducido"
    ],
    "correctIndex": 1,
    "explanation": "El APL evita la caducidad: después del período de gracia, la aseguradora toma un préstamo del valor en efectivo para pagar la prima atrasada, solo si hay valor suficiente.",
    "source": "Capítulo 3 — Apuntes y Cuadros Comparativos",
    "categoryName": "Capítulo 3"
  },
  {
    "question": "En Florida, ¿cuál es la tasa máxima de interés de un préstamo de póliza?",
    "answer": "10%",
    "hint": "Máximo en Florida",
    "options": [
      "5%",
      "8%",
      "10%",
      "12%"
    ],
    "correctIndex": 2,
    "explanation": "En Florida el interés máximo de un préstamo sobre la póliza es 10% fijo. Si el asegurado muere sin pagarlo, el saldo más intereses se descuenta del beneficio por fallecimiento.",
    "source": "Capítulo 3 — Apuntes y Cuadros Comparativos",
    "categoryName": "Capítulo 3"
  },
  {
    "question": "¿Cuál es el plazo de Restablecimiento (Reinstatement) de una póliza de vida caducada en Florida?",
    "answer": "2 años",
    "hint": "Excepción de Florida",
    "options": [
      "1 año",
      "2 años",
      "3 años",
      "5 años"
    ],
    "correctIndex": 1,
    "explanation": "En Florida el plazo para restablecer una póliza de vida caducada es 2 años. En la mayoría de los demás estados el estándar es 3 años. Hay que pagar primas vencidas más intereses y presentar prueba de asegurabilidad.",
    "source": "Capítulo 3 — Apuntes y Cuadros Comparativos",
    "categoryName": "Capítulo 3"
  },
  {
    "question": "Tras 2 años de vigencia, ¿qué establece la Disposición de Incontestabilidad?",
    "answer": "La aseguradora no puede negar un reclamo por errores u omisiones en la solicitud, salvo fraude intencional o error de edad o sexo",
    "hint": "2 años",
    "options": [
      "La póliza se cancela automáticamente si hubo cualquier error",
      "La aseguradora no puede negar un reclamo por errores u omisiones en la solicitud, salvo fraude intencional o error de edad o sexo",
      "El beneficiario puede cambiar todas las cláusulas",
      "Las primas dejan de cobrarse"
    ],
    "correctIndex": 1,
    "explanation": "Después de 2 años la póliza se vuelve incontestable por errores u omisiones en la solicitud. Las excepciones son el fraude intencional comprobado y el error de edad o sexo, que se corrige ajustando el beneficio.",
    "source": "Capítulo 3 — Apuntes y Cuadros Comparativos",
    "categoryName": "Capítulo 3"
  },
  {
    "question": "Si el asegurado declaró mal su edad, ¿qué hace la Cláusula de Edad o Sexo Incorrecto?",
    "answer": "No cancela la póliza; ajusta el beneficio a lo que las primas habrían comprado según la edad o sexo real",
    "hint": "Ajusta, no cancela",
    "options": [
      "Cancela la póliza y no devuelve primas",
      "No cancela la póliza; ajusta el beneficio a lo que las primas habrían comprado según la edad o sexo real",
      "Obliga a pagar el doble de prima",
      "Pasa el beneficio al patrimonio del asegurado"
    ],
    "correctIndex": 1,
    "explanation": "Un error de edad o sexo no cancela la póliza. La aseguradora ajusta el beneficio por muerte a la cantidad que las primas pagadas habrían comprado con la edad o el sexo correcto.",
    "source": "Capítulo 3 — Apuntes y Cuadros Comparativos",
    "categoryName": "Capítulo 3"
  },
  {
    "question": "En Florida, ¿cuánto dura el Período de Mirada Gratis (Free Look)?",
    "answer": "14 días para pólizas nuevas y 30 días en reemplazos, desde la entrega de la póliza",
    "hint": "14 / 30 días",
    "options": [
      "10 días para pólizas nuevas y 20 días en reemplazos",
      "14 días para pólizas nuevas y 30 días en reemplazos, desde la entrega de la póliza",
      "30 días para pólizas nuevas y 14 días en reemplazos",
      "60 días en todos los casos"
    ],
    "correctIndex": 1,
    "explanation": "En Florida el Free Look es de 14 días para pólizas nuevas y 30 días cuando hay reemplazo. El plazo se cuenta desde la entrega de la póliza.",
    "source": "Capítulo 3 — Apuntes y Cuadros Comparativos",
    "categoryName": "Capítulo 3"
  },
  {
    "question": "¿Qué tipo de cesión transfiere todos los derechos de la póliza de forma permanente a un nuevo dueño?",
    "answer": "Cesión absoluta",
    "hint": "Permanente vs. garantía",
    "options": [
      "Cesión colateral",
      "Cesión absoluta",
      "Designación de beneficiario",
      "Opción de no caducidad"
    ],
    "correctIndex": 1,
    "explanation": "La cesión absoluta transfiere de forma permanente todos los derechos a un nuevo dueño. La cesión colateral es temporal, como garantía de un préstamo: el acreedor cobra primero y el beneficiario recibe lo que sobre.",
    "source": "Capítulo 3 — Apuntes y Cuadros Comparativos",
    "categoryName": "Capítulo 3"
  },
  {
    "question": "¿El beneficiario necesita interés asegurable?",
    "answer": "No; es el único que no necesita interés asegurable al momento de la solicitud",
    "hint": "El beneficiario no lo necesita",
    "options": [
      "Sí, igual que el solicitante",
      "No; es el único que no necesita interés asegurable al momento de la solicitud",
      "Solo si es irrevocable",
      "Solo si es el cónyuge"
    ],
    "correctIndex": 1,
    "explanation": "El beneficiario no necesita interés asegurable. Un beneficiario revocable se puede cambiar libremente; uno irrevocable solo se cambia con su permiso escrito.",
    "source": "Capítulo 3 — Apuntes y Cuadros Comparativos",
    "categoryName": "Capítulo 3"
  },
  {
    "question": "En Florida, si el beneficiario primario muere dentro de los 90 días posteriores al asegurado, ¿qué asume la Cláusula de Desastre Común?",
    "answer": "Que el beneficiario primario murió primero, y el beneficio pasa al contingente",
    "hint": "Regla de 90 días",
    "options": [
      "Que el asegurado murió primero y el beneficio va al patrimonio del primario",
      "Que el beneficiario primario murió primero, y el beneficio pasa al contingente",
      "Que ambos mueren al mismo tiempo y no se paga nada",
      "Que la póliza se restablece a nombre del contingente"
    ],
    "correctIndex": 1,
    "explanation": "La cláusula de desastre común asume que el beneficiario primario murió primero, incluso si fallece dentro de los 90 días posteriores al asegurado. Así el beneficio pasa al contingente o, si no hay, al patrimonio del asegurado.",
    "source": "Capítulo 3 — Apuntes y Cuadros Comparativos",
    "categoryName": "Capítulo 3"
  },
  {
    "question": "Si el dueño no elige una opción de no caducidad dentro de 60 días, ¿cuál se aplica por defecto?",
    "answer": "Término extendido",
    "hint": "RET; la E es la predeterminada",
    "options": [
      "Seguro de pago reducido",
      "Término extendido",
      "Valor de rescate en efectivo",
      "Suma global del beneficio por muerte"
    ],
    "correctIndex": 1,
    "explanation": "Las opciones de no caducidad son RET: seguro de pago reducido, término extendido y valor de rescate. Si el dueño no elige en 60 días, se aplica el término extendido: misma cobertura, pero temporal.",
    "source": "Capítulo 3 — Apuntes y Cuadros Comparativos",
    "categoryName": "Capítulo 3"
  },
  {
    "question": "Si no se elige una opción de liquidación del beneficio por muerte, ¿cómo se paga por defecto?",
    "answer": "En suma global",
    "hint": "Pago único",
    "options": [
      "En suma global",
      "Como renta vitalicia",
      "Solo intereses",
      "En período fijo de 10 años"
    ],
    "correctIndex": 0,
    "explanation": "Las opciones de liquidación son suma global, período fijo, cantidad fija, renta vitalicia e interés solamente. Si no se elige ninguna, la aseguradora paga en suma global.",
    "source": "Capítulo 3 — Apuntes y Cuadros Comparativos",
    "categoryName": "Capítulo 3"
  },
  {
    "question": "¿En qué tipo de pólizas se pagan dividendos y están garantizados?",
    "answer": "Solo en pólizas participantes (mutuales) y no están garantizados",
    "hint": "CRAPPO",
    "options": [
      "En todas las pólizas de acciones y sí están garantizados",
      "Solo en pólizas participantes (mutuales) y no están garantizados",
      "Solo en seguros a término y sí están garantizados",
      "Solo en anualidades variables y sí están garantizados"
    ],
    "correctIndex": 1,
    "explanation": "Los dividendos se pagan solo en pólizas participantes de compañías mutuales y no están garantizados. Las opciones se recuerdan con CRAPPO: cobro en efectivo, reducir prima, acumular con interés, adiciones pagadas, póliza pagada total y término de un año.",
    "source": "Capítulo 3 — Apuntes y Cuadros Comparativos",
    "categoryName": "Capítulo 3"
  },
  {
    "question": "Si el suicidio ocurre durante los primeros 2 años de la póliza, ¿qué suele pagar la aseguradora?",
    "answer": "Solo las primas pagadas",
    "hint": "Suicidio = 2 años",
    "options": [
      "El beneficio completo por muerte",
      "Solo las primas pagadas",
      "El valor en efectivo más el beneficio",
      "Nada, ni siquiera las primas"
    ],
    "correctIndex": 1,
    "explanation": "El suicidio no está cubierto si ocurre en los primeros 2 años de emitida la póliza. En ese caso se devuelven las primas. Otras exclusiones comunes son guerra o servicio militar activo y ocupaciones peligrosas.",
    "source": "Capítulo 3 — Apuntes y Cuadros Comparativos",
    "categoryName": "Capítulo 3"
  },
  {
    "question": "¿En qué se diferencia un retiro parcial de un préstamo de póliza?",
    "answer": "El retiro no se devuelve, reduce el beneficio por muerte y puede generar impuestos si excede las primas pagadas",
    "hint": "El retiro es definitivo",
    "options": [
      "El retiro se devuelve con intereses y no afecta el beneficio",
      "El retiro no se devuelve, reduce el beneficio por muerte y puede generar impuestos si excede las primas pagadas",
      "El préstamo siempre cancela la póliza",
      "Ambos son exactamente lo mismo"
    ],
    "correctIndex": 1,
    "explanation": "Un retiro parcial, común en vida universal, saca dinero de forma definitiva, reduce el beneficio por muerte y puede tributar si lo retirado supera las primas pagadas. Un préstamo usa el valor en efectivo como garantía y se puede devolver.",
    "source": "Capítulo 3 — Apuntes y Cuadros Comparativos",
    "categoryName": "Capítulo 3"
  }
];
