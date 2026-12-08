# Blog personal de Ricardo Barreno

Sitio personal y blog de [Ricardo Barreno](https://ricardobarreno.me), arquitecto de soluciones basado en Lima, Perú. El blog comparte ideas y conocimientos sobre arquitectura empresarial, arquitectura de soluciones, tecnología y estrategia de negocio.

Incluye una presentación profesional, experiencia laboral, formación, certificaciones, habilidades y artículos sobre temas como **TOGAF**, **BIAN**, **ACCORD**, arquitectura basada en capacidades y soluciones en Azure.

## Sitio

- Sitio web: https://ricardobarreno.me
- LinkedIn: https://www.linkedin.com/in/ricardobarreno/
- GitHub: https://github.com/ricardobarreno

## Contenido

El sitio está organizado en:

- **Inicio:** presentación y enlaces profesionales.
- **Acerca de mí:** trayectoria, formación, habilidades y certificaciones.
- **Blog:** artículos técnicos y de arquitectura empresarial.
- **RSS:** feed disponible en `/rss.xml`.

## Tecnologías

- [Astro](https://astro.build/)
- TypeScript
- Markdown
- CSS
- GitHub Pages y GitHub Actions

## Desarrollo local

Requisitos: Node.js 22.12 o superior.

```sh
npm install
npm run dev
```

El servidor local utiliza la dirección indicada por Astro, normalmente `http://localhost:4321`.

## Comandos

| Comando | Acción |
| :--- | :--- |
| `npm run dev` | Inicia el servidor de desarrollo |
| `npm run build` | Genera el sitio de producción en `dist/` |
| `npm run preview` | Previsualiza la versión de producción |
| `npm run check` | Ejecuta la comprobación de tipos y contenido |

## Estructura

```text
src/
├── components/   # Componentes de interfaz
├── content/
│   └── blog/     # Artículos en Markdown
├── data/
│   ├── resume.ts # Experiencia, formación y habilidades
│   └── site.ts   # Identidad y enlaces del sitio
├── pages/        # Inicio, perfil, blog y RSS
└── styles/       # Estilos globales
public/
└── assets/       # Imágenes y documentos públicos
```
