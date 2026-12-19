import {
  isDemoAccount,
  loadUserSession,
  saveUserSession,
  validateCredentials,
} from './auth-storage';
import './styles.css';

const form = document.getElementById('login-form') as HTMLFormElement | null;
const loginInput = document.getElementById('login-input') as HTMLInputElement | null;
const passwordInput = document.getElementById('password-input') as HTMLInputElement | null;
const rememberCheckbox = document.getElementById('remember-checkbox') as HTMLInputElement | null;
const loginError = document.getElementById('login-error');
const passwordError = document.getElementById('password-error');
const statusBox = document.getElementById('status-box');
const statusMessage = document.getElementById('status-message');
const supportBtn = document.getElementById('support-btn');
const backBtn = document.getElementById('back-btn');
const socialBtns = document.querySelectorAll<HTMLButtonElement>('.social-btn');
const authCard = document.querySelector('.auth-card');

function shakeCard(): void {
  if (!authCard) {
    return;
  }
  authCard.classList.remove('shake');
  window.setTimeout(() => {
    authCard.classList.add('shake');
  }, 10);
}

function showMessage(text: string, isSuccess: boolean): void {
  if (!statusBox || !statusMessage) {
    return;
  }
  statusMessage.textContent = text;
  statusBox.hidden = false;

  if (isSuccess) {
    statusBox.classList.add('success');
    if (supportBtn) supportBtn.hidden = true;
    if (backBtn) backBtn.hidden = false;
  } else {
    statusBox.classList.remove('success');
    if (supportBtn) supportBtn.hidden = false;
    if (backBtn) backBtn.hidden = true;
  }
}

function init(): void {
  const saved = loadUserSession(window.localStorage, window.sessionStorage);
  if (saved && loginInput && rememberCheckbox) {
    loginInput.value = saved.login;
    rememberCheckbox.checked = saved.remember;
  }

  form?.addEventListener('submit', (event) => {
    event.preventDefault();

    const login = loginInput?.value ?? '';
    const password = passwordInput?.value ?? '';
    const remember = rememberCheckbox?.checked ?? false;

    const validation = validateCredentials(login, password);
    if (loginError) loginError.textContent = validation.loginError;
    if (passwordError) passwordError.textContent = validation.passwordError;

    if (!validation.isValid) {
      shakeCard();
      return;
    }

    if (remember) {
      saveUserSession(window.localStorage, window.sessionStorage, { login, remember });
    } else {
      saveUserSession(window.sessionStorage, window.localStorage, { login, remember });
    }

    if (isDemoAccount(login, password)) {
      window.location.href = './easter-egg.html';
      return;
    }

    shakeCard();
    showMessage('Ошибка авторизации! Не удаётся войти? Обратитесь в поддержку!', false);
  });

  loginInput?.addEventListener('input', () => {
    if (loginError) loginError.textContent = '';
  });

  passwordInput?.addEventListener('input', () => {
    if (passwordError) passwordError.textContent = '';
  });

  supportBtn?.addEventListener('click', () => {
    window.location.href = './support.html';
  });

  backBtn?.addEventListener('click', () => {
    if (statusBox) {
      statusBox.hidden = true;
      statusBox.classList.remove('success');
    }
    loginInput?.focus();
  });

  socialBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const provider = btn.dataset.provider ?? 'внешний сервис';
      shakeCard();
      showMessage(`Ошибка авторизации через «${provider}»! Обратитесь в поддержку!`, false);
    });
  });
}

init();