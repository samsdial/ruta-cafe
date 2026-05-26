# ☕ Café y Magia: La Ruta del Eje

### _Coffee & Magic: The Axis Route_

> Plataforma web bilingüe de turismo cultural y gastronómico del Eje Cafetero colombiano —
> Patrimonio de la Humanidad UNESCO 2011.

---

## 🌐 Demo en Vivo

| Recurso            | URL                                                                            |
| ------------------ | ------------------------------------------------------------------------------ |
| 🚀 Sitio publicado | [https://samsdial.github.io/ruta-cafe/](https://samsdial.github.io/ruta-cafe/) |
| 📁 Repositorio     | [https://github.com/samsdial/ruta-cafe](https://github.com/samsdial/ruta-cafe) |

---

## 📋 Descripción del Proyecto

**Café y Magia: La Ruta del Eje** es una plataforma web bilingüe (ES/EN) diseñada para
conectar a viajeros del mundo con la riqueza cultural, gastronómica y natural del
Eje Cafetero colombiano. El sitio fue desarrollado como proyecto académico integrador
para el curso de **Programación Web (213025)** de la Universidad Nacional Abierta
y a Distancia — UNAD.

El proyecto recorre el ciclo completo de desarrollo web:
conceptualización cultural → estructura HTML/CSS → accesibilidad WCAG →
elementos dinámicos JavaScript → publicación en GitHub Pages.

---

## ✨ Funcionalidades

- 🌍 **Bilingüe ES / EN** — cambio de idioma en tiempo real sin recargar la página
- ☀️ **Saludo dinámico** — mensaje personalizado según la hora del día
- 🖼️ **Slider automático** — galería de experiencias con navegación manual y `setInterval`
- 📱 **Diseño responsivo** — Mobile First con Flexbox, CSS Grid y Media Queries
- ♿ **Accesibilidad WCAG 2.1 AA** — atributos `alt`, `aria-label`, jerarquía semántica
- 🍔 **Menú desplegable** — con submenú en escritorio y hamburguesa en móvil
- 🎨 **Paleta cultural** — inspirada en la arquitectura colonial del Eje Cafetero

---

## 🗂️ Estructura del Proyecto

```
ruta-cafe/
├── index.html          # Estructura semántica HTML5
├── styles.css          # Estilos, variables CSS, Flexbox, Grid, Media Queries
├── main.js             # Slider, i18n, saludo dinámico, menú desplegable
└── images/
    ├── paisaje-cafetero-colombiano.jpg
    ├── manos-recolectando-cafe.jpg
    ├── cata-origen.jpg
    ├── valle-cocora.jpg
    ├── pueblos-patrimonio.jpg
    ├── gastronomia.jpg
    └── amanecer-cafetero.jpg
```

---

## 🛠️ Tecnologías Utilizadas

| Tecnología         | Uso                                                         |
| ------------------ | ----------------------------------------------------------- |
| HTML5 semántico    | Estructura del contenido (`<section>`, `<footer>`, `<nav>`) |
| CSS3               | Variables, Flexbox, Grid, animaciones, Media Queries        |
| JavaScript vanilla | DOM, eventos, `setInterval`, `localStorage`                 |
| Google Fonts       | Bebas Neue (títulos) + Playfair Display (cuerpo)            |
| Git + GitHub       | Control de versiones y despliegue                           |
| GitHub Pages       | Hosting gratuito del sitio estático                         |

---

## 🚀 Instalación y Uso Local

```bash
# 1. Clonar el repositorio
git clone https://github.com/samsdial/ruta-cafe.git

# 2. Entrar a la carpeta
cd ruta-cafe

# 3. Abrir en el navegador
# Opción A: doble clic en index.html
# Opción B: con Live Server en VS Code
```

> No requiere instalación de dependencias. Es un sitio estático puro (HTML + CSS + JS).

---

## ♿ Accesibilidad

El sitio cumple con los criterios de **WCAG 2.1 nivel AA**:

- `lang="es"` declarado en la etiqueta `<html>`
- Atributo `alt` descriptivo en todas las imágenes
- `aria-label` en iconos y elementos interactivos sin texto visible
- Jerarquía de encabezados H1 → H2 → H3 respetada
- Contraste de colores ≥ 4.5:1 en todos los pares principales
- Navegación por teclado habilitada con `id` de ancla

---

## 📸 Paleta de Colores

| Color              | HEX       | Uso                      |
| ------------------ | --------- | ------------------------ |
| 🔴 Rojo Balcón     | `#D32F2F` | Acentos, CTA, bordes     |
| 🟢 Verde Esmeralda | `#1B5E20` | Fondos de sección        |
| 🟤 Carbón          | `#1A1A1A` | Fondo principal          |
| 🟡 Dorado Café     | `#D4A843` | Estadísticas, highlights |
| 🤎 Café Oscuro     | `#3E2723` | Secciones secundarias    |

---

## 📚 Contexto Académico

| Campo           | Detalle                                           |
| --------------- | ------------------------------------------------- |
| **Universidad** | Universidad Nacional Abierta y a Distancia — UNAD |
| **Curso**       | Programación Web                                  |
| **Código**      | 213025                                            |
| **Grupo**       | 213025A_2201                                      |
| **Estudiante**  | Sergio Andrés Martínez Espitia                    |
| **Fases**       | Fase 1 · Fase 2 · Fase 3 · Fase 4 · Fase 5        |

---

## 📁 Fases del Proyecto

| Fase       | Descripción                             | Documento                        |
| ---------- | --------------------------------------- | -------------------------------- |
| **Fase 1** | Conceptualización cultural y wireframes | `proyecto-fase01.md`             |
| **Fase 2** | Estructura HTML + CSS                   | `proyecto-fase02.md`             |
| **Fase 3** | Accesibilidad WCAG y diseño adaptable   | `proyecto-accesibilidad.md`      |
| **Fase 4** | Elementos dinámicos con JavaScript      | `proyecto-fase04-javascript.md`  |
| **Fase 5** | Publicación en GitHub Pages             | `proyecto-fase05-publicacion.md` |

---

## 👤 Autor

**Sergio Andrés Martínez Espitia**

[![GitHub](https://img.shields.io/badge/GitHub-samsdial-181717?style=flat-square&logo=github)](https://github.com/samsdial)

---

## 📄 Licencia

Este proyecto fue desarrollado con fines académicos para la UNAD.
Todo el contenido cultural hace referencia al **Paisaje Cultural Cafetero**,
declarado **Patrimonio de la Humanidad por la UNESCO en 2011**.

---

<p align="center">
  Hecho con ☕ desde Colombia
  <br>
  <em>"Donde el café nace y las nubes tocan la tierra"</em>
</p>
