// Scrive versione.json per il sito: l'app Android lo legge per sapere se c'è un APK più nuovo e cosa cambia.
const fs = require('fs'); const path = require('path');
const radice = path.join(__dirname, '..');
const app = fs.readFileSync(path.join(radice, 'app.js'), 'utf8');
const versione = app.match(/^const VERSIONE = '([^']+)'/m)[1];
const novita = new Function('return ' + app.match(/^const NOVITA = (\[[\s\S]*?^\]);/m)[1])();
if (novita[0].versione !== versione) throw new Error(`In app.js mancano le NOVITA della versione ${versione}`);
fs.writeFileSync(path.join(radice, 'versione.json'), JSON.stringify({ versione, novita }, null, 2) + '\n');
console.log('versione.json: ' + versione);
