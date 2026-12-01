/**
 * ARDI DU PATRIMOINE - Serveur Web et API RESTful
 * Alimenté par Node.js natif (sans dépendances externes) avec stockage SQLite & JSON.
 */

const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { DatabaseSync } = require('node:sqlite');
const { INITIAL_DATA } = require('./assets/js/data.js');

const PORT = process.env.PORT || 3000;
const DB_PATH = path.join(__dirname, 'data', 'ardi.db');
const JSON_FALLBACK = path.join(__dirname, 'data', 'backup.json');

// MIME types dictionnaire
const MIME_TYPES = {
  '.html': 'text/html; charset=UTF-8',
  '.css': 'text/css; charset=UTF-8',
  '.js': 'application/javascript; charset=UTF-8',
  '.json': 'application/json; charset=UTF-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.pdf': 'application/pdf',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf'
};

// Initialisation de la base SQLite
let db = null;
try {
  if (!fs.existsSync(path.join(__dirname, 'data'))) {
    fs.mkdirSync(path.join(__dirname, 'data'), { recursive: true });
  }
  db = new DatabaseSync(DB_PATH);
  initDatabase(db);
  console.log('✅ Base de données SQLite connectée avec succès.');
} catch (err) {
  console.warn('⚠️ SQLite indisponible, mode JSON activé :', err.message);
  initJsonFallback();
}

function initDatabase(database) {
  database.exec(`
    CREATE TABLE IF NOT EXISTS projects (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      category TEXT NOT NULL,
      status TEXT NOT NULL,
      location TEXT,
      client TEXT,
      coverImage TEXT,
      shortDesc TEXT,
      fullDesc TEXT,
      specs TEXT,
      gallery TEXT,
      results TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS news (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      category TEXT,
      date TEXT,
      readTime TEXT,
      image TEXT,
      summary TEXT,
      content TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS messages (
      id TEXT PRIMARY KEY,
      date TEXT,
      name TEXT NOT NULL,
      company TEXT,
      phone TEXT,
      email TEXT,
      service TEXT,
      subject TEXT,
      message TEXT,
      attachment TEXT,
      status TEXT DEFAULT 'Nouveau',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS settings (
      key TEXT PRIMARY KEY,
      value TEXT
    );
  `);

  // Seeding initial si vide
  const countProj = database.prepare("SELECT COUNT(*) as count FROM projects").get();
  if (countProj.count === 0) {
    console.log('🌱 Amorçage initial des données projets...');
    const insertProj = database.prepare(`
      INSERT INTO projects (id, title, category, status, location, client, coverImage, shortDesc, fullDesc, specs, gallery, results)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    for (const p of INITIAL_DATA.projects) {
      insertProj.run(
        p.id, p.title, p.category, p.status, p.location || '', p.client || '',
        p.coverImage || '', p.shortDesc || '', p.fullDesc || '',
        JSON.stringify(p.specs || []), JSON.stringify(p.gallery || []), p.results || ''
      );
    }
  }

  const countNews = database.prepare("SELECT COUNT(*) as count FROM news").get();
  if (countNews.count === 0) {
    console.log('🌱 Amorçage initial des actualités...');
    const insertNews = database.prepare(`
      INSERT INTO news (id, title, category, date, readTime, image, summary, content)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `);
    for (const n of INITIAL_DATA.news) {
      insertNews.run(n.id, n.title, n.category || '', n.date || '', n.readTime || '', n.image || '', n.summary || '', n.content || '');
    }
  }

  const countMsg = database.prepare("SELECT COUNT(*) as count FROM messages").get();
  if (countMsg.count === 0 && INITIAL_DATA.messages) {
    const insertMsg = database.prepare(`
      INSERT INTO messages (id, date, name, company, phone, email, service, subject, message, attachment, status)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    for (const m of INITIAL_DATA.messages) {
      insertMsg.run(m.id, m.date, m.name, m.company || '', m.phone || '', m.email || '', m.service || '', m.subject || '', m.message || '', m.attachment || '', m.status || 'Nouveau');
    }
  }

  const setSetting = database.prepare("INSERT OR REPLACE INTO settings (key, value) VALUES (?, ?)");
  setSetting.run('company', JSON.stringify(INITIAL_DATA.company));
}

function initJsonFallback() {
  if (!fs.existsSync(JSON_FALLBACK)) {
    fs.writeFileSync(JSON_FALLBACK, JSON.stringify(INITIAL_DATA, null, 2), 'utf-8');
  }
}

function getJsonStore() {
  try {
    return JSON.parse(fs.readFileSync(JSON_FALLBACK, 'utf-8'));
  } catch (e) {
    return INITIAL_DATA;
  }
}

function saveJsonStore(data) {
  fs.writeFileSync(JSON_FALLBACK, JSON.stringify(data, null, 2), 'utf-8');
}

// Helper pour parser le JSON du body
function parseBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', chunk => {
      body += chunk.toString();
      if (body.length > 5 * 1024 * 1024) { // Limite 5MB
        reject(new Error('Payload trop volumineux'));
      }
    });
    req.on('end', () => {
      if (!body) return resolve({});
      try {
        resolve(JSON.parse(body));
      } catch (err) {
        resolve({});
      }
    });
    req.on('error', reject);
  });
}

