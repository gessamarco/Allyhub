# AllyHub — Tutte le tue IA, un solo programma (Windows)

Programma Windows (Electron) ispirato alle schermate "Muse Ally" condivise da Marco il 2026-12-24:
un unico spazio di lavoro con le chat web ufficiali di **Muse, ChatGPT, Gemini, Claude, Grok,
Copilot, Perplexity, DeepSeek, Mistral e Meta AI**.

## Funzioni v2 (sopra la v1)
- **Centro di comando**: modalita autonomia (Manuale / Assistita / Autonoma con limiti), messaggio unico inserito in tutti i pannelli aperti, invio sempre manuale.
- **Coda lavori**: lavori a passi (apri:<servizio>, prompt:<testo>, cmd:<comando>, attendi:<secondi>) eseguiti in sequenza, con registro a video e pulsante STOP immediato.
- **Ponte PC**: comandi locali solo da lista bianca (dir, echo, ipconfig, systeminfo, tasklist, start, ping, whoami, hostname, ver, date /t, time /t); divieti assoluti in ogni modalita: cancellazioni, formattazioni, spegnimenti, registro, download di codice.

## Funzioni v1
- Elenco servizi: "Apri" mette il servizio nel pannello attivo; "+ Account" apre un **altro
  account dello stesso servizio con sessione separata e persistente** (partizioni Electron
  `persist:<servizio>-<numero>`): login indipendenti, come profili diversi del browser.
- Pannelli affiancati: vista a **1, 2 o 4 pannelli**; il pannello attivo ha il bordo dorato.
- **Libreria prompt**: salva i prompt con nome e testo; un tocco li copia, poi si incollano
  nella chat. Clic destro su un prompt per eliminarlo. Salvati solo sul PC (localStorage).
- Tre temi grafici dal design system di Marco: **Notte** (oro su blu notte), **Luce**, **Crepuscolo**.
- Nessuna credenziale passa dal programma: gli accessi li fa Marco dentro i pannelli,
  le sessioni restano nel profilo Electron sul suo PC.

## Fuori scope (decisione dichiarata)
Niente keep-alive automatico, niente pool di proxy, niente trucchi per aggirare i limiti
degli account: sono pratiche che fanno chiudere gli account. Le quote dei singoli account
restano quelle dei rispettivi servizi e non si sommano.

## Come si prova e si compila (sul PC Windows di Marco)
1. Installare Node.js LTS da nodejs.org.
2. In questa cartella: `npm install`
3. Prova immediata: `npm start`
4. Programma installabile/portable: `npm run dist` → cartella `dist/` con installer NSIS e versione portable.

## Stato
v2.0.0 — sorgente completo e verificato (sintassi JS controllata) (sintassi JS controllata). Non ancora provato su
Windows reale né impacchettato in .exe: la prova su PC e la compilazione sono il passo successivo.
