export const DEMO_LOGIN = 'admin@microstuck.ru';
export const DEMO_PASSWORD = 'Microstuck2026!';
export const STORAGE_KEY = 'microstuck_user';

export interface SavedUser {
  login: string;
  remember: boolean;
}

export interface ValidationResult {
  isValid: boolean;
  loginError: string;
  passwordError: string;
}

export function validateCredentials(login: string, password: string): ValidationResult {
  const trimmedLogin = login.trim();
  let loginError = '';
  let passwordError = '';

  if (trimmedLogin === '') {
    loginError = 'Введите логин или email.';
  } else if (trimmedLogin.length < 3) {
    loginError = 'Логин должен быть не короче 3 символов.';
  }

  if (password === '') {
    passwordError = 'Введите пароль.';
  } else if (password.length < 6) {
    passwordError = 'Пароль должен быть не короче 6 символов.';
  }

  return {
    isValid: loginError === '' && passwordError === '',
    loginError,
    passwordError,
  };
}

export function isDemoAccount(login: string, password: string): boolean {
  return login.trim().toLowerCase() === DEMO_LOGIN && password === DEMO_PASSWORD;
}

export function saveUserSession(
  storage: Pick<Storage, 'setItem' | 'removeItem'>,
  secondaryStorage: Pick<Storage, 'removeItem'>,
  user: SavedUser
): void {
  const payload = JSON.stringify({
    login: user.login.trim(),
    remember: user.remember,
  });

  storage.setItem(STORAGE_KEY, payload);
  secondaryStorage.removeItem(STORAGE_KEY);
}

export function loadUserSession(
  local: Pick<Storage, 'getItem'>,
  session: Pick<Storage, 'getItem'>
): SavedUser | null {
  const raw = local.getItem(STORAGE_KEY) || session.getItem(STORAGE_KEY);
  if (!raw) {
    return null;
  }

  try {
    const parsed = JSON.parse(raw) as Partial<SavedUser>;
    if (typeof parsed.login !== 'string') {
      return null;
    }
    return {
      login: parsed.login,
      remember: Boolean(parsed.remember),
    };
  } catch {
    return null;
  }
}