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
  fotoPortada: 'img/web/portada.jpg',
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
      { titulo: 'Prioridades en trauma, vía aérea y shock', pdf: 'pdf/clases/semana-3/prioridades-en-trauma-via-aerea-y-shock.pdf' }
    ]}
  ],

  /* ---------- TALLERES (en orden de fecha, del primero al último) ----------
     Cada bloque puede ser:
       { tipo: 'fila', izq: 'img/talleres/foto1.jpg', texto: '...', der: 'img/talleres/foto2.jpg' }
       { tipo: 'pdf',  titulo: 'Presentación', pdf: 'pdf/talleres/taller-1.pdf' }
       { tipo: 'video', titulo: 'Video', video: 'https://drive.google.com/file/d/.../view' }      */
  talleres: [
    { id: 'taller-suturas', titulo: 'Suturas quirúrgicas', profesor: 'Dra. Debbie Wong', bloques: [
      { tipo: 'fila', izq: '', texto: '', der: '' },
      { tipo: 'pdf', titulo: 'Presentación', pdf: '' },
      { tipo: 'video', titulo: 'Video del taller', video: '' }
    ]},
    { id: 'taller-rcp-bls', titulo: 'RCP y BLS', profesor: '', bloques: [
      { tipo: 'fila', izq: '', texto: '', der: '' },
      { tipo: 'pdf', titulo: 'Presentación', pdf: '' },
      { tipo: 'video', titulo: 'Video del taller', video: '' }
    ]},
    { id: 'taller-usg', titulo: 'USG', profesor: 'Dr. Gerardo Victoria', bloques: [
      { tipo: 'fila', izq: '', texto: '', der: '' },
      { tipo: 'pdf', titulo: 'Presentación', pdf: '' },
      { tipo: 'video', titulo: 'Video del taller', video: '' }
    ]},
    { id: 'taller-imagenologia', titulo: 'Imagenología para cirugía', profesor: 'Dra. Elba García', bloques: [
      { tipo: 'fila', izq: '', texto: '', der: '' },
      { tipo: 'pdf', titulo: 'Presentación', pdf: '' },
      { tipo: 'video', titulo: 'Video del taller', video: '' }
    ]}
  ],

  /* ---------- ROTACIÓN ----------
     En vez de pdf se puede usar una presentación de Canva:
       { titulo: '...', canva: 'https://www.canva.com/design/XXXX/view', formato: 'vertical' }
     formato: 'horizontal' (16:9), 'vertical' (3:4), 'carta' (hoja carta) o 'cuadrado'                                        */
  rotacion: [
    { titulo: 'Bitácora individual', pdf: '' },
    { titulo: 'Bitácora grupal', canva: 'https://www.canva.com/design/DAHeP1LGhrI/a--S_BPLOcPrBJehi4ImUQ/watch', formato: 'carta' },
    { titulo: 'Collage', pdf: '' }
  ],

  /* ---------- MULTIMEDIA ---------- */
  multimedia: [
    { titulo: 'Enguantados', videos: [] },        // p. ej. [{ titulo: 'Enguantado cerrado', video: 'https://drive.google.com/file/d/.../view' }]
    { titulo: 'Lavados de manos', videos: [] }
  ],

  /* ---------- TRABAJOS ---------- */
  trabajos: [
    { titulo: 'Caso clínico', pdf: '' },
    { titulo: 'Póster', pdf: '' }
  ],

  /* Secciones escondidas del menú y de la página */
  ocultas: []
};
