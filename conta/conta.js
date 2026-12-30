// Conta quante volte si apre la pagina di download e quante volte si scarica l'APK.
// Salva solo numeri per giorno: nessun indirizzo IP, nessun dato di chi visita, nessun cookie.
// Se si ferma o finisce il limite gratuito, sito e download continuano: sono file e non passano da qui.
import { DurableObject } from 'cloudflare:workers';

const COSE = ['apertura', 'apk'];
const PROVENIENZE = ['locandina', 'link'];
// Impronta della chiave che apre la pagina dei numeri: da qui non si può risalire alla chiave.
const IMPRONTA_CHIAVE = 'b6990d60b62074b3a71cfe1167e60d3a9aed78120117b2c48dcfd1a9e15a97c2';

const oggi = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Rome' }).format(new Date());

export class Conteggi extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    ctx.storage.sql.exec(`CREATE TABLE IF NOT EXISTS conteggi (
      giorno TEXT, cosa TEXT, da TEXT, n INTEGER NOT NULL, PRIMARY KEY (giorno, cosa, da)) WITHOUT ROWID`);
  }
  aggiungi(giorno, cosa, da) {
    this.ctx.storage.sql.exec(`INSERT INTO conteggi VALUES (?, ?, ?, 1)
      ON CONFLICT (giorno, cosa, da) DO UPDATE SET n = n + 1`, giorno, cosa, da);
  }
  leggi() {
    return this.ctx.storage.sql.exec('SELECT giorno, cosa, da, n FROM conteggi ORDER BY giorno DESC').toArray();
  }
}

async function chiaveGiusta(chiave) {
  const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(chiave));
  return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('') === IMPRONTA_CHIAVE;
}

const risposta = (stato, corpo = null) => new Response(corpo, { status: stato, headers: { 'Cache-Control': 'no-store', 'Content-Type': 'application/json' } });

export default {
  async fetch(richiesta, env) {
    const url = new URL(richiesta.url);
    if (url.pathname !== '/conta' && url.pathname !== '/numeri') return env.ASSETS.fetch(richiesta);
    if (richiesta.method !== 'POST') return risposta(405);
    const memoria = env.CONTEGGI.get(env.CONTEGGI.idFromName('scadenze'));

    if (url.pathname === '/conta') {
      const cosa = url.searchParams.get('cosa'), da = url.searchParams.get('da');
      if (richiesta.headers.get('Origin') !== url.origin || !COSE.includes(cosa) || !PROVENIENZE.includes(da)) return risposta(400);
      await memoria.aggiungi(oggi(), cosa, da);
      return risposta(204);
    }
    if (!await chiaveGiusta(richiesta.headers.get('X-Chiave') || '')) return risposta(403);
    return risposta(200, JSON.stringify({ oggi: oggi(), righe: await memoria.leggi() }));
  },
};
