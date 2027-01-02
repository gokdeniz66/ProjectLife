# LIFE: YOUR STORY

Een filmische levenssimulator in de browser. Je kiest alleen een naam, daarna leef je een heel leven: jaar na jaar, keuze na keuze. Nederlands en Engels, mobiel en desktop, ook offline.

Alles draait in de browser. Er is geen server, geen account en geen tracking. Levens staan in IndexedDB op het apparaat van de speler, en zijn via Instellingen te exporteren en te importeren.

Er zijn twee lengtes. Een volledig leven gaat jaar voor jaar. Een kort leven springt van groot moment naar groot moment en duurt ongeveer 5 tot 10 minuten.

## Starten

Nodig: Node.js 22.12 of nieuwer.

```bash
npm install
npm run dev        # ontwikkelen, met live herladen
npm run build      # typecontrole en productiebuild in dist/
npm run preview    # de productiebuild bekijken (nodig om offline te testen)
npm test           # alle tests
npm run typecheck  # alleen typecontrole
```

`dist/` is een statische website met relatieve paden. Hij werkt dus ook in een submap, zolang hij via http(s) geopend wordt en niet rechtstreeks als bestand.

## Opbouw

| Map | Wat |
| --- | --- |
| `src/engine` | De spelregels: pure TypeScript zonder React of tekst. Alle toeval komt uit een seed in de save. |
| `src/content` | Gebeurtenissen, beroepen, bezittingen en prestaties als data, zonder tekst |
| `src/i18n` | Alle teksten per taal, en het invullen van namen, geld en datums |
| `src/persistence` | IndexedDB, migraties van oude saves, export en import |
| `src/state` | Stores voor app, spel en voorkeuren |
| `src/audio` | Muziek en effecten, live gespeeld met Web Audio (geen geluidsbestanden) |
| `src/scenes` | De 3D-nachtstad en de getekende decors |
| `src/game`, `src/screens`, `src/ui` | Het spelscherm, de andere schermen en losse bouwstenen |
| `tests` | Gesimuleerde levens, tekstcontrole en opslagtests |

## Uitbreiden

**Gebeurtenis.** Voeg hem toe in `src/content/events/` en geef hem een tekst in `src/i18n/locales/nl/events/` en `en/events/`, onder dezelfde id. `npm test` meldt ontbrekende teksten en niet ingevulde namen.

**Kort leven.** `leap` in `src/engine/life.ts` bepaalt hoeveel jaar een sprong duurt, `PASSING` in `src/engine/director.ts` wat er onderweg vanzelf gebeurt, en `src/content/events/crossroads.ts` bevat de grote keuzes die alleen daar voorkomen.

**Onderwereld.** Klusjes, grote klussen, vaste inkomsten en moordopdrachten staan als getallen in `src/content/assets.ts`. De regels van de huurmoordenaar staan in `src/engine/hitman.ts`, zijn verhaal in `src/content/events/hitman.ts`. Het traphuis, de vlucht en gezocht zijn staan in `src/engine/trap.ts` en `src/content/events/trap.ts`. Steden komen uit `CITIES` in `src/engine/names.ts`. `serveTime` in `src/engine/life.ts` spoelt door tot je vrijkomt. De haven, geldezels, omgekochte contacten, gekraakte telefoons, de kroongetuige, aanslagen, vergismoord, ripdeals, pluk-ze en de zwaarbewaakte gevangenis staan in `src/engine/underworld.ts` en `src/content/events/underworld.ts`; per twee jaar gebeurt er hooguit één zo'n voorval.

**Taal.** Kopieer `src/i18n/locales/en`, vertaal de bestanden en voeg de taal toe aan `LANGS` in `src/i18n/index.ts`.

**Muziek.** In `src/audio/tracks.ts` heeft elke stemming een track. Een track mag een partituur zijn of een geluidsbestand dat je in `public/` zet. Op het criminele pad spelen de rapbeats uit `BEATS` in hetzelfde bestand (straat, trap, drill en baas); `musicFor` in `src/game/look.ts` kiest welke.

**Vermomming.** `gearFor` in `src/game/look.ts` bepaalt bij welke klussen de speler een bivakmuts of een petje met zonnebril draagt. `disguised` in `src/scenes/kit.ts` tekent dat.

**Actiescènes.** `src/game/shots.ts` koppelt een uitkomst aan een kort filmpje (huurmoord, schietpartij, traphuis binnenvallen). `src/scenes/shots.ts` tekent ze en bepaalt wanneer welk geluid valt. Een inval is op meer manieren gefilmd (`TAKES`): als filmscène, bodycam, warmtebeeld vanuit de lucht, door het dak, bewakingscamera's of van opzij. Binnen één leven komt steeds een andere. Ze staan in `src/scenes/raid.ts`; voor een nieuwe voeg je daar een tekenaar toe en zet je de naam in `TAKES`. Geen bloed of wonden; houd het op hooguit drie flitsen per seconde.

**Saves.** Verandert de vorm van `GameState`, verhoog dan de versie en voeg een stap toe in `src/persistence/migrate.ts`, zodat oude levens blijven werken.

**App-iconen.** `node scripts/icons.mjs` tekent ze opnieuw.
