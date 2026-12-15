const DEMO_LOGIN = 'admin@microstuck.ru';
const DEMO_PASSWORD = 'Microstuck2026!';
const STORAGE_KEY = 'microstuck_user';

const form = document.getElementById('login-form');
const loginInput = document.getElementById('login-input');
const passwordInput = document.getElementById('password-input');
const rememberCheckbox = document.getElementById('remember-checkbox');
const loginError = document.getElementById('login-error');
const passwordError = document.getElementById('password-error');
const statusBox = document.getElementById('status-box');
const statusMessage = document.getElementById('status-message');
const supportBtn = document.getElementById('support-btn');
const backBtn = document.getElementById('back-btn');
const socialBtns = document.querySelectorAll('.social-btn');
const authCard = document.querySelector('.auth-card');

function checkForm(login, password) {
  let hasError = false;

  loginError.textContent = '';
  passwordError.textContent = '';

  if (login.trim() === '') {
    loginError.textContent = 'Введите логин или email.';
    hasError = true;
  } else if (login.trim().length < 3) {
    loginError.textContent = 'Логин должен быть не короче 3 символов.';
    hasError = true;
  }

  if (password === '') {
    passwordError.textContent = 'Введите пароль.';
    hasError = true;
  } else if (password.length < 6) {
    passwordError.textContent = 'Пароль должен быть не короче 6 символов.';
    hasError = true;
  }

  return !hasError;
}

function shakeCard() {
  authCard.classList.remove('shake');
  setTimeout(() => {
    authCard.classList.add('shake');
  }, 10);
}

function showMessage(text, isSuccess) {
  statusMessage.textContent = text;
  statusBox.hidden = false;

  if (isSuccess) {
    statusBox.classList.add('success');
    supportBtn.hidden = true;
    backBtn.hidden = false;
  } else {
    statusBox.classList.remove('success');
    supportBtn.hidden = false;
    backBtn.hidden = true;
  }
}

function saveUser(login, remember) {
  const data = JSON.stringify({
    login: login.trim(),
    remember: remember,
  });

  if (remember) {
    localStorage.setItem(STORAGE_KEY, data);
    sessionStorage.removeItem(STORAGE_KEY);
  } else {
    sessionStorage.setItem(STORAGE_KEY, data);
    localStorage.removeItem(STORAGE_KEY);
  }
}

const loadSavedUser = () => {
  const saved = localStorage.getItem(STORAGE_KEY) || sessionStorage.getItem(STORAGE_KEY);
  if (!saved) {
    return;
  }

  const user = JSON.parse(saved);
  if (user.login) {
    loginInput.value = user.login;
  }
  rememberCheckbox.checked = Boolean(user.remember);
};

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const login = loginInput.value;
  const password = passwordInput.value;
  const remember = rememberCheckbox.checked;

  const isValid = checkForm(login, password);
  if (!isValid) {
    shakeCard();
    return;
  }

  saveUser(login, remember);

  if (login.trim().toLowerCase() === DEMO_LOGIN && password === DEMO_PASSWORD) {
    showMessage('Невероятно! Вы первый пользователь, которому удалось войти в Microstuck.', true);
    // TO-DO: Добавить ссылку на страницу с призом
  } else {
    shakeCard();
    showMessage('Ошибка авторизации! Не удаётся войти? Обратитесь в поддержку!', false);
  }
});

loginInput.addEventListener('input', () => {
  loginError.textContent = '';
});

passwordInput.addEventListener('input', () => {
  passwordError.textContent = '';
});

supportBtn.addEventListener('click', () => {
  window.location.href = './support.html';
});

backBtn.addEventListener('click', () => {
  statusBox.hidden = true;
  statusBox.classList.remove('success');
  loginInput.focus();
});

socialBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    const provider = btn.dataset.provider;
    shakeCard();
    showMessage(`Ошибка авторизации через «${provider}»! Обратитесь в поддержку!`, false);
  });
});

loadSavedUser();