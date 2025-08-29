# Snake App -- Web Developement Final Project

Ho sviluppato questo progetto per l'esame finale di Web Development.  
L’obiettivo era realizzare un’applicazione web interattiva utilizzando **HTML, CSS e JavaScript**, con particolare attenzione a DOM manipulation, gestione dello stato utente e responsive design.

---

## Requisiti

-   Connessione internet (per il caricamento delle citazioni tramite
    Fetch API).\
-   Browser moderno con supporto a **JavaScript** e **LocalStorage**.
-   Visual Studio Code con estensione **Live Server** per eseguire il
    progetto in locale.

---    

## Panoramica del progetto

Il tema che ho scelto è il **gioco Snake**, accompagnato da un sistema di **login simulato** e da una pagina profilo per l’utente.  

---

## Struttura e pagine

L’applicazione è composta da più pagine, tutte collegate tramite un menu di navigazione:

- **index.html** → home page con introduzione al progetto e pulsanti principali.  
- **login.html** → form di login con validazione e messaggi di errore/successo.  
- **register.html** → form di registrazione con validazione (email, password, conferma).  
- **profile.html** → pagina profilo utente, con visualizzazione del punteggio migliore e frasi recuperate da un’API esterna.  
- **snake.html** → gioco Snake vero e proprio, con gestione dinamica del punteggio.  
- **privacy.html** → pagina informativa.  
- **not-logged.html** → schermata che appare se si accede direttamente al gioco senza aver effettuat la login.

---

## Funzionalità principali

- **Fake login system**: il login e la registrazione sono simulati usando `localStorage`.  
  L’interfaccia cambia in base allo stato (utente loggato/non loggato).  
- **Form validation**: i form controllano che i dati inseriti siano validi e mostrano messaggi di errore o conferma.  
- **DOM manipulation**: i messaggi e lo stato dei pulsanti vengono aggiornati dinamicamente con JavaScript.  
- **Gioco Snake**: implementato in canvas con gestione di punteggio corrente e punteggio massimo salvato localmente, dentro My Profile.
- **Fetch API**: nella pagina profilo viene mostrata una citazione casuale prelevata da un servizio esterno (Advice Slip API).  
- **Responsive design**: grazie a Flexbox e media queries, il layout si adatta a tablet e smartphone.  
- **Feedback visivo**: messaggi di errore, successo e stati diversi per guidare l’utente.  

---

## Linguaggi utilizzati

- **HTML5** con struttura semantica.  
- **CSS3** con Flexbox, media queries e uno schema colori coerente.  
- **JavaScript** per DOM manipulation, validazioni, login simulato, gestione del gioco e Fetch API.  

---

## Extra

- Aggiunte alcune animazioni semplici su pulsanti e interazioni.  
- Accessibilità migliorata grazie all’uso di `aria-live` nei messaggi.  
- Palette di colori coerente e interfaccia pulita per un utilizzo semplice.

---

## Come eseguire

Per provare il progetto è sufficiente:

1. Scaricare la cartella e aprire `index.html` in un browser moderno.  
2. Registrare un utente tramite la pagina **Register**.  
3. Effettuare il login con le stesse credenziali.  
4. Accedere alla pagina **Profile** e al **gioco Snake**.  
