// Copia i file della versione web nella cartella www usata dall'APK.
const fs = require('fs'); const path = require('path');
const radice = path.join(__dirname, '..'); const www = path.join(__dirname, 'www');
fs.rmSync(www, { recursive: true, force: true }); fs.mkdirSync(path.join(www, 'icons'), { recursive: true });
for (const f of ['index.html', 'app.js', 'style.css', 'manifest.json']) fs.copyFileSync(path.join(radice, f), path.join(www, f));
for (const f of fs.readdirSync(path.join(radice, 'icons'))) fs.copyFileSync(path.join(radice, 'icons', f), path.join(www, 'icons', f));
fs.cpSync(path.join(radice, 'lettura'), path.join(www, 'lettura'), { recursive: true });
console.log('File web copiati in www/');
