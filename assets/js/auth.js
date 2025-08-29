document.addEventListener('DOMContentLoaded', () => {
  // Login form
  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    const emailInput = document.getElementById('loginEmail');
    const passwordInput = document.getElementById('loginPass');
    const messageElement = document.getElementById('loginMsg');

    loginForm.addEventListener('submit', function(event) {
      event.preventDefault();

      const email = emailInput.value.trim();
      const password = passwordInput.value;

      if (!email.includes('@') || password.length < 6) {
        messageElement.textContent = 'Email o password non valide';
        messageElement.style.color = 'red';
      } else {
        localStorage.setItem('user', JSON.stringify({ email }));
        messageElement.textContent = 'Login effettuato';
        messageElement.style.color = 'green';
        setTimeout(() => { window.location.href = 'index.html'; }, 600);
      }
    });
  }

  // Registration form
  const registerForm = document.getElementById('registerForm');
  if (registerForm) {
    const registerEmailInput = document.getElementById('registerEmail');
    const registerPasswordInput = document.getElementById('registerPassword');
    const registerPasswordConfirmInput = document.getElementById('registerPasswordConfirm');
    const registerMessageElement = document.getElementById('registerMessage');

    registerForm.addEventListener('submit', function(event) {
      event.preventDefault();

      const email = registerEmailInput.value.trim();
      const password = registerPasswordInput.value;
      const passwordConfirm = registerPasswordConfirmInput.value;

// Se la mail è errata
      if (!email.includes('@')) {
        registerMessageElement.textContent = 'Hey Snake, please insert a valid email';
        registerMessageElement.className = 'message error';

// Se la mail è < di 6 caratteri
      } else if (password.length < 6) {
        registerMessageElement.textContent = 'Password requires minimum 6 characters';
        registerMessageElement.className = 'message error';

// Se le password sono diverse tra loro
      } else if (password !== passwordConfirm) {
        registerMessageElement.textContent = 'Password must be the same';
        registerMessageElement.className = 'message error';

// Se registrazione è ok
      } else {
        localStorage.setItem('registered', '1');
        registerMessageElement.textContent = 'Your account is created. Now login to start the game';
        registerMessageElement.className = 'message success';
      }
    });
  }
});
