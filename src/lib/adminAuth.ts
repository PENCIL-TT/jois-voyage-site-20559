const ADMIN_EMAIL = "admin@gmail.com";
const ADMIN_PASSWORD = "Admin@12345";
const AUTH_KEY = "jois_admin_auth";

export const adminLogin = (email: string, password: string): boolean => {
  if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
    localStorage.setItem(AUTH_KEY, JSON.stringify({ email, loggedInAt: Date.now() }));
    return true;
  }
  return false;
};

export const adminLogout = () => {
  localStorage.removeItem(AUTH_KEY);
};

export const isAdminLoggedIn = (): boolean => {
  const auth = localStorage.getItem(AUTH_KEY);
  if (!auth) return false;
  try {
    const parsed = JSON.parse(auth);
    // Session expires after 24 hours
    if (Date.now() - parsed.loggedInAt > 24 * 60 * 60 * 1000) {
      localStorage.removeItem(AUTH_KEY);
      return false;
    }
    return true;
  } catch {
    return false;
  }
};
