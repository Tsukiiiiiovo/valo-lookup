/**
 * valorant-lookup API
 *
 * Cloudflare Worker + D1 backend for community lineup submissions.
 *
 * Security model
 * - Email + password accounts; passwords are PBKDF2-SHA256 with a random salt.
 * - One account per client IP, enforced with a unique index on users.created_ip.
 * - Sessions are random bearer tokens; only their SHA-256 hash is stored.
 * - Submissions are pending until an admin approves them with ADMIN_TOKEN.
 * - No cookies, so CORS stays `*` and the plugin can run from any DSH port.
 */

const TOKEN_TTL_MS = 30 * 24 * 60 * 60 * 1000;
// Cloudflare Workers' WebCrypto rejects PBKDF2 iteration counts above 100000.
const PBKDF2_ITERATIONS = 100000;
const MAX_PENDING_PER_USER = 5;

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
  'Access-Control-Allow-Headers': 'content-type,authorization,x-admin-token',
  'Access-Control-Max-Age': '86400',
};

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...CORS },
  });
}

function fail(message, status = 400) {
  return json({ error: message }, status);
}

function text(value, max) {
  return String(value == null ? '' : value).replace(/\s+/g, ' ').trim().slice(0, max);
}

function hex(buffer) {
  return [...new Uint8Array(buffer)].map((byte) => byte.toString(16).padStart(2, '0')).join('');
}

function base64(bytes) {
  let binary = '';
  const view = new Uint8Array(bytes);
  for (let index = 0; index < view.length; index += 1) binary += String.fromCharCode(view[index]);
  return btoa(binary);
}

function unbase64(value) {
  const binary = atob(value);
  const out = new Uint8Array(binary.length);
  for (let index = 0; index < binary.length; index += 1) out[index] = binary.charCodeAt(index);
  return out;
}

function equalConstantTime(left, right) {
  const a = String(left);
  const b = String(right);
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let index = 0; index < a.length; index += 1) diff |= a.charCodeAt(index) ^ b.charCodeAt(index);
  return diff === 0;
}

async function sha256(value) {
  return hex(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(String(value))));
}

async function derive(password, salt, iterations) {
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveBits']);
  return crypto.subtle.deriveBits({ name: 'PBKDF2', salt, iterations, hash: 'SHA-256' }, key, 256);
}

async function hashPassword(password) {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const bits = await derive(password, salt, PBKDF2_ITERATIONS);
  return `pbkdf2$${PBKDF2_ITERATIONS}$${base64(salt)}$${base64(bits)}`;
}

async function verifyPassword(password, stored) {
  const parts = String(stored || '').split('$');
  if (parts.length !== 4 || parts[0] !== 'pbkdf2') return false;
  const iterations = Number(parts[1]) || PBKDF2_ITERATIONS;
  const salt = unbase64(parts[2]);
  const expected = unbase64(parts[3]);
  const actual = new Uint8Array(await derive(password, salt, iterations));
  if (actual.length !== expected.length) return false;
  let diff = 0;
  for (let index = 0; index < actual.length; index += 1) diff |= actual[index] ^ expected[index];
  return diff === 0;
}

function httpUrl(value) {
  const raw = String(value || '').trim();
  if (!raw) return '';
  try {
    const url = new URL(raw);
    return url.protocol === 'https:' || url.protocol === 'http:' ? url.toString() : '';
  } catch {
    return '';
  }
}

function sanitizeLineup(body) {
  if (!body || typeof body !== 'object') return { ok: false, error: 'invalid body' };
  const title = text(body.title, 120);
  if (title.length < 3) return { ok: false, error: 'title too short' };

  const steps = (Array.isArray(body.steps) ? body.steps : String(body.steps || '').split(/\r?\n/))
    .map((step) => text(step, 200))
    .filter(Boolean)
    .slice(0, 12);
  if (!steps.length) return { ok: false, error: 'steps required' };

  const video = body.video && typeof body.video === 'object' ? body.video : {};
  const provider = ['youtube', 'bilibili', 'link', ''].includes(String(video.provider || '').toLowerCase())
    ? String(video.provider || '').toLowerCase()
    : '';
  const videoId = text(video.id, 100);
  const start = Math.max(0, Math.min(86400, Math.floor(Number(video.start) || 0)));
  const end = Math.max(0, Math.min(86400, Math.floor(Number(video.end) || 0)));
  const full = httpUrl(video.full);
  if (full && !full) return { ok: false, error: 'invalid video url' };

  return {
    ok: true,
    value: {
      id: crypto.randomUUID(),
      title,
      map: text(body.map, 40),
      site: text(body.site, 20),
      agent: text(body.agent, 40),
      ability: text(body.ability, 40),
      steps,
      video: { provider, id: videoId, start, end, full },
      demo: false,
    },
  };
}

