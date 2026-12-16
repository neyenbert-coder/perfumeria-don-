# Don Carlos Perfumería · Tienda online

Tienda de perfumes masculinos. El catálogo se lee desde Supabase
(tabla `perfumes`); si no hay conexión, muestra el catálogo que trae
el propio archivo `script.js`.

## Archivos
- `index.html` – estructura de la página
- `styles.css` – estilos propios
- `script.js` – lógica de la tienda, catálogo de respaldo y conexión con Supabase

## Publicar en GitHub Pages
1. Creá un repositorio nuevo en GitHub (por ejemplo `tienda-don-carlos`), **público**.
2. Entrá al repositorio → **Add file → Upload files** y arrastrá `index.html`, `styles.css`, `script.js` y `LEEME.md`. Tocá **Commit changes**.
3. Andá a **Settings → Pages**. En **Source** elegí **Deploy from a branch**, rama **main** y carpeta **/ (root)**. Guardá.
4. Esperá uno o dos minutos. La dirección queda: `https://TU-USUARIO.github.io/NOMBRE-DEL-REPOSITORIO/`

## Cambiar productos y precios
Se hace desde el panel de administración (archivo aparte, **no se sube** a este repositorio). Los cambios se ven en la tienda al recargar.

## Seguridad
- En `script.js` está la clave **publishable** de Supabase. Es pública por diseño: solo permite leer el catálogo.
- Escribir o subir fotos requiere el usuario administrador de Supabase.
- **Nunca** pegues en estos archivos la clave `secret` ni la `service_role`.
