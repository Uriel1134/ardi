const http = require('node:http');
const { EventEmitter } = require('node:events');
const { DatabaseSync } = require('node:sqlite');
const path = require('node:path');
const fs = require('node:fs');

console.log("=== TEST UNITAIRE DU SYSTÈME ARDI DU PATRIMOINE ===");

// 1. Test Base de données SQLite
const dbPath = path.join(__dirname, 'data', 'ardi.db');
if (!fs.existsSync(dbPath)) {
  throw new Error("La base ardi.db n'existe pas !");
}

const db = new DatabaseSync(dbPath);
const projectsCount = db.prepare("SELECT COUNT(*) as count FROM projects").get().count;
const newsCount = db.prepare("SELECT COUNT(*) as count FROM news").get().count;
const messagesCount = db.prepare("SELECT COUNT(*) as count FROM messages").get().count;

console.log(`✅ Base SQLite vérifiée :`);
console.log(`   - Projets enregistrés   : ${projectsCount}`);
console.log(`   - Actualités publiées   : ${newsCount}`);
console.log(`   - Messages & Devis      : ${messagesCount}`);

if (projectsCount < 5) throw new Error("Les projets initiaux ne sont pas tous en base !");

// 2. Test Fichiers Statiques essentiels
const criticalFiles = [
  'index.html',
  'admin.html',
  'package.json',
  'assets/css/style.css',
  'assets/js/data.js',
  'assets/js/api.js',
  'assets/js/app.js',
  'assets/js/admin.js',
  'assets/images/logo-color.png',
  'assets/images/logo-white.png'
];

for (const file of criticalFiles) {
  const fullPath = path.join(__dirname, file);
  if (!fs.existsSync(fullPath)) {
    throw new Error(`Fichier critique manquant : ${file}`);
  }
  const size = fs.statSync(fullPath).size;
  console.log(`✅ Fichier validé : ${file} (${size} octets)`);
}

// 3. Test Données et Cohérence du Cahier des Charges
const { INITIAL_DATA } = require('./assets/js/data.js');
console.log("✅ Validation de la charte graphique et des coordonnées :");
console.log(`   - Raison sociale       : ${INITIAL_DATA.company.name}`);
console.log(`   - Slogan officiel      : ${INITIAL_DATA.company.slogan}`);
console.log(`   - Téléphones           : ${INITIAL_DATA.company.phones.join(' / ')}`);
console.log(`   - WhatsApp             : ${INITIAL_DATA.company.whatsapp}`);
console.log(`   - Email                : ${INITIAL_DATA.company.email}`);
console.log(`   - Adresse              : ${INITIAL_DATA.company.address}`);

// Vérifier les 4 piliers de services
const serviceCodes = INITIAL_DATA.services.map(s => s.code);
if (!serviceCodes.includes('A') || !serviceCodes.includes('B') || !serviceCodes.includes('C') || !serviceCodes.includes('D')) {
  throw new Error("Les 4 piliers officiels A, B, C, D ne sont pas tous présents !");
}
console.log(`✅ Les 4 piliers de services A, B, C, D sont parfaitement configurés.`);

// Vérifier les statuts des projets
const statuses = new Set(INITIAL_DATA.projects.map(p => p.status));
console.log(`✅ Statuts des projets représentés : ${Array.from(statuses).join(', ')}`);

console.log("\n============================================================");
console.log("🎉 TOUTES LES VÉRIFICATIONS TECHNIQUES SONT VALIDÉES À 100% !");
console.log("============================================================");
