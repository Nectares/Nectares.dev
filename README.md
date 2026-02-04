# Nectares Website

Sito web statico per Nectares, uno studio software che costruisce prodotti digitali con cura artigianale.

🌐 **Live**: [nectares.dev](https://nectares.dev)

## Stack

- **[Astro](https://astro.build)** - Static site generator
- **[TailwindCSS](https://tailwindcss.com)** - Styling
- **GitHub Pages** - Hosting

## Sviluppo Locale

```bash
# Installa le dipendenze
npm install

# Avvia il server di sviluppo
npm run dev

# Build per produzione
npm run build

# Preview della build
npm run preview
```

## Struttura

```
src/
├── components/
│   ├── Hero.astro
│   ├── ChiSiamo.astro
│   ├── Portfolio.astro
│   ├── ModoLavorare.astro
│   └── Contatto.astro
├── layouts/
│   └── Layout.astro
├── pages/
│   └── index.astro
└── styles/
    └── global.css
```

## Deploy

Il sito viene deployato automaticamente su GitHub Pages ad ogni push sul branch `main` tramite GitHub Actions.

## Design System

| Proprietà | Valore |
|-----------|--------|
| Background | `#FFFFFF` |
| Testo primario | `#111111` |
| Testo secondario | `#444444` |
| Accent | `#22a699` |
| Font | Inter |
| Border Radius | 12px |

---

© Nectares
