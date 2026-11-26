
const cheatsheetsData = {
    html: {
        title: "HTML",
        description: "Guía rápida de los elementos HTML más utilizados.",
        categories: [
            {
                id: "estructura",
                label: "Estructura",
                cards: [
                    {
                        title: "Estructura básica",
                        description: "Plantilla mínima recomendada.",
                        code: `
<!-- Ejemplo: estructura mínima -->
<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Título</title>
</head>
<body>
<main>Contenido</main>
</body>
</html>`
                    }
                ],
                notes: [
                    "<strong>DOCTYPE</strong> primero.",
                    "<strong>meta charset</strong> lo más arriba posible.",
                    "<strong>viewport</strong> para responsive."
                ]
            },
            {
                id: "meta",
                label: "Meta",
                cards: [
                    {
                        title: "Metaetiquetas esenciales",
                        description: "Básicos + SEO + redes.",
                        code: `
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="description" content="Descripción clara">
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://ejemplo.com/pagina">
<meta property="og:title" content="Título">
<meta property="og:description" content="Descripción">
<meta property="og:image" content="https://ejemplo.com/img.jpg">`
                    }
                ]
            },
            {
                id: "texto",
                label: "Texto",
                cards: [
                    {
                        title: "Encabezados y texto",
                        description: "Títulos, párrafos y énfasis.",
                        code: `
<h1>Título principal</h1>
<h2>Sección</h2>
<p>Párrafo normal.</p>
<strong>Importante</strong>
<em>Énfasis</em>
<mark>Highlight</mark>
<code>console.log("inline")</code>
<pre>Bloque preformateado</pre>`
                    }
                ],
                notes: [
                    "Usa h1 una vez por página y respeta la jerarquía."
                ]
            },
            {
                id: "enlaces",
                label: "Enlaces",
                cards: [
                    {
                        title: "Enlaces y navegación",
                        description: "Enlaces internos y externos.",
                        code: `
<a href="https://ejemplo.com">Externo</a>
<a href="/ruta">Interno</a>
<a href="#seccion">Ancla</a>
<a href="https://ejemplo.com" target="_blank" rel="noopener noreferrer">
    Nueva pestaña (seguro)
</a>
<nav aria-label="Principal">
    <ul>
        <li><a href="#inicio">Inicio</a></li>
    </ul>
</nav>`
                    }
                ]
            },
            {
                id: "listas",
                label: "Listas",
                cards: [
                    {
                        title: "Listas ordenadas y desordenadas",
                        description: "Organizar elementos.",
                        code: `
<ul>
    <li>Elemento</li>
    <li>
        Con sublista
        <ul><li>Sub</li></ul>
    </li>
</ul>
<ol>
    <li>Paso 1</li>
    <li>Paso 2</li>
</ol>

<dl>
    <dt>HTML</dt>
    <dd>Lenguaje de marcado</dd>
</dl>
`
                    }
                ]
            },
            {
                id: "multimedia",
                label: "Multimedia",
                cards: [
                    {
                        title: "Imágenes y multimedia",
                        description: "Insertar contenido multimedia.",
                        code: `
<img src="img.jpg" alt="Descripción">

<picture>
    <source srcset="img.webp" type="image/webp">
    <img src="img.jpg" alt="Fallback" loading="lazy">
</picture>

<audio controls>
    <source src="audio.mp3" type="audio/mpeg">
</audio>

<video controls>
    <source src="video.mp4" type="video/mp4">
</video>
`
                    }
                ]
            },
            {
                id: "formularios",
                label: "Formularios",
                cards: [
                    {
                        title: "Formulario básico",
                        description: "Campos y etiquetas.",
                        code: `
<form action="/procesar" method="POST">
    <label for="email">Email</label>
    <input id="email" name="email" type="email" required>

    <label for="msg">Mensaje</label>
    <textarea id="msg" name="msg" rows="4"></textarea>

    <button type="submit">Enviar</button>
</form>`
                    }
                ],
                notes: [
                    "Siempre label + for conectado a un id.",
                    "Usa required, minlength, pattern cuando aplique."
                ]
            },
            {
                id: "semantica",
                label: "HTML semántico",
                cards: [
                    {
                        title: "Etiquetas semánticas",
                        description: "Dar significado a la estructura.",
                        code: `
<header>...</header>
<nav aria-label="Principal">...</nav>
<main>
<article>
    <header>
    <h2>Título</h2>
    <time datetime="2024-03-15">15/03/2024</time>
    </header>
    <section>...</section>
</article>
</main>
<footer>...</footer>
`
                    }
                ],
                notes: [
                    "Detalles colapsables"
                ]
            },
            {
                id: "atributos",
                label: "Atributos globales",
                cards: [
                    {
                        description: "Atributos que se pueden usar en cualquier etiqueta.",
                        code: `
<div id="unico">...</div>
<div class="card highlight">...</div>

<div data-producto-id="123" data-precio="29.99">...</div>

<button aria-label="Cerrar" tabindex="0">X</button>

<div contenteditable="true">Editable</div>
<div hidden>Oculto</div>
`
                    }
                ]
            },
            {
                id: "a11y",
                label: "A11y",
                cards: [
                    {
                        title: "Accesibilidad básica",
                        description: "Mejorar la experiencia para todos.",
                        code: `
<a href="#main">Saltar al contenido</a>
<img src="decoracion.jpg" alt="">
<button aria-expanded="false" aria-controls="menu">
    Menú
</button>
<div aria-live="polite">Mensajes de estado</div>
`
                    }
                ],
                notes: [
                    "Usa aria-label, aria-expanded, aria-controls según corresponda.",
                    "Evita imágenes decorativas con alt vacío.",
                    "Usa roles y landmarks para mejorar la navegación."
                ]
            },
            {
                id: "buenas-practicas",
                label: "Buenas prácticas",
                cards: [
                    {
                        description: "Consejos para escribir HTML limpio y accesible.",
                    }
                ],
                notes: [
                    "HTML válido, indentación consistente.",
                    "Links externos con rel=\"noopener noreferrer\".",
                    "Performance: loading=\"lazy\" en imágenes no críticas.",
                    "Testing: Validator, Lighthouse, WAVE / axe."
                ]
            }
        ]
    },

// AQUI COMIENZA CSS --------------------------------------------------------


    css: {
        title: "CSS",
        description: "Guía rápida de las propiedades CSS más utilizadas.",
        categories: [
            {
                id: "selectores",
                label: "Selectores",
                cards: [
                    {
                        description: "Selectores básicos, por atributo, combinadores y pseudoelementos.",
                        code: `/* Básicos */
* { box-sizing: border-box; }
h1 { font-size: 2rem; }
.destacado { font-weight: 700; }
#encabezado { text-align: center; }

/* Por atributo */
input[type="email"] { border: 1px solid #ccc; }
a[href^="https"] { color: #333; }
img[alt] { outline: 1px solid green; }

/* Combinadores */
article p { line-height: 1.6; } /* descendiente */
nav > ul { list-style: none; } /* hijo directo */
h2 + p { margin-top: 0; } /* hermano adyacente */
h2 ~ p { color: #666; } /* hermanos siguientes */

/* Pseudoclases */
a:hover { text-decoration: underline; }
input:focus-visible { outline: 2px solid #8fd1fc; }

/* Pseudoelementos */
p::first-letter { font-size: 1.5em; }
.elemento::before { content: "→ "; }`
                    }
                ],
                notes: [
                    "Las clases se seleccionan con punto y los id con numeral.",
                    "Usa pseudoclases para estados y pseudoelementos para partes del contenido."
                ]
            },
            {
                id: "texto",
                label: "Texto",
                cards: [
                    {
                        description: "Familias tipográficas, tamaños, grosor, alineación y espaciado.",
                        code: `body {
  font-family: Arial, sans-serif;
  font-size: 1rem;
  line-height: 1.6;
  color: #333;
}

h1 {
  font-size: 2rem;
  font-weight: 700;
  text-align: center;
}`
                    }
                ],
                notes: ["Usa unidades relativas como rem para facilitar la adaptación del texto."]
            },
            {
                id: "colores-fondos",
                label: "Colores y fondos",
                cards: [
                    {
                        description: "Define colores de texto, fondos sólidos y degradados.",
                        code: `
:root {
    --color-principal: #6b1f26;
    --color-fondo: #fbf1ea;
}

/* Formatos */
.color { color: #785082; }
.fondo { background: rgb(240, 180, 0); }
.sombra { box-shadow: 0 8px 18px rgba(0,0,0,.12); }

/* Fondo con imagen */
.hero {
  background-image: url("img.jpg");
  background-repeat: no-repeat;
  background-position: center;
  background-size: cover;
}

/* Gradiente */
.banner {
  background: linear-gradient(135deg, #785082, #6990aa);
}

/* Variables (ya las tienes en :root) */
.btn {
  color: var(--white);
  background: var(--secondary);
}
                        `
                    }
                ],
                notes: ["Las variables CSS ayudan a reutilizar y mantener una paleta consistente."]
            },
            {
                id: "box-model",
                label: "Box model",
                cards: [
                    {
                        description: "El modelo de caja combina contenido, padding, borde y margen.",
                        code: `* {
  box-sizing: border-box;
}

.card {
  width: min(520px, 100%);
  padding: 20px;
  margin: 20px auto;

  border: 1px solid var(--light);
  border-radius: 10px;

  box-shadow: 0 10px 24px rgba(0,0,0,.08);
  overflow: hidden;
}

/* outline (no ocupa espacio) */
.input:focus {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}`
                    }
                ],
                notes: ["Con border-box, el padding y el borde quedan incluidos en el ancho definido."]
            },
            {
                id: "display-position",
                label: "Display / Position",
                cards: [
                    {
                        description: "Controla cómo se muestra un elemento y cómo se posiciona.",
                        code: `/* display */
.oculto { display: none; }
.inline { display: inline; }
.bloque { display: block; }
.inlineblock { display: inline-block; }

/* position */
.padre { position: relative; }
.hijo {
  position: absolute;
  top: 12px;
  right: 12px;
}

.fixed-top {
  position: fixed;
  top: 0; left: 0; right: 0;
  z-index: 999;
}

.sticky {
  position: sticky;
  top: 10px;
}`
                    }
                ],
                notes: ["Un elemento absolute se posiciona respecto a su ancestro posicionado más cercano."]
            },
            {
                id: "flexbox",
                label: "Flexbox",
                cards: [
                    {
                        description: "Organiza elementos en una fila o columna y distribuye el espacio.",
                        code: `.row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.wrap {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
}

.item {
  flex: 1 1 240px; /* grow shrink basis */
}

.push-right {
  margin-left: auto; /* empuja a la derecha */
}`
                    }
                ],
                notes: ["Flexbox es especialmente útil para distribuir elementos en una dimensión."]
            },
            {
                id: "grid",
                label: "Css Grid",
                cards: [
                    {
                        description: "Layout 2D, ideal para dashboards, galerías y cards.",
                        code: `.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 18px;
}

.card {
  background: var(--white);
  border: 1px solid var(--light);
  border-radius: 10px;
  padding: 18px;
}

/* Areas */
.layout {
  display: grid;
  grid-template-columns: 220px 1fr;
  grid-template-areas:
    "sidebar main";
}
.sidebar { grid-area: sidebar; }
.main { grid-area: main; }`
                    }
                ],
                notes: ["Grid es potente para layouts complejos, pero requiere planificación de áreas y filas/columnas."]
            },
            {
                id: "transiciones",
                label: "Transiciones",
                cards: [
                    {
                        description: "Animar cambios sin JS (hover, focus, etc.).",
                        code: `.btn {
  transition: transform .15s ease, box-shadow .2s ease;
}

.btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 18px rgba(0,0,0,.12);
}

.card:hover {
  transform: scale(1.01);
}`
                    }
                ],
                notes: ["La propiedad transition se coloca en el estado inicial del elemento.",
                    "Evita animar width/height/top/left (reflow). Mejor transform/opacity."]
            },
            {
                id: "animaciones",
                label: "Animaciones",
                cards: [
                    {
                        description: "Define pasos de una animación con @keyframes y aplícalos a un elemento.",
                        code: `@keyframes fadeUp {
  from { opacity: 0; transform: translateY(10px); }
  to   { opacity: 1; transform: translateY(0); }
}

.aparece {
  animation: fadeUp .35s ease-out both;
}

/* Accesibilidad */
@media (prefers-reduced-motion: reduce) {
  * { animation: none !important; transition: none !important; }
}`
                    }
                ],
                notes: ["Considera respetar la preferencia del usuario por reducir el movimiento."]
            },
            {
                id: "media-queries",
                label: "Media queries",
                cards: [
                    {
                        description: "Aplica estilos según el tamaño de pantalla u otras características del dispositivo.",
                        code: `/* Mobile default */
.container { padding: 16px; }

/* Tablet */
@media (min-width: 768px) {
  .container { padding: 24px; }
}

/* Desktop */
@media (min-width: 1024px) {
  .container { padding: 32px; }
}

/* Dark scheme (si quieres complementarlo a tu .dark) */
@media (prefers-color-scheme: dark) {
  :root { color-scheme: dark; }
}`
                    }
                ],
                notes: ["Escribe primero el estilo mobile y escala hacia arriba.", 
                    "Usa clamp() para tipografía responsive sin mil breakpoints."]
            }
        ]
    },


// AQUI COMIENZA JAVASCRIPT --------------------------------------------------------


    js: {
        title: "JavaScript",
        description: "Guía rápida de conceptos fundamentales de JavaScript.",
        categories: [
  {
    id: "variables",
    label: "Variables",
    cards: [{
      description: "Usa const por defecto. Usa let si el valor va a cambiar. Evita var.",
      code: `// var tiene alcance de función, no de bloque
if (true) {
  var visibleFueraDelBloque = "sí";
  let soloDentroDelBloque = "no";
}
console.log(visibleFueraDelBloque);
// console.log(soloDentroDelBloque); // ReferenceError

let edad = 30;
edad = 31; // Se puede reasignar

const nombre = "Dani";
// nombre = "Ana"; // TypeError: no se puede reasignar`
    }],
    notes: ["const evita reasignar la variable, pero no congela los objetos o arrays que contiene."]
  },
  {
    id: "tipos",
    label: "Tipos",
    cards: [{
      description: "JavaScript tiene tipos primitivos y tipos de referencia.",
      code: `const texto = "Hola";       // string
const numero = 42;          // number
const activo = true;        // boolean
const indefinido = undefined;
const vacio = null;
const persona = { nombre: "Dani" }; // object

console.log(typeof texto);
console.log(typeof numero);
console.log(typeof vacio); // "object", una particularidad histórica`
    }],
    notes: ["typeof null devuelve \"object\"; es un comportamiento histórico de JavaScript."]
  },
  {
    id: "template-strings",
    label: "Template Strings",
    cards: [{
      description: "Usa backticks para interpolar variables y construir texto en varias líneas.",
      code: `const nombre = "Dani";
const saludo = \`Hola, \${nombre}\`;

console.log(saludo);
const precio = 100;
const iva = 0.21;
console.log(\`Total: \${precio * (1 + iva)}€\`);

const mensaje = \`Primera línea
Segunda línea\`;`
    }],
    notes: ["Template strings permiten incluir expresiones y saltos de línea sin concatenar."]
  },
  {
    id: "comentarios",
    label: "Comentarios",
    cards: [{
      description: "Los comentarios explican decisiones o partes no evidentes del código.",
      code: `// Una línea
console.log("Hola");

/*
Bloque
multi-línea
*/

/**
 * @param {string} nombre
 * @returns {string}
 */
function saludar(nombre) {
  return \`Hola, \${nombre}\`;
}`
    }],
    notes: ["Intenta que los comentarios aporten contexto en vez de repetir literalmente lo que hace el código."]
  },
  {
    id: "operadores",
    label: "Operadores",
    cards: [{
      description: "Operadores aritméticos, comparaciones y operadores lógicos.",
      code: `// Aritméticos
5 + 3;
10 - 4;
3 * 4;
20 / 4;
10 % 3;
2 ** 3;

// Comparación
5 == "5";    // true (EVITAR)
5 === "5";   // false (RECOMENDADO)
5 !== "5";   // true

// Lógicos
true && false;
true || false;
!true;

// Ternario
const edad = 18;
const acceso = edad >= 18 ? "Permitido" : "Denegado";

// Modernos
const nombre = null;
console.log(nombre ?? "Anónimo"); // nullish coalescing

const usuario = { direccion: { ciudad: "Madrid" } };
console.log(usuario.direccion?.ciudad);
console.log(usuario.contacto?.telefono); // undefined sin error`
    }],
    notes: ["Prefiere === y !== para comparar sin conversiones implícitas."]
  },
  {
    id: "control",
    label: "Estructuras de control",
    cards: [{
      description: "Bucles + condicionales + break/continue/return.",
      code: `// for
for (let i = 0; i < 3; i++) console.log(i);

// while
let c = 0;
while (c < 2) { c++; }

// do...while
let intentos = 0;
do { intentos++; } while (intentos < 1);

// for...of (arrays)
for (const fruta of ["🍎","🍌"]) console.log(fruta);

// for...in (objetos)
const persona = { nombre: "Ana", edad: 25 };
for (const k in persona) console.log(k, persona[k]);

// if / else
const edad = 20;
if (edad >= 18) console.log("OK");
else console.log("NO");

// switch
const dia = "Lunes";
switch (dia) {
  case "Lunes": console.log("Inicio"); break;
  default: console.log("Normal");
}

// break / continue
for (let i = 0; i < 5; i++) {
  if (i === 2) continue;
  if (i === 4) break;
  console.log(i);
}`
    }],
    notes: ["Usa switch cuando hay varios casos concretos que evaluar."]
  },
  {
    id: "funciones",
    label: "Funciones",
    cards: [{
      description: "Declaradas, expresadas, arrow, orden superior, defaults y recursión.",
      code: `// Declarada
function saludar(nombre) {
  return \`Hola, \${nombre}\`;
}

// Expresada
const despedir = function (nombre) {
  return \`Adiós, \${nombre}\`;
};

// Arrow
const sumar = (a, b) => a + b;

// Arrow con bloque
const multiplicar = (a, b) => {
  const r = a * b;
  return r;
};

// Orden superior
function operar(a, b, op) {
  return op(a, b);
}
const res = operar(4, 2, (x, y) => x * y);

// Defaults
function saludarPersona(nombre = "Anónimo") {
  console.log(\`Hola, \${nombre}\`);
}

// Recursiva
function cuentaRegresiva(n) {
  if (n === 0) return console.log("BOOM");
  console.log(n);
  cuentaRegresiva(n - 1);
}`
    }],
    notes: ["return devuelve un valor; console.log solo lo muestra en la consola.",
        "Arrow function: no tiene su propio this (importante en objetos/clases)."
    ]
  },
  {
    id: "arrays",
    label: "Arrays",
    cards: [{
      description: "Mutables vs inmutables (recomendado) + iteración.",
      code: `// Mutan el array
const nums = [1,2,3];
nums.push(4);
nums.pop();
nums.shift();
nums.unshift(0);
nums.splice(1, 1, 99);
nums.reverse();
["b","a","c"].sort();

// NO mutan (preferidos)
const a = [1,2,3,4,5];

const cuadrados = a.map(n => n ** 2);
const pares = a.filter(n => n % 2 === 0);
const suma = a.reduce((acc, n) => acc + n, 0);
const encontrado = a.find(n => n > 3);
const hayPares = a.some(n => n % 2 === 0);
const todosPos = a.every(n => n > 0);

a.includes(3);
a.indexOf(3);
a.slice(1, 3);
a.concat([6,7]);
a.join(" - ");

a.forEach(n => console.log(n));`
    }],
    notes: ["Regla práctica: map/filter/reduce para transformar; evita mutar si no hace falta."]
  },
  {
    id: "strings",
    label: "Strings",
    cards: [{
      description: "Transformar, buscar y cortar.",
      code: `const texto = "JavaScript es genial";

texto.toUpperCase();
texto.toLowerCase();
"  Hola  ".trim();
texto.replace("genial", "increíble");
texto.slice(0, 10);
texto.substring(0, 10);
texto.split(" ");
"Hola".concat(" ", "mundo");
"Hola ".repeat(3);

const frase = "Aprender JavaScript es divertido";
frase.indexOf("JavaScript");
frase.lastIndexOf("es");
frase.includes("JavaScript");
frase.startsWith("Aprender");
frase.endsWith("divertido");`
    }],
    notes: ["Los métodos de string devuelven un resultado nuevo; no modifican el string original."]
  },
  {
    id: "numeros",
    label: "Números",
    cards: [{
      description: "Formateo, parseo y Math.",
      code: `const n = 42.5678;

n.toFixed(2);       // "42.57"
n.toPrecision(4);   // "42.57"
n.toString();

Number.isInteger(42);
Number.parseInt("42.9");
Number.parseFloat("42.567");
Number.isNaN("Hola" * 3);

Math.round(4.6);
Math.floor(4.9);
Math.ceil(4.1);
Math.trunc(4.9);
Math.random();
Math.max(10, 20, 30);
Math.min(10, 20, 30);
Math.pow(2, 3);
Math.sqrt(25);
Math.abs(-42);`
    }],
    notes: ["toFixed devuelve un string, aunque el contenido represente un número."]
  },
  {
    id: "modulos",
    label: "Módulos(ESM)",
    cards: [{
      description: "export permite compartir código e import permite reutilizarlo desde otro módulo.",
      code: `// miModulo.js
export const saludar = (nombre) => \`Hola, \${nombre}\`;

const mensaje = "Bienvenido";
export default mensaje;

// app.js
import mensaje, { saludar } from "./miModulo.js";
console.log(mensaje);
console.log(saludar("Sol"));

// Importar todo
import * as miModulo from "./miModulo.js";
console.log(miModulo.saludar("Dani"));`
    }],
    notes: ["Las exportaciones nombradas se importan entre llaves; la exportación default no.",
        "Tu proyecto ya usa type='module')"
    ]
  },
  {
    id: "dom",
    label: "DOM",
    cards: [{
      description: "Seleccionar, cambiar contenido, clases, crear nodos y eventos.",
      code: `// Selección
const titulo = document.getElementById("titulo");
const uno = document.querySelector(".clase");
const todos = document.querySelectorAll(".clase");

// Contenido
titulo.textContent = "Nuevo título";
titulo.innerHTML = "<b>Negrita</b>"; // Ojo: solo si confías en el contenido

// Atributos
titulo.setAttribute("data-id", "123");
titulo.removeAttribute("id");

// Estilos
titulo.style.color = "red";

// Clases
titulo.classList.add("destacado");
titulo.classList.toggle("activo");

// Crear / insertar
const p = document.createElement("p");
p.textContent = "Nuevo párrafo";
document.body.appendChild(p);

// InsertAdjacentHTML
const cont = document.getElementById("contenedor");
cont.insertAdjacentHTML("beforeend", "<p>Al final</p>");

// Eventos
const boton = document.getElementById("boton");
boton.addEventListener("click", () => console.log("click"));

// Navegación DOM
const el = document.querySelector(".item");
console.log(el.parentNode);
console.log(el.children);
console.log(el.nextElementSibling);`
    }],
    notes: ["Comprueba que un elemento existe antes de usarlo si no está presente en todas las páginas.",
        "Preferible textContent antes que innerHTML para evitar XSS."]
  },
  {
    id: "promesas",
    label: "Promesas",
    cards: [{
      description: "then/catch/finally + all/race.",
      code: `const promesa = new Promise((resolve, reject) => {
  const ok = true;
  if (ok) resolve("✅ OK");
  else reject("❌ Error");
});

promesa
  .then(r => console.log(r))
  .catch(e => console.error(e))
  .finally(() => console.log("Fin"));

// Múltiples
const p1 = Promise.resolve("Primera");
const p2 = Promise.resolve("Segunda");

Promise.all([p1, p2]).then(console.log);   // ["Primera","Segunda"]
Promise.race([p1, p2]).then(console.log);  // "Primera"`
    }],
    notes: ["Una promesa puede estar pendiente, cumplirse o rechazarse."]
  },
  {
    id: "fetch-async",
    label: "Fetch / Async",
    cards: [{
      description: "async/await permite escribir operaciones asíncronas con una estructura clara.",
      code: `// Fetch (then)
fetch("https://jsonplaceholder.typicode.com/posts/1")
  .then(res => {
    if (!res.ok) throw new Error("HTTP Error");
    return res.json();
  })
  .then(data => console.log(data))
  .catch(err => console.error(err));

// Fetch (POST)
fetch("https://jsonplaceholder.typicode.com/posts", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ title: "Nuevo", body: "Texto" }),
})
  .then(res => res.json())
  .then(console.log)
  .catch(console.error);

// Async/Await
async function obtenerPokemon(id) {
  try {
    const res = await fetch(\`https://pokeapi.co/api/v2/pokemon/\${id}\`);
    if (!res.ok) throw new Error(res.status);
    const data = await res.json();
    return data;
  } catch (e) {
    console.error("Error:", e);
  } finally {
    console.log("Fin");
  }
}
`
    }],
    notes: ["GET/POST + manejo de errores con response.ok."
        ,"fetch no falla automáticamente ante respuestas HTTP como 404; comprueba respuesta.ok."]
  },
  {
    id: "date",
    label: "Date",
    cards: [{
      description: "Date permite crear y consultar fechas.",
      code: `const ahora = new Date();
const fecha = new Date(2025, 2, 15, 10, 30, 0);  // mes 0-11
const desdeISO = new Date("2025-03-15T10:30:00");

ahora.getFullYear();
ahora.getMonth();
ahora.getDate();
ahora.getDay();
ahora.getTime();

ahora.setFullYear(2030);
ahora.setMonth(11);
ahora.setDate(25);

ahora.toISOString();
ahora.toLocaleDateString("es-ES");
ahora.toLocaleTimeString("es-ES");

const opts = { year: "numeric", month: "long", day: "numeric" };
ahora.toLocaleDateString("es-ES", opts);`
    }],
    notes: ["getMonth() devuelve valores de 0 a 11: enero es 0 y diciembre es 11."]
  },
  {
    id: "storage",
    label: "Storage",
    cards: [{
      description: "localStorage y sessionStorage guardan datos en el navegador como strings.",
      code: `// localStorage (persistente)
localStorage.setItem("nombre", "Juan");
localStorage.setItem("config", JSON.stringify({ tema: "oscuro" }));

const nombre = localStorage.getItem("nombre");
const config = JSON.parse(localStorage.getItem("config"));

localStorage.removeItem("nombre");
localStorage.clear();

// sessionStorage (pestaña)
sessionStorage.setItem("usuario", "Ana");
sessionStorage.getItem("usuario");
sessionStorage.clear();

// Cookies (simple)
document.cookie = "idioma=es; expires=Fri, 31 Dec 2030 23:59:59 GMT; path=/";

function getCookie(nombre) {
  const valor = \`; \${document.cookie}\`;
  const partes = valor.split(\`; \${nombre}=\`);
  if (partes.length === 2) return partes.pop().split(";").shift();
}
`
    }],
    notes: ["localStorage: fácil, pero no guardes secretos (tokens sensibles) ahí."
        ,"Usa JSON.stringify para guardar objetos y JSON.parse para recuperarlos."]
  },
  {
    id: "objetos-json",
    label: "Objetos / JSON",
    cards: [{
      description: "CRUD de propiedades + métodos de Object + stringify/parse.",
      code: `const persona = {
  nombre: "Dani",
  edad: 30,
  saludar() { return \`Hola, soy \${this.nombre}\`; },
};

persona.edad = 31;
persona.ciudad = "Barcelona";
delete persona.ciudad;

for (const k in persona) console.log(k, persona[k]);

Object.keys(persona);
Object.values(persona);
Object.entries(persona);

const copia = Object.assign({}, persona, { pais: "ES" });

Object.freeze(persona); // bloquea cambios
// persona.edad = 40;    // no cambia

// JSON
const datos = { nombre: "Sol", edad: 26 };
const json = JSON.stringify(datos);
const obj = JSON.parse(json);`
    }],
    notes: ["Los objetos agrupan datos; JSON permite representarlos como texto.",
        "JSON sirve para intercambiar datos; no admite funciones ni valores undefined."]
  },
  {
    id: "extras",
    label: "Extras",
    cards: [{
      description: "Map, Set, URLSearchParams, RegExp, Intl, console y timers.",
      code: `// Map
const mapa = new Map();
mapa.set("nombre", "Juan");
mapa.get("nombre");
mapa.has("nombre");

// Set
const set = new Set([1,2,2,3]);
set.add(4);
set.has(3);
set.delete(2);

// URLSearchParams
const params = new URLSearchParams("?nombre=Juan&edad=30");
params.get("nombre");
params.set("ciudad", "Madrid");
params.toString();

// RegExp
const regex = /\d+/g;
"Mi num 123 y 456".match(regex);

// Intl
new Intl.NumberFormat("es-ES").format(1234567.89);

// console
console.table([{ nombre: "Juan", edad: 30 }]);

// timers
const id = setTimeout(() => console.log("2s"), 2000);
clearTimeout(id);

const intId = setInterval(() => console.log("tick"), 1000);
setTimeout(() => clearInterval(intId), 5000);`
    }],
    notes: ["Para depurar rápido: console.table + console.group."
        ,"?. evita errores al acceder a propiedades que podrían no existir; ?? aplica un valor alternativo."]
  },
  {
                id: "resumen",
                label: "Resumen",
                cards: [{}],
                notes: [
"const por defecto, let si cambia, evita var.",
"Usa ===, funciones pequeñas y arrays inmutables (map/filter/reduce).",
"DOM: querySelector, classList, eventos con addEventListener.",
"Async: async/await + try/catch + response.ok.",
"Persistencia: localStorage (no secretos), sessionStorage (pestaña), cookies (más control)."
                ]
            }
]
    }
};

export default cheatsheetsData;
