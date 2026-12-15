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
  nombreBlog: '',            // nombre del blog
  autora: 'Monserrat Miller',
  semestre: '',              // p. ej. 'X'
  universidad: 'Universidad de Panamá',
  frase: '',                 // frase de la franja verde (vacía = se esconde la franja)
  fotoPortada: '',           // p. ej. 'img/portada.jpg'
  figura: 'img/figura.webp',

  sobreMi: {
    foto: '',                // p. ej. 'img/sobre-mi.jpg'
    texto: ''                // separa párrafos con una línea en blanco
  },

  centro: {
    nombre: 'The Panama Clinic',
    foto: '',                // p. ej. 'img/panama-clinic.jpg'
    texto: ''
  },

  preceptores: [
    { nombre: '', cargo: '', foto: '' },
    { nombre: '', cargo: '', foto: '' }
  ],

  profesores: [
    { nombre: '', cargo: '', foto: '' },
    { nombre: '', cargo: '', foto: '' },
    { nombre: '', cargo: '', foto: '' }
  ],

  /* ---------- CLASES (por semana) ---------- */
  semanas: [
    { titulo: 'Semana 1', clases: [
      { titulo: '', pdf: '' },   // p. ej. { titulo: 'Abdomen agudo', pdf: 'pdf/clases/semana-1/abdomen-agudo.pdf' }
      { titulo: '', pdf: '' },
      { titulo: '', pdf: '' }
    ]},
    { titulo: 'Semana 2', clases: [
      { titulo: '', pdf: '' },
      { titulo: '', pdf: '' }
    ]}
  ],

  /* ---------- TALLERES (en orden de fecha, del primero al último) ----------
     Cada bloque puede ser:
       { tipo: 'fila', izq: 'img/talleres/foto1.jpg', texto: '...', der: 'img/talleres/foto2.jpg' }
       { tipo: 'pdf',  titulo: 'Presentación', pdf: 'pdf/talleres/taller-1.pdf' }
       { tipo: 'video', titulo: 'Video', video: 'https://drive.google.com/file/d/.../view' }      */
  talleres: [
    { id: 'taller-1', titulo: '', profesor: '', bloques: [
      { tipo: 'fila', izq: '', texto: '', der: '' },
      { tipo: 'fila', izq: '', texto: '', der: '' },
      { tipo: 'pdf', titulo: 'Presentación', pdf: '' },
      { tipo: 'video', titulo: 'Video del taller', video: '' }
    ]},
    { id: 'taller-2', titulo: '', profesor: '', bloques: [
      { tipo: 'fila', izq: '', texto: '', der: '' }
    ]},
    { id: 'taller-3', titulo: '', profesor: '', bloques: [
      { tipo: 'fila', izq: '', texto: '', der: '' }
    ]}
  ],

  /* ---------- ROTACIÓN ---------- */
  rotacion: [
    { titulo: 'Bitácora individual', pdf: '' },
    { titulo: 'Bitácora grupal', pdf: '' },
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
