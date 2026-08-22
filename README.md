# Nectares Website

Sito ufficiale di **Nectares Devlabs**, studio software indipendente: quattro
prodotti (Spunto, Beatter, Nicosia in Vetrina, Sentinel), il laboratorio delle
cose non ancora pubblicate, il metodo e i contatti.

🌐 **Live**: [nectares.dev](https://nectares.dev)

## Stack

- **[Astro](https://astro.build)** — static site generator (una sola pagina, zero JS di framework)
- **CSS custom** — design system in `src/styles/global.css`, più stili scoped per componente
- **[TailwindCSS](https://tailwindcss.com)** — importato per il reset/preflight, le utility restano disponibili
- **GitHub Pages** — hosting, via GitHub Actions

## Sviluppo locale

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # build statica in dist/
npm run preview    # anteprima della build
```

## Struttura

```
src/
├── data/
│   └── site.ts             # UNICA fonte di verità: prodotti, laboratorio,
│                           #   metodo, principi, stack, dati dello studio
├── components/
│   ├── Logo.astro          # marchio: cella esagonale con la N in negativo
│   ├── Header.astro        # nav sticky, sezione attiva, menu mobile
│   ├── Hero.astro          # claim + favo dei prodotti + striscia di stato
│   ├── ProjectIcon.astro   # glifi dei quattro prodotti
│   ├── Prodotti.astro      # catalogo, una scheda per prodotto
│   ├── Laboratorio.astro   # cose non ancora pubblicate
│   ├── Metodo.astro        # i quattro passi + i principi
│   ├── Stack.astro         # con cosa lavoriamo
│   ├── Studio.astro        # chi siamo, scheda dati
│   ├── Contatto.astro      # CTA e cosa succede dopo
│   └── Footer.astro
├── layouts/
│   └── Layout.astro        # head, SEO, JSON-LD, script globali
├── pages/
│   └── index.astro
└── styles/
    └── global.css          # token, tipografia, atomi, animazioni
public/
├── favicon.svg / .ico      # generati dal marchio
├── apple-touch-icon.png
├── icon-512.png
├── og-image.png            # 1200×630
├── robots.txt
└── sitemap.xml
```

### Aggiornare i contenuti

Tutto il testo del sito vive in [`src/data/site.ts`](src/data/site.ts). Per
cambiare lo stato di un prodotto basta modificare `statusTone` (`live`, `soon`,
`rollout`, `lab`) e `statusLabel`: pill, colori e striscia dell'hero si adeguano
da soli.

## Deploy

Push su `main` → GitHub Actions builda e pubblica su GitHub Pages
([`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)).

## Design System

Tema scuro unico, pensato per far risaltare l'accento del brand e i colori dei
singoli prodotti.

| Ruolo | Token | Valore |
|---|---|---|
| Fondo | `--ink-900` | `#05090a` |
| Testo primario | `--text-1` | `#edf5f3` |
| Testo secondario | `--text-2` | `#a3b5b2` |
| Testo terziario | `--text-3` | `#7f938f` |
| Brand | `--brand` | `#22a699` |
| Brand su scuro | `--brand-bright` | `#3ad9bf` |
| Nettare (secondario) | `--nectar` | `#f0b429` |
| Bordi | `--line` | `rgba(255,255,255,.09)` |

Accenti per prodotto (in `site.ts`): Spunto `#E9965B`, Beatter `#FF8A1F`,
Nicosia in Vetrina `#F2545B`, Sentinel `#6C8DEA` — ripresi dai temi delle
rispettive app.

| Tipografia | Uso |
|---|---|
| **Inter** | testo e titoli |
| **Instrument Serif** *(corsivo)* | parola-accento nei titoli, tagline |
| **JetBrains Mono** | etichette, stato, chip tecniche |

Accessibilità: skip link, focus visibili, `prefers-reduced-motion`, contrasti
verificati sul fondo scuro.

---

© Nectares Devlabs
