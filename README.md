# Portfolio de Sophia Santopietro

Portfolio personal realizado como parte del bootcamp Full Stack de The Bridge. Presenta mi perfil, habilidades y proyectos, e incluye guías rápidas y recursos para desarrollo frontend.

## Funcionalidades

- Páginas de inicio, acerca de mí, contacto, agradecimiento y recursos.
- Header y footer compartidos, generados mediante plantillas de JavaScript.
- Menú hamburguesa adaptable a pantallas pequeñas.
- Modo claro y oscuro, con preferencia del sistema y opción de guardar la elección.
- Tarjetas de habilidades y proyectos generadas dinámicamente desde módulos de datos.
- Directorio de recursos agrupado por categorías, con filtros y enlaces a los recursos.
- Cheatsheets dinámicas para HTML, CSS y JavaScript, con navegación por categorías.
- Widget del clima que obtiene la ubicación del navegador y muestra la temperatura y localidad.
- Formulario de contacto conectado con FormSubmit.
- Diseño responsive con CSS Grid, Flexbox y media queries.

## Tecnologías y servicios

- HTML5, CSS3 y JavaScript con módulos ES.
- Bootstrap Icons.
- WeatherAPI para consultar el clima.
- Nominatim / OpenStreetMap para obtener el nombre de la localidad a partir de las coordenadas.
- FormSubmit para recibir los mensajes del formulario.

## Estructura

- `index.html`, `about.html`, `contact.html`, `thanks.html` y `resources.html`: páginas principales.
- `cheatsheet-html.html`, `cheatsheet-css.html` y `cheatsheet-js.html`: guías rápidas por tecnología.
- `css/`: estilos generales, reset y estilos responsive.
- `js/main.js`: inicializa las plantillas y funcionalidades compartidas.
- `js/templates/templates.js`: plantillas del header y footer.
- `js/data/`: datos de skills, proyectos, recursos y cheatsheets.
- `js/utils/`: renderizadores de contenido, utilidades de navegación, tema y clima.

## Aprendizajes practicados

- Importar y exportar funciones y datos usando módulos de JavaScript.
- Seleccionar elementos del DOM, insertar contenido y manejar eventos.
- Comprobar si un elemento existe antes de utilizarlo en páginas diferentes.
- Generar HTML con template literals, `.map()` y `.join('')`.
- Filtrar datos y actualizar contenido dinámicamente.
- Cambiar clases y estados accesibles con `classList` y atributos ARIA.
- Guardar preferencias con `localStorage` y consultar el tema del sistema con `matchMedia`.
- Consumir APIs externas y solicitar la ubicación del navegador.
- Organizar estilos con variables CSS, CSS Grid, Flexbox y media queries.

## Cómo visualizar el proyecto

Abrir la carpeta con una extensión como **Live Server** en VS Code. Al usar módulos de JavaScript, es mejor servir las páginas desde un servidor local en lugar de abrirlas directamente con `file://`. La geolocalización requiere permiso del usuario y un contexto seguro (HTTPS o `localhost`).

## Nota de seguridad

La clave de WeatherAPI no debe publicarse dentro del JavaScript del navegador: el código cliente es visible para cualquier visitante. Para desplegar el widget con una clave protegida, se necesita consultar WeatherAPI desde un backend o una función serverless que guarde la clave como secreto.
