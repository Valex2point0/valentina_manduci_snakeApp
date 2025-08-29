# Snake Game -- Final Project

## Tema progetto

È stato implementato il classico gioco **Snake**, in cui il giocatore
controlla un serpente che cresce mangiando cibo, evitando collisioni con
i bordi e con se stesso.

L'accesso al gioco è possibile **solo dopo essersi registrati o
loggati**.

------------------------------------------------------------------------

## Requisiti

-   Connessione internet (per il caricamento delle citazioni tramite
    Fetch API).\
-   Browser moderno con supporto a **JavaScript** e **LocalStorage**.\
-   Visual Studio Code con estensione **Live Server** per eseguire il
    progetto in locale.

------------------------------------------------------------------------

## Funzionalità implementate

### Home (index.html)

-   Sfondo rosa e messaggio di benvenuto.\
-   Due bottoni: **Login** e **Register**.\
-   Accesso al gioco consentito solo dopo autenticazione.\
-   Footer con **Privacy Policy** e © Vale 2025 Snake App.

### Login (login.html)

-   Form di login con validazione base (email con `@` e password di
    almeno 6 caratteri).\
-   In caso di successo, i dati vengono salvati in **localStorage**.

### Registrazione (register.html)

-   Creazione di un nuovo account.\
-   Controlli: email valida, password di almeno 6 caratteri, conferma
    password uguale.\
-   Salvataggio stato di registrazione in **localStorage**.

### Profilo (profile.html)

-   Mostra il messaggio di benvenuto con l'email dell'utente.\
-   Mostra il **miglior punteggio** raggiunto nel gioco (salvato in
    localStorage).\
-   Bottone di **Logout** che rimuove l'utente da localStorage e riporta
    alla home.

### Gioco (snake.html)

-   Implementazione del classico Snake.\
-   Movimento con i tasti freccia.\
-   Ogni cibo aumenta la lunghezza del serpente e incrementa il
    punteggio.\
-   Alla collisione il gioco termina e viene salvato il punteggio
    (ultimo e migliore).\
-   Pulsante **Restart** per ricominciare.\
-   Canvas adattato ai dispositivi mobili (responsive).

### Not Logged (not-logged.html)

-   Pagina che appare se si prova ad accedere al gioco senza login.\
-   Messaggio: "Devi essere loggato per iniziare a giocare".\
-   Redirect automatico alla home.

### Privacy Policy (privacy.html)

-   Pagina con stesso stile della home.\
-   Contiene un titolo e un testo informativo.

------------------------------------------------------------------------

## Gestione sessione utente

La sessione è simulata con **LocalStorage**:\
- Alla registrazione e login, viene salvato l'utente.\
- Se non loggato, l'utente non può accedere al gioco.\
- I punteggi vengono salvati in localStorage (`lastScore` e
`bestScore`).

------------------------------------------------------------------------

## API esterne

-   **Advice Slip API**\
    Usata per mostrare una citazione motivazionale nella pagina
    *Profile*.\
    Ogni volta che si aggiorna, viene mostrata una frase diversa.
# WebDev-FinalProject
