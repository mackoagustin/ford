# Landing 0 km — archivo final para autospecial.com.ar

**De:** Scroll · **Para:** Juno (Dolores / Agustín) · **Fecha:** 4 de diciembre de 2026 (versión indexable)

## Qué cambió respecto del archivo anterior
El anterior traía una carpeta con subcarpetas (`fonts/`, `mini/`, `autos/`). Este es **un solo
`index.html`**, igual que la landing de Plan Óvalo: fuentes y fotos van dentro del archivo, así que no
depende de rutas relativas ni de la barra final de la URL.

## Dónde subirlo
Igual que Plan Óvalo, que ya funciona en `/landing/plan-ovalo/`:

    landing/0km/index.html     →  https://autospecial.com.ar/landing/0km/

Al reemplazarlo, verifiquen que `https://autospecial.com.ar/landing/0km/` siga mostrando "Precio Ford 0km y
financiación" en el título de la pestaña.

## Qué NO hay que agregarle
- **GTM:** ya carga `GTM-TBZBC9QL`. Si se suma de nuevo, se cuentan doble las visitas y los leads.
- **Chat y WhatsApp flotantes:** ya vienen, iguales a los del sitio (widget de Chatealo y botón al
  11 8124-4442). No sumarles los componentes del sitio, para que no se dupliquen.
- **Indexación:** desde el 4/12 la página se puede indexar (`index,follow`) y declara su URL canónica
  `https://autospecial.com.ar/landing/0km/`. Por favor, súmenla al `sitemap.xml` del sitio.

## Formulario
Envía `POST /api/contact` con JSON, con los mismos campos que el formulario del sitio:

| Campo | Valor |
|---|---|
| nombre | nombre y apellido |
| email | obligatorio, como en el sitio |
| telefono | 10 dígitos, sin 0 ni 15 |
| provincia, cuit, sucursal | vacíos |
| mensaje | `Versión: … · Interés: … · Usado: … · Anuncio: utm…/gclid` (según corresponda) |
| origen | `WEB AUTOSPECIAL` |
| suborigen | `0KM - Landing` |
| vehiculo | como en el formulario del sitio (ej. `Nueva Territory`, `Ranger Raptor`, `Nueva Transit Van`, `F-150 Raptor`) |

Si `/api/contact` rechaza algo, la página muestra "No pudimos enviar tus datos". En ese caso, avísennos qué
respondió la API (la pestaña Red del navegador lo muestra) y lo ajustamos.

## Cómo probarlo
- Con `?test=1` al final de la URL no carga GTM. **El formulario sí envía a Tecnom**: usen "PRUEBA Juno"
  como nombre y avísennos, así Sara descarta ese registro.
- Revisen que cada modelo abra con su URL: `?modelo=territory` · `ranger` · `bronco-sport` · `everest` ·
  `raptor` · `transit` · `f150`. El servidor no tiene que perder esos parámetros.

## Precios
Los actualizamos nosotros y les mandamos el archivo nuevo para reemplazar.
