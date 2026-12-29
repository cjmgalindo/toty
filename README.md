# toty camisetas

Web del catálogo de toty. No necesita instalar nada: abre `index.html` en el navegador.

## Qué hay en cada carpeta

```
index.html            la página
css/estilos.css       colores, tamaños y diseño
js/camisetas.js       TUS DATOS: camisetas, precios, tallas y WhatsApp
js/app.js             funcionamiento (filtros, buscador, página de cada camiseta)
img/portada.jpg       foto grande de la portada
img/marca/            logos de toty
img/camisetas/        una carpeta por camiseta, con sus fotos
```

## Subirla a GitHub Pages

1. En GitHub, crea un repositorio nuevo y público, por ejemplo `toty`.
2. Entra a **Add file > Upload files** y arrastra **todo lo que hay dentro** de esta carpeta (`index.html`, `css`, `js`, `img` y `README.md`). `index.html` debe quedar en la raíz, no dentro de otra carpeta.
3. Pulsa **Commit changes**.
4. Ve a **Settings > Pages**. En **Source** elige **Deploy from a branch**, luego la rama **main** y la carpeta **/ (root)**, y pulsa **Save**.
5. Espera unos minutos. Tu web estará en `https://TU-USUARIO.github.io/toty/`.

## Agregar una camiseta

1. Crea una carpeta en `img/camisetas/` con el id de la camiseta, por ejemplo `chelsea-azul`, y pon ahí sus fotos. En GitHub: **Add file > Upload files** y arrastra la carpeta estando dentro de `img/camisetas`.
2. Abre `js/camisetas.js` (en GitHub, con el lápiz de editar).
3. Copia un bloque, pégalo al final de la lista y cambia los datos:

```js
  {
    id: 'chelsea-azul',
    equipo: 'Chelsea',
    version: 'azul',
    tipo: 'club',
    color: 'azul',
    codigo: '',
    precio: 'S/ 120',
    tallas: ['S', 'M', 'L', 'XL'],
    nueva: true,
    fotos: [
      'img/camisetas/chelsea-azul/camiseta.jpg',
      'img/camisetas/chelsea-azul/modelo.jpg'
    ]
  }
```

4. Pon una coma después del `}` del bloque anterior y guarda.

La camiseta aparece sola en el catálogo, los filtros, el buscador y con su propia página.

**Fotos:** la camiseta, cuadrada, en PNG o WebP sin fondo o con fondo claro; el modelo, vertical. Mejor si cada una pesa menos de 500 KB.

**Si algo no se ve:** revisa las comas entre bloques y que el nombre de la foto sea exactamente igual, con las mismas mayúsculas. GitHub distingue `Modelo.jpg` de `modelo.jpg`.

## Activar los pedidos por WhatsApp

En `js/camisetas.js`, escribe tu número con código de país en `whatsapp`, solo dígitos. Aparecerá el botón en cada camiseta, con el nombre y la talla ya escritos en el mensaje.