function sendJson(res, statusCode, data) {
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=UTF-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, PATCH, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization'
  });
  res.end(JSON.stringify(data));
}

// Serveur HTTP Principal
const server = http.createServer(async (req, res) => {
  // CORS Pre-flight
  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, PUT, PATCH, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization'
    });
    return res.end();
  }

  const parsedUrl = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  const pathname = parsedUrl.pathname;

  // --- API ROUTES ---
  if (pathname.startsWith('/api/')) {
    try {
      // Health check
      if (pathname === '/api/health') {
        return sendJson(res, 200, { status: 'ok', server: 'ARDI Engine 1.0', db: db ? 'sqlite' : 'json' });
      }

      // Admin Auth
      if (pathname === '/api/login' && req.method === 'POST') {
        const body = await parseBody(req);
        if (body.username === 'admin' && body.password === 'ardi2026!') {
          return sendJson(res, 200, { success: true, token: 'session_ardi_' + Date.now() });
        }
        return sendJson(res, 401, { success: false, error: 'Identifiants invalides' });
      }

      // Projects
      if (pathname === '/api/projects' && req.method === 'GET') {
        if (db) {
          const rows = db.prepare("SELECT * FROM projects ORDER BY created_at DESC").all();
          const mapped = rows.map(r => ({
            ...r,
            specs: JSON.parse(r.specs || '[]'),
            gallery: JSON.parse(r.gallery || '[]')
          }));
          return sendJson(res, 200, mapped);
        } else {
          return sendJson(res, 200, getJsonStore().projects || []);
        }
      }

      if (pathname === '/api/projects' && req.method === 'POST') {
        const p = await parseBody(req);
        if (!p.title || !p.category) {
          return sendJson(res, 400, { error: 'Titre et catégorie obligatoires' });
        }
        const id = p.id || ('proj-' + Date.now());
        if (db) {
          const stmt = db.prepare(`
            INSERT INTO projects (id, title, category, status, location, client, coverImage, shortDesc, fullDesc, specs, gallery, results)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            ON CONFLICT(id) DO UPDATE SET
              title=excluded.title, category=excluded.category, status=excluded.status,
              location=excluded.location, client=excluded.client, coverImage=excluded.coverImage,
              shortDesc=excluded.shortDesc, fullDesc=excluded.fullDesc, specs=excluded.specs,
              gallery=excluded.gallery, results=excluded.results
          `);
          stmt.run(
            id, p.title, p.category, p.status || 'En étude', p.location || '', p.client || '',
            p.coverImage || '', p.shortDesc || '', p.fullDesc || '',
            JSON.stringify(p.specs || []), JSON.stringify(p.gallery || []), p.results || ''
          );
        } else {
          const store = getJsonStore();
          const idx = store.projects.findIndex(item => item.id === id);
          const fullProj = { ...p, id };
          if (idx >= 0) store.projects[idx] = fullProj;
          else store.projects.unshift(fullProj);
          saveJsonStore(store);
        }
        return sendJson(res, 200, { success: true, id });
      }

      if (pathname.startsWith('/api/projects/') && req.method === 'DELETE') {
        const id = pathname.replace('/api/projects/', '');
        if (db) {
          db.prepare("DELETE FROM projects WHERE id = ?").run(id);
        } else {
          const store = getJsonStore();
          store.projects = store.projects.filter(item => item.id !== id);
          saveJsonStore(store);
        }
        return sendJson(res, 200, { success: true });
      }

      // News
      if (pathname === '/api/news' && req.method === 'GET') {
        if (db) {
          const rows = db.prepare("SELECT * FROM news ORDER BY created_at DESC").all();
          return sendJson(res, 200, rows);
        } else {
          return sendJson(res, 200, getJsonStore().news || []);
        }
      }

      if (pathname === '/api/news' && req.method === 'POST') {
        const n = await parseBody(req);
        const id = n.id || ('news-' + Date.now());
        if (db) {
          const stmt = db.prepare(`
            INSERT INTO news (id, title, category, date, readTime, image, summary, content)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
            ON CONFLICT(id) DO UPDATE SET
              title=excluded.title, category=excluded.category, date=excluded.date,
              readTime=excluded.readTime, image=excluded.image, summary=excluded.summary,
              content=excluded.content
          `);
          stmt.run(id, n.title, n.category || '', n.date || '', n.readTime || '', n.image || '', n.summary || '', n.content || '');
        } else {
          const store = getJsonStore();
          const idx = store.news.findIndex(item => item.id === id);
          const fullNews = { ...n, id };
          if (idx >= 0) store.news[idx] = fullNews;
          else store.news.unshift(fullNews);
          saveJsonStore(store);
        }
        return sendJson(res, 200, { success: true, id });
      }

      if (pathname.startsWith('/api/news/') && req.method === 'DELETE') {
        const id = pathname.replace('/api/news/', '');
        if (db) {
          db.prepare("DELETE FROM news WHERE id = ?").run(id);
        } else {
          const store = getJsonStore();
          store.news = store.news.filter(item => item.id !== id);
          saveJsonStore(store);
        }
        return sendJson(res, 200, { success: true });
      }

      // Messages & Quotes
      if (pathname === '/api/messages' && req.method === 'GET') {
        if (db) {
          const rows = db.prepare("SELECT * FROM messages ORDER BY created_at DESC").all();
          return sendJson(res, 200, rows);
        } else {
          return sendJson(res, 200, getJsonStore().messages || []);
        }
      }

      if (pathname === '/api/messages' && req.method === 'POST') {
        const m = await parseBody(req);
        const id = m.id || ('msg-' + Date.now());
        const now = new Date().toLocaleString('fr-FR');
        if (db) {
          db.prepare(`
            INSERT INTO messages (id, date, name, company, phone, email, service, subject, message, attachment, status)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
          `).run(id, m.date || now, m.name, m.company || '', m.phone || '', m.email || '', m.service || '', m.subject || '', m.message || '', m.attachment || '', m.status || 'Nouveau');
        } else {
          const store = getJsonStore();
          if (!store.messages) store.messages = [];
          store.messages.unshift({ ...m, id, date: m.date || now, status: 'Nouveau' });
          saveJsonStore(store);
        }
        return sendJson(res, 200, { success: true, id });
      }

      if (pathname.includes('/status') && req.method === 'PATCH') {
        const parts = pathname.split('/');
        const id = parts[3];
        const body = await parseBody(req);
        if (db) {
          db.prepare("UPDATE messages SET status = ? WHERE id = ?").run(body.status, id);
        } else {
          const store = getJsonStore();
          const target = (store.messages || []).find(x => x.id === id);
          if (target) target.status = body.status;
          saveJsonStore(store);
        }
        return sendJson(res, 200, { success: true });
      }

      // Company info
      if (pathname === '/api/company' && req.method === 'GET') {
        if (db) {
          const row = db.prepare("SELECT value FROM settings WHERE key = 'company'").get();
          return sendJson(res, 200, row ? JSON.parse(row.value) : INITIAL_DATA.company);
        } else {
          return sendJson(res, 200, getJsonStore().company || INITIAL_DATA.company);
        }
      }

      return sendJson(res, 404, { error: 'Route API introuvable' });
    } catch (apiErr) {
      console.error('Erreur API :', apiErr);
      return sendJson(res, 500, { error: 'Erreur interne du serveur', details: apiErr.message });
    }
  }

  // --- SERVEUR DE FICHIERS STATIQUES ---
  let reqPath = pathname === '/' ? '/index.html' : pathname;
  if (reqPath === '/admin' || reqPath === '/admin/') reqPath = '/admin.html';
  // Adresses propres : /projets -> projets.html
  if (!path.extname(reqPath) && reqPath !== '/') {
    const candidate = path.join(__dirname, reqPath.replace(/\/$/, '') + '.html');
    if (candidate.startsWith(__dirname) && fs.existsSync(candidate)) reqPath = reqPath.replace(/\/$/, '') + '.html';
  }

  const safePath = path.normalize(path.join(__dirname, reqPath));
  if (!safePath.startsWith(__dirname)) {
    res.writeHead(403);
    return res.end('Accès interdit');
  }

  fs.stat(safePath, (err, stats) => {
    if (err || !stats.isFile()) {
      // Fallback SPA vers index.html si pas de fichier direct
      const fallbackFile = path.join(__dirname, 'index.html');
      fs.readFile(fallbackFile, (fbErr, content) => {
        if (fbErr) {
          res.writeHead(404);
          return res.end('Page non trouvée');
        }
        res.writeHead(200, { 'Content-Type': 'text/html; charset=UTF-8' });
        res.end(content);
      });
      return;
    }

    const ext = path.extname(safePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';

    res.writeHead(200, {
      'Content-Type': contentType,
      // HTML, CSS et JS toujours revalidés (évite d'afficher une ancienne version après une mise à jour)
      'Cache-Control': ['.html', '.css', '.js'].includes(ext) ? 'no-cache' : 'public, max-age=86400'
    });

    const stream = fs.createReadStream(safePath);
    stream.pipe(res);
  });
});

server.listen(PORT, '0.0.0.0', () => {
  console.log('================================================================');
  console.log(`🚀 ARDI DU PATRIMOINE est en ligne !`);
  console.log(`🌐 Site Web Public : http://localhost:${PORT}`);
  console.log(`🔐 Espace Admin    : http://localhost:${PORT}/admin`);
  console.log(`📁 Répertoire      : ${__dirname}`);
  console.log('================================================================');
});
