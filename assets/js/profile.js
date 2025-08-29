document.addEventListener('DOMContentLoaded', function() {
  // Elementi del profilo
  const profileMessageElement = document.getElementById('profileMessage');
  const logoutButton = document.getElementById('logoutButton');
  const quoteElement = document.getElementById('quote');
  const reloadQuoteButton = document.getElementById('reloadQuote');
  const bestScoreElement = document.getElementById('bestScore'); // nuovo elemento

  // Utente da localStorage
  const storedUserText = localStorage.getItem('user');
  const user = storedUserText ? JSON.parse(storedUserText) : null;

  // Se non loggato
  if (!user) {
    profileMessageElement.textContent = 'Hey Snake, you are not logged yet';
    profileMessageElement.className = 'message error';
    logoutButton.style.display = 'none';
    setTimeout(function() {
      window.location.href = 'login.html';
    }, 800);
    return;
  }

  // Se loggato
  profileMessageElement.textContent = 'Welcome, ' + user.email;
  profileMessageElement.className = 'message';
  logoutButton.style.display = 'inline-block';

  // Mostra miglior punteggio
  const best = Number(localStorage.getItem('bestScore') || 0);
  if (bestScoreElement) {
    bestScoreElement.textContent = 'Best score: ' + best;
  }

  // Logout
  logoutButton.addEventListener('click', function() {
    localStorage.removeItem('user');
    window.location.href = 'index.html';
  });

  //Citazione da API esterna
  function loadQuote() {
    quoteElement.textContent = 'Loading...';
    quoteElement.className = 'message';

    fetch('https://api.adviceslip.com/advice', { cache: 'no-store' })
      .then(function(response) {
        return response.json();
      })
      .then(function(data) {
        quoteElement.textContent = '“' + data.slip.advice + '”';
        quoteElement.className = 'message success';
      })
      .catch(function() {
        quoteElement.textContent = 'Failed data loading.';
        quoteElement.className = 'message error';
      });
  }

  loadQuote();
  
  reloadQuoteButton.addEventListener('click', function() {
    loadQuote();
  });
});
