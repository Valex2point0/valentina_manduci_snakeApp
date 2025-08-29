document.addEventListener('DOMContentLoaded', function() {
  // === Inizializzazione e controllo utente ===
  // Controlla se l'utente è loggato. Se non lo è, reindirizza alla pagina di avviso.
  const userText = localStorage.getItem('user');
  if (!userText) {
    window.location.href = 'not-logged.html';
    return;
  }


  
  // === Riferimenti agli elementi del DOM ===
  const canvas = document.getElementById('board');
  const ctx = canvas.getContext('2d');
  const scoreEl = document.getElementById('score');
  const statusEl = document.getElementById('status');
  const restartBtn = document.getElementById('restart');



  // === Variabili di stato del gioco ===
  const cell = 20; // Dimensione di una singola cella della griglia in pixel
  let cells;      // Numero di celle per lato della griglia (calcolato in base alla dimensione del canvas)
  let snake;      // Array di oggetti che rappresenta il corpo del serpente
  let dir;        // Direzione corrente del serpente, rappresentata da un oggetto {x, y}
  let food;       // Oggetto che rappresenta la posizione del cibo
  let score;      // Punteggio corrente del giocatore
  let timerId;    // ID dell'intervallo di tempo per il ciclo di gioco
  let gameOver;   // Flag booleano per indicare se il gioco è terminato

  // Variabili per il controllo della direzione
  let pendingDir = null; // Direzione in attesa, per evitare movimenti a 180 gradi
  const arrowKeys = ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown']; // Tasti direzionali



  // === Funzioni principali del gioco ===

  // Adatta la dimensione del canvas in base alla larghezza della finestra.
  function sizeCanvasForDevice() {
    let width, height;
    if (window.innerWidth <= 420) {
      width = 320;
      height = 320;
    } else if (window.innerWidth <= 700) {
      width = 360;
      height = 360;
    } else {
      width = 400;
      height = 400;
    }
    canvas.width = width;
    canvas.height = height;
    cells = canvas.width / cell;
  }

  // Avvia o riavvia la partita, resettando tutte le variabili di stato.
  function reset() {
    sizeCanvasForDevice();
    // Posiziona il serpente al centro della griglia
    snake = [{ x: Math.floor(cells / 2), y: Math.floor(cells / 2) }];
    dir = { x: 1, y: 0 };
    food = randomFood();
    score = 0;
    gameOver = false;
    scoreEl.textContent = score;
    statusEl.className = 'message';
    statusEl.textContent = 'Score: ' + score;
    pendingDir = null;
    clearInterval(timerId); // Pulisce qualsiasi intervallo precedente
    timerId = setInterval(tick, 140); // Avvia il ciclo di gioco principale
    draw();
  }

  // Genera una nuova posizione casuale per il cibo, assicurandosi che non appaia sul serpente.
  function randomFood() {
    let fx, fy;
    do {
      fx = Math.floor(Math.random() * cells);
      fy = Math.floor(Math.random() * cells);
    } while (snake.some(s => s.x === fx && s.y === fy));
    return { x: fx, y: fy };
  }

  // Funzione principale del ciclo di gioco. Viene eseguita a ogni "tick".
  function tick() {
    if (gameOver) return;

    // Aggiorna la direzione solo una volta per tick, se c'è un comando in sospeso.
    if (pendingDir) {
      // Previene il cambio a 180 gradi.
      if (pendingDir.x !== -dir.x || pendingDir.y !== -dir.y) {
        dir = pendingDir;
      }
      pendingDir = null; // Resetta la direzione in sospeso
    }

    const head = { x: snake[0].x + dir.x, y: snake[0].y + dir.y };

    // Controllo collisione con i bordi del canvas e con il corpo del serpente.
    if (head.x < 0 || head.y < 0 || head.x >= cells || head.y >= cells ||
      snake.some(s => s.x === head.x && s.y === head.y)) {
      endGame();
      return;
    }

    // Movimento del serpente: aggiungo la nuova testa.
    const ate = head.x === food.x && head.y === food.y;
    snake.unshift(head);

    // Gestione cibo e punteggio.
    if (ate) {
      score += 1;
      scoreEl.textContent = score;
      statusEl.textContent = 'Score: ' + score;
      food = randomFood();
    } else {
      snake.pop(); // Rimuove la coda se non ha mangiato
    }

    draw();
  }

  // Disegna il serpente e il cibo sul canvas.
  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Disegna il cibo
    ctx.fillStyle = 'rgb(180, 90, 130)';
    ctx.fillRect(food.x * cell, food.y * cell, cell, cell);

    // Disegna il serpente
    ctx.fillStyle = 'rgb(60, 20, 60)';
    snake.forEach(p => {
      ctx.fillRect(p.x * cell, p.y * cell, cell, cell);
    });
  }

  // Termina la partita e salva i punteggi su localStorage.
  function endGame() {
    clearInterval(timerId);
    gameOver = true;

    localStorage.setItem('lastScore', String(score));
    const best = Number(localStorage.getItem('bestScore') || 0);
    if (score > best) {
      localStorage.setItem('bestScore', String(score));
    }

    statusEl.className = 'message error';
    statusEl.textContent = 'Game Over — Score: ' + score;
  }



  // === Gestione degli eventi di input ===

  // Controlli da tastiera.
  window.addEventListener('keydown', function(event) {
    const k = event.key;
    if (arrowKeys.includes(k)) {
      event.preventDefault();
      // Imposta la direzione in sospeso.
      if (k === 'ArrowLeft') pendingDir = { x: -1, y: 0 };
      if (k === 'ArrowRight') pendingDir = { x: 1, y: 0 };
      if (k === 'ArrowUp') pendingDir = { x: 0, y: -1 };
      if (k === 'ArrowDown') pendingDir = { x: 0, y: 1 };
    }
  });

  // Controllo touch/click sul canvas per i dispositivi mobili.
  canvas.addEventListener('click', function(event) {
    if (gameOver) return;

    const rect = canvas.getBoundingClientRect();
    const clickX = event.clientX - rect.left;
    const clickY = event.clientY - rect.top;

    const head = snake[0];
    const headX = head.x * cell + cell / 2;
    const headY = head.y * cell + cell / 2;

    const dx = clickX - headX;
    const dy = clickY - headY;

    // Determina la direzione in base alla posizione del click rispetto alla testa
    if (Math.abs(dx) > Math.abs(dy)) {
      // prevale orizzontale
      if (dx < 0) pendingDir = { x: -1, y: 0 }; // sinistra
      if (dx > 0) pendingDir = { x: 1, y: 0 }; // destra
    } else {
      // prevale verticale
      if (dy < 0) pendingDir = { x: 0, y: -1 }; // su
      if (dy > 0) pendingDir = { x: 0, y: 1 }; // giù
    }
  });

  

  // === Avvio e gestione eventi generali ===

  // Gestione del pulsante di riavvio.
  if (restartBtn) {
    restartBtn.addEventListener('click', reset);
  }

  // Al ridimensionamento della finestra, riavvia il gioco per adattare la griglia.
  window.addEventListener('resize', reset);

  // Inizia il gioco al caricamento della pagina.
  reset();
});
