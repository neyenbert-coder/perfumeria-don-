# Don Carlos Perfumería · Tienda online (GitHub Pages + Supabase)

Esta carpeta contiene todo lo necesario para publicar tu tienda en **GitHub Pages**
y conectarla con tu proyecto de **Supabase**. El diseño y todas las funciones
(carrito, favoritos, filtros, modales, carrusel, WhatsApp, promociones) son los mismos
de tu versión anterior.

---

## 1. Qué contiene cada archivo

| Archivo | Para qué sirve |
|---|---|
| `index.html` | La estructura de la página (igual que antes) + el panel administrador oculto. |
| `styles.css` | Los estilos propios de la tienda. |
| `script.js` | Toda la lógica de la tienda, la conexión con Supabase y el panel administrador. **Acá pegás la URL y la clave pública (paso 5).** |
| `supabase_1_estructura.sql` | Crea la tabla `productos` y toda la seguridad (RLS). Se ejecuta **una vez** en Supabase. |
| `supabase_2_productos_iniciales.sql` | Carga tus 15 perfumes actuales (con precios, nombres y descripciones idénticos) en la tabla. |
| `imagenes/` | Tus 15 fotos como archivos PNG, **idénticas a las originales** (sin recomprimir). Se suben al bucket `productos`. |
| `LEEME.md` | Esta guía. |

> Si no completás Supabase, la tienda sigue funcionando con un catálogo de respaldo
> y usa la carpeta `imagenes/`. Por eso conviene subir esa carpeta a GitHub también.

---

## 2. Preparar Supabase (una sola vez)

### 2.1 Crear la tabla de productos y la seguridad
1. En Supabase abrí **SQL Editor > New query**.
2. Pegá **todo** el contenido de `supabase_1_estructura.sql` y tocá **Run**.
3. Debe terminar sin errores. Podés ejecutarlo más de una vez sin problema.

Qué hace:
- Crea `public.productos` (no existía).
- Crea la función `public.es_admin()` que comprueba en `public.administradores`
  que `usuario_id = auth.uid()`.
- Activa RLS: los visitantes **solo leen** productos publicados; **solo tu administrador**
  puede crear, modificar y eliminar. Cualquier otro usuario registrado queda bloqueado.
- Activa RLS en `public.administradores` y deja que cada usuario vea solo su propia fila
  (tus políticas de Storage que consultan esa tabla siguen funcionando).

### 2.2 Desactivar el registro público de usuarios (recomendado)
**Authentication > Sign In / Providers > Email** (o *Settings*): desactivá
**"Allow new users to sign up"**. Así nadie puede crearse una cuenta desde afuera.
Aunque alguien lo hiciera, **no podría administrar productos** porque las políticas lo impiden.

### 2.3 Subir las 15 fotos al bucket `productos`
1. **Storage > productos > Upload files**.
2. Seleccioná **las 15 imágenes** de la carpeta `imagenes/` (podés arrastrarlas juntas).
3. **No les cambies el nombre**: la carga inicial las busca por ese nombre.
4. Verificá que el bucket siga marcado como **Public**.

### 2.4 Cargar los 15 perfumes
1. Abrí `supabase_2_productos_iniciales.sql`.
2. Buscá la línea marcada `<<< EDITAR` y reemplazá `TU-PROYECTO` por el identificador de tu proyecto.
   Ejemplo: si tu URL es `https://abcdefghijk.supabase.co`, queda
   `https://abcdefghijk.supabase.co/storage/v1/object/public/productos/`.
3. Pegalo en **SQL Editor** y **Run**. Al final te muestra los 15 productos.
   (Si te olvidás de editar la URL, el script se detiene y te lo avisa.)

---

## 3. Dónde colocar la URL y la clave pública de Supabase

Abrí `script.js`. Al principio del archivo está este bloque:

```js
const SUPABASE_CONFIG = {
    url: "",        // <<< PEGÁ ACÁ la URL del proyecto
    anonKey: "",    // <<< PEGÁ ACÁ la clave PÚBLICA (anon / publishable)
    bucket: "productos",
    tabla: "productos"
};
```

Dónde conseguir los datos: en Supabase, **Project Settings (engranaje) > API**:
- **Project URL** → va en `url` (ejemplo: `"https://abcdefghijk.supabase.co"`).
- **anon public** o **Publishable key** → va en `anonKey`.

⚠️ **Usá solo la clave pública.** Nunca pegues la `service_role` ni la `secret`
(la tienda las detecta y las rechaza). La clave pública puede estar en una página web
porque la seguridad real la dan las políticas RLS que creaste en el paso 2.

---

## 4. Probar en tu computadora antes de publicar
1. Abrí `index.html` con doble clic (o con la extensión *Live Server* de VS Code).
2. Debés ver los 15 perfumes con sus fotos. Si Supabase falla, la tienda muestra el catálogo de respaldo.
3. Probá agregar al carrito y tocar **Finalizar Pedido por WhatsApp**.

---