async function readJson(request) {
  const type = request.headers.get('content-type') || '';
  if (!type.includes('application/json')) return null;
  try {
    return await request.json();
  } catch {
    return null;
  }
}

function bearer(request) {
  const header = request.headers.get('authorization') || '';
  return header.toLowerCase().startsWith('bearer ') ? header.slice(7).trim() : '';
}

async function authenticate(request, env) {
  const token = bearer(request);
  if (!token) return null;
  const tokenHash = await sha256(token);
  const row = await env.DB.prepare(
    'SELECT s.user_id AS userId, s.expires_at AS expiresAt, u.email AS email FROM sessions s JOIN users u ON u.id = s.user_id WHERE s.token_hash = ?',
  )
    .bind(tokenHash)
    .first();
  if (!row) return null;
  if (Number(row.expiresAt) < Date.now()) {
    await env.DB.prepare('DELETE FROM sessions WHERE token_hash = ?').bind(tokenHash).run();
    return null;
  }
  return { userId: row.userId, email: row.email, tokenHash };
}

async function issueSession(env, userId) {
  const token = hex(crypto.getRandomValues(new Uint8Array(32)));
  const tokenHash = await sha256(token);
  await env.DB.prepare('INSERT INTO sessions (token_hash, user_id, created_at, expires_at) VALUES (?, ?, ?, ?)')
    .bind(tokenHash, userId, Date.now(), Date.now() + TOKEN_TTL_MS)
    .run();
  return token;
}

async function register(request, env) {
  const body = await readJson(request);
  if (!body) return fail('expected JSON body');
  const email = text(body.email, 254).toLowerCase();
  const password = String(body.password || '');
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return fail('invalid email');
  if (password.length < 8) return fail('password must be at least 8 characters');

  const ip = request.headers.get('CF-Connecting-IP') || '';
  if (!ip) return fail('cannot determine client ip', 400);

  const byEmail = await env.DB.prepare('SELECT id FROM users WHERE email = ?').bind(email).first();
  if (byEmail) return fail('email already registered', 409);

  const byIp = await env.DB.prepare('SELECT id FROM users WHERE created_ip = ?').bind(ip).first();
  if (byIp) return fail('an account already exists for this ip', 429);

  const id = crypto.randomUUID();
  const passwordHash = await hashPassword(password);
  try {
    await env.DB.prepare('INSERT INTO users (id, email, password_hash, created_ip, created_at) VALUES (?, ?, ?, ?, ?)')
      .bind(id, email, passwordHash, ip, Date.now())
      .run();
  } catch {
    return fail('an account already exists for this ip', 429);
  }

  const token = await issueSession(env, id);
  return json({ token, user: { id, email } }, 201);
}

async function login(request, env) {
  const body = await readJson(request);
  if (!body) return fail('expected JSON body');
  const email = text(body.email, 254).toLowerCase();
  const password = String(body.password || '');
  if (!email || !password) return fail('email and password required');

  const row = await env.DB.prepare('SELECT id, email, password_hash AS passwordHash FROM users WHERE email = ?')
    .bind(email)
    .first();
  if (!row) return fail('invalid email or password', 401);
  const ok = await verifyPassword(password, row.passwordHash);
  if (!ok) return fail('invalid email or password', 401);

  const token = await issueSession(env, row.id);
  return json({ token, user: { id: row.id, email: row.email } });
}

async function logout(request, env, user) {
  await env.DB.prepare('DELETE FROM sessions WHERE token_hash = ?').bind(user.tokenHash).run();
  return json({ ok: true });
}

async function listApproved(env) {
  const { results } = await env.DB.prepare(
    "SELECT id, payload, created_at AS createdAt FROM lineups WHERE status = 'approved' ORDER BY created_at DESC",
  ).all();
  const entries = [];
  for (const row of results || []) {
    try {
      const parsed = JSON.parse(row.payload);
      entries.push({ ...parsed, id: row.id, createdAt: row.createdAt });
    } catch {
      // skip malformed rows
    }
  }
  return json({ lineups: entries });
}

