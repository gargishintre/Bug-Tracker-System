// src/lib/localAuth.js
const USERS_KEY = 'bt_users';
const CURRENT_KEY = 'bt_current_user';

const roles = new Set(['developer', 'tester', 'admin']);

function readUsers() {
  try { return JSON.parse(localStorage.getItem(USERS_KEY) || '[]'); }
  catch { return []; }
}

function writeUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function saveCurrentUser(user) {
  localStorage.setItem(CURRENT_KEY, JSON.stringify(user));
}

export function getCurrentUser() {
  try { return JSON.parse(localStorage.getItem(CURRENT_KEY) || 'null'); }
  catch { return null; }
}

export function logout() {
  localStorage.removeItem(CURRENT_KEY);
}

/** NOT secure hashing; demo-only. For real apps use server-side bcrypt/argon2. */
async function hashPassword(pwd) {
  const enc = new TextEncoder().encode(pwd);
  const buf = await crypto.subtle.digest('SHA-256', enc);
  return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
}

function normalizeEmail(e) {
  return String(e || '').trim().toLowerCase();
}

export async function signup({ name, email, password, role }) {
  if (!name || !email || !password || !role) throw new Error('MISSING_FIELDS');
  if (!roles.has(role)) throw new Error('INVALID_ROLE');

  const users = readUsers();
  const emailNorm = normalizeEmail(email);
  if (users.some(u => u.email === emailNorm)) throw new Error('EMAIL_EXISTS');

  const user = {
    id: (crypto.randomUUID ? crypto.randomUUID() : String(Date.now())),
    name: name.trim(),
    email: emailNorm,
    role,
    passwordHash: await hashPassword(password),
    createdAt: new Date().toISOString(),
  };

  users.push(user);
  writeUsers(users);

  const safe = { id: user.id, name: user.name, email: user.email, role: user.role };
  saveCurrentUser(safe);
  return safe;
}

export async function login({ email, password, role }) {
  if (!email || !password || !role) throw new Error('MISSING_FIELDS');

  const users = readUsers();
  const emailNorm = normalizeEmail(email);
  const user = users.find(u => u.email === emailNorm);
  if (!user) throw new Error('INVALID_CREDENTIALS');

  if (user.role !== role) throw new Error('ROLE_MISMATCH');

  const hash = await hashPassword(password);
  if (hash !== user.passwordHash) throw new Error('INVALID_CREDENTIALS');

  const safe = { id: user.id, name: user.name, email: user.email, role: user.role };
  saveCurrentUser(safe);
  return safe;
}

export function updateProfile(partial) {
  const current = getCurrentUser();
  if (!current) throw new Error('NOT_AUTH');

  const users = readUsers();
  const idx = users.findIndex(u => u.id === current.id);
  if (idx >= 0) {
    users[idx] = { ...users[idx], ...partial };
    writeUsers(users);
  }
  const updated = { ...current, ...partial };
  localStorage.setItem('bt_current_user', JSON.stringify(updated));
  return updated;
}