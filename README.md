# Ecuaventura Expeditions

Sitio web de Ecuaventura Expeditions, una agencia de viajes especializada en expediciones auténticas por Ecuador.

## Desarrollo local

```bash
npm install
npm run dev
```

## Producción

```bash
npm run build
npm run preview
```

El archivo `render.yaml` contiene la configuración para desplegar como sitio estático en Render.

## Estadísticas (Google Analytics 4)

Crea una propiedad en Google Analytics, copia el ID de medición (`G-XXXXXXXXXX`) y añádelo en Render como variable de entorno `VITE_GA_ID` (Environment → Add Environment Variable). Después vuelve a desplegar. Sin esa variable no se carga ningún script de seguimiento.

Eventos que se registran: `page_view`, `whatsapp_click`, `email_click`, `generate_lead` (formulario enviado), `faq_open` y `language_change`.

## Páginas de destino

Cada destino tiene su página en `/destinos/<slug>` (por ejemplo `/destinos/peru`). Los textos están en `src/data/destinations.ts` y el resto de textos de la web, en español e inglés, en `src/i18n.ts`.
