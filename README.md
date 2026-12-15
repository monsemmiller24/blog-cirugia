# Blog de Cirugía · Monserrat Miller

Página web del blog de la rotación de Cirugía (Universidad de Panamá, The Panama Clinic).
Se publica gratis con **GitHub Pages**.

## Cómo está organizado

```
index.html      → el diseño de la página (no hace falta tocarlo)
contenido.js    → TODO el contenido del blog: textos, nombres, rutas de fotos, PDF y videos
img/            → fotos (portada, sobre mí, centro, profesores, talleres)
pdf/            → PDF de clases, rotación, talleres y trabajos
```

## Cómo agregar contenido

1. **Sube el archivo** a la carpeta correcta en GitHub: entra a la carpeta (por ejemplo `pdf/rotacion`), toca **Add file → Upload files**, arrástralo y toca **Commit changes**.
   - Usa nombres sin espacios ni tildes, por ejemplo `bitacora-individual.pdf`.
   - GitHub acepta archivos de hasta 25 MB desde la web.
2. **Escribe la ruta en `contenido.js`**: abre el archivo, toca el lápiz ✏️, busca la sección y pon la ruta entre comillas, por ejemplo:
   ```js
   { titulo: 'Bitácora individual', pdf: 'pdf/rotacion/bitacora-individual.pdf' },
   ```
   Toca **Commit changes**. La página se actualiza en 1–2 minutos.

## Videos

Los videos van en **Google Drive** (no en GitHub, porque pesan mucho):
1. En Drive, clic derecho al video → **Compartir** → "Cualquier persona con el enlace" → **Copiar enlace**.
2. Pega el enlace en `contenido.js`, por ejemplo:
   ```js
   { titulo: 'Enguantado cerrado', video: 'https://drive.google.com/file/d/XXXX/view' }
   ```

## Esconder una sección

En `contenido.js`, al final: `ocultas: ['multimedia']` esconde Multimedia del menú y de la página.