## 5. Publicar en GitHub Pages
1. Creá una cuenta en https://github.com si no tenés.
2. **New repository** → nombre, por ejemplo, `don-carlos` → **Public** → **Create repository**.
3. Tocá **uploading an existing file** y subí, **respetando esta estructura**:
   ```
   index.html
   styles.css
   script.js
   LEEME.md
   imagenes/   (la carpeta con los 15 PNG)
   ```
   (Los `.sql` no son necesarios en el repositorio; guardalos por tu cuenta.)
   `index.html` debe estar en la raíz, no dentro de otra carpeta.
4. **Commit changes**.
5. En el repositorio: **Settings > Pages > Build and deployment**:
   *Source*: **Deploy from a branch** · *Branch*: **main** · carpeta **/(root)** · **Save**.
6. Esperá 1 o 2 minutos. Tu tienda quedará en
   `https://TU-USUARIO.github.io/don-carlos/`.
7. En Supabase: **Authentication > URL Configuration** → poné esa dirección como **Site URL**.

Para actualizar algo más adelante: en el repositorio, **Add file > Upload files** (reemplaza el archivo con el mismo nombre).

Las rutas son relativas (`styles.css`, `script.js`, `imagenes/...`) y en minúsculas,
compatibles con GitHub Pages (que distingue mayúsculas de minúsculas).

---

## 6. Panel administrador
- Entrá a `https://TU-USUARIO.github.io/don-carlos/#admin` (agregá `#admin` al final de la dirección).
  No hay botón visible para los clientes.
- Ingresá con el email y la contraseña de tu cuenta de Supabase Auth (la que está en `public.administradores`).
- Podés: **crear**, **editar**, **ocultar/publicar** y **eliminar** productos, y **subir o reemplazar fotos**.
- Cada foto nueva se sube al bucket `productos` con un nombre único y su dirección se guarda en la tabla.
  Al reemplazar o eliminar, la foto vieja se borra del bucket (si tu política de Storage permite borrar).
- Los cambios se ven de inmediato en la tienda de todos los visitantes.
- Los botones del panel se muestran según `es_admin()`, pero **los permisos se verifican en Supabase**:
  si alguien manipulara la página, Supabase rechazaría igual cualquier cambio.

Los productos nuevos usan una ilustración genérica si no tienen foto. La foto se recomienda
vertical, similar a las que ya tenés.

---

## 7. Checklist para comprobar que todo funciona
- [ ] La tienda muestra los 15 perfumes con foto y precios correctos.
- [ ] El carrusel del inicio y los 4 círculos de colecciones muestran fotos.
- [ ] Filtros, buscador, favoritos y carrito funcionan.
- [ ] **Finalizar Pedido por WhatsApp** abre un chat con el número `+54 9 3482 67-9122`.
- [ ] En una ventana de incógnito, `#admin` pide email y contraseña.
- [ ] Con tu cuenta administradora podés editar un precio y se ve reflejado en la tienda.
- [ ] Subir una foto nueva a un producto la muestra de inmediato.
- [ ] Con otra cuenta registrada que **no** está en `administradores`, el panel dice "no tiene permisos".
- [ ] Sin iniciar sesión, la consola del navegador no muestra errores rojos.

---

## 8. Seguridad
- En el código solo hay URL y clave **pública**. No hay `service_role`.
- Los visitantes solo ven productos con `publicado = true`.
- Crear/editar/eliminar productos y subir fotos exige estar en `public.administradores`
  (verificado con `auth.uid()` en Supabase, no en la página).
- La tabla `administradores` no es legible por visitantes; cada usuario ve solo su fila.
- Los textos del panel eliminan los caracteres `<` y `>` para evitar código inyectado.

---

## 9. Problemas frecuentes
| Síntoma | Qué revisar |
|---|---|
| Se ve el catálogo pero sin conexión a Supabase | `url` y `anonKey` vacíos o mal pegados en `script.js`; abrí la consola (F12) para ver el mensaje. |
| Las fotos no aparecen | Las 15 fotos no están en el bucket, o el bucket no es público, o cambiaste los nombres. |
| "La tabla de productos no existe" | Falta ejecutar `supabase_1_estructura.sql`. |
| "Tu cuenta no tiene permiso" al subir foto | Revisá las políticas de Storage del bucket (hay un bloque opcional al final de `supabase_1_estructura.sql`). |
| La tienda no muestra productos nuevos | Verificá que estén **Publicados** y refrescá con Ctrl+F5. |
| GitHub Pages muestra 404 | `index.html` debe estar en la raíz del repositorio y Pages activado en *main / root*. |

---

## 10. Cambios técnicos respecto de tu versión anterior
- Código separado en `index.html`, `styles.css` y `script.js`; fotos fuera del HTML (de 11 MB a unos 170 KB de código).
- Librerías externas con **versión fija** (Tailwind 3.4.17, Lucide 1.79.0, supabase-js 2.119.1) para que una actualización ajena no rompa el sitio.
- El ícono del tacho de basura del carrito usaba el nombre `trash-2`, que ya no existe en Lucide; ahora usa `trash`.
- Al cargar, si Supabase está configurado la tienda espera el catálogo real (con aviso "Cargando perfumes…").
  Si falla o tarda más de 10 segundos, usa el catálogo de respaldo.
- La bolsa de compras se sincroniza con el catálogo: toma el precio actual y quita productos que ya no existen.
