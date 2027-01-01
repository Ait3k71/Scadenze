// Conta quante volte si apre la pagina di download e quante volte si scarica l'APK.
// Salva solo numeri per giorno: nessun indirizzo IP, nessun dato di chi visita, nessun cookie.
// Raccoglie anche i suggerimenti scritti nella pagina Contatti dell'app: si leggono solo con la chiave, da numeri.html.
// Se si ferma o finisce il limite gratuito, sito e download continuano: sono file e non passano da qui.
import { DurableObject } from 'cloudflare:workers';

const COSE = ['apertura', 'apk'];
const PROVENIENZE = ['locandina', 'link'];
// Impronta della chiave che apre la pagina dei numeri: da qui non si può risalire alla chiave.
const IMPRONTA_CHIAVE = 'b6990d60b62074b3a71cfe1167e60d3a9aed78120117b2c48dcfd1a9e15a97c2';

const MAX_TESTO = 1000, MAX_NOME = 60;
const MAX_AL_GIORNO = 100, MAX_IN_TUTTO = 2000; // freno a chi volesse riempire la memoria di messaggi

const oggi = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Rome' }).format(new Date());

export class Conteggi extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    ctx.storage.sql.exec(`CREATE TABLE IF NOT EXISTS conteggi (
      giorno TEXT, cosa TEXT, da TEXT, n INTEGER NOT NULL, PRIMARY KEY (giorno, cosa, da)) WITHOUT ROWID`);
    ctx.storage.sql.exec(`CREATE TABLE IF NOT EXISTS suggerimenti (
      id INTEGER PRIMARY KEY AUTOINCREMENT, giorno TEXT NOT NULL, quando TEXT NOT NULL, testo TEXT NOT NULL, nome TEXT NOT NULL, app TEXT NOT NULL)`);
  }
  aggiungi(giorno, cosa, da) {
    this.ctx.storage.sql.exec(`INSERT INTO conteggi VALUES (?, ?, ?, 1)
      ON CONFLICT (giorno, cosa, da) DO UPDATE SET n = n + 1`, giorno, cosa, da);
  }
  leggi() {
    return this.ctx.storage.sql.exec('SELECT giorno, cosa, da, n FROM conteggi ORDER BY giorno DESC').toArray();
  }
  azzera() { // solo i conteggi: i suggerimenti restano
    this.ctx.storage.sql.exec('DELETE FROM conteggi');
  }
  suggerisci(giorno, testo, nome, app) {
    const { tutti, diOggi } = this.ctx.storage.sql.exec('SELECT COUNT(*) AS tutti, COALESCE(SUM(giorno = ?), 0) AS diOggi FROM suggerimenti', giorno).one();
    if (tutti >= MAX_IN_TUTTO || diOggi >= MAX_AL_GIORNO) return false;
    this.ctx.storage.sql.exec('INSERT INTO suggerimenti (giorno, quando, testo, nome, app) VALUES (?, ?, ?, ?, ?)', giorno, new Date().toISOString(), testo, nome, app);
    return true;
  }
  suggerimenti() {
    return this.ctx.storage.sql.exec('SELECT id, quando, testo, nome, app FROM suggerimenti ORDER BY id DESC').toArray();
  }
  eliminaSuggerimento(id) {
    this.ctx.storage.sql.exec('DELETE FROM suggerimenti WHERE id = ?', id);
  }
}

async function chiaveGiusta(chiave) {
  const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(chiave));
  return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('') === IMPRONTA_CHIAVE;
}

const risposta = (stato, corpo = null) => new Response(corpo, { status: stato, headers: { 'Cache-Control': 'no-store', 'Content-Type': 'application/json' } });

// L'app Android e il vecchio indirizzo del sito scrivono da un'altra origine: solo qui la risposta è leggibile da tutti.
const rispostaAperta = stato => new Response(null, { status: stato, headers: { 'Cache-Control': 'no-store', 'Access-Control-Allow-Origin': '*' } });
const pulisci = (v, max) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

async function riceviSuggerimento(richiesta, memoria) {
  const grezzo = await richiesta.text();
  if (grezzo.length > 10000) return rispostaAperta(413);
  let d;
  try { d = JSON.parse(grezzo) || {}; } catch { return rispostaAperta(400); }
  const testo = pulisci(d.testo, MAX_TESTO);
  if (!testo) return rispostaAperta(400);
  return rispostaAperta(await memoria.suggerisci(oggi(), testo, pulisci(d.nome, MAX_NOME), pulisci(d.app, 20)) ? 204 : 429);
}

export default {
  async fetch(richiesta, env) {
    const url = new URL(richiesta.url);
    if (!['/conta', '/numeri', '/suggerisci', '/elimina-suggerimento', '/azzera'].includes(url.pathname)) return env.ASSETS.fetch(richiesta);
    if (richiesta.method !== 'POST') return risposta(405);
    const memoria = env.CONTEGGI.get(env.CONTEGGI.idFromName('scadenze'));

    if (url.pathname === '/suggerisci') return riceviSuggerimento(richiesta, memoria);
    if (url.pathname === '/conta') {
      const cosa = url.searchParams.get('cosa'), da = url.searchParams.get('da');
      if (richiesta.headers.get('Origin') !== url.origin || !COSE.includes(cosa) || !PROVENIENZE.includes(da)) return risposta(400);
      await memoria.aggiungi(oggi(), cosa, da);
      return risposta(204);
    }
    if (!await chiaveGiusta(richiesta.headers.get('X-Chiave') || '')) return risposta(403);
    if (url.pathname === '/elimina-suggerimento') {
      const id = Number(url.searchParams.get('id'));
      if (!Number.isInteger(id) || id < 1) return risposta(400);
      await memoria.eliminaSuggerimento(id);
      return risposta(204);
    }
    if (url.pathname === '/azzera') {
      await memoria.azzera();
      return risposta(204);
    }
    return risposta(200, JSON.stringify({ oggi: oggi(), righe: await memoria.leggi(), suggerimenti: await memoria.suggerimenti() }));
  },
};
