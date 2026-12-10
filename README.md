# Il Falco Futsal Rovigo

Sito web ufficiale de **Il Falco Futsal Rovigo**, squadra amatoriale di calcio a 5 (futsal) UISP di Rovigo.

🌐 **Sito live:** [falcofutsalrovigo.vercel.app](https://falcofutsalrovigo.vercel.app/)  
📸 **Instagram:** [@falcofutsalrovigo](https://www.instagram.com/falcofutsalrovigo/)

## Funzionalità del sito

- Prossima partita, ultimi risultati e striscia della stagione in apertura
- Calendario della stagione in corso e archivio 2025/26 (**Campionato Gold** e **Coppa UISP**)
- Foto della squadra, bacheca trofei e sponsor
- Indirizzo della palestra di gioco (San Martino di Venezze, RO) e link a Instagram

## Dove aggiornare i contenuti

- **Partite e risultati:** `src/data/season.ts` (per un risultato: `status: "played"` e `score` casa–ospiti)
- **Contenuti nascosti** (carosello con video, feed Instagram, mappa, classifica 2025/26): interruttori in `src/config/sections.ts`

## Stack tecnologico

- **Vite** + **React 18** + **TypeScript**
- **Tailwind CSS** + **shadcn/ui**
- **Vitest** + **ESLint**

## Sviluppo locale

Requisiti: **Node.js `>= 18.16.0`** e **npm**.

```sh
git clone https://github.com/<tuo-utente>/falco-futsal-rovigo.git
cd falco-futsal-rovigo
npm install
npm run dev
```

Il server di sviluppo sarà disponibile su `http://localhost:8080`.