async function submitLineup(request, env, user) {
  const body = await readJson(request);
  if (!body) return fail('expected JSON body');

  const pending = await env.DB.prepare(
    "SELECT COUNT(*) AS total FROM lineups WHERE user_id = ? AND status = 'pending'",
  )
    .bind(user.userId)
    .first();
  if (Number(pending && pending.total) >= MAX_PENDING_PER_USER) {
    return fail('too many pending submissions', 429);
  }

  const checked = sanitizeLineup(body);
  if (!checked.ok) return fail(checked.error);
  const entry = checked.value;

  await env.DB.prepare(
    'INSERT INTO lineups (id, user_id, payload, status, created_at) VALUES (?, ?, ?, ?, ?)',
  )
    .bind(entry.id, user.userId, JSON.stringify(entry), 'pending', Date.now())
    .run();

  return json({ id: entry.id, status: 'pending' }, 201);
}

async function myLineups(env, user) {
  const { results } = await env.DB.prepare(
    'SELECT id, payload, status, created_at AS createdAt FROM lineups WHERE user_id = ? ORDER BY created_at DESC LIMIT 50',
  )
    .bind(user.userId)
    .all();
  return json({
    lineups: (results || []).map((row) => {
      let payload = {};
      try {
        payload = JSON.parse(row.payload);
      } catch {
        payload = {};
      }
      return { id: row.id, title: payload.title || '', status: row.status, createdAt: row.createdAt };
    }),
  });
}

function adminAllowed(request, env) {
  const expected = env.ADMIN_TOKEN || '';
  if (!expected) return false;
  return equalConstantTime(request.headers.get('x-admin-token') || '', expected);
}

async function adminPending(request, env) {
  if (!adminAllowed(request, env)) return fail('forbidden', 403);
  const { results } = await env.DB.prepare(
    "SELECT l.id, l.payload, l.created_at AS createdAt, u.email FROM lineups l JOIN users u ON u.id = l.user_id WHERE l.status = 'pending' ORDER BY l.created_at ASC",
  ).all();
  return json({
    lineups: (results || []).map((row) => {
      let payload = {};
      try {
        payload = JSON.parse(row.payload);
      } catch {
        payload = {};
      }
      return { id: row.id, email: row.email, createdAt: row.createdAt, payload };
    }),
  });
}

async function adminReview(request, env) {
  if (!adminAllowed(request, env)) return fail('forbidden', 403);
  const body = await readJson(request);
  if (!body) return fail('expected JSON body');
  const id = text(body.id, 64);
  const action = String(body.action || '');
  if (!id) return fail('id required');
  if (action !== 'approve' && action !== 'reject') return fail('action must be approve or reject');

  const result = await env.DB.prepare('UPDATE lineups SET status = ?, reviewed_at = ? WHERE id = ?')
    .bind(action === 'approve' ? 'approved' : 'rejected', Date.now(), id)
    .run();
  if (!result.meta || result.meta.changes === 0) return fail('lineup not found', 404);
  return json({ ok: true, id, status: action === 'approve' ? 'approved' : 'rejected' });
}

async function handle(request, env) {
  const url = new URL(request.url);
  const path = url.pathname.replace(/\/+$/, '') || '/';
  const method = request.method.toUpperCase();

  if (path === '/' && method === 'GET') {
    return json({
      name: 'valorant-lookup-api',
      endpoints: [
        'POST /api/register',
        'POST /api/login',
        'POST /api/logout',
        'GET /api/me',
        'GET /api/lineups',
        'POST /api/lineups',
        'GET /api/my/lineups',
        'GET /api/admin/pending',
        'POST /api/admin/review',
      ],
    });
  }

  if (path === '/api/register' && method === 'POST') return register(request, env);
  if (path === '/api/login' && method === 'POST') return login(request, env);
  if (path === '/api/lineups' && method === 'GET') return listApproved(env);

  if (path === '/api/admin/pending' && method === 'GET') return adminPending(request, env);
  if (path === '/api/admin/review' && method === 'POST') return adminReview(request, env);

  const user = await authenticate(request, env);

  if (path === '/api/me' && method === 'GET') {
    if (!user) return fail('unauthorized', 401);
    return json({ user: { id: user.userId, email: user.email } });
  }
  if (path === '/api/logout' && method === 'POST') {
    if (!user) return fail('unauthorized', 401);
    return logout(request, env, user);
  }
  if (path === '/api/lineups' && method === 'POST') {
    if (!user) return fail('unauthorized', 401);
    return submitLineup(request, env, user);
  }
  if (path === '/api/my/lineups' && method === 'GET') {
    if (!user) return fail('unauthorized', 401);
    return myLineups(env, user);
  }

  return fail('not found', 404);
}

export default {
  async fetch(request, env) {
    if (request.method.toUpperCase() === 'OPTIONS') {
      return new Response(null, { status: 204, headers: CORS });
    }
    try {
      return await handle(request, env);
    } catch (error) {
      return json({ error: 'server error', detail: String((error && error.message) || error) }, 500);
    }
  },
};
