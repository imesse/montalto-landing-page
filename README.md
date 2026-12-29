# Avioclub Montalto – landing page

Sito a pagina singola in [Next.js](https://nextjs.org), completamente statico: nessun database, nessun cookie, nessuna variabile d'ambiente.

## Sviluppo

```bash
npm install
npm run dev
```

Il sito è su http://localhost:3000.

## Dove modificare le cose

| Cosa | Dove |
| --- | --- |
| Contatti, indirizzo, dati della pista | `lib/site.ts` |
| Testi e foto delle sezioni | `components/*.tsx` |
| Foto | `assets/images/` |
| Colori e caratteri | `app/globals.css`, `app/layout.tsx` |
| Titolo e descrizione per Google | `app/layout.tsx` |
| Anteprima per WhatsApp e social | `app/opengraph-image.jpg` |

L'hero usa due file legati tra loro: `hero-valle.jpg` (la foto con il cielo esteso verso l'alto) e
`hero-cresta-mask.webp` (la sagoma delle montagne, che fa passare la cresta davanti al titolo).
Se cambi la foto va rifatta anche la maschera.

## Pubblicazione su Vercel

1. Carica il repository su GitHub.
2. Su [vercel.com/new](https://vercel.com/new) importa il repository. Next.js viene riconosciuto da solo: non c'è nulla da configurare.
3. In **Settings → Domains** aggiungi `avioclubmontalto.it` e `www.avioclubmontalto.it`.
4. Dal pannello del dominio imposta i record DNS indicati da Vercel al posto di quelli di Carrd.
5. Disdici Carrd solo quando il dominio mostra il nuovo sito.
