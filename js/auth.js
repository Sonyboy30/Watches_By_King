// Customer auth using localStorage. Demo-grade: passwords are SHA-256 hashed
// but the data is in the browser — not a real security boundary.

async function signUp({ name, email, password }) {
  email = email.trim().toLowerCase();
  if (!name || !email || !password) throw new Error('All fields required.');
  if (password.length < 6) throw new Error('Password must be at least 6 characters.');
  const users = Storage.get('users', {});
  if (users[email]) throw new Error('An account with that email already exists.');
  users[email] = { name, email, hash: await sha256(password), created: Date.now() };
  Storage.set('users', users);
  Storage.set('session', { email });
  return users[email];
}

async function signIn({ email, password }) {
  email = email.trim().toLowerCase();
  const users = Storage.get('users', {});
  const u = users[email];
  if (!u) throw new Error('No account found for that email.');
  if (u.hash !== await sha256(password)) throw new Error('Incorrect password.');
  Storage.set('session', { email });
  return u;
}

function signOut() { Storage.remove('session'); }

function currentUser() {
  const s = Storage.get('session', null);
  if (!s) return null;
  const users = Storage.get('users', {});
  return users[s.email] || null;
}

function requireUser() {
  const u = currentUser();
  if (!u) { window.location.href = 'account.html'; return null; }
  return u;
}

// Render Sign In / Account links in the nav based on session
function renderNavAuth() {
  const slot = document.querySelector('[data-nav-auth]');
  if (!slot) return;
  const u = currentUser();
  if (u) {
    slot.innerHTML = `
      <a href="account.html">My Account</a>
      <a href="#" id="signOutLink">Sign Out</a>
    `;
    document.getElementById('signOutLink').onclick = (e) => {
      e.preventDefault(); signOut(); window.location.reload();
    };
  } else {
    slot.innerHTML = `
      <a href="account.html">Sign In</a>
      <a href="account.html#signup">Create Account</a>
    `;
  }
}

document.addEventListener('DOMContentLoaded', renderNavAuth);
