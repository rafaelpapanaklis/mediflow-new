import { 
  Smile, Stethoscope, Salad, Brain, Sun, Activity, Dumbbell,
  Sparkles, Scissors, Flower2, Hand, Zap, Leaf, Palette, Waves
} from 'lucide-react';

const specialtiesData = {
  dental: {
    slug: 'dental',
    name: 'Odontología',
    category: 'Salud',
    icon: Smile,
    color: { bg: 'bg-blue-500/15', text: 'text-blue-400', solid: 'bg-blue-500' },
    heroTitle: 'Software para',
    heroHighlight: 'Odontología',
    heroDescription: 'Software especializado para consultorios dentales. Odontograma digital interactivo, periodontograma, planes de tratamiento por pieza, radiografías digitales y control de presupuestos dentales.',
    tools: [
      { title: 'Odontograma adulto e infantil', desc: 'Registra tratamientos, hallazgos y estados por pieza dental en un diagrama interactivo para pacientes adultos y pediátricos.' },
      { title: 'Periodontograma digital', desc: 'Evaluación periodontal completa con profundidad de sondeo, sangrado, movilidad y nivel de inserción clínica por sextante.' },
      { title: 'Planes de tratamiento por pieza', desc: 'Crea planes de tratamiento detallados vinculados a cada pieza dental con costos, prioridad y estado de avance.' },
      { title: 'Radiografías y fotos intraorales', desc: 'Almacena radiografías panorámicas, periapicales y fotos intraorales directamente en el expediente del paciente.' },
      { title: 'Presupuestos dentales automáticos', desc: 'Genera presupuestos profesionales a partir del plan de tratamiento con desglose por pieza y opción de pago a plazos.' },
      { title: 'Historial clínico por diente', desc: 'Consulta el historial completo de cada pieza dental: tratamientos previos, materiales usados, fechas y fotografías.' }
    ]
  },
  'medicina-general': {
    slug: 'medicina-general',
    name: 'Medicina General',
    category: 'Salud',
    icon: Stethoscope,
    color: { bg: 'bg-teal-500/15', text: 'text-teal-400', solid: 'bg-teal-500' },
    heroTitle: 'Software para',
    heroHighlight: 'Medicina General',
    heroDescription: 'Software completo para consultorios de medicina general. Consulta con CIE-10, registro de signos vitales, prescripciones electrónicas y seguimiento integral del paciente.',
    tools: [
      { title: 'Consulta con CIE-10', desc: 'Diagnósticos codificados con el sistema internacional CIE-10 integrado para registros clínicos precisos y estandarizados.' },
      { title: 'Signos vitales automatizados', desc: 'Registro rápido de presión arterial, frecuencia cardíaca, temperatura, peso y talla con gráficas de evolución.' },
      { title: 'Prescripciones electrónicas', desc: 'Genera recetas médicas profesionales con base de datos de medicamentos, dosis y vía de administración.' },
      { title: 'Nota de evolución SOAP', desc: 'Documenta cada consulta con el formato Subjetivo, Objetivo, Análisis y Plan para seguimiento estructurado.' },
      { title: 'Laboratorios y estudios', desc: 'Solicita e interpreta resultados de laboratorio con valores de referencia y alertas automáticas.' },
      { title: 'Certificados e incapacidades', desc: 'Emite certificados médicos, constancias de salud e incapacidades con formato profesional.' }
    ]
  },
  nutricion: {
    slug: 'nutricion',
    name: 'Nutrición',
    category: 'Salud',
    icon: Salad,
    color: { bg: 'bg-emerald-500/15', text: 'text-emerald-400', solid: 'bg-emerald-500' },
    heroTitle: 'Software para',
    heroHighlight: 'Nutrición',
    heroDescription: 'Software especializado para nutriólogos. Planes alimenticios personalizados, cálculo de IMC, seguimiento de composición corporal y control de medidas antropométricas.',
    tools: [
      { title: 'Planes alimenticios', desc: 'Crea planes de alimentación personalizados con cálculo automático de macronutrientes y distribución calórica.' },
      { title: 'Cálculo de IMC y composición corporal', desc: 'Evalúa el índice de masa corporal, porcentaje de grasa, masa muscular y agua corporal con gráficas de evolución.' },
      { title: 'Seguimiento de peso', desc: 'Registra el peso en cada visita y visualiza la tendencia con gráficas claras y metas personalizadas.' },
      { title: 'Medidas antropométricas', desc: 'Registra pliegues cutáneos, circunferencias y diámetros óseos para evaluación nutricional completa.' },
      { title: 'Recetario saludable', desc: 'Biblioteca de recetas saludables categorizadas por objetivo nutricional y restricciones alimentarias.' },
      { title: 'Recordatorio 24 horas', desc: 'Evalúa la ingesta alimentaria del paciente con análisis detallado de nutrientes consumidos.' }
    ]
  },
  psicologia: {
    slug: 'psicologia',
    name: 'Psicología',
    category: 'Salud',
    icon: Brain,
    color: { bg: 'bg-purple-500/15', text: 'text-purple-400', solid: 'bg-purple-500' },
    heroTitle: 'Software para',
    heroHighlight: 'Psicología',
    heroDescription: 'Software diseñado para psicólogos y terapeutas. Notas SOAP/BIRP, escalas estandarizadas PHQ-9/GAD-7, plan terapéutico y seguimiento de sesiones.',
    tools: [
      { title: 'Notas SOAP y BIRP', desc: 'Documenta cada sesión con formatos estructurados SOAP o BIRP según tu preferencia clínica.' },
      { title: 'Escalas PHQ-9 y GAD-7', desc: 'Aplica y puntúa automáticamente escalas de depresión y ansiedad con seguimiento longitudinal.' },
      { title: 'Plan terapéutico', desc: 'Define objetivos terapéuticos, técnicas a utilizar y criterios de alta con seguimiento de avance.' },
      { title: 'Genograma digital', desc: 'Construye genogramas familiares digitales con relaciones, patrones y dinámicas familiares.' },
      { title: 'Control de sesiones', desc: 'Lleva el conteo de sesiones por paciente, frecuencia de asistencia y registro de inasistencias.' },
      { title: 'Consentimiento informado', desc: 'Firma digital de consentimiento informado y contrato terapéutico con almacenamiento seguro.' }
    ]
  },
  dermatologia: {
    slug: 'dermatologia',
    name: 'Dermatología',
    category: 'Salud',
    icon: Sun,
    color: { bg: 'bg-amber-500/15', text: 'text-amber-400', solid: 'bg-amber-500' },
    heroTitle: 'Software para',
    heroHighlight: 'Dermatología',
    heroDescription: 'Software para dermatólogos. Registro fotográfico de lesiones, mapeo corporal, seguimiento de tratamientos y documentación visual del progreso.',
    tools: [
      { title: 'Registro fotográfico de lesiones', desc: 'Documenta lesiones cutáneas con fotografías de alta calidad, anotaciones y seguimiento visual.' },
      { title: 'Mapeo corporal', desc: 'Marca y registra lesiones en un diagrama corporal interactivo para seguimiento longitudinal.' },
      { title: 'Dermatoscopía digital', desc: 'Almacena imágenes dermatoscópicas vinculadas a cada lesión para comparación en consultas futuras.' },
      { title: 'Clasificación de fototipos', desc: 'Evalúa el fototipo de piel (Fitzpatrick) para personalizar protocolos de tratamiento.' },
      { title: 'Protocolo de tratamiento', desc: 'Crea protocolos personalizados con medicamentos tópicos, sistémicos y procedimientos dermatológicos.' },
      { title: 'Seguimiento de biopsia', desc: 'Registra biopsias realizadas con resultados histopatológicos y seguimiento de resultados.' }
    ]
  },
  fisioterapia: {
    slug: 'fisioterapia',
    name: 'Fisioterapia',
    category: 'Salud',
    icon: Activity,
    color: { bg: 'bg-lime-500/15', text: 'text-lime-400', solid: 'bg-lime-500' },
    heroTitle: 'Software para',
    heroHighlight: 'Fisioterapia',
    heroDescription: 'Software para fisioterapeutas. Ejercicios personalizados, registro de rango de movimiento (ROM), planes de rehabilitación y seguimiento de evolución funcional.',
    tools: [
      { title: 'Ejercicios personalizados', desc: 'Asigna rutinas de ejercicios con instrucciones, repeticiones, series y videos demostrativos.' },
      { title: 'Medición de ROM', desc: 'Registra el rango de movimiento articular con goniometría digital y gráficas de progreso.' },
      { title: 'Plan de rehabilitación', desc: 'Crea planes de rehabilitación por fases con objetivos, técnicas y criterios de avance.' },
      { title: 'Evaluación funcional', desc: 'Aplica escalas funcionales estandarizadas para valorar la capacidad del paciente.' },
      { title: 'Evolución por sesión', desc: 'Documenta el progreso en cada sesión con notas clínicas y comparativas visuales.' },
      { title: 'Diagrama de dolor', desc: 'Registra la localización, intensidad y tipo de dolor en diagramas corporales interactivos.' }
    ]
  },
  podologia: {
    slug: 'podologia',
    name: 'Podología',
    category: 'Salud',
    icon: Dumbbell,
    color: { bg: 'bg-rose-500/15', text: 'text-rose-400', solid: 'bg-rose-500' },
    heroTitle: 'Software para',
    heroHighlight: 'Podología',
    heroDescription: 'Software para podólogos. Evaluación podológica completa, diseño de ortesis, seguimiento de pie diabético y registro de procedimientos.',
    tools: [
      { title: 'Evaluación podológica', desc: 'Exploración completa del pie con registro de deformidades, alteraciones biomecánicas y patologías.' },
      { title: 'Diseño de ortesis', desc: 'Documenta el diseño y adaptación de plantillas ortopédicas con especificaciones técnicas.' },
      { title: 'Seguimiento de pie diabético', desc: 'Protocolo especial para pacientes diabéticos con clasificación de riesgo y vigilancia periódica.' },
      { title: 'Huella plantar digital', desc: 'Almacena y analiza la huella plantar para evaluación biomecánica y diseño de ortesis.' },
      { title: 'Procedimientos podológicos', desc: 'Registra procedimientos como quiropodia, onicocriptosis y tratamientos de verrugas.' },
      { title: 'Seguimiento fotográfico', desc: 'Documentación visual del progreso con fotografías comparativas en cada visita.' }
    ]
  },
  'medicina-estetica': {
    slug: 'medicina-estetica',
    name: 'Medicina Estética',
    category: 'Medicina Estética',
    icon: Sparkles,
    color: { bg: 'bg-pink-500/15', text: 'text-pink-400', solid: 'bg-pink-500' },
    heroTitle: 'Software para',
    heroHighlight: 'Medicina Estética',
    heroDescription: 'Software para clínicas de medicina estética. Protocolos de botox, fillers, PRP, seguimiento fotográfico y gestión de consentimientos informados.',
    tools: [
      { title: 'Mapeo facial para inyectables', desc: 'Diagrama facial interactivo para marcar puntos de aplicación de botox, fillers y otros inyectables.' },
      { title: 'Protocolos de tratamiento', desc: 'Crea protocolos personalizados para cada paciente con productos, dosis, zonas y frecuencia.' },
      { title: 'Fotos antes y después', desc: 'Comparación visual con ángulos estandarizados para documentar resultados de cada procedimiento.' },
      { title: 'Control de lotes y caducidad', desc: 'Trazabilidad completa de productos utilizados con número de lote, caducidad y proveedor.' },
      { title: 'Consentimientos digitales', desc: 'Firma digital de consentimientos informados específicos por procedimiento estético.' },
      { title: 'Seguimiento de sesiones', desc: 'Calendario de retoque, mantenimiento y próximas aplicaciones con recordatorios automáticos.' }
    ]
  },
  'clinicas-capilares': {
    slug: 'clinicas-capilares',
    name: 'Clínicas Capilares',
    category: 'Medicina Estética',
    icon: Scissors,
    color: { bg: 'bg-violet-500/15', text: 'text-violet-400', solid: 'bg-violet-500' },
    heroTitle: 'Software para',
    heroHighlight: 'Clínicas Capilares',
    heroDescription: 'Software para clínicas de trasplante capilar. Seguimiento folicular, protocolos de PRP, documentación fotográfica y gestión de ciclos de tratamiento.',
    tools: [
      { title: 'Evaluación capilar', desc: 'Clasificación de alopecia, densidad folicular y zona donante con fotografías estandarizadas.' },
      { title: 'Planificación de trasplante', desc: 'Diseño de línea de implantación, cálculo de folículos necesarios y mapa de extracción.' },
      { title: 'Protocolo PRP capilar', desc: 'Gestión de sesiones de plasma rico en plaquetas con calendario de mantenimiento.' },
      { title: 'Seguimiento folicular', desc: 'Documentación fotográfica del crecimiento folicular post-trasplante por zonas.' },
      { title: 'Tricoscopía digital', desc: 'Almacena imágenes de tricoscopía para evaluación de miniaturización y densidad.' },
      { title: 'Control post-operatorio', desc: 'Protocolo de seguimiento post-quirúrgico con checklist de cuidados y citas de revisión.' }
    ]
  },
  'centros-estetica': {
    slug: 'centros-estetica',
    name: 'Centros de Estética',
    category: 'Belleza y Bienestar',
    icon: Flower2,
    color: { bg: 'bg-rose-500/15', text: 'text-rose-400', solid: 'bg-rose-500' },
    heroTitle: 'Software para',
    heroHighlight: 'Centros de Estética',
    heroDescription: 'Software para centros de estética. Gestión de tratamientos faciales, corporales, aparatología avanzada y control de bonos por sesiones.',
    tools: [
      { title: 'Tratamientos faciales', desc: 'Protocolos de limpieza facial, hidratación, peeling y tratamientos anti-edad personalizados.' },
      { title: 'Tratamientos corporales', desc: 'Gestión de mesoterapia, criolipólisis, radiofrecuencia y tratamientos reductivos.' },
      { title: 'Aparatología avanzada', desc: 'Control de equipos, parámetros de aplicación y mantenimiento de aparatología estética.' },
      { title: 'Bonos de sesiones', desc: 'Venta y gestión de bonos prepagados con control de sesiones consumidas y pendientes.' },
      { title: 'Ficha de cliente', desc: 'Historial completo con tipo de piel, alergias, productos utilizados y preferencias.' },
      { title: 'Fotos de evolución', desc: 'Seguimiento visual de resultados con fotografías por ángulo y tratamiento.' }
    ]
  },
  'cejas-pestanas': {
    slug: 'cejas-pestanas',
    name: 'Cejas y Pestañas',
    category: 'Belleza y Bienestar',
    icon: Sparkles,
    color: { bg: 'bg-cyan-500/15', text: 'text-cyan-400', solid: 'bg-cyan-500' },
    heroTitle: 'Software para',
    heroHighlight: 'Cejas y Pestañas',
    heroDescription: 'Software para especialistas en diseño de cejas y extensiones de pestañas. Microblading, extensiones, lifting y diseño personalizado.',
    tools: [
      { title: 'Diseño de cejas personalizado', desc: 'Registro de técnica utilizada, forma, color y patrón de diseño para cada cliente.' },
      { title: 'Control de microblading', desc: 'Seguimiento de sesiones de microblading con retoque, color utilizado y evolución.' },
      { title: 'Extensiones de pestañas', desc: 'Registro de tipo de extensión, curvatura, grosor, largo y estilo aplicado.' },
      { title: 'Ficha de alergias', desc: 'Registro de pruebas de alergia y sensibilidad para pigmentos y adhesivos.' },
      { title: 'Galería de estilos', desc: 'Portafolio de trabajos realizados organizados por técnica y tipo de diseño.' },
      { title: 'Agenda especializada', desc: 'Agenda con tiempos diferenciados por tipo de servicio y complejidad.' }
    ]
  },
  masajes: {
    slug: 'masajes',
    name: 'Masajes',
    category: 'Belleza y Bienestar',
    icon: Hand,
    color: { bg: 'bg-amber-500/15', text: 'text-amber-400', solid: 'bg-amber-500' },
    heroTitle: 'Software para',
    heroHighlight: 'Masajes',
    heroDescription: 'Software para terapeutas de masaje. Gestión de masajes terapéuticos, deportivos y relajantes con historial de técnicas y preferencias.',
    tools: [
      { title: 'Tipos de masaje', desc: 'Registro de técnicas aplicadas: sueco, deportivo, descontracturante, linfático y relajante.' },
      { title: 'Mapa de tensión muscular', desc: 'Diagrama corporal para marcar zonas de tensión, dolor y puntos trigger.' },
      { title: 'Historial de preferencias', desc: 'Registro de presión preferida, zonas sensibles, aceites favoritos y contraindicaciones.' },
      { title: 'Paquetes de sesiones', desc: 'Venta de paquetes con descuento y control automático de sesiones restantes.' },
      { title: 'Notas de sesión', desc: 'Documentación de técnicas aplicadas, duración por zona y observaciones clínicas.' },
      { title: 'Seguimiento de bienestar', desc: 'Evaluación del nivel de dolor y bienestar del cliente antes y después de cada sesión.' }
    ]
  },
  'depilacion-laser': {
    slug: 'depilacion-laser',
    name: 'Depilación Láser',
    category: 'Belleza y Bienestar',
    icon: Zap,
    color: { bg: 'bg-orange-500/15', text: 'text-orange-400', solid: 'bg-orange-500' },
    heroTitle: 'Software para',
    heroHighlight: 'Depilación Láser',
    heroDescription: 'Software para centros de depilación láser. Control por zona, registro de sesiones, fototipos de piel y parámetros de equipo.',
    tools: [
      { title: 'Control por zona corporal', desc: 'Registro detallado de cada zona tratada con número de sesiones y progreso de reducción.' },
      { title: 'Clasificación de fototipos', desc: 'Evaluación del fototipo Fitzpatrick para determinar parámetros seguros de tratamiento.' },
      { title: 'Parámetros de equipo', desc: 'Registro de fluencia, pulso, spot size y tipo de láser utilizado en cada sesión.' },
      { title: 'Paquetes por zona', desc: 'Venta de paquetes de sesiones por zona con precios diferenciados y control de consumo.' },
      { title: 'Consentimiento informado', desc: 'Firma digital con información de riesgos, contraindicaciones y cuidados post-tratamiento.' },
      { title: 'Fotos de evolución', desc: 'Seguimiento fotográfico de la reducción del vello por zona y sesión.' }
    ]
  },
  peluquerias: {
    slug: 'peluquerias',
    name: 'Peluquerías',
    category: 'Belleza y Bienestar',
    icon: Scissors,
    color: { bg: 'bg-indigo-500/15', text: 'text-indigo-400', solid: 'bg-indigo-500' },
    heroTitle: 'Software para',
    heroHighlight: 'Peluquerías',
    heroDescription: 'Software para salones de belleza y peluquerías. Colorimetría, fórmulas de tinte, agenda por servicio y gestión de estilistas.',
    tools: [
      { title: 'Colorimetría y fórmulas', desc: 'Registro de fórmulas de color, mezclas, tiempos de exposición y marca de productos.' },
      { title: 'Historial de cortes', desc: 'Galería de cortes realizados con fotos y notas para repetir o modificar el estilo.' },
      { title: 'Agenda por estilista', desc: 'Agenda individual por profesional con tiempos diferenciados por tipo de servicio.' },
      { title: 'Carta de servicios', desc: 'Catálogo completo de servicios con precios, duración estimada y materiales necesarios.' },
      { title: 'Gestión de productos', desc: 'Control de inventario de productos profesionales con alertas de stock mínimo.' },
      { title: 'Programa de fidelidad', desc: 'Sistema de puntos y recompensas para incentivar la recurrencia de clientes.' }
    ]
  },
  'medicina-alternativa': {
    slug: 'medicina-alternativa',
    name: 'Medicina Alternativa',
    category: 'Belleza y Bienestar',
    icon: Leaf,
    color: { bg: 'bg-emerald-500/15', text: 'text-emerald-400', solid: 'bg-emerald-500' },
    heroTitle: 'Software para',
    heroHighlight: 'Medicina Alternativa',
    heroDescription: 'Software para terapeutas alternativos. Acupuntura, herbolaria, homeopatía y terapias holísticas con seguimiento personalizado.',
    tools: [
      { title: 'Mapa de acupuntura', desc: 'Diagrama de meridianos y puntos de acupuntura con registro de agujas, duración y técnica.' },
      { title: 'Recetas herbales', desc: 'Formulación de recetas con hierbas medicinales, dosis, preparación y contraindicaciones.' },
      { title: 'Historial energético', desc: 'Evaluación del estado energético del paciente con diagnóstico tradicional chino.' },
      { title: 'Terapias holísticas', desc: 'Registro de reiki, aromaterapia, cristaloterapia y otras terapias complementarias.' },
      { title: 'Plan de bienestar', desc: 'Plan integral que combina terapias, alimentación, ejercicio y hábitos saludables.' },
      { title: 'Seguimiento de síntomas', desc: 'Registro longitudinal de síntomas y su evolución con cada tratamiento aplicado.' }
    ]
  },
  unas: {
    slug: 'unas',
    name: 'Uñas',
    category: 'Belleza y Bienestar',
    icon: Palette,
    color: { bg: 'bg-pink-500/15', text: 'text-pink-400', solid: 'bg-pink-500' },
    heroTitle: 'Software para',
    heroHighlight: 'Uñas',
    heroDescription: 'Software para salones de uñas. Manicura, pedicura, gel, acrílico y nail art con gestión de citas y control de materiales.',
    tools: [
      { title: 'Catálogo de servicios', desc: 'Manicura, pedicura, gel, acrílico, dipping powder y nail art con precios y tiempos.' },
      { title: 'Galería de diseños', desc: 'Portafolio de diseños realizados para inspirar y facilitar la elección del cliente.' },
      { title: 'Historial del cliente', desc: 'Preferencias de forma, largo, color favorito y diseños anteriores de cada cliente.' },
      { title: 'Control de materiales', desc: 'Inventario de esmaltes, geles, polvos y herramientas con alertas de reposición.' },
      { title: 'Agenda por servicio', desc: 'Tiempos diferenciados para manicura express, completa, diseño y reparaciones.' },
      { title: 'Alertas de mantenimiento', desc: 'Recordatorios automáticos para retoque de gel/acrílico según la frecuencia habitual.' }
    ]
  },
  spas: {
    slug: 'spas',
    name: 'Spas',
    category: 'Belleza y Bienestar',
    icon: Waves,
    color: { bg: 'bg-teal-500/15', text: 'text-teal-400', solid: 'bg-teal-500' },
    heroTitle: 'Software para',
    heroHighlight: 'Spas',
    heroDescription: 'Software para spas y centros de bienestar. Circuitos de agua, envolturas, paquetes relax y gestión de experiencias de bienestar.',
    tools: [
      { title: 'Circuitos de agua', desc: 'Gestión de jacuzzi, sauna, vapor y piscinas con control de capacidad y horarios.' },
      { title: 'Paquetes de experiencia', desc: 'Creación de paquetes que combinan masajes, faciales, circuitos y tratamientos corporales.' },
      { title: 'Envolturas y exfoliaciones', desc: 'Protocolos de envolturas corporales, exfoliaciones y tratamientos de hidratación.' },
      { title: 'Gestión de cabinas', desc: 'Control de disponibilidad de cabinas, salas de masaje y áreas de tratamiento.' },
      { title: 'Membresías de bienestar', desc: 'Planes mensuales con acceso a circuitos, descuentos en tratamientos y beneficios exclusivos.' },
      { title: 'Encuesta de satisfacción', desc: 'Evaluación post-visita para medir la experiencia del cliente y mejorar el servicio.' }
    ]
  }
};

export default specialtiesData;
