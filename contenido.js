/* =====================================================================
   CONTENIDO DEL BLOG
   Este es el único archivo que hay que editar para llenar el blog.
   - Texto vacío ''  -> se muestra un espacio reservado.
   - Fotos: ruta del archivo dentro del repositorio, p. ej. 'img/portada.jpg'
   - PDF:   ruta del archivo dentro del repositorio, p. ej. 'pdf/rotacion/bitacora-individual.pdf'
            (se ve dentro de la página pasando las páginas, con botón "Ver en grande")
   - Videos: enlace de Google Drive (compartido como "Cualquier persona con el enlace"),
            de YouTube, o un archivo .mp4 del repositorio.
   - Secciones escondidas: pon su nombre en "ocultas", p. ej. ['multimedia']
   ===================================================================== */

const CONTENIDO = {

  /* ---------- INICIO ---------- */
  nombreBlog: 'Notes from the OR',            // nombre del blog
  autora: 'Monserrat Miller',
  semestre: 'X',
  universidad: 'Universidad de Panamá',
  frase: '',                 // frase de la franja verde (vacía = se esconde la franja)
  fotoPortada: 'img/web/portada-horizontal.jpg',
  figura: 'img/figura.webp',

  sobreMi: {
    foto: 'img/web/sobre-mi.jpg',
    texto: `¡Hola! Soy Monserrat Miller, estudiante de X semestre de Medicina en la Facultad de Medicina de la Universidad de Panamá. Este blog reúne mi experiencia durante la rotación de Cirugía en The Panama Clinic: las clases, los talleres, las horas en el quirófano y todo lo que fui aprendiendo en el camino.

Fue una experiencia enriquecedora que me permitió llevar la teoría a la práctica, ver de cerca el trabajo en equipo dentro del quirófano y descubrir la disciplina, la precisión y la humanidad que exige la cirugía. Quiero agradecer especialmente a la Dra. Debbie Wong y al Dr. Pablo Durán por acompañarme en este camino, por su paciencia, por sus enseñanzas y por inspirarme a dar siempre lo mejor de mí.

Aquí encontrarás mis resúmenes, mis talleres y mis recuerdos de esta etapa. Así que lávate las manos, ponte los guantes y entra conmigo: estas son mis notes from the OR.`
  },

  centro: {
    nombre: 'The Panama Clinic',
    foto: 'img/web/panama-clinic.jpg',
    texto: 'The Panama Clinic es un hospital privado ubicado en Punta Paitilla, Ciudad de Panamá. Su creación surgió del empresario Theodoro Constantinau. Inició operaciones en enero de 2020 y realizó su inauguración formal el 21 de mayo de 2021, consolidándose como una institución hospitalaria moderna, con tecnología avanzada y atención médica especializada.'
  },

  preceptores: [
    { nombre: 'Dr. Pablo Durán', cargo: 'Cirujano general · Cirugía oncológica', foto: 'img/web/pablo-duran.jpg' },
    { nombre: 'Dra. Debbie Wong', cargo: 'Cirugía general · Cirugía bariátrica y metabólica', foto: 'img/web/debbie-wong.jpg' }
  ],

  /* principal: va al centro y más grande; asistentes: debajo, más pequeños */
  profesores: {
    principal: { nombre: 'Dr. Gerardo Victoria', cargo: 'Cirujano cardiovascular y cirugía torácica · Catedrático de Cirugía', foto: 'img/web/gerardo-victoria.jpg' },
    asistentes: [
      { nombre: 'Dr. Ricardo Gollini', cargo: '', foto: 'img/web/ricardo-gollini.jpg' },
      { nombre: 'Dr. Giacomo Zillipo', cargo: '', foto: 'img/web/giacomo-zillipo.jpg' }
    ]
  },

  /* ---------- CLASES (por semana) ---------- */
  semanas: [
    { titulo: 'Semana 1', clases: [
      { titulo: 'Complicaciones en cirugía', pdf: 'pdf/clases/semana-1/complicaciones-en-cirugia.pdf' },
      { titulo: 'ERAS y nutrición en cirugía', pdf: 'pdf/clases/semana-1/eras-y-nutricion.pdf' },
      { titulo: 'Cicatrización de las heridas, diéresis y síntesis', pdf: 'pdf/clases/semana-1/cicatrizacion-dieresis-sintesis.pdf' },
      { titulo: 'Infecciones en cirugía', pdf: 'pdf/clases/semana-1/infecciones-en-cirugia.pdf' },
      { titulo: 'Líquidos y electrolitos', pdf: 'pdf/clases/semana-1/liquidos-y-electrolitos.pdf' },
      { titulo: 'Trauma: respuesta metabólica', pdf: 'pdf/clases/semana-1/trauma-respuesta-metabolica.pdf' }
    ]},
    { titulo: 'Semana 2', clases: [
      { titulo: 'Clase especial: Síndrome aórtico agudo', pdf: 'pdf/clases/semana-2/especial-sindrome-aortico-agudo.pdf' },
      { titulo: 'Cirugía menor y ambulatoria', pdf: 'pdf/clases/semana-2/cirugia-menor-y-ambulatoria.pdf' },
      { titulo: 'Trauma abdominal y pélvico', pdf: 'pdf/clases/semana-2/trauma-abdominal-y-pelvico.pdf' },
      { titulo: 'Trauma craneoencefálico', pdf: 'pdf/clases/semana-2/trauma-craneoencefalico.pdf' },
      { titulo: 'Cáncer gástrico y tumores intestinales', pdf: 'pdf/clases/semana-2/cancer-gastrico-y-tumores-intestinales.pdf' },
      { titulo: 'Clase especial: Manejo intensivo del paciente politraumatizado', pdf: 'pdf/clases/semana-2/especial-paciente-politraumatizado.pdf' },
      { titulo: 'Curación y desbridamiento de heridas', pdf: 'pdf/clases/semana-2/curacion-y-desbridamiento-de-heridas.pdf' },
      { titulo: 'Trauma torácico', pdf: 'pdf/clases/semana-2/trauma-toracico.pdf' },
      { titulo: 'Clase especial: Accesos vasculares', pdf: 'pdf/clases/semana-2/especial-accesos-vasculares.pdf' }
    ]},
    { titulo: 'Semana 3', clases: [
      { titulo: 'Patologías biliares', pdf: 'pdf/clases/semana-3/patologias-biliares.pdf' },
      { titulo: 'Respuesta sistemática a la lesión y apoyo metabólico', pdf: 'pdf/clases/semana-3/respuesta-sistematica-y-apoyo-metabolico.pdf' },
      { titulo: 'Paciente quirúrgico crítico (UCI)', pdf: 'pdf/clases/semana-3/paciente-quirurgico-critico-uci.pdf' },
      { titulo: 'Prioridades en trauma, vía aérea y shock', pdf: 'pdf/clases/semana-3/prioridades-en-trauma-via-aerea-y-shock.pdf' },
      { titulo: 'Enfermedad ulceropéptica y tumores benignos del estómago', pdf: 'pdf/clases/semana-3/enfermedad-ulceropeptica-y-tumores-benignos-del-estomago.pdf' },
      { titulo: 'Hemorragia digestiva alta y baja', pdf: 'pdf/clases/semana-3/hemorragia-digestiva-alta-y-baja.pdf' },
      { titulo: 'Apendicitis aguda', pdf: 'pdf/clases/semana-3/apendicitis-aguda.pdf' },
      { titulo: 'Tumor carcinoide del apéndice', pdf: 'pdf/clases/semana-3/tumor-carcinoide-del-apendice.pdf' }
    ]},
    { titulo: 'Semana 4', clases: [
      { titulo: 'Cirugía torácica: pleura, pulmón y mediastino', pdf: 'pdf/clases/semana-4/cirugia-toracica-pleura-pulmon-y-mediastino.pdf' },
      { titulo: 'Clase especial: Cirugía cardiovascular pediátrica', pdf: 'pdf/clases/semana-4/especial-cirugia-cardiovascular-pediatrica.pdf' },
      { titulo: 'Enfermedades arteriales', pdf: 'pdf/clases/semana-4/enfermedades-arteriales.pdf' },
      { titulo: 'Enfermedades venosas', pdf: 'pdf/clases/semana-4/enfermedades-venosas.pdf' },
      { titulo: 'Hernias de la pared abdominal', pdf: 'pdf/clases/semana-4/hernias-de-la-pared-abdominal.pdf' },
      { titulo: 'Enfermedad diverticular', pdf: 'pdf/clases/semana-4/enfermedad-diverticular.pdf' },
      { titulo: 'Vólvulo colónico', pdf: 'pdf/clases/semana-4/volvulo-colonico.pdf' },
      { titulo: 'Enfermedad inflamatoria intestinal', pdf: 'pdf/clases/semana-4/enfermedad-inflamatoria-intestinal.pdf' },
      { titulo: 'Clase especial: Avances en cirugía cardiovascular', pdf: 'pdf/clases/semana-4/especial-avances-en-cirugia-cardiovascular.pdf' }
    ]},
    { titulo: 'Semana 5', clases: [
      { titulo: 'Clase especial: Abordaje de las urgencias quirúrgicas', pdf: 'pdf/clases/semana-5/especial-abordaje-de-las-urgencias-quirurgicas.pdf' },
      { titulo: 'Abdomen agudo', pdf: 'pdf/clases/semana-5/abdomen-agudo.pdf' },
      { titulo: 'Hernias, ostomías, drenajes e imagenología en cirugía', pdf: 'pdf/clases/semana-5/hernias-ostomias-drenajes-e-imagenologia-en-cirugia.pdf' },
      { titulo: 'Clase especial: Psicología para cirujanos', pdf: 'pdf/clases/semana-5/especial-psicologia-para-cirujanos.pdf' },
      { titulo: 'Ética en cirugía', pdf: 'pdf/clases/semana-5/etica-en-cirugia.pdf' },
      { titulo: 'Obstrucción intestinal', pdf: 'pdf/clases/semana-5/obstruccion-intestinal.pdf' }
    ]},
    { titulo: 'Semana 6', clases: [
      { titulo: 'Pancreatitis aguda', pdf: 'pdf/clases/semana-6/pancreatitis-aguda.pdf' },
      { titulo: 'Neoplasias de páncreas', pdf: 'pdf/clases/semana-6/neoplasias-de-pancreas.pdf' },
      { titulo: 'Lesiones benignas de la mama', pdf: 'pdf/clases/semana-6/lesiones-benignas-de-la-mama.pdf' },
      { titulo: 'Tumores malignos de la mama', pdf: 'pdf/clases/semana-6/tumores-malignos-de-la-mama.pdf' },
      { titulo: 'Clase especial: Cirugía robótica', pdf: 'pdf/clases/semana-6/especial-cirugia-robotica.pdf' },
      { titulo: 'Melanoma maligno y cáncer de piel no melanoma', pdf: 'pdf/clases/semana-6/melanoma-maligno-y-cancer-de-piel-no-melanoma.pdf' },
      { titulo: 'Tumores benignos del hígado', pdf: 'pdf/clases/semana-6/tumores-benignos-del-higado.pdf' },
      { titulo: 'Hipertensión portal y trasplante hepático', pdf: 'pdf/clases/semana-6/hipertension-portal-y-trasplante-hepatico.pdf' }
    ]},
    { titulo: 'Semana 7', clases: [
      { titulo: 'Clase especial: Cirugía oncológica y evolución de la cirugía', pdf: 'pdf/clases/semana-7/especial-cirugia-oncologica-y-evolucion-de-la-cirugia.pdf' },
      { titulo: 'Enfermedad y tumores de colon, recto y ano', pdf: 'pdf/clases/semana-7/enfermedad-y-tumores-de-colon-recto-y-ano.pdf' },
      { titulo: 'Enfermedades malignas de cabeza y cuello', pdf: 'pdf/clases/semana-7/enfermedades-malignas-de-cabeza-y-cuello.pdf' },
      { titulo: 'Tumores de esófago', pdf: 'pdf/clases/semana-7/tumores-de-esofago.pdf' },
      { titulo: 'Cirugía bariátrica-metabólica, obesidad y secuelas de la cirugía gastroduodenal', pdf: 'pdf/clases/semana-7/cirugia-bariatrica-metabolica-obesidad-y-secuelas-de-la-ciru.pdf' },
      { titulo: 'Cirugía pediátrica I y II', pdf: 'pdf/clases/semana-7/cirugia-pediatrica-i-y-ii.pdf' }
    ]},
    { titulo: 'Semana 8', clases: [
      { titulo: 'Clase especial: Cirugía endovascular', pdf: 'pdf/clases/semana-8/especial-cirugia-endovascular.pdf' },
      { titulo: 'Anestesia práctica I y II', pdf: 'pdf/clases/semana-8/anestesia-practica-i-y-ii.pdf' },
      { titulo: 'Patología benigna del esófago', pdf: 'pdf/clases/semana-8/patologia-benigna-del-esofago.pdf' },
      { titulo: 'Hernias del hiato esofágico y ERGE', pdf: 'pdf/clases/semana-8/hernias-del-hiato-esofagico-y-erge.pdf' },
      { titulo: 'Tiroides y paratiroides', pdf: 'pdf/clases/semana-8/tiroides-y-paratiroides.pdf' },
      { titulo: 'Ofidismo y mordeduras', pdf: 'pdf/clases/semana-8/ofidismo-y-mordeduras.pdf' },
      { titulo: 'Clase especial: Enfermedad carotídea y aneurisma aórtico abdominal', pdf: 'pdf/clases/semana-8/especial-enfermedad-carotidea-y-aneurisma-aortico-abdominal.pdf' },
      { titulo: 'Cirugía plástica, reconstructiva y quemaduras', pdf: 'pdf/clases/semana-8/cirugia-plastica-reconstructiva-y-quemaduras.pdf' },
      { titulo: 'Clase especial: Evaluación cardiovascular preoperatoria', pdf: 'pdf/clases/semana-8/especial-evaluacion-cardiovascular-preoperatoria.pdf' },
      { titulo: 'Ética y cirugía basada en evidencia', pdf: 'pdf/clases/semana-8/etica-y-cirugia-basada-en-evidencia.pdf' }
    ]}
  ],

  /* ---------- TALLERES (en orden de fecha, del primero al último) ----------
     Cada bloque puede ser:
       { tipo: 'fila', izq: 'img/talleres/foto1.jpg', texto: '...', der: 'img/talleres/foto2.jpg' }
       { tipo: 'pdf',  titulo: 'Presentación', pdf: 'pdf/talleres/taller-1.pdf' }
       { tipo: 'video', titulo: 'Video', video: 'https://drive.google.com/file/d/.../view' }      */
  talleres: [
    { id: 'taller-suturas', titulo: 'Taller de suturas', profesor: 'Dra. Debbie Wong', bloques: [
      { tipo: 'fotos', fotos: ['img/web/taller-suturas.jpg'] }
    ]},
    { id: 'taller-rcp-bls', titulo: 'Taller de RCP/BLS', profesor: 'Dr. Alberto Perdomo', bloques: [
      { tipo: 'fotos', fotos: ['img/web/taller-rcp-bls.jpg'] }
    ]},
    { id: 'taller-usg', titulo: 'Taller de USG', profesor: 'Dr. Gerardo Victoria', bloques: [
      { tipo: 'fotos', fotos: ['img/web/taller-usg-1.jpg', 'img/web/taller-usg-2.jpg'] }
    ]},
    { id: 'taller-imagenologia', titulo: 'Taller de imagenología para cirugía', profesor: 'Dra. Elba García · Virtual', bloques: [
      { tipo: 'video', titulo: 'Grabación del taller', video: 'https://www.youtube.com/watch?v=-fL_UgS85M0' }
    ]}
  ],

  /* ---------- ROTACIÓN ----------
     En vez de pdf se puede usar una presentación de Canva:
       { titulo: '...', canva: 'https://www.canva.com/design/XXXX/view', formato: 'vertical' }
     formato: 'horizontal' (16:9), 'vertical' (3:4), 'carta' (hoja carta), 'a4' (hoja A4) o 'cuadrado'                                        */
  rotacion: [
    { titulo: 'Bitácora individual', canva: 'https://www.canva.com/design/DAHdM54bjE8/h2FbyueFA5BRt4z6zqBpjA/view', formato: 'a4' },
    { titulo: 'Bitácora grupal', canva: 'https://www.canva.com/design/DAHeP1LGhrI/a--S_BPLOcPrBJehi4ImUQ/watch', formato: 'carta' },
    { titulo: 'Collage grupal', pdf: 'pdf/rotacion/collage-grupal.pdf' }
  ],

  /* ---------- MULTIMEDIA ---------- */
  multimedia: [
    { titulo: 'Lavado de manos', videos: [
      { titulo: 'Lavado de manos quirúrgico', video: 'https://youtube.com/shorts/HvA7eRsw0PA' }
    ]},
    { titulo: 'Enguantados', videos: [
      { titulo: 'Enguantado cerrado', video: 'https://youtube.com/shorts/JNP-qqw6vyE' },
      { titulo: 'Enguantado asistido', video: 'https://youtube.com/shorts/tqtUxS1jbYI' },
      { titulo: 'Enguantado abierto', video: 'https://youtube.com/shorts/ntkIY4IfkcY' }
    ]},
    { titulo: 'Fotos', fotos: [
      'img/web/multimedia-1.jpg', 'img/web/multimedia-2.jpg', 'img/web/multimedia-3.jpg', 'img/web/multimedia-4.jpg',
      'img/web/multimedia-5.jpg', 'img/web/multimedia-6.jpg', 'img/web/multimedia-7.jpg'
    ]}
  ],

  /* ---------- TRABAJOS (pdf, canva o video) ---------- */
  trabajos: [
    { titulo: 'Caso clínico', pdf: 'pdf/trabajos/caso-clinico.pdf' },
    { titulo: 'Póster', pdf: 'pdf/trabajos/poster.pdf' },
    { titulo: 'Webinar', subtitulo: 'Cirugía fetal: avances actuales en el tratamiento intrauterino', video: 'https://youtu.be/pUUrc2cLA-U' }
  ],

  /* ---------- CONGRESOS ---------- */
  congresos: {
    intro: 'Asistí a:',
    lista: [
      { titulo: 'XXX Congreso Centroamericano y del Caribe de Gastroenterología y Endoscopía Digestiva', fotos: [
        'img/web/congreso-gastro-1.jpg', 'img/web/congreso-gastro-2.jpg', 'img/web/congreso-gastro-3.jpg'
      ], certificado: 'img/web/certificado-congreso-gastro.jpg' },
      { titulo: 'XXIX Jornada Científica', certificado: 'img/web/certificado-jornada-cientifica.jpg' }
    ]
  },

  /* Secciones escondidas del menú y de la página */
  ocultas: []
};
