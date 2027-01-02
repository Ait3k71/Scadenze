'use strict';
// ============================================================
//  Le mie Scadenze - app web installabile (PWA) e app Android (APK)
//  I dati restano sul telefono (localStorage + IndexedDB). Nessun server.
// ============================================================

const CHIAVE = 'scadenze-dati-v1';

const AREE_BASE = [
  { id: 'auto', nome: 'VEICOLI', icona: '🚗', base: true, importo: true, colori: true,
    rif: 'Veicolo', rifNuovo: 'Nuovo veicolo', rifEs: 'es. Panda AB123CD',
    tipi: ['Revisione', 'Bollo', 'Assicurazione', 'Tagliando', 'Altro'] },
  { id: 'documenti', nome: 'DOCUMENTI', icona: '📄', base: true, importo: false, foto: true, numDoc: true,
    rif: 'Titolare', rifNuovo: 'Nuovo titolare', rifEs: 'es. Ale', rifObbligatorio: true, aggiungi: 'Nuovo Documento', aRiquadri: true,
    tipi: ["Carta d'identità", 'Patente', 'Passaporto', 'Tessera sanitaria', 'Altro'] },
  { id: 'pagamenti', nome: 'ALTRI PAGAMENTI', icona: '💶', base: true, importo: true,
    rif: 'A chi pago', rifNuovo: 'Nuovo', rifEs: 'es. Enel, palestra', aggiungi: 'Aggiungi Pagamento',
    tipi: ['Bolletta', 'Abbonamento', 'Rata', 'Tassa', 'Altro'] },
];
const MARCHE_AUTO = ['Abarth', 'Alfa Romeo', 'Aston Martin', 'Audi', 'Bentley', 'BMW', 'BYD', 'Chevrolet', 'Citroën',
  'Cupra', 'Dacia', 'DR', 'DS', 'Ferrari', 'Fiat', 'Ford', 'Honda', 'Hyundai', 'Infiniti', 'Iveco', 'Jaguar', 'Jeep', 'Kia',
  'Lamborghini', 'Lancia', 'Land Rover', 'Lexus', 'Lynk & Co', 'Maserati', 'Mazda', 'Mercedes-Benz', 'MG', 'Mini',
  'Mitsubishi', 'Nissan', 'Opel', 'Peugeot', 'Polestar', 'Porsche', 'Renault', 'Seat', 'Skoda', 'Smart', 'SsangYong',
  'Subaru', 'Suzuki', 'Tesla', 'Toyota', 'Volkswagen', 'Volvo', 'Altro'];
const MARCHE_MOTO = ['Aprilia', 'Benelli', 'Beta', 'BMW', 'Ducati', 'Gilera', 'Harley-Davidson', 'Honda', 'Husqvarna', 'Kawasaki', 'KTM',
  'Kymco', 'Moto Guzzi', 'MV Agusta', 'Peugeot', 'Piaggio', 'Royal Enfield', 'Suzuki', 'SYM', 'Triumph', 'Vespa', 'Yamaha', 'Altro'];
const FORME_MOTO = ['moto', 'scooter'];
const marchePer = forma => FORME_MOTO.includes(forma) ? MARCHE_MOTO : MARCHE_AUTO;
// Numero di versione: si aggiorna a ogni nuova versione (anche nell'APK)
const VERSIONE = '1.66';
// Novità mostrate nel pop-up, dalla versione più recente. A ogni nuova versione va aggiunta una riga in cima.
const NOVITA = [
  { versione: '1.66', cose: [
    'Se scegli una data di scadenza già passata, l\'app ti chiede se sei sicuro: puoi inserirla lo stesso o sceglierne un\'altra',
    'Le scadenze passate restano nella loro scheda, in basso, sotto Scadute',
    'In Impostazioni, Scadute mostra anche quelle che si ripetono e sono da rinnovare',
    'Fatto / pagato su una scadenza vecchia passa subito alla prossima data futura',
  ] },
  { versione: '1.65', cose: [
    'Le foto dei documenti si mettono da sole in orizzontale e, mentre le carichi, puoi girarle con il tasto Gira',
    'Nel riquadro la foto del documento si vede sempre intera, senza bordi tagliati',
    'La data di scadenza dei documenti viene letta con più attenzione',
  ] },
  { versione: '1.64', cose: [
    'Bollo: scegli solo il mese e l\'anno, e l\'app calcola entro quando pagare. Per esempio agosto 2027 si paga entro il 30 settembre',
    'Bollo auto: con regione, classe Euro e kW vedi circa quanto pagherai',
    'Nei documenti c\'è il tasto Importa: scegli una foto, uno screenshot o un PDF che hai già sul telefono e numero e date si compilano da soli',
    'Nella scheda Veicoli il numero ora è il totale dei tuoi mezzi, e si vedono fino a tre tipi: per esempio auto, moto e camper',
  ] },
  { versione: '1.63', cose: [
    'In home le prossime scadenze hanno un foglietto di calendario con il giorno e il mese',
    'Se apri una scadenza dalla home, la freccia indietro ti riporta subito alla home',
  ] },
  { versione: '1.62', cose: [
    'Dentro le schede i riquadri sono larghi tutto lo schermo, con icone e scritte più grandi',
  ] },
  { versione: '1.61', cose: [
    'In Scadenze in arrivo scorri una scadenza a destra se è già evasa, a sinistra per eliminarla',
  ] },
  { versione: '1.60', cose: [
    'Nei veicoli revisione, bollo, assicurazione e tagliando si scelgono toccando un riquadro colorato',
  ] },
  { versione: '1.59', cose: [
    'Dentro le schede e i veicoli ogni scadenza è un riquadro colorato, con icona, data e giorni che mancano',
    'Bollo, assicurazione, revisione e tagliando hanno ognuno la sua icona e il suo colore',
  ] },
  { versione: '1.58', cose: [
    'In ogni pagina in cui crei o modifichi qualcosa c\'è in alto un riquadro colorato, con il nome che scrivi e l\'icona che scegli',
    'Nuova scheda: scegli tra riquadri colorati già pronti, come Affitto, Bollette o Salute, oppure decidi tutto tu',
    'Altri pagamenti: bolletta, abbonamento, rata e tassa si scelgono toccando un riquadro colorato',
    'Icone da scegliere più grandi e una manina bianca nella demo',
  ] },
  { versione: '1.57', cose: [
    'L\'app ha una nuova icona: un calendario in orbita. Su iPhone, chi ha già l\'app continua a vedere quella di prima',
  ] },
  { versione: '1.56', cose: [
    'Il riquadro con il veicolo e la targa si vede anche aprendo una sua scadenza o un tagliando',
    'In home il riquadro dei pianeti è un po\' più alto',
  ] },
  { versione: '1.55', cose: [
    'La demo si può mettere in pausa, con il tasto o toccando il telefono',
    'Trascina la linea sotto la demo per andare avanti o indietro',
  ] },
  { versione: '1.54', cose: [
    'Guarda demo: un breve filmato mostra come aggiungere un veicolo, una scadenza e la foto di un documento',
    'La demo si rivede quando vuoi dalla guida, con il tasto in alto',
  ] },
  { versione: '1.53', cose: [
    'Toccando Vedi, in cima alle scadenze in arrivo ci sono i livelli: più una scadenza è vicina, più il contenitore è pieno',
    'La pagina di ogni veicolo ha in alto un riquadro colorato con la targa',
  ] },
  { versione: '1.52', cose: [
    'Nel riquadro rosso in alto tocca Vedi: si apre l\'elenco delle scadenze entro 30 giorni, dalla più vicina alla più lontana',
    'Ogni scadenza dell\'elenco è in un riquadro grande del colore della sua scheda',
  ] },
  { versione: '1.51', cose: [
    'Quando aggiungi un documento, dopo il tipo torna l\'avviso che spiega come usare la foto',
  ] },
  { versione: '1.50', cose: [
    'Quando aggiungi un documento scegli prima di che tipo è',
    'La foto del documento si ritaglia: l\'app cerca i contorni da sola e, se serve, sposti tu gli angoli',
  ] },
  { versione: '1.49', cose: [
    'Il numero della scadenza più vicina si illumina quando mancano 10 giorni o meno',
    'In alto i pianeti vicini a "Oggi" sono più piccoli e quelli lontani più grandi',
    'Il riquadro rosso con le scadenze in arrivo è solo da guardare: toccandolo non si apre più niente',
  ] },
  { versione: '1.48', cose: [
    'Nelle schede create da te la descrizione è più grande, in un riquadro del colore della scheda',
  ] },
  { versione: '1.47', cose: [
    'Nei documenti tocca Carica foto: numero, data di emissione e data di scadenza si compilano da soli. Controllali prima di salvare',
    'Nei documenti puoi segnare anche la data di emissione',
  ] },
  { versione: '1.46', cose: [
    'In cima alla home le prossime scadenze girano intorno a "Oggi": toccane una per aprirla',
  ] },
  { versione: '1.45', cose: [
    'Versione di prova per controllare l\'avviso di aggiornamento su Android: il resto non cambia',
  ] },
  { versione: '1.44', cose: [
    'Su Android le schede si spostano e si eliminano di nuovo tenendole premute',
  ] },
  { versione: '1.43', cose: [
    'Su Android l\'avviso di una nuova versione resta in cima alla schermata iniziale finché non aggiorni',
    'Su Android trovi anche Cerca aggiornamenti in Impostazioni',
  ] },
  { versione: '1.42', cose: [
    'Il cestino si muove in modo più fluido, insieme al dito, e sale un po\' più in alto',
  ] },
  { versione: '1.41', cose: [
    'Il cestino parte in basso e sale quando ti avvicini, con un colore nuovo',
  ] },
  { versione: '1.40', cose: [
    'Anche dentro le schede puoi tenere premuto un veicolo, un documento o una scadenza e trascinarlo sul cestino',
    'I veicoli si possono mettere nell\'ordine che vuoi',
  ] },
  { versione: '1.39', cose: [
    'Quando elimini una scheda la domanda di conferma è più breve',
  ] },
  { versione: '1.38', cose: [
    'Il cestino nella schermata iniziale è più piccolo',
  ] },
  { versione: '1.37', cose: [
    'Tieni premuta una scheda nella schermata iniziale e trascinala sul cestino in basso per eliminarla',
  ] },
  { versione: '1.36', cose: [
    'Toccando la matita di un veicolo ora puoi anche eliminarlo',
  ] },
  { versione: '1.35', cose: [
    'Una matita su veicoli, documenti e scadenze ti porta subito alla modifica',
    'La matita accanto al titolo di una scheda ne cambia nome e icona',
    'Su iPhone, dopo ogni scadenza nuova, l\'app ti chiede di aggiungerla al calendario per avere gli avvisi',
  ] },
  { versione: '1.34', cose: [
    'Tieni premuta una scheda e trascinala per metterla dove vuoi',
    'Per cambiare nome o icona, apri la scheda',
  ] },
  { versione: '1.33', cose: [
    'Puoi avere più schede per i veicoli, per esempio una per l\'auto e una per il camper: tocca Nuova scheda e scegli Veicolo',
    'Lo stesso per i documenti, per esempio una scheda per ogni persona della famiglia',
    'Sotto l\'icona di ogni scheda c\'è quanti documenti, pagamenti o veicoli contiene',
  ] },
  { versione: '1.32', cose: [
    'La scheda Auto ora è per tutti i veicoli: prende da sola il nome e il disegno di quello che hai, per esempio Camper o Moto',
    'Ci sono anche le marche delle moto e degli scooter',
    'Al posto del triangolo c\'è una campanella con quante scadenze arrivano entro 30 giorni',
  ] },
  { versione: '1.31', cose: [
    'Accanto alla marca dell\'auto c\'è il suo simbolo, anche nell\'elenco da cui la scegli',
    'Le auto hanno disegni nuovi e colori più vivi',
  ] },
  { versione: '1.30', cose: [
    'In Documenti ogni scheda ha la sua icona e il suo colore: carta d\'identità, patente, passaporto o tessera sanitaria',
    'Quando apri una scheda, le scadenze sono scritte più grandi',
    'Ci sono nuovi tipi di auto tra cui scegliere, più moto e scooter',
    'In Impostazioni trovi Contatti, per mandare un suggerimento',
  ] },
  { versione: '1.29', cose: [
    'In Impostazioni trovi le Domande frequenti: come funziona l\'app, dove sono i dati, come fare il backup',
    'Il cerchio in cima alla schermata iniziale si vede anche quando non hai scadenze',
  ] },
  { versione: '1.28', cose: [
    'Quando esce una nuova versione, un avviso come questo ti racconta le novità',
    'Su Android l\'avviso ha anche il pulsante per aggiornare l\'app',
  ] },
];
const SITO = 'https://scadenze.ale71app.workers.dev/';
// 190000 -> 190.000
const kmBelli = v => String(v || '').replace(/\D/g, '').replace(/^0+(?=\d)/, '').replace(/\B(?=(\d{3})+$)/g, '.');
const PEZZI_TAGLIANDO = ['Olio motore', 'Filtro olio', 'Filtro aria', 'Filtro abitacolo (antipolline)', 'Filtro carburante',
  'Candele', 'Cinghia di distribuzione', 'Cinghia dei servizi', 'Liquido freni', 'Liquido di raffreddamento',
  'Pastiglie davanti', 'Pastiglie dietro', 'Dischi davanti', 'Dischi dietro', 'Ganasce', 'Pneumatici inversione', 'Batteria', 'Spazzole tergicristallo'];
const testoPezzi = s => [...(s.pezzi || []), s.pezziAltro].filter(Boolean).join(', ');
const COLORI_AUTO = [
  ['#f7f9fb', 'Bianco'], ['#15181d', 'Nero'], ['#59646f', 'Grigio'], ['#c4ccd3', 'Argento'],
  ['#e80f1e', 'Rosso'], ['#86102f', 'Bordeaux'], ['#0a55f0', 'Blu'], ['#1fb0f2', 'Azzurro'],
  ['#0a9a48', 'Verde'], ['#ffd000', 'Giallo'], ['#ff6a00', 'Arancione'], ['#7a4320', 'Marrone'],
];
const ROSSO_AUTO = '#e80f1e';
// Colori più spenti usati fino alla 1.30: le auto già salvate passano a quello nuovo corrispondente.
const COLORI_VECCHI = { '#f4f4f4': '#f7f9fb', '#222222': '#15181d', '#7f8c8d': '#59646f', '#c0c6cc': '#c4ccd3',
  '#d64545': '#e80f1e', '#7b1e3a': '#86102f', '#2a6fdb': '#0a55f0', '#5dade2': '#1fb0f2',
  '#2e9e5b': '#0a9a48', '#f1c40f': '#ffd000', '#e67e22': '#ff6a00', '#8e5b3a': '#7a4320' };
// Simbolo della marca: i file sono icons/marca-*.webp. Per quelle senza simbolo, nell'elenco si vede la sigla.
const SENZA_SIMBOLO = ['DR', 'Aprilia', 'Benelli', 'Beta', 'Gilera', 'Harley-Davidson', 'Kawasaki', 'Kymco', 'Moto Guzzi', 'MV Agusta', 'Royal Enfield', 'SYM', 'Triumph', 'Altro'];
const siglaMarca = marca => marca.length <= 3 ? marca : marca.split(/[ -]/).map(x => x[0]).join('');
const simboloMarca = marca => ![...MARCHE_AUTO, ...MARCHE_MOTO].includes(marca) || SENZA_SIMBOLO.includes(marca) ? ''
  : `<span class="marca"><img src="icons/marca-${marca.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-')}.webp" alt="" draggable="false"></span>`;
// Disegno di un'auto che si può colorare (al posto dell'emoji sempre rossa).
// Vista di lato, muso a destra, in un riquadro 120 x 60. corpo: carrozzeria; vetri: vetri scuri; montanti e porte: righe verticali (x);
// ruote: centro (x), con raggio e altezza; faro e coda: luci [x1, y1, x2, y2]; piega: riflesso sulla fiancata; sotto e sopra: parti in più.
const FORME_AUTO = {
  citycar: { nome: 'Citycar', corpo: 'M14 40C13 30 15 20 24 14C32 10 50 9 62 11C74 13 82 19 90 26C100 27 106 31 107 38C107 43 106 46 102 46H18C15 45 14 43 14 40Z',
    vetri: 'M24 26C26 18 32 14.6 42 14C58 13 69 16.5 81 26.5Z', montanti: [52], porte: [52], ruote: [33, 88], raggio: 10, faro: [98, 31, 105, 34], coda: [17, 28, 19, 22], piega: 'M20 31C45 28 75 29 96 32' },
  berlina: { nome: 'Berlina', corpo: 'M5 40C4 33 7 29 14 27C26 22 36 13 54 12C70 11 80 16 90 24C102 25 112 28 115 35C117 40 116 45 112 46H8C6 45 5 43 5 40Z',
    vetri: 'M29 25C38 18 46 15.6 55 15.5C68 15 77 19 86 25.5Z', montanti: [58], porte: [58], ruote: [27, 94], raggio: 10, faro: [105, 29.5, 113, 33], coda: [8, 30.5, 14, 28.5], piega: 'M16 31C45 28 80 28 103 31' },
  station: { nome: 'Station wagon', corpo: 'M5 40C4 32 5 25 9 18C12 13 17 12 24 11.5H58C71 11.5 80 16 90 24C102 25 112 28 115 35C117 40 116 45 112 46H8C6 45 5 43 5 40Z',
    vetri: 'M14 24.5C16 17 19 15.4 26 15.4H58C69 15.4 77 19 86 25.5Z', montanti: [35, 61], porte: [35, 61], ruote: [27, 94], raggio: 10, faro: [105, 29.5, 113, 33], coda: [7, 28, 13, 27], piega: 'M16 31C45 28 80 28 103 31' },
  suv: { nome: 'SUV', corpo: 'M6 40V24C7 15 12 10 22 9H60C72 9 78 14 88 22C102 23 112 25 114 32C115 40 115 46 111 46H10C7 46 6 43 6 40Z',
    vetri: 'M13 23.5C14 15.5 18 13 25 13H59C69 13 76 17 83 23.5Z', montanti: [33, 58], porte: [33, 58], ruote: [28, 93], raggio: 11.2, faro: [103, 26, 112, 29], coda: [8, 26, 14, 26], piega: 'M14 30C45 28 80 28 101 30' },
  monovolume: { nome: 'Monovolume', corpo: 'M8 40V22C9 12 14 8 26 7.5H52C68 7.5 80 14 96 26C106 28 111 32 112 38C112 43 111 46 107 46H12C9 46 8 43 8 40Z',
    vetri: 'M15 24C16 14 19 11.5 27 11.5H52C65 11.5 75 16 88 26Z', montanti: [35, 60], porte: [35, 60], ruote: [29, 92], raggio: 10, faro: [102, 31, 109, 35], coda: [10, 30, 10.5, 24], piega: 'M16 31C45 29 80 30 99 33' },
  furgone: { nome: 'Furgone', corpo: 'M6 40V10C6 7 8 5.5 11 5.5H76C84 5.5 88 8 92 15L98 25C108 26 113 29 114 35C115 41 114 46 110 46H10C7 46 6 43 6 40Z',
    vetri: 'M75 10H78C83 10 85 12 88 17L92 25H75Z', montanti: [], porte: [44, 71], ruote: [27, 94], raggio: 10, faro: [104, 29, 111, 32], coda: [8, 26, 8, 33], piega: 'M12 30H100' },
  microcar: { nome: 'Microcar', corpo: 'M26 40C25 28 27 16 35 11C43 7.5 58 7.5 68 11C76 14 82 20 87 27C94 28 98 32 98 38C98 43 97 46 93 46H30C27 45 26 43 26 40Z',
    vetri: 'M36 26C37 17 42 12.5 51 12C63 11.5 71 15 79 26.5Z', montanti: [57], porte: [57], ruote: [41, 83], raggio: 9.5, faro: [90, 31, 96, 34], coda: [29, 28, 30.5, 22], piega: 'M34 31C50 29 70 29 87 32' },
  cabrio: { nome: 'Cabrio', corpo: 'M4 39C4 32 8 28 17 27L30 26.5H84C103 27 115 32 117 40C117 44 115 46 111 46H9C5 46 4 43 4 39Z',
    vetri: 'M69 14.5L72 13.5L88 28H80Z', montanti: [], porte: [44, 72], ruote: [26, 94], raggio: 10.4, faro: [104, 31, 113, 35.5], coda: [6.5, 32, 14, 30], piega: 'M16 33C45 30 80 30 101 34',
    sotto: '<path d="M18 28C21 22 33 21.5 38 28Z" fill="#262c33"/><path d="M46 28L43.5 18.5Q43.3 16 46 16H48.5Q50.5 16 51 18.5L54 28Z" fill="#39424b"/><path d="M66 27.5L69.5 21" stroke="#39424b" stroke-width="2" stroke-linecap="round"/>' },
  sportiva: { nome: 'Sportiva', corpo: 'M4 38C4 30 8 27 18 26C32 18 44 14 58 14C72 14 82 20 92 27C106 29 115 33 117 40C117 44 115 46 111 46H9C5 46 4 42 4 38Z',
    vetri: 'M36 26.5C44 19.5 50 17.6 58 17.5C69 17.5 77 21 86 27.5Z', montanti: [], porte: [60], ruote: [26, 94], raggio: 10.6, faro: [104, 31.5, 113, 36], coda: [6.5, 30, 15, 28], piega: 'M16 32C45 29 80 30 100 34',
    sotto: '<path d="M5 20L19 19.5" stroke="#15181d" stroke-width="2.6" stroke-linecap="round"/><path d="M14 20V27" stroke="#15181d" stroke-width="2"/>', sopra: '<path d="M40 33L48 32L45 38H42Z" fill="#15181d" opacity=".8"/>' },
  fuoristrada: { nome: 'Fuoristrada', corpo: 'M10 40V12C10 9.5 11.5 8 14 8H70C73 8 75 9 76 12L81 23H103C107 23 109 25 109 28V42C109 45 108 46 105 46H14C11 46 10 44 10 40Z',
    vetri: 'M15 13H70L75 23.5H15Z', montanti: [33, 54], porte: [33, 54, 76], ruote: [30, 90], raggio: 12, faro: [105, 28, 107, 28], coda: [12, 27, 12, 32], piega: 'M16 28H98',
    sotto: '<rect x="4" y="15" width="7" height="20" rx="3" fill="#16191d"/><rect x="5.6" y="21" width="3" height="8" rx="1.5" fill="#8d979f"/>' },
  pickup: { nome: 'Pick-up', corpo: 'M4 38V25H46V13C46 10.5 48 9 51 9H68C75 9 79 12 84 19L88 24C103 24 113 27 115 33C116 40 115 46 111 46H9C5 46 4 43 4 38Z',
    vetri: 'M51 13.5H67C73 13.5 76 15.5 80 20L83 25H51Z', montanti: [66], porte: [46, 66], ruote: [26, 93], raggio: 11.3, faro: [105, 28.5, 112, 31], coda: [6, 28, 6, 33], piega: 'M12 30.5H100' },
  camper: { nome: 'Camper', corpo: 'M5 40V7C5 4.5 6.5 3 9 3H88C94 3 97 6 96 10C95 13 92 14 88 14.5L94 26C106 27 113 30 114 36C114 43 113 46 109 46H9C6 46 5 44 5 40Z',
    vetri: 'M76 17H85L91 26H76Z M15 11H35Q36 11 36 12V20Q36 21 35 21H15Q14 21 14 20V12Q14 11 15 11Z', montanti: [], porte: [73], ruote: [27, 93], raggio: 10, faro: [104, 30, 111, 33], coda: [7, 27, 7, 33], piega: 'M10 28H40M62 28H97',
    sopra: '<rect x="44" y="10" width="14" height="32" rx="2" fill="#fff" fill-opacity=".2" stroke="#15181d" stroke-opacity=".6" stroke-width="1"/><rect x="47" y="13" width="8" height="9" rx="1.2" fill="#1c252e"/><circle cx="55" cy="28" r="1" fill="#15181d"/>' },
  moto: { nome: 'Moto', corpo: 'M12 17C22 16.5 30 20 40 23H49C53 14 62 10.5 73 12L82 14L91 20L87 26L79 24L74 28C66 32 54 32 46 29L26 24Z', vetri: 'M80 13L86 6.5L90.5 19Z',
    montanti: [], porte: [], ruote: [26, 95], raggio: 14, altezza: 43, moto: true, faro: [88, 21, 90, 20], coda: [13, 17.5, 16, 18], piega: 'M53 17C60 14 68 14 76 16',
    sotto: '<path d="M95 43L82 17" stroke="#aeb7be" stroke-width="3.6" stroke-linecap="round"/><path d="M26 43L50 35" stroke="#59646f" stroke-width="4" stroke-linecap="round"/><path d="M44 27H74L69 45H49Z" fill="#262c33"/><path d="M50 33H70M50 37H69M50 41H68" stroke="#59646f" stroke-width="1.6"/><path d="M58 46H42L25 38" fill="none" stroke="#c4ccd3" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>',
    sopra: '<path d="M22 19.5C32 17.5 42 18.5 50 21L48 25C38 25 30 23 22 19.5Z" fill="#15181d"/><path d="M82 13L73 8.5" stroke="#15181d" stroke-width="2.6" stroke-linecap="round"/>' },
  scooter: { nome: 'Scooter', corpo: 'M15 38C14 28 21 23 34 23H54C58 23 60 26 61 30L63 38H75C80 36 82 32 80 25L77 12C81 8.5 87 10 88 15C91 25 96 32 101 37L92 38C87 45 82 47 76 47H46C46 38 40 34 32 34C26 34 20 35 15 38Z', vetri: 'M79 11C79 5 82 1.5 85.5 1C88.5 5 89 10 88 14Z',
    montanti: [], porte: [], ruote: [32, 93], raggio: 10, moto: true, faro: [87.5, 16, 88.5, 19], coda: [17, 30, 18.5, 27.5], piega: 'M26 28C36 26.5 48 26.5 55 28',
    sotto: '<path d="M93 46L85 28" stroke="#aeb7be" stroke-width="3.6" stroke-linecap="round"/>', sopra: '<path d="M20 23.5C19 19 23 17.5 30 17.5H53C60 17.5 61 20.5 59 23.5Z" fill="#15181d"/><path d="M80 12L72 9" stroke="#15181d" stroke-width="2.6" stroke-linecap="round"/>' },
};
const scurisci = (c, k) => '#' + [1, 3, 5].map(i => Math.round(parseInt(c.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
let numeroSvg = 0; // ogni disegno ha sfumature con nomi suoi, altrimenti si confondono tra loro
function svgAuto(colore, classe = '', forma = 'berlina') {
  const f = FORME_AUTO[forma] || FORME_AUTO.berlina;
  const n = ++numeroSvg, y = f.altezza || 46, r = f.raggio;
  const linea = ([x1, y1, x2, y2], c, w) => `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
  const ruota = x => `<circle cx="${x}" cy="${y}" r="${r}" fill="#16191d" stroke="#6b757e" stroke-width=".6"/><circle cx="${x}" cy="${y}" r="${r * .72}" fill="#3a424a" stroke="#cfd6dc"/>
    <path d="${[0, 72, 144, 216, 288].map(a => { const g = a * Math.PI / 180; return `M${x} ${y}l${(Math.sin(g) * r * .62).toFixed(1)} ${(-Math.cos(g) * r * .62).toFixed(1)}`; }).join('')}" stroke="#dfe5ea" stroke-width="2" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="1.6" fill="#8d979f"/>`;
  const ruote = f.ruote.map(ruota).join('');
  return `<svg class="svg-auto ${classe}" viewBox="0 0 120 60" fill="none" aria-hidden="true">
    <defs><linearGradient id="luce${n}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#fff" stop-opacity=".45"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-opacity=".38"/></linearGradient>
    <linearGradient id="vetro${n}" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#5a6d7d"/><stop offset=".5" stop-color="#1c252e"/><stop offset="1" stop-color="#10161c"/></linearGradient><clipPath id="forma${n}"><path d="${f.corpo}"/></clipPath></defs>
    <ellipse cx="60" cy="57.4" rx="50" ry="2" fill="#000" opacity=".18"/>${f.moto ? ruote : ''}${f.sotto || ''}
    <path d="${f.corpo}" fill="${colore}"/><path d="${f.corpo}" fill="url(#luce${n})" stroke="${colore === '#15181d' ? '#6b757e' : scurisci(colore, .55)}" stroke-width=".8"/>
    ${f.moto ? '' : `<g clip-path="url(#forma${n})"><path d="M0 42.5h120v5H0Z" fill="#15191e" opacity=".85"/>${f.ruote.map(x => `<circle cx="${x}" cy="${y}" r="${r + 1.8}" fill="#0d0f12"/>`).join('')}</g>`}
    <path d="${f.vetri}" fill="url(#vetro${n})"/><g clip-path="url(#forma${n})">${f.montanti.map(x => `<path d="M${x} 9V27" stroke="${scurisci(colore, .7)}" stroke-width="2"/>`).join('')}</g>
    <path d="${f.porte.map(x => `M${x} 27V42M${x - 9} 33h5`).join('')}" stroke="${colore === '#15181d' ? '#6b757e' : scurisci(colore, .5)}" stroke-width=".9" stroke-linecap="round"/>
    <path d="${f.piega}" stroke="#fff" stroke-opacity=".55" stroke-linecap="round"/>${f.sopra || ''}${f.moto ? '' : ruote}
    ${linea(f.faro, '#5c6a75', 3.4)}${linea(f.faro, '#f4fbff', 2.4)}${linea(f.coda, '#ff2b2b', 2.2)}</svg>`;
}
const SVG_MATITA = `<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>`;
const SVG_COPIA = `<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`;
const trovaAuto = id => (dati.auto || []).find(x => x.id === id);
const coloreAutoDi = s => { const au = s && trovaAuto(s.autoId); return (au && au.colore) || ROSSO_AUTO; };
const formaAutoDi = s => { const au = s && trovaAuto(s.autoId); return (au && au.forma) || 'berlina'; };
const nomeAuto = au => au ? [au.marca && au.marca !== 'Altro' ? au.marca : '', au.targa].filter(Boolean).join(' · ') || 'Veicolo' : 'Veicolo';
// Scheda dei veicoli: vuota si chiama VEICOLI. Se sono tutti dello stesso genere prende il loro nome (tre auto = AUTO),
// se sono mescolati torna VEICOLI con i disegni, al massimo tre. Un nome scelto a mano vince sempre.
const GENERI_VEICOLO = { moto: ['MOTO'], scooter: ['SCOOTER'], camper: ['CAMPER'], furgone: ['FURGONE', 'FURGONI'] };
const genereVeicolo = v => GENERI_VEICOLO[v.forma] ? v.forma : 'auto';
const generiDiversi = lista => [...new Set(lista.map(genereVeicolo))];
// Le schede dei veicoli possono essere più di una: quella di base e quelle create dall'utente (colori: true senza base).
// Ogni veicolo ricorda la sua in `scheda`; se manca, sta in quella di base. Le schede create non restano mai vuote.
const schedaDi = v => { const a = v.scheda && trovaArea(v.scheda); return a && a.colori ? a.id : 'auto'; };
const veicoliDi = id => (dati.auto || []).filter(v => schedaDi(v) === id);
const schedeVeicoli = () => dati.aree.filter(a => a.colori && (!a.base || veicoliDi(a.id).length));
// Le schede di base eliminate dall'utente restano nei dati, vuote e nascoste: si rimettono da "Nuova scheda".
const nascosta = a => !!a.nascosta && !dati.scadenze.some(s => s.areaId === a.id) && !(a.colori && veicoliDi(a.id).length);
// La scheda di base vuota non si mostra se i veicoli stanno tutti nelle altre.
const schedaVisibile = a => !nascosta(a) && (a.id !== 'auto' || veicoliDi('auto').length || !dati.aree.some(x => x.colori && !x.base));
// Domanda breve voluta da Ale, con il nome non tutto in maiuscolo: SCOOTER diventa Scooter.
const domandaElimina = a => `Sei sicuro di eliminare la scheda "${nomeArea(a).toLowerCase().replace(/(^|\s)\S/g, l => l.toUpperCase())}"?`;
// Elimina una scheda dalla home con tutto quello che contiene. Restituisce false se l'utente ci ripensa.
function eliminaScheda(a) {
  const veicoli = a.colori ? veicoliDi(a.id) : [], sue = dati.scadenze.filter(s => s.areaId === a.id);
  if (!confirm(domandaElimina(a))) return false;
  sue.forEach(s => cancellaFotoDi(s.id));
  if (a.qr) fotoCancella(a.id + '-qr');
  const via = veicoli.map(v => v.id);
  dati.scadenze = dati.scadenze.filter(s => s.areaId !== a.id);
  dati.auto = (dati.auto || []).filter(v => !via.includes(v.id));
  dati.tagliandi = (dati.tagliandi || []).filter(x => !via.includes(x.autoId));
  if (a.base) {
    const base = AREE_BASE.find(b => b.id === a.id);
    delete a.nomeMio; delete a.iconaMia;
    Object.assign(a, base, { nascosta: true });
  } else dati.aree = dati.aree.filter(x => x.id !== a.id);
  salva(); toast('Scheda eliminata');
  return true;
}
function spostaVeicolo(v, id) {
  // Se quella di base è libera si usa lei, senza crearne un'altra.
  if (id === 'nuova' && !veicoliDi('auto').length && !trovaArea('auto').nomeMio) id = 'auto';
  if (id === 'nuova') {
    const { base, ...campi } = AREE_BASE[0];
    id = nuovoId(); dati.aree.push({ ...campi, id });
  }
  if (id === 'auto') delete v.scheda; else v.scheda = id;
  dati.scadenze.forEach(s => { if (s.autoId === v.id) s.areaId = id; });
  togliSchedeVuote();
  return id;
}
function togliSchedeVuote() { dati.aree = dati.aree.filter(a => a.base || !a.colori || veicoliDi(a.id).length); }
function nomeAutomatico(a) {
  const suoi = veicoliDi(a.id), generi = generiDiversi(suoi);
  if (generi.length !== 1) return 'VEICOLI';
  const [uno, tanti] = GENERI_VEICOLO[generi[0]] || ['AUTO'];
  return suoi.length > 1 && tanti ? tanti : uno;
}
function nomeArea(a) {
  if (!a.colori || a.nomeMio) return a.nome;
  const nome = nomeAutomatico(a), suoi = veicoliDi(a.id);
  // Due schede con lo stesso nome (due auto separate): si aggiunge la marca, AUTO FIAT.
  const doppio = suoi.length === 1 && schedeVeicoli().some(x => x.id !== a.id && !x.nomeMio && nomeAutomatico(x) === nome);
  return doppio && suoi[0].marca && suoi[0].marca !== 'Altro' ? nome + ' ' + suoi[0].marca.toUpperCase() : nome;
}
function iconaArea(a) {
  if (!a.colori) {
    // Documenti, pagamenti e schede create: sotto l'icona quanti ce ne sono, se più di uno.
    const n = attive().filter(s => s.areaId === a.id).length;
    return n > 1 ? `<span class="icona-contata">${iconaHtml(a.icona)}<small>${n}</small></span>` : iconaHtml(a.icona);
  }
  const veicoli = veicoliDi(a.id), generi = generiDiversi(veicoli);
  // Il primo veicolo di ogni genere, al massimo tre; con la scheda vuota un'auto e una moto di esempio.
  // Sotto i disegni c'è quanti veicoli sono in tutto, se più di uno.
  const disegno = v => svgAuto(v.colore || ROSSO_AUTO, '', v.forma);
  if (!generi.length) return `<span class="due-veicoli">${disegno({ colore: '#0a55f0', forma: 'berlina' })}${disegno({ forma: 'moto' })}</span>`;
  const [primo, ...altri] = generi.slice(0, 3).map(g => disegno(veicoli.find(v => genereVeicolo(v) === g)));
  const totale = veicoli.length > 1 ? `<small>${veicoli.length}</small>` : '';
  if (!altri.length) return `<span class="veicolo-contato">${primo}${totale}</span>`;
  return `<span class="due-veicoli contati">${primo}<span class="accanto">${altri.join('')}</span>${totale}</span>`;
}
async function copia(testo) {
  try { await navigator.clipboard.writeText(testo); }
  catch {
    const t = document.createElement('textarea'); t.value = testo; document.body.appendChild(t);
    t.select(); document.execCommand('copy'); t.remove();
  }
  toast('Copiato! ' + testo);
}

const mioNome = () => (dati && dati.impostazioni && dati.impostazioni.nome) || '';
const esempioNome = () => 'es. ' + (mioNome() || 'Mario');
const AREA_NUOVA = { importo: true, rif: 'Riferimento', rifNuovo: 'Nuovo', rifEs: 'es. nome, luogo, persona' };

// App Android (APK): stesse schermate, ma notifiche vere al posto del calendario.
const NATIVO = !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform());
const PLUGIN = NATIVO ? window.Capacitor.Plugins : {};

const RIPETIZIONI = [
  [0, 'Nessuna'], [1, 'Ogni mese'], [3, 'Ogni 3 mesi'], [6, 'Ogni 6 mesi'],
  [12, 'Ogni anno'], [24, 'Ogni 2 anni'], [60, 'Ogni 5 anni'],
];
const AVVISI_POSSIBILI = [60, 30, 15, 7, 3, 1, 0];
// Icone per le schede, divise per gruppo. La 📹 viene mostrata come webcam disegnata (vedi iconaHtml).
const GRUPPI_ICONE = [
  ['Casa', ['🏠', '🔑', '💡', '🔥', '💧', '🧺', '🛋️', '🪴', '🔧', '📦']],
  ['Tecnologia', ['💻', '🖥️', '📹', '📱', '📺', '🖨️', '🎮', '🎧', '⌚', '📷', '🌐', '☁️']],
  ['Soldi e lavoro', ['💳', '🏦', '🧾', '💼', '🛡️', '🛒', '📅', '✉️']],
  ['Persona e famiglia', ['💊', '🩺', '🦷', '👓', '💅', '💇', '👶', '🎓', '🐶', '🐱', '🎂', '🎁']],
  ['Sport e tempo libero', ['⚽', '🏋️', '🚲', '🏍️', '✈️', '🏖️', '🎬', '🎵', '📚', '🍽️']],
];
const ICONE = GRUPPI_ICONE.flatMap(g => g[1]);
const SVG_WEBCAM = '<svg class="svg-webcam" viewBox="0 0 48 48" role="img" aria-label="Webcam"><path d="M24 33v7M13 43q0-4 11-4t11 4Z" fill="#5b6675" stroke="#5b6675" stroke-width="3" stroke-linejoin="round"/><circle cx="24" cy="20" r="16" fill="#e9edf2" stroke="#8894a5" stroke-width="2"/><circle cx="24" cy="20" r="9.5" fill="#1f2937"/><circle cx="24" cy="20" r="5" fill="#2f6fb5"/><circle cx="21.5" cy="17.5" r="1.8" fill="#fff"/><circle cx="35" cy="20" r="1.5" fill="#e23b3b"/></svg>';
const SVG_QR = '<svg class="svg-doc" viewBox="0 0 48 48" role="img" aria-label="QR code"><rect x="3" y="3" width="42" height="42" rx="5" fill="#fff"/><g fill="none" stroke="#15181d" stroke-width="3"><path d="M9.5 9.5h10v10h-10ZM28.5 9.5h10v10h-10ZM9.5 28.5h10v10h-10Z"/></g><path d="M13 13h3v3h-3ZM32 13h3v3h-3ZM13 32h3v3h-3ZM23 8h3v6h-3ZM23 17h3v3h-3ZM8 23h6v3H8ZM17 23h6v3h-6ZM26 23h5v3h-5ZM35 23h5v3h-5ZM23 29h4v4h-4ZM30 29h4v4h-4ZM37 29h3v6h-3ZM26 36h5v4h-5ZM34 37h6v3h-6Z" fill="#15181d"/></svg>';
const iconaHtml = i => i === '📹' ? SVG_WEBCAM : i === 'QR' ? SVG_QR : esc(i);

// Disegno e colore della scheda di ogni documento: si scelgono da soli in base al tipo.
const svgDoc = dentro => `<svg class="svg-doc" viewBox="0 0 48 48" aria-hidden="true">${dentro}</svg>`;
const DISEGNI_DOC = [
  [/identit/i, svgDoc('<rect x="2" y="9" width="44" height="30" rx="4" fill="#d5e8f3" stroke="#5f93b3" stroke-width="1.6"/><path d="M2.8 13q0-3.2 3.2-3.2h36q3.2 0 3.2 3.2v2.6H2.8Z" fill="#3f7ea6"/><rect x="6" y="19" width="13" height="16" rx="1.6" fill="#fff"/><circle cx="12.5" cy="24.6" r="3.1" fill="#6b7f8c"/><path d="M7.4 35q0-6 5.1-6t5.1 6Z" fill="#6b7f8c"/><path d="M23 21.5h18M23 26h13" stroke="#4c7690" stroke-width="2" stroke-linecap="round"/><rect x="33" y="29.5" width="8" height="6" rx="1.3" fill="#e5b93c" stroke="#b08a1e" stroke-width=".8"/><path d="M23 33h6" stroke="#4c7690" stroke-width="2" stroke-linecap="round"/>'), 'blu'],
  [/patente/i, svgDoc('<rect x="2" y="9" width="44" height="30" rx="4" fill="#f8cfd6" stroke="#c9788a" stroke-width="1.6"/><rect x="5" y="12" width="11" height="8" rx="1.2" fill="#24479b"/><circle cx="10.5" cy="16" r="2.3" fill="none" stroke="#ffd43b" stroke-width="1.1" stroke-dasharray="1 .8"/><path d="M20 14.5h21M20 18.5h14" stroke="#b05c70" stroke-width="2" stroke-linecap="round"/><rect x="5" y="23" width="11" height="13" rx="1.4" fill="#fff"/><circle cx="10.5" cy="27.6" r="2.6" fill="#8a6670"/><path d="M6.3 36q0-5 4.2-5t4.2 5Z" fill="#8a6670"/><path d="M20 33v-3.4q0-1.6 1.6-1.8l2.4-.4 2.6-3.6q.6-.8 1.6-.8h5.6q1 0 1.7.8l2.7 3.6 2.4.4q1.4.3 1.4 1.8V33Z" fill="#9c3550"/><path d="M26.4 27.4l1.9-2.5h2.2v2.5Zm5.8-2.5h1.7l2 2.5h-3.7Z" fill="#f8e3e7"/><circle cx="25.4" cy="33" r="2.5" fill="#3b1d26"/><circle cx="36.8" cy="33" r="2.5" fill="#3b1d26"/>'), 'rosa'],
  [/passaporto/i, svgDoc('<rect x="9" y="3" width="30" height="42" rx="3.5" fill="#7d1f33" stroke="#561122" stroke-width="1.6"/><path d="M13.2 4v40" stroke="#561122" stroke-width="1.4"/><g fill="none" stroke="#edc55b" stroke-width="1.5" stroke-linecap="round"><path d="M19 9.5h14"/><circle cx="26" cy="22.5" r="7.6"/><ellipse cx="26" cy="22.5" rx="3.4" ry="7.6"/><path d="M18.4 22.5h15.2M19.8 18.2h12.4M19.8 26.8h12.4M20 35.5h12"/></g><rect x="23" y="38.4" width="6" height="3.4" rx=".8" fill="#edc55b"/>'), 'bordeaux'],
  [/codice fiscale|tessera sanitaria/i, svgDoc('<rect x="2" y="9" width="44" height="30" rx="4" fill="#e6f4ea" stroke="#4f9a72" stroke-width="1.6"/><path d="M2.8 13q0-3.2 3.2-3.2h36q3.2 0 3.2 3.2v5.6H2.8Z" fill="#2c7fb8"/><path d="M8 14.2h15" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/><path d="M38 11v6.4M34.8 14.2h6.4" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/><path d="M7.5 23.5h8.6M11.8 23.5v11M27 25q-1-1.8-3.6-1.8-3.4 0-3.4 2.7 0 2.4 3.6 2.9 3.8.5 3.8 3 0 2.6-3.6 2.6-3 0-3.9-2" fill="none" stroke="#1f6b45" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M33 23v12M35.6 23v12M39 23v12M41.4 23v12" stroke="#33443b" stroke-width="1.4"/>'), 'petrolio'],
];
// Con il tipo "Altro" conta la descrizione, per chi ha scritto lì per esempio "Passaporto".
const modelloDocumento = s => {
  const nome = s.tipo && s.tipo !== 'Altro' ? s.tipo : s.nome || '';
  return DISEGNI_DOC.find(([quale]) => quale.test(nome));
};
// Veicoli e Altri pagamenti: il tipo si sceglie toccando un riquadro colorato, non da un menu (voluto da Ale).
const TIPI_VEICOLO = { Revisione: ['🔍', 'petrolio'], Bollo: ['🧾', 'rosso'], Assicurazione: ['🛡️', 'blu'], Tagliando: ['🔧', 'arancio'], Altro: ['📌', 'viola'] };
const TIPI_PAGAMENTO = { Bolletta: ['💡', 'giallo'], Abbonamento: ['📺', 'viola'], Rata: ['💳', 'blu'], Tassa: ['🧾', 'rosso'], Altro: ['💶', 'petrolio'] };
const riquadroTipo = (tavola, tipo, scelto, attributi = '') => { const [ico, tinta] = tavola[tipo] || tavola.Altro;
  return `<button type="button" role="radio" aria-checked="${scelto}" class="tinta-${tinta}" ${attributi}><span aria-hidden="true">${ico}</span>${esc(tipo)}</button>`; };
const iconaDocumento = s => (modelloDocumento(s) || [])[1] || iconaHtml((trovaArea(s.areaId) || {}).icona || '📄');
const tintaDocumento = s => 'tinta-' + ((modelloDocumento(s) || [])[2] || 'viola');

// ---------- Dati ----------
function caricaDati() {
  try {
    const d = JSON.parse(localStorage.getItem(CHIAVE));
    if (d && d.aree && d.scadenze) return aggiorna(d);
  } catch (e) { /* dati assenti o rovinati: si riparte */ }
  return { aree: AREE_BASE.map(a => ({ ...a })), scadenze: [],
    impostazioni: { avvisi: [30, 7, 0], ora: '09:00' } };
}
// Porta i dati salvati con le versioni precedenti al formato nuovo.
function aggiorna(d) {
  d.aree = d.aree.map(a => {
    const base = AREE_BASE.find(b => b.id === a.id && a.base);
    return base ? { ...a, ...base, ...(a.nomeMio ? { nome: a.nomeMio } : {}), ...(a.iconaMia ? { icona: a.iconaMia } : {}) } : a.colori ? { ...AREE_BASE[0], ...a, base: undefined, tipi: AREE_BASE[0].tipi }
      : a.aRiquadri ? { ...AREE_BASE[1], ...a, base: undefined, tipi: AREE_BASE[1].tipi } : { ...AREA_NUOVA, ...a };
  });
  d.scadenze.forEach(s => {
    if (s.veicolo && !s.rif) s.rif = s.veicolo;
    delete s.veicolo;
    if (s.rif === undefined) s.rif = '';
  });
  // Chi ha salvato la scheda senza cambiarle nome non ha scelto lui "AUTO".
  d.aree.forEach(a => { if (a.id === 'auto' && a.nomeMio === 'AUTO') { delete a.nomeMio; a.nome = 'VEICOLI'; } });
  // Le scadenze delle auto vanno sotto la loro auto (una scheda per ogni auto).
  if (!d.auto) d.auto = [];
  d.scadenze.filter(s => s.areaId === 'auto' && !s.autoId).forEach(s => {
    const targa = (s.rif || '').trim();
    let au = d.auto.find(x => (x.targa || '').toUpperCase() === targa.toUpperCase());
    if (!au) {
      au = { id: Math.random().toString(36).slice(2, 10), titolare: '', marca: '', targa: targa.toUpperCase(),
        colore: (d.coloriAuto || {})[targa] || ROSSO_AUTO };
      d.auto.push(au);
    }
    s.autoId = au.id;
  });
  // Le scadenze stanno sempre nella stessa scheda del loro veicolo.
  d.scadenze.forEach(s => {
    const v = s.autoId && d.auto.find(x => x.id === s.autoId);
    if (v) s.areaId = d.aree.some(a => a.id === v.scheda && a.colori) ? v.scheda : 'auto';
  });
  [...d.auto, ...d.aree].forEach(x => { if (COLORI_VECCHI[x.colore]) x.colore = COLORI_VECCHI[x.colore]; });
  return d;
}
const primaVolta = !localStorage.getItem(CHIAVE); // nessun dato: app appena installata
let dati = caricaDati();
function salva() {
  localStorage.setItem(CHIAVE, JSON.stringify(dati));
  if (NATIVO) { clearTimeout(salva.t); salva.t = setTimeout(programmaNotifiche, 500); }
}
// ---------- Aspetto ----------
// Un solo aspetto, nero con schede verdi e colorate (voluto da Ale): i colori sono in cima a style.css.
// Su Android ora, batteria ecc. in alto devono restare chiari.
if (NATIVO && PLUGIN.SystemBars) PLUGIN.SystemBars.setStyle({ style: 'DARK' }).catch(() => {});
// Colore di ogni scheda: fisso per quelle di base, a rotazione per quelle create.
const TINTE = ['giallo', 'rosso', 'arancio'];
const TINTE_BASE = { auto: 'verde', documenti: 'blu', pagamenti: 'petrolio' };
const tintaArea = a => 'tinta-' + (TINTE_BASE[a.colori ? 'auto' : a.aRiquadri ? 'documenti' : a.id] || a.tinta || TINTE[Math.max(0, dati.aree.filter(x => !x.base && !x.colori && !x.aRiquadri).indexOf(a)) % TINTE.length]);
const nuovoId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const trovaArea = id => dati.aree.find(a => a.id === id);
const trovaScadenza = id => dati.scadenze.find(s => s.id === id);
// Scadenze passate che non si ripetono: spariscono dall'app e finiscono nell'archivio "Scadute".
const archiviata = s => !s.ripeti && giorniMancanti(s.data) < 0;
// Tutte quelle passate: le archiviate e quelle che si ripetono, ancora da rinnovare.
const passata = s => giorniMancanti(s.data) < 0;
const attive = () => dati.scadenze.filter(s => !archiviata(s));
// "Sta per scadere" = da oggi ai prossimi 30 giorni (le scadute non contano).
const imminente = s => { const g = giorniMancanti(s.data); return g >= 0 && g <= 30; };
const perData = (a, b) => a.data.localeCompare(b.data);
const SVG_CAMPANELLA = '<svg class="campanella" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.6a1.6 1.6 0 0 1 1.6 1.7A6.4 6.4 0 0 1 18.4 10.5c0 4.6 1.6 5.7 2.2 6.7a.9.9 0 0 1-.8 1.3H4.2a.9.9 0 0 1-.8-1.3c.6-1 2.2-2.1 2.2-6.7a6.4 6.4 0 0 1 4.8-6.2A1.6 1.6 0 0 1 12 2.6ZM9.6 20a2.5 2.5 0 0 0 4.8 0Z" fill="#ffd23f"/></svg>';
// In alto a destra nella scheda: campanella con quante scadenze arrivano entro 30 giorni.
function campanella(lista) {
  const n = lista.filter(imminente).length;
  return n ? `<span class="avviso-vicine" role="img" aria-label="${n} entro 30 giorni">${SVG_CAMPANELLA}<b>${n}</b></span>` : '';
}
const contaScadenze = (lista, vuoto, passate = 0) => lista.length ? `${lista.length} ${lista.length === 1 ? 'scadenza' : 'scadenze'}` : passate ? `${passate} ${passate === 1 ? 'scaduta' : 'scadute'}` : vuoto;

// ---------- Date ----------
function oggi() { const d = new Date(); d.setHours(0, 0, 0, 0); return d; }
function daTesto(t) { const [a, m, g] = t.split('-').map(Number); return new Date(a, m - 1, g); }
function aTesto(d) {
  return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
}
function giorniMancanti(t) { return Math.round((daTesto(t) - oggi()) / 86400000); }
function dataBella(t) {
  return daTesto(t).toLocaleDateString('it-IT', { day: 'numeric', month: 'long', year: 'numeric' });
}
function aggiungiMesi(t, mesi) {
  const d = daTesto(t); const giorno = d.getDate();
  d.setDate(1); d.setMonth(d.getMonth() + mesi);
  const ultimo = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
  d.setDate(Math.min(giorno, ultimo));
  return aTesto(d);
}
// Bollo: si sceglie solo il mese in cui scade ("2027-08"); si paga entro l'ultimo giorno del mese dopo.
function pagaBolloEntro(mese) { const [a, m] = mese.split('-').map(Number); return aTesto(new Date(a, m + 1, 0)); }
function meseBello(mese) { const [a, m] = mese.split('-'); return MESI[m - 1] + ' ' + a; }
// Tariffe del bollo per le auto, in € per kW: [Euro 0, 1, 2, 3, 4, 5, 6] per i primi 100 kW, poi per ogni kW in più.
// Dai tariffari 2026 di ACI e Regioni (Piemonte 2025; Calabria, Liguria, Marche, Molise e Veneto: ultima tabella pubblicata). Da ricontrollare ogni anno.
const ANNO_TARIFFE = 2026;
const T_BASE = [[3, 2.9, 2.8, 2.7, 2.58, 2.58, 2.58], [4.5, 4.35, 4.2, 4.05, 3.87, 3.87, 3.87]];
const T_PIU_10 = [[3.3, 3.19, 3.08, 2.97, 2.84, 2.84, 2.84], [4.95, 4.79, 4.62, 4.46, 4.26, 4.26, 4.26]];
const T_PIU_21 = [[3.63, 3.51, 3.39, 3.27, 3.12, 3.12, 3.12], [5.45, 5.27, 5.08, 4.91, 4.69, 4.69, 4.69]];
const T_MARCHE = [[3.24, 3.13, 3.02, 2.92, 2.79, 2.79, 2.79], [4.86, 4.7, 4.54, 4.37, 4.18, 4.18, 4.18]];
// In Piemonte la tariffa dipende dalla potenza dell'auto: fino a 53, 100, 130 kW e oltre.
const tariffaPiemonte = kw => kw <= 53 ? T_BASE : kw <= 100 ? [[3.18, 3.07, 2.97, 2.86, 2.73, 2.73, 2.73], T_BASE[1]] : kw <= 130 ? T_MARCHE : T_PIU_10;
const TARIFFE_BOLLO = {
  Abruzzo: T_PIU_21, Basilicata: T_BASE, Calabria: T_PIU_10, Campania: T_PIU_21,
  'Emilia-Romagna': [[3.3, 3.19, 3.07, 2.97, 2.84, 2.84, 2.84], [4.9, 4.78, 4.62, 4.45, 4.26, 4.26, 4.26]],
  'Friuli-Venezia Giulia': T_BASE, Lazio: T_PIU_10, Liguria: T_PIU_10, Lombardia: T_BASE, Marche: T_MARCHE,
  Molise: [[3.53, 3.38, 3.24, 3.09, 2.76, 2.76, 2.76], [5.3, 5.07, 4.85, 4.63, 4.14, 4.14, 4.14]],
  Piemonte: tariffaPiemonte,
  'Provincia di Bolzano': [[2.7, 2.61, 2.52, 2.43, 2.32, 2.09, 1.96], [4.05, 3.92, 3.78, 3.65, 3.48, 3.13, 2.94]],
  'Provincia di Trento': [[3, 2.9, 2.8, 2.7, 2.58, 2.06, 1.96], [4.5, 4.35, 4.2, 4.05, 3.87, 3.1, 2.95]],
  Puglia: T_BASE, Sardegna: T_BASE, Sicilia: T_BASE,
  Toscana: [[3.47, 3.35, 3.23, 3.12, 2.71, 2.71, 2.71], [5.45, 5.37, 5.08, 4.91, 4.26, 4.26, 4.26]],
  Umbria: T_BASE, "Valle d'Aosta": T_BASE, Veneto: T_PIU_10,
};
function stimaBollo(regione, euro, kw) {
  const t = TARIFFE_BOLLO[regione], [fino, oltre] = typeof t === 'function' ? t(kw) : t;
  return Math.round((Math.min(kw, 100) * fino[euro] + Math.max(0, kw - 100) * oltre[euro]) * 100) / 100;
}
const numeroKw = v => { const n = parseFloat(String(v).replace(',', '.')); return n > 0 && n < 2000 ? n : 0; };
// La volta dopo di una scadenza. Per il bollo si sposta il mese, così il termine resta sempre a fine mese.
function dataDopo(s, mesi) { return s.meseBollo ? pagaBolloEntro(aggiungiMesi(s.meseBollo + '-01', mesi).slice(0, 7)) : aggiungiMesi(s.data, mesi); }
function colore(giorni) { return giorni <= 7 ? 'rosso' : giorni <= 30 ? 'giallo' : 'verde'; }
function testoGiorni(g) {
  if (g < 0) return g === -1 ? 'scaduta ieri' : `scaduta da ${-g} giorni`;
  if (g === 0) return 'scade oggi';
  if (g === 1) return 'domani';
  return `tra ${g} giorni`;
}
function testoAvviso(g) { return g === 0 ? 'il giorno stesso' : g === 1 ? '1 giorno prima' : `${g} giorni prima`; }

// ---------- Utilità ----------
function esc(t) {
  return String(t ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
function titoloScadenza(s) {
  if (s.autoId) {
    const au = trovaAuto(s.autoId);
    return (s.tipo || 'Scadenza') + (s.nome ? ' – ' + s.nome : '') + ' (' + nomeAuto(au) + ')';
  }
  let t = s.nome || s.tipo || 'Scadenza';
  if (s.nome && s.tipo && s.tipo !== 'Altro' && !s.nome.toLowerCase().includes(s.tipo.toLowerCase())) t = s.tipo + ' – ' + s.nome;
  if (s.rif) t += ' (' + s.rif + ')';
  return t;
}
// ---------- Menu a ruota (come la sveglia dell'iPhone) ----------
const ALTEZZA_VOCE = 40;
// colonne: [{ voci: [testo...], indice }] -> Promise con gli indici scelti (o null se annullato)
function apriRuota(titolo, colonne) {
  return new Promise(fine => {
    const sfondo = document.createElement('div'); sfondo.className = 'ruota-sfondo';
    sfondo.innerHTML = `<div class="ruota-box">
      <div class="ruota-testa"><button type="button" class="ruota-annulla">Annulla</button><b>${esc(titolo)}</b><button type="button" class="ruota-ok">Fatto</button></div>
      <div class="ruota-colonne"><div class="ruota-lente"></div>${colonne.map(c => `<div class="ruota">${c.voci.map(v => `<div class="ruota-voce">${esc(v)}</div>`).join('')}</div>`).join('')}</div></div>`;
    document.body.appendChild(sfondo);
    const ruote = [...sfondo.querySelectorAll('.ruota')];
    ruote.forEach((r, i) => {
      r.scrollTop = colonne[i].indice * ALTEZZA_VOCE;
      r.querySelectorAll('.ruota-voce').forEach((v, k) => v.onclick = () => r.scrollTo({ top: k * ALTEZZA_VOCE, behavior: 'smooth' }));
    });
    const chiudi = val => { sfondo.remove(); fine(val); };
    sfondo.querySelector('.ruota-annulla').onclick = () => chiudi(null);
    sfondo.onclick = e => { if (e.target === sfondo) chiudi(null); };
    sfondo.querySelector('.ruota-ok').onclick = () => chiudi(ruote.map((r, i) =>
      Math.max(0, Math.min(colonne[i].voci.length - 1, Math.round(r.scrollTop / ALTEZZA_VOCE)))));
  });
}
// Elenco delle marche con il simbolo davanti: il menu del telefono non può mostrare immagini.
function apriMarche(attuale, marche) {
  return new Promise(fine => {
    const sfondo = document.createElement('div'); sfondo.className = 'ruota-sfondo';
    sfondo.innerHTML = `<div class="ruota-box">
      <div class="ruota-testa"><button type="button" class="ruota-annulla">Annulla</button><b>Scegli la marca</b><span class="ruota-vuoto"></span></div>
      <div class="elenco-marche">${marche.map(m => `<button type="button" data-marca="${esc(m)}" class="${m === attuale ? 'scelto' : ''}">
        ${simboloMarca(m) || `<span class="marca senza">${m === 'Altro' ? '•••' : esc(siglaMarca(m))}</span>`}<span>${esc(m)}</span></button>`).join('')}</div></div>`;
    document.body.appendChild(sfondo);
    const scelta = sfondo.querySelector('.scelto');
    if (scelta) scelta.scrollIntoView({ block: 'center' });
    const chiudi = val => { window.removeEventListener('hashchange', annulla); sfondo.remove(); fine(val); };
    const annulla = () => chiudi(null);
    window.addEventListener('hashchange', annulla); // tasto indietro del telefono
    sfondo.querySelector('.ruota-annulla').onclick = annulla;
    sfondo.onclick = e => {
      const b = e.target.closest('[data-marca]');
      if (b) chiudi(b.dataset.marca); else if (e.target === sfondo) annulla();
    };
  });
}
const MESI = ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre'];
// Campo data: un tasto che apre le ruote giorno / mese / anno. Il valore sta in un campo nascosto con lo stesso id.
const campoData = (id, valore) => `<input type="hidden" id="${id}" value="${esc(valore || '')}">
  <button type="button" class="campo-data" data-per="${id}">${valore ? dataBella(valore) : 'Scegli la data'}</button>`;
// Campo del bollo: solo mese e anno. Il valore è "2027-08".
const campoMese = (id, valore) => `<input type="hidden" id="${id}" value="${esc(valore || '')}">
  <button type="button" class="campo-data" data-mese-per="${id}">${valore ? meseBello(valore) : 'Scegli il mese'}</button>`;
// Data di scadenza già passata: si chiede conferma (voluto da Ale). true = inseriscila, false = ne scelgo un'altra, null = tornato indietro.
function confermaPassata(data) {
  return new Promise(fine => {
    const box = document.createElement('div'); box.className = 'novita';
    box.innerHTML = `<div class="novita-box" role="dialog" aria-modal="true" aria-labelledby="passata-titolo">
      <h2 id="passata-titolo">⚠️ Data già passata</h2>
      <p>Il <b>${dataBella(data)}</b> è già passato (${testoGiorni(giorniMancanti(data))}). Sei sicuro di volerla inserire?</p>
      <button type="button" class="btn" id="passata-si">Sì, inseriscila</button>
      <button type="button" class="btn secondario" id="passata-no">No, scelgo un'altra data</button></div>`;
    document.body.appendChild(box);
    const chiudi = v => { window.removeEventListener('hashchange', indietro); box.remove(); fine(v); };
    const indietro = () => chiudi(null);
    window.addEventListener('hashchange', indietro);
    box.querySelector('#passata-si').onclick = () => chiudi(true);
    box.querySelector('#passata-no').onclick = () => chiudi(false);
  });
}
// Dopo la ruota: vero se la data va bene. Con "No" riapre la ruota.
async function dataAccettata(b, inp, data) {
  if (giorniMancanti(data) >= 0 || inp.dataset.confermata === data) return true;
  const si = await confermaPassata(data);
  if (si) inp.dataset.confermata = data;
  else if (si === false) b.click();
  return !!si;
}
document.addEventListener('click', async e => {
  const b = e.target.closest('[data-mese-per]'); if (!b) return;
  const inp = document.getElementById(b.dataset.mesePer);
  const d = inp.value ? daTesto(inp.value + '-01') : new Date(), anni = [];
  for (let y = Math.min(new Date().getFullYear() - 5, d.getFullYear()); y <= new Date().getFullYear() + 10; y++) anni.push(String(y));
  const r = await apriRuota('Mese del bollo', [{ voci: MESI, indice: d.getMonth() }, { voci: anni, indice: anni.indexOf(String(d.getFullYear())) }]);
  if (!r) return;
  const scelto = anni[r[1]] + '-' + String(r[0] + 1).padStart(2, '0');
  if (!await dataAccettata(b, inp, pagaBolloEntro(scelto))) return;
  inp.value = scelto;
  b.textContent = meseBello(inp.value);
  inp.dispatchEvent(new Event('change'));
});
document.addEventListener('click', async e => {
  const b = e.target.closest('.campo-data[data-per]'); if (!b) return;
  const inp = document.getElementById(b.dataset.per);
  const d = inp.value ? daTesto(inp.value) : new Date();
  const primoAnno = Math.min(2000, d.getFullYear()); const anni = [];
  for (let y = primoAnno; y <= new Date().getFullYear() + 30; y++) anni.push(String(y));
  const giorni = Array.from({ length: 31 }, (_, i) => String(i + 1));
  const r = await apriRuota('Scegli la data', [
    { voci: giorni, indice: d.getDate() - 1 }, { voci: MESI, indice: d.getMonth() }, { voci: anni, indice: anni.indexOf(String(d.getFullYear())) }]);
  if (!r) return;
  const anno = Number(anni[r[2]]); const mese = r[1];
  const giorno = Math.min(r[0] + 1, new Date(anno, mese + 1, 0).getDate());
  const scelta = aTesto(new Date(anno, mese, giorno));
  // Solo la data di scadenza: emissione e tagliandi sono per forza nel passato.
  if (inp.id === 'data' && !await dataAccettata(b, inp, scelta)) return;
  inp.value = scelta;
  b.textContent = dataBella(inp.value);
  inp.dispatchEvent(new Event('change'));
});
// Avvisi: tutte le scelte in elenco, ognuna con un pallino (grigio = no, nero = sì).
const campoAvvisi = lista => `<div class="avvisi-scelti" id="avvisi-box" data-valori="${[...lista].sort((a, b) => b - a).join(',')}"></div>`;
const leggiAvvisi = () => ($('#avvisi-box').dataset.valori || '').split(',').filter(x => x !== '').map(Number);
function attivaAvvisi(quandoCambia) {
  const box = $('#avvisi-box');
  const disegna = () => {
    const v = leggiAvvisi();
    box.innerHTML = AVVISI_POSSIBILI.map(g => `<button type="button" class="avviso-scelta ${v.includes(g) ? 'si' : ''}" data-g="${g}" aria-pressed="${v.includes(g)}">
      <span class="pallino-scelta"></span>${testoAvviso(g)}</button>`).join('');
    box.querySelectorAll('[data-g]').forEach(x => x.onclick = () => {
      const g = Number(x.dataset.g);
      imposta(v.includes(g) ? v.filter(y => y !== g) : [...v, g]);
    });
  };
  const imposta = nuovi => { box.dataset.valori = [...nuovi].sort((a, b) => b - a).join(','); disegna(); if (quandoCambia) quandoCambia(leggiAvvisi()); };
  disegna();
}

function toast(msg) {
  const el = document.getElementById('avviso-rapido');
  el.textContent = msg; el.hidden = false;
  clearTimeout(toast.t); toast.t = setTimeout(() => { el.hidden = true; }, 3500);
}
const $ = sel => document.querySelector(sel);
const vai = h => { location.hash = h; };

// ---------- Calendario (.ics) ----------
function icsTesto(t) { return String(t).replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n'); }
function icsData(t, ora) { return t.replace(/-/g, '') + 'T' + ora.replace(':', '') + '00'; }
function icsFine(t, ora) {
  const [h, m] = ora.split(':').map(Number); const tot = h * 60 + m + 15;
  return icsData(t, String(Math.floor(tot / 60) % 24).padStart(2, '0') + ':' + String(tot % 60).padStart(2, '0'));
}
// Ogni avviso diventa un piccolo evento nel calendario con il suo promemoria.
// (L'iPhone tiene al massimo 2 promemoria per evento: così non se ne perde nessuno.)
function eventiScadenza(s) {
  const ora = dati.impostazioni.ora || '09:00';
  const area = trovaArea(s.areaId);
  const titolo = titoloScadenza(s);
  const ripeti = s.ripeti ? `RRULE:FREQ=MONTHLY;INTERVAL=${s.ripeti}\r\n` : '';
  const timbro = new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
  const dettagli = [area ? nomeArea(area) : '', s.meseBollo ? `Bollo di ${meseBello(s.meseBollo)}: paga entro il ${dataBella(s.data)}` : 'Scadenza: ' + dataBella(s.data),
    s.importo ? 'Importo: € ' + s.importo : '', testoPezzi(s) ? 'Da cambiare: ' + testoPezzi(s) : '', s.note || ''].filter(Boolean).join('\n');
  return (s.avvisi || []).map(g => {
    const d = daTesto(s.data); d.setDate(d.getDate() - g); const giorno = aTesto(d);
    const nome = g === 0 ? `📅 Scade oggi: ${titolo}` : `⏰ ${titolo}: scade tra ${g} giorni`;
    return 'BEGIN:VEVENT\r\n' +
      `UID:${s.id}-${g}@le-mie-scadenze\r\nDTSTAMP:${timbro}\r\n` +
      `DTSTART:${icsData(giorno, ora)}\r\nDTEND:${icsFine(giorno, ora)}\r\n` + ripeti +
      `SUMMARY:${icsTesto(nome)}\r\nDESCRIPTION:${icsTesto(dettagli)}\r\n` +
      'BEGIN:VALARM\r\nACTION:DISPLAY\r\nTRIGGER:PT0M\r\n' + `DESCRIPTION:${icsTesto(nome)}\r\n` + 'END:VALARM\r\n' +
      'END:VEVENT\r\n';
  }).join('');
}
function creaIcs(lista) {
  return 'BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//Le mie Scadenze//IT\r\nCALSCALE:GREGORIAN\r\n' +
    lista.map(eventiScadenza).join('') + 'END:VCALENDAR\r\n';
}
async function scaricaFile(nomeFile, contenuto, tipo) {
  if (NATIVO) {
    try {
      const { uri } = await PLUGIN.Filesystem.writeFile({ path: nomeFile, data: contenuto, directory: 'CACHE', encoding: 'utf8' });
      await PLUGIN.Share.share({ title: nomeFile, files: [uri] });
    } catch (e) { if (!/cancel/i.test(e.message || '')) toast('Non riesco a salvare il file'); }
    return;
  }
  const file = new File([contenuto], nomeFile, { type: tipo });
  const standalone = window.matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  // Il backup si condivide (Salva su File / iCloud). Il calendario invece si apre direttamente,
  // così l'iPhone mostra la schermata degli eventi con la spunta blu per aggiungerli.
  if (tipo !== 'text/calendar' && standalone && navigator.canShare && navigator.canShare({ files: [file] })) {
    try { await navigator.share({ files: [file], title: nomeFile }); return; }
    catch (e) { if (e.name === 'AbortError') return; }
  }
  const url = URL.createObjectURL(file);
  const a = document.createElement('a'); a.href = url; a.download = nomeFile;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10000);
}
// Ogni file ha un nome diverso: l'iPhone altrimenti riapre un file vecchio con lo stesso nome.
const pulisciNome = t => String(t).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^A-Za-z0-9]+/g, '-').replace(/^-|-$/g, '');
function aggiungiACalendario(lista, nome) {
  if (!lista.length) return toast('Nessuna scadenza da aggiungere');
  const ora = new Date(); const orario = String(ora.getHours()).padStart(2, '0') + String(ora.getMinutes()).padStart(2, '0') + String(ora.getSeconds()).padStart(2, '0');
  const nomeFile = pulisciNome(nome) + '-' + orario + '.ics'; const ics = creaIcs(lista);
  scaricaFile(nomeFile, ics, 'text/calendar');
}
function linkGoogle(s) {
  const ora = dati.impostazioni.ora || '09:00';
  const p = new URLSearchParams({ action: 'TEMPLATE', text: '📅 Scade oggi: ' + titoloScadenza(s),
    dates: icsData(s.data, ora) + '/' + icsFine(s.data, ora), details: s.note || '' });
  if (s.ripeti) p.set('recur', `RRULE:FREQ=MONTHLY;INTERVAL=${s.ripeti}`);
  return 'https://calendar.google.com/calendar/render?' + p.toString();
}

// ---------- Foto dei documenti (IndexedDB, solo sul telefono) ----------
let dbFoto = null;
function apriDbFoto() {
  if (dbFoto) return dbFoto;
  dbFoto = new Promise((ok, ko) => {
    const r = indexedDB.open('scadenze-foto', 1);
    r.onupgradeneeded = () => r.result.createObjectStore('foto');
    r.onsuccess = () => ok(r.result); r.onerror = () => ko(r.error);
  });
  return dbFoto;
}
async function fotoOp(modo, fn) {
  const db = await apriDbFoto();
  return new Promise((ok, ko) => {
    const tx = db.transaction('foto', modo); const r = fn(tx.objectStore('foto'));
    tx.oncomplete = () => ok(r && r.result); tx.onerror = () => ko(tx.error);
  });
}
const fotoLeggi = k => fotoOp('readonly', st => st.get(k));
const fotoScrivi = (k, v) => fotoOp('readwrite', st => st.put(v, k));
const fotoCancella = k => fotoOp('readwrite', st => st.delete(k));
const fotoSvuota = () => fotoOp('readwrite', st => st.clear());
async function fotoTutte() {
  const chiavi = await fotoOp('readonly', st => st.getAllKeys()) || [];
  const out = {};
  for (const k of chiavi) out[k] = await fotoLeggi(k);
  return out;
}
const LATI = [['fronte', 'Fronte'], ['retro', 'Retro']];
async function cancellaFotoDi(id) { for (const [l] of LATI) await fotoCancella(id + '-' + l); }
// Rimpicciolisce la foto (max 1600 px) così occupa poco spazio.
function comprimiFoto(file) {
  return new Promise((ok, ko) => {
    const url = URL.createObjectURL(file); const img = new Image();
    img.onload = () => {
      const scala = Math.min(1, 1600 / Math.max(img.width, img.height));
      const c = document.createElement('canvas');
      c.width = Math.round(img.width * scala); c.height = Math.round(img.height * scala);
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url); ok(c.toDataURL('image/jpeg', 0.75));
    };
    img.onerror = () => { URL.revokeObjectURL(url); ko(new Error('foto')); };
    img.src = url;
  });
}

// ---------- Lettura dei dati dalla foto del documento ----------
// Tutto succede sul telefono: il programma che legge (cartella lettura/) si carica solo quando serve e la foto non esce mai.
let lettore = null;
function preparaLettore() {
  if (!lettore) {
    lettore = (async () => {
      if (!window.Tesseract) await new Promise((ok, ko) => {
        const t = document.createElement('script'); t.src = 'lettura/tesseract.min.js';
        t.onload = ok; t.onerror = () => { t.remove(); ko(new Error('lettore')); }; document.head.appendChild(t);
      });
      const base = new URL('lettura/', location.href.split('#')[0]).href;
      const w = await Tesseract.createWorker('ita', 1, { workerPath: base + 'worker.min.js', workerBlobURL: false,
        corePath: base + 'tesseract-core-simd-lstm.wasm.js', langPath: base.slice(0, -1), gzip: false, cacheMethod: 'none', errorHandler() {} });
      await w.setParameters({ tessedit_pageseg_mode: '11' }); // testo sparso, come su una tessera
      return w;
    })();
    lettore.catch(() => { lettore = null; });
  }
  return lettore;
}
// Fronte e retro possono usare il lettore insieme: si spegne quando ha finito l'ultimo.
let usiLettore = 0;
async function usaLettore(fai) {
  usiLettore++;
  try { return await fai(); } finally { if (!--usiLettore) spegniLettore(); }
}
function spegniLettore() { const l = lettore; lettore = null; if (l) l.then(w => w.terminate(), () => {}); }

function apriImmagine(file) {
  return new Promise((ok, ko) => {
    const url = typeof file === 'string' ? file : URL.createObjectURL(file); const img = new Image();
    img.onload = () => { URL.revokeObjectURL(url); ok(img); };
    img.onerror = () => { URL.revokeObjectURL(url); ko(new Error('foto')); };
    img.src = url;
  });
}
// Gira una foto di `giri` quarti in senso orario. Restituisce un canvas.
const giraFoto = async (foto, giri) => giraImmagine(await apriImmagine(foto), giri);
function giraImmagine(img, giri) {
  const k = Math.min(1, 2600 / Math.max(img.width, img.height)), w = Math.round(img.width * k), h = Math.round(img.height * k); // i telefoni non aprono canvas enormi
  const c = document.createElement('canvas'), x = c.getContext('2d'); c.width = giri % 2 ? h : w; c.height = giri % 2 ? w : h;
  x.translate(c.width / 2, c.height / 2); x.rotate(giri * Math.PI / 2); x.drawImage(img, -w / 2, -h / 2, w, h);
  return c;
}
const inFile = c => new Promise((ok, ko) => c.toBlob(z => z ? ok(z) : ko(new Error('foto')), 'image/jpeg', .92));
// Gli stessi quattro angoli dopo aver girato la foto di `giri` quarti.
function giraAngoli(angoli, giri) {
  let q = angoli; for (let i = 0; i < giri; i++) q = [q[3], q[0], q[1], q[2]].map(([a, b]) => [1 - b, a]);
  return q;
}
const giraTesto = async (src, giri) => (await giraFoto(src, giri)).toDataURL('image/jpeg', .85);
// Ha le proporzioni di una tessera o di un passaporto (le foto intere del telefono sono 1,33 o 1,78).
const formaDocumento = img => { const f = Math.max(img.width / img.height, img.height / img.width); return f > 1.37 && f < 1.75; };
// Di quanti quarti va girata la foto perché le scritte siano dritte. Prova solo i versi indicati; se non è sicuro risponde 0.
async function trovaVerso(foto, versi) {
  const img = await apriImmagine(foto), w = await preparaLettore(), punti = [];
  for (const g of versi) {
    const { data } = await Promise.race([w.recognize(preparaFoto(img, 620, g, 1.6)), new Promise((ok, ko) => setTimeout(() => ko(new Error('tempo')), 30000))]);
    punti.push({ g, n: (data.text.match(/[A-Z0-9]{3,}/gi) || []).join('').length * data.confidence });
  }
  punti.sort((a, b) => b.n - a.n);
  return punti[0].n > punti[1].n * 1.3 ? punti[0].g : 0;
}
// Foto in grigio, girata di `giri` quarti; lo sfondo (disegni, ombre) viene schiarito confrontando ogni punto con quelli intorno.
function preparaFoto(img, lato, giri, contrasto) {
  const scala = lato / Math.min(img.width, img.height);
  const w = Math.round(img.width * scala), h = Math.round(img.height * scala);
  const c = document.createElement('canvas'); c.width = giri % 2 ? h : w; c.height = giri % 2 ? w : h;
  const x = c.getContext('2d', { willReadFrequently: true });
  x.imageSmoothingQuality = 'high';
  x.translate(c.width / 2, c.height / 2); x.rotate(giri * Math.PI / 2); x.drawImage(img, -w / 2, -h / 2, w, h);
  const W = c.width, H = c.height, d = x.getImageData(0, 0, W, H), p = d.data;
  const g = new Uint8Array(W * H), somma = new Float64Array((W + 1) * (H + 1));
  for (let i = 0; i < g.length; i++) g[i] = p[i * 4] * .5 + p[i * 4 + 1] * .4 + p[i * 4 + 2] * .1;
  for (let y = 0; y < H; y++) for (let k = 0, riga = 0; k < W; k++) {
    riga += g[y * W + k]; somma[(y + 1) * (W + 1) + k + 1] = somma[y * (W + 1) + k + 1] + riga;
  }
  const r = Math.round(Math.min(W, H) / 45);
  for (let y = 0; y < H; y++) for (let k = 0; k < W; k++) {
    const x0 = Math.max(0, k - r), x1 = Math.min(W, k + r + 1), y0 = Math.max(0, y - r), y1 = Math.min(H, y + r + 1);
    const media = (somma[y1 * (W + 1) + x1] - somma[y0 * (W + 1) + x1] - somma[y1 * (W + 1) + x0] + somma[y0 * (W + 1) + x0]) / ((x1 - x0) * (y1 - y0));
    const i = y * W + k, v = Math.max(0, Math.min(255, 235 + (g[i] / Math.max(media, 1) - 1) * 255 * contrasto));
    p[i * 4] = p[i * 4 + 1] = p[i * 4 + 2] = v;
  }
  x.putImageData(d, 0, 0);
  return c;
}

const CIFRA_DA = { O: '0', Q: '0', D: '0', I: '1', L: '1', Z: '2', S: '5', G: '6', B: '8' };
const LETTERA_DA = { 0: 'O', 1: 'I', 2: 'Z', 5: 'S', 6: 'G', 8: 'B' };
// Forma dei numeri: L lettera, N cifra, X una o l'altra. Le lettere scambiate per cifre (O e 0, I e 1…) si correggono dalla posizione.
const FORME_NUMERO = [['LLNNNNNLL', "Carta d'identità"], ['LLNNNNNNN', 'Passaporto'], ['LLNNNNNNN', "Carta d'identità"],
  ['LLNNNNNNNL', 'Patente'], ['LNXXXXXXXL', 'Patente'], ['LLLLLLNNLNNLNNNL', 'Tessera sanitaria']];
function adattaForma(t, forma) {
  if (t.length !== forma.length) return null;
  let out = '', cambi = 0;
  for (let i = 0; i < t.length; i++) {
    const c = t[i], f = forma[i], giusto = f === 'X' || (f === 'N') === /\d/.test(c);
    const n = giusto ? c : (f === 'N' ? CIFRA_DA : LETTERA_DA)[c];
    if (!n) return null;
    if (!giusto) cambi++;
    out += n;
  }
  return { valore: out, cambi };
}
// L'ultima lettera del codice fiscale conferma che è stato letto bene.
function codiceFiscaleGiusto(cf) {
  const DISPARI = [1, 0, 5, 7, 9, 13, 15, 17, 19, 21, 2, 4, 18, 20, 11, 3, 6, 8, 12, 14, 16, 10, 22, 25, 24, 23];
  let s = 0;
  for (let i = 0; i < 15; i++) { const n = /\d/.test(cf[i]) ? Number(cf[i]) : cf.charCodeAt(i) - 65; s += i % 2 ? n : DISPARI[n]; }
  return cf.charCodeAt(15) - 65 === s % 26;
}
function trovaNumero(testo, tipo) {
  let migliore = null;
  const prova = (t, unito, dopo5) => FORME_NUMERO.forEach(([forma, di]) => {
    const a = adattaForma(t, forma); if (!a || a.cambi > (unito ? 0 : 2)) return;
    if (di === 'Tessera sanitaria' && !codiceFiscaleGiusto(a.valore)) return;
    // Il formato nuovo della patente (U1…) è poco riconoscibile: vale solo se comincia così.
    if (forma === 'LNXXXXXXXL' && !/^U1/.test(a.valore)) return;
    const punti = (di === tipo ? 3 : 0) + (dopo5 && di === 'Patente' ? 2 : 0) - a.cambi - (unito ? 1 : 0);
    if (!migliore || punti > migliore.punti) migliore = { valore: a.valore, punti };
  });
  testo.toUpperCase().split('\n').forEach(riga => {
    const pezzi = riga.split(/\s+/).map(z => z.replace(/[^A-Z0-9]/g, '')).filter(Boolean);
    pezzi.forEach((z, i) => {
      prova(z, false, pezzi[i - 1] === '5');
      if (/^5[A-Z]/.test(z)) prova(z.slice(1), false, true);
      if (pezzi[i + 1]) prova(z + pezzi[i + 1], true);
      if (pezzi[i + 2]) prova(z + pezzi[i + 1] + pezzi[i + 2], true);
    });
  });
  return migliore ? migliore.valore : '';
}
const MESI_DOC = [['GEN', 'JAN'], ['FEB'], ['MAR'], ['APR'], ['MAG', 'MAY'], ['GIU', 'JUN'], ['LUG', 'JUL'], ['AGO', 'AUG'], ['SET', 'SEP'], ['OTT', 'OCT'], ['NOV'], ['DIC', 'DEC']];
function dataValida(g, m, a) {
  const d = new Date(a, m - 1, g);
  return a >= 1900 && a <= 2099 && d.getMonth() === m - 1 && d.getDate() === g ? aTesto(d) : '';
}
function trovaDate(testo) {
  const trovate = [];
  const aggiungi = (m, data) => { if (data) trovate.push({ data, dove: m.index, prima: testo.slice(Math.max(0, m.index - 60), m.index).toUpperCase() }); };
  for (const m of testo.matchAll(/(?<!\d)(\d{2})\s?[.,\/:-]\s?(\d{2})\s?[.,\/: -]?\s?(\d{4})(?!\d)/g)) aggiungi(m, dataValida(+m[1], +m[2], +m[3]));
  for (const m of testo.toUpperCase().matchAll(/(?<!\d)(\d{1,2})\s*([A-Z]{3})[A-Z]*(?:\s*\/\s*[A-Z]{3,})?\s*(\d{4})(?!\d)/g)) {
    const mese = MESI_DOC.findIndex(x => x.includes(m[2])); if (mese >= 0) aggiungi(m, dataValida(+m[1], mese + 1, +m[3]));
  }
  return trovate;
}
// Le due righe in fondo al passaporto: ogni dato ha una cifra di controllo, quindi se torna è sicuro.
function leggiRigheMacchina(testo) {
  const controllo = t => [...t].reduce((s, c, i) => s + (c === '<' ? 0 : /\d/.test(c) ? +c : c.charCodeAt(0) - 55) * [7, 3, 1][i % 3], 0) % 10;
  for (const riga of testo.toUpperCase().split('\n')) {
    const m = riga.replace(/\s/g, '').match(/([A-Z0-9]{2}[0-9]{7})(\d)[A-Z]{3}(\d{6})(\d)[A-Z<](\d{6})(\d)/);
    if (!m) continue;
    const buona = (t, c) => controllo(t) === +c;
    const data = (t, secolo) => dataValida(+t.slice(4), +t.slice(2, 4), secolo + +t.slice(0, 2));
    const annoNascita = +m[3].slice(0, 2) > new Date().getFullYear() % 100 ? 1900 : 2000;
    return { numDoc: buona(m[1], m[2]) ? m[1] : '', nascita: buona(m[3], m[4]) ? data(m[3], annoNascita) : '', scadenza: buona(m[5], m[6]) ? data(m[5], 2000) : '' };
  }
  return {};
}
// Dal testo letto ricava numero, emissione e scadenza. Quello di cui non è sicuro lo lascia vuoto.
function datiDalTesto(testo, tipo) {
  const mrz = leggiRigheMacchina(testo), oggi = aTesto(new Date()), date = trovaDate(testo);
  const out = { numDoc: mrz.numDoc || trovaNumero(testo, tipo), emissione: '', scadenza: mrz.scadenza || '', nascita: '' };
  // 1) Scritte vicine alla data: sulla patente 4a e 4b, altrove "emissione" o "scadenza" subito prima.
  const conScritta = re => (date.find(d => re.test(d.prima)) || {}).data || '';
  const em4 = conScritta(/4\s?A[.,:]?\s*$/), sc4 = conScritta(/4\s?B[.,:]?\s*$/);
  const unaSola = parola => (date.find(d => { const p = d.prima.split('\n').filter(z => z.trim()).slice(-2).join(' ');
    return parola.test(p) && [SCRITTE.nascita, SCRITTE.emissione, SCRITTE.scadenza].filter(z => z.test(p)).length === 1; }) || {}).data || '';
  const nascita = out.nascita = mrz.nascita || unaSola(SCRITTE.nascita);
  out.scadenza = out.scadenza || sc4;
  // 2) L'ordine delle date: nascita, emissione, scadenza.
  const tutte = [...new Set(date.map(d => d.data))].filter(d => d !== nascita).sort();
  const ultima = tutte[tutte.length - 1];
  // La scadenza è sempre l'ultima data. Se è già passata servono tutte e tre le date, altrimenti potrebbe essere l'emissione
  // (sulla carta d'identità sono vicine). La tessera sanitaria ha solo nascita e scadenza.
  if (!out.scadenza && (ultima > oggi || (tipo === 'Tessera sanitaria' && ultima === unaSola(SCRITTE.scadenza)))) out.scadenza = ultima || '';
  if (!out.scadenza && ultima && tutte.length + (nascita ? 1 : 0) > 2) out.scadenza = ultima;
  const passata = d => d && d <= oggi && (!out.scadenza || d < out.scadenza) ? d : '';
  if (!out.scadenza) return { ...out, emissione: passata(em4) || passata(unaSola(SCRITTE.emissione)) };
  // L'emissione è passata, precede la scadenza di non più di 11 anni e non è il compleanno: la nascita ha di solito lo stesso giorno della scadenza.
  const possibili = tutte.filter(d => d <= oggi && d < out.scadenza && aggiungiMesi(d, 11 * 12) >= out.scadenza);
  const scelta = possibili.filter(d => d.slice(5) !== out.scadenza.slice(5));
  out.emissione = passata(em4) || passata(unaSola(SCRITTE.emissione)) || scelta[scelta.length - 1] || '';
  return out;
}
const SCRITTE = { nascita: /NASCITA|BIRTH/, emissione: /EMISS|ISSU|RILASC/, scadenza: /SCADEN|EXPIR/ };
// La carta d'identità scade il primo compleanno dopo 10 anni dall'emissione (5 se fatta da 3 a 17 anni, 3 se prima).
// Dai 70 anni in su le regole sono cambiate: lì si controlla solo il giorno.
function scadenzaPlausibile(nascita, emissione, scadenza) {
  if (nascita.slice(5) === '02-29') return true;
  if (scadenza.slice(5) !== nascita.slice(5)) return false;
  if (!emissione || aggiungiMesi(nascita, 70 * 12) <= emissione) return true;
  const anni = aggiungiMesi(nascita, 18 * 12) <= emissione ? 10 : aggiungiMesi(nascita, 3 * 12) <= emissione ? 5 : 3;
  return scadenza >= aggiungiMesi(emissione, anni * 12) && scadenza <= aggiungiMesi(emissione, (anni + 1) * 12);
}
// Legge la foto più volte, preparata in modi un po' diversi: un dato vale solo se esce uguale almeno due volte, altrimenti resta vuoto.
const PREPARAZIONI = [[900, 1.6], [1100, 1.6], [900, 1.2], [800, 1.6], [1000, 1.4], [1300, 1.6]]; // lato corto in punti, contrasto
// `riempie`: la foto è ritagliata sul documento, quindi bastano meno punti (di più rallentano e confondono la lettura).
// `giri` nella risposta: di quanto va girata la foto per averla dritta, oppure null se non si sa.
async function leggiDocumento(file, tipo, avanza, riempie) {
  const img = await apriImmagine(file), w = await preparaLettore(), inizio = Date.now(), letture = [];
  const CAMPI = tipo === 'Tessera sanitaria' ? ['numDoc', 'scadenza'] : ['numDoc', 'emissione', 'scadenza'];
  const leggi = async ([lato, contrasto], giri) => {
    // Su una foto molto confusa una lettura può non finire mai: dopo 30 secondi si lascia perdere.
    const { data } = await Promise.race([w.recognize(preparaFoto(img, riempie ? Math.round(lato * .62) : lato, giri, contrasto)),
      new Promise((ok, ko) => setTimeout(() => ko(new Error('tempo')), 30000))]);
    const r = datiDalTesto(data.text, tipo); letture.push(r);
    return CAMPI.some(c => r[c]);
  };
  const deciso = c => {
    const v = {}; letture.forEach(l => { if (l[c]) v[l[c]] = (v[l[c]] || 0) + 1; });
    const [primo, secondo] = Object.entries(v).sort((a, b) => b[1] - a[1]);
    return primo && primo[1] > 1 && (!secondo || primo[1] > secondo[1]) ? primo[0] : '';
  };
  let verso = null;
  try {
    // Prima si cerca il verso giusto (dritta, di lato, capovolta), poi si ricontrolla.
    let giri = 0;
    for (const g of riempie && img.width > img.height ? [0, 2, 1, 3] : [0, 1, 3, 2]) if (await leggi(PREPARAZIONI[0], g)) { giri = g; break; }
    verso = giri;
    avanza();
    for (const p of PREPARAZIONI.slice(1)) {
      if (CAMPI.every(deciso) || Date.now() - inizio > 20000) break;
      await leggi(p, giri);
    }
  } catch (e) { if (e.message !== 'tempo') throw e; }
  const out = { numDoc: '', emissione: '', scadenza: '' };
  CAMPI.forEach(c => { out[c] = deciso(c); });
  // Emissione e scadenza non possono essere lo stesso giorno: meglio un campo vuoto che una data inventata.
  if (out.emissione && out.scadenza && out.scadenza <= out.emissione) out.scadenza = '';
  const nascita = deciso('nascita');
  if (tipo === "Carta d'identità" && nascita && out.scadenza && !scadenzaPlausibile(nascita, out.emissione, out.scadenza)) out.scadenza = '';
  out.giri = CAMPI.some(c => out[c]) ? verso : null;
  return out;
}
// Foglio che sale dal basso. `collega(box, chiudi)` aggancia i tasti; la risposta è quella passata a `chiudi`, o null se si annulla.
function foglio(titolo, corpo, collega) {
  return new Promise(fine => {
    const box = document.createElement('div'); box.className = 'ruota-sfondo';
    box.innerHTML = `<div class="ruota-box" role="dialog" aria-modal="true" aria-label="${esc(titolo)}">
      <div class="ruota-testa"><button type="button" class="ruota-annulla">Annulla</button><b>${esc(titolo)}</b><span class="ruota-vuoto"></span></div>
      <div class="scelta-foto">${corpo}</div></div>`;
    document.body.appendChild(box);
    const chiudi = f => { window.removeEventListener('hashchange', annulla); box.remove(); fine(f); };
    const annulla = () => chiudi(null);
    window.addEventListener('hashchange', annulla); // tasto indietro del telefono
    box.querySelector('.ruota-annulla').onclick = annulla;
    box.onclick = e => { if (e.target === box) annulla(); };
    box.querySelectorAll('input').forEach(i => i.onchange = () => { if (i.files[0]) chiudi(i.files[0]); });
    if (collega) collega(box, chiudi);
  });
}
// Al tocco di "Carica foto": macchina fotografica o galleria.
const scegliFoto = () => foglio('Foto del fronte', `<p class="nota">Inquadra bene il documento, da vicino e con una buona luce.</p>
  <label class="btn">Scatta<input type="file" accept="image/*" capture="environment" hidden></label>
  <label class="btn secondario">Galleria<input type="file" accept="image/*" hidden></label>`);
// ---------- Importa: una foto, uno screenshot o un PDF già sul telefono ----------
const scegliImporta = () => foglio('Importa documento', `<p class="nota">Scegli un file che hai già sul telefono.</p>
  <label class="btn">🖼️ Foto o screenshot<input type="file" accept="image/*" hidden></label>
  <label class="btn secondario">📄 PDF<input type="file" accept="application/pdf,.pdf" hidden></label>
  <p class="nota">Il file resta sul tuo telefono.</p>`);
// Dopo il fronte: 'stesso' (il retro è nello stesso file), un altro file, oppure null.
const chiediRetro = () => foglio('Hai anche il retro?', `<button type="button" class="btn" data-stesso>È nello stesso file</button>
  <label class="btn secondario">È in un altro file<input type="file" accept="image/*,application/pdf,.pdf" hidden></label>
  <button type="button" class="btn secondario" data-no>No, basta il fronte</button>`, (box, chiudi) => {
  box.querySelector('[data-stesso]').onclick = () => chiudi('stesso'); box.querySelector('[data-no]').onclick = () => chiudi(null);
});
// Come per la lettura delle foto, il programma che apre i PDF (PDF.js) si carica solo quando serve e lavora sul telefono.
async function apriPdf(file) {
  const base = new URL('lettura/', location.href.split('#')[0]).href;
  let pdfjs; try { pdfjs = await import(base + 'pdf.min.js'); } catch { throw new Error('programma'); }
  pdfjs.GlobalWorkerOptions.workerSrc = base + 'pdf.worker.min.js';
  return pdfjs.getDocument({ data: new Uint8Array(await file.arrayBuffer()), isEvalSupported: false, enableXfa: false }).promise;
}
// Disegna una pagina del PDF con il lato lungo di `lato` punti.
async function disegnaPagina(pdf, numero, lato) {
  const pagina = await pdf.getPage(numero), v1 = pagina.getViewport({ scale: 1 });
  const vista = pagina.getViewport({ scale: lato / Math.max(v1.width, v1.height) });
  const c = document.createElement('canvas'); c.width = Math.round(vista.width); c.height = Math.round(vista.height);
  await pagina.render({ canvasContext: c.getContext('2d'), viewport: vista }).promise;
  return c;
}
const PAGINE_MAX = 12; // un documento ne ha una o due: oltre è un altro tipo di file
async function scegliPagina(pdf, titolo) {
  const n = Math.min(pdf.numPages, PAGINE_MAX); if (n === 1) return 1;
  return foglio(titolo, `<p class="nota">Tocca la pagina giusta.</p><div class="pagine-pdf">${Array.from({ length: n }, (_, i) =>
    `<button type="button" data-pagina="${i + 1}"><span></span>Pagina ${i + 1}</button>`).join('')}</div>`, async (box, chiudi) => {
    const tasti = [...box.querySelectorAll('[data-pagina]')];
    tasti.forEach(b => b.onclick = () => chiudi(Number(b.dataset.pagina)));
    for (const b of tasti) {
      if (!box.isConnected) return;
      try { b.querySelector('span').appendChild(await disegnaPagina(pdf, Number(b.dataset.pagina), 320)); } catch {}
    }
  });
}
// Apre il file importato. `immagine(titolo)` dà la pagina scelta come foto, o null se si annulla.
async function apriImportato(file) {
  const inizio = new Uint8Array(await file.slice(0, 1024).arrayBuffer());
  if (!String.fromCharCode(...inizio).includes('%PDF-')) return { immagine: async () => ({ foto: file, pagina: 1 }), chiudi() {} };
  const pdf = await apriPdf(file);
  return {
    immagine: async titolo => {
      const pagina = await scegliPagina(pdf, titolo); if (!pagina) return null;
      const c = await disegnaPagina(pdf, pagina, 2600);
      return { pagina, foto: await new Promise((ok, ko) => c.toBlob(z => z ? ok(z) : ko(new Error('foto')), 'image/jpeg', .92)) };
    },
    chiudi() { pdf.loadingTask.destroy(); },
  };
}
function erroreImporta(e) {
  toast(e && e.name === 'PasswordException' ? 'Questo PDF ha una password: non posso aprirlo. Prova con uno screenshot'
    : e && e.message === 'programma' ? 'Per aprire il primo PDF serve internet. Riprova quando sei collegato' : 'Non riesco ad aprire questo file');
}
// ---------- Ritaglio della foto ----------
// Cerca il documento nella foto: quattro bordi dritti e continui che formano un rettangolo grande, anche visto un po' di lato.
// Restituisce gli angoli (alto sinistra, alto destra, basso destra, basso sinistra) da 0 a 1, oppure null se non è sicuro.
function trovaContorni(img) {
  const scala = 300 / Math.max(img.width, img.height), W = Math.round(img.width * scala), H = Math.round(img.height * scala);
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const x = c.getContext('2d', { willReadFrequently: true }); x.imageSmoothingQuality = 'high'; x.drawImage(img, 0, 0, W, H);
  const d = x.getImageData(0, 0, W, H).data, N = W * H;
  // Media 5x5 di ogni colore, poi quanto cambia in orizzontale e in verticale (vale il colore che cambia di più).
  const canali = [0, 1, 2].map(k => {
    let a = new Float32Array(N); for (let i = 0; i < N; i++) a[i] = d[i * 4 + k];
    for (const passo of [1, W]) { const b = a.slice(); for (let i = 2 * passo; i < N - 2 * passo; i++) b[i] = (a[i - 2 * passo] + a[i - passo] + a[i] + a[i + passo] + a[i + 2 * passo]) / 5; a = b; }
    return a;
  });
  const gx = new Float32Array(N), gy = new Float32Array(N), forza = new Float32Array(N);
  for (let y = 3; y < H - 3; y++) for (let k = 3; k < W - 3; k++) {
    const i = y * W + k;
    for (const a of canali) {
      const dx = a[i + 2] - a[i - 2], dy = a[i + 2 * W] - a[i - 2 * W], f = Math.hypot(dx, dy);
      if (f > forza[i]) { forza[i] = f; gx[i] = dx; gy[i] = dy; }
    }
  }
  const soglia = Math.max(10, [...forza].sort((a, b) => a - b)[Math.floor(N * .85)]);
  // Ogni punto di bordo vota le rette che possono passarci, solo nella sua direzione.
  const R = Math.ceil(Math.hypot(W, H)), voti = new Float32Array(180 * (2 * R + 1));
  const COS = [], SIN = []; for (let t = 0; t < 180; t++) { COS.push(Math.cos(t * Math.PI / 180)); SIN.push(Math.sin(t * Math.PI / 180)); }
  for (let y = 3; y < H - 3; y++) for (let k = 3; k < W - 3; k++) {
    const i = y * W + k; if (forza[i] < soglia) continue;
    const t0 = Math.round(Math.atan2(gy[i], gx[i]) * 180 / Math.PI);
    for (let u = t0 - 6; u <= t0 + 6; u++) { const t = (u + 360) % 180; voti[t * (2 * R + 1) + Math.round(k * COS[t] + y * SIN[t]) + R]++; }
  }
  const rette = verticali => {
    const tutte = [];
    for (let t = 0; t < 180; t++) {
      if ((t < 35 || t > 145) !== verticali || (!verticali && Math.abs(t - 90) > 35)) continue;
      for (let q = 0; q <= 2 * R; q++) { const v = voti[t * (2 * R + 1) + q]; if (v > Math.min(W, H) * .1) tutte.push({ t, rho: q - R, v }); }
    }
    tutte.sort((a, b) => b.v - a.v);
    const scelte = [];
    for (const l of tutte) {
      const vicina = m => { const g = Math.abs(l.t - m.t); return g < 8 ? Math.abs(l.rho - m.rho) < 6 : g > 172 && Math.abs(l.rho + m.rho) < 6; };
      if (!scelte.some(vicina)) scelte.push(l);
      if (scelte.length === 14) break;
    }
    return scelte;
  };
  const incrocio = (a, b) => {
    const det = COS[a.t] * SIN[b.t] - SIN[a.t] * COS[b.t];
    return [(a.rho * SIN[b.t] - b.rho * SIN[a.t]) / det, (b.rho * COS[a.t] - a.rho * COS[b.t]) / det];
  };
  // Quanta parte del lato si vede davvero come bordo.
  const continuita = (a, b, l) => {
    let si = 0; const n = 50;
    for (let j = 0; j < n; j++) {
      const q = .04 + .92 * j / (n - 1), px = a[0] + (b[0] - a[0]) * q, py = a[1] + (b[1] - a[1]) * q;
      for (let o = -2; o <= 2; o++) {
        const X = Math.round(px + COS[l.t] * o), Y = Math.round(py + SIN[l.t] * o); if (X < 0 || Y < 0 || X >= W || Y >= H) continue;
        const i = Y * W + X;
        if (forza[i] >= soglia * .7 && Math.abs(gx[i] * COS[l.t] + gy[i] * SIN[l.t]) > forza[i] * .9) { si++; break; }
      }
    }
    return si / n;
  };
  const oriz = rette(false), vert = rette(true); let migliore = null;
  const yA = l => (l.rho - W / 2 * COS[l.t]) / SIN[l.t], xA = l => (l.rho - H / 2 * SIN[l.t]) / COS[l.t];
  for (const su of oriz) for (const giu of oriz) {
    if (yA(giu) - yA(su) < H * .15) continue;
    for (const sx of vert) for (const dx of vert) {
      if (xA(dx) - xA(sx) < W * .15) continue;
      const q = [incrocio(su, sx), incrocio(su, dx), incrocio(giu, dx), incrocio(giu, sx)];
      if (q.some(([a, b]) => a < -W * .03 || a > W * 1.03 || b < -H * .03 || b > H * 1.03)) continue;
      const lungo = (a, b) => Math.hypot(q[a][0] - q[b][0], q[a][1] - q[b][1]);
      const l = [lungo(0, 1), lungo(1, 2), lungo(2, 3), lungo(3, 0)];
      if (Math.min(l[0], l[2]) < Math.max(l[0], l[2]) * .65 || Math.min(l[1], l[3]) < Math.max(l[1], l[3]) * .65) continue;
      const area = Math.abs(q.reduce((z, p, i) => z + p[0] * q[(i + 1) % 4][1] - q[(i + 1) % 4][0] * p[1], 0)) / 2 / N;
      if (area < .07) continue;
      // Due lati attaccati al margine sono il margine della foto, non il documento.
      if ([[0, 1, 1, 0], [1, 2, 0, 1], [2, 3, 1, 1], [3, 0, 0, 0]].filter(([a, b, asse, fine]) => [q[a], q[b]].every(z => { const v = z[asse] / (asse ? H : W); return fine ? v > .97 : v < .035; })).length > 1) continue;
      const base = (l[0] + l[2]) / (l[1] + l[3]), forma = Math.max(base, 1 / base); // tessera 1,59 - passaporto 1,42
      if (forma > 2) continue;
      const lati = [continuita(q[0], q[1], su), continuita(q[1], q[2], dx), continuita(q[2], q[3], giu), continuita(q[3], q[0], sx)];
      const minimo = Math.min(...lati), media = lati.reduce((a, b) => a + b) / 4;
      if (minimo < .5 || media < .7) continue;
      const punti = media + minimo * .5 + Math.min(area, .8) * .6 - Math.min(Math.abs(forma - 1.59), Math.abs(forma - 1.42)) * .8;
      if (!migliore || punti > migliore.punti) migliore = { punti, q };
    }
  }
  return migliore && migliore.q.map(([a, b]) => [Math.max(0, Math.min(1, a / W)), Math.max(0, Math.min(1, b / H))]);
}
// Raddrizza il pezzo di foto dentro i quattro angoli.
function raddrizza(img, angoli) {
  const scala = Math.min(1, 2600 / Math.max(img.width, img.height)), W = Math.round(img.width * scala), H = Math.round(img.height * scala);
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(img, 0, 0, W, H);
  const da = x.getImageData(0, 0, W, H).data, [A, B, C, D] = angoli.map(([a, b]) => [a * (W - 1), b * (H - 1)]);
  const lungo = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
  let w = Math.max(lungo(A, B), lungo(D, C)), h = Math.max(lungo(A, D), lungo(B, C)); const k = Math.min(1, 2000 / Math.max(w, h));
  w = Math.max(2, Math.round(w * k)); h = Math.max(2, Math.round(h * k));
  // Prospettiva: dal quadrato 0-1 ai quattro angoli.
  const sx = A[0] - B[0] + C[0] - D[0], sy = A[1] - B[1] + C[1] - D[1], d1 = [B[0] - C[0], B[1] - C[1]], d2 = [D[0] - C[0], D[1] - C[1]];
  const det = d1[0] * d2[1] - d2[0] * d1[1], g = (sx * d2[1] - d2[0] * sy) / det, i = (d1[0] * sy - sx * d1[1]) / det;
  const a = B[0] - A[0] + g * B[0], b = D[0] - A[0] + i * D[0], e = B[1] - A[1] + g * B[1], f = D[1] - A[1] + i * D[1];
  const out = document.createElement('canvas'); out.width = w; out.height = h;
  const y = out.getContext('2d'), im = y.createImageData(w, h), p = im.data;
  for (let r = 0, o = 0; r < h; r++) for (let q = 0; q < w; q++, o += 4) {
    const u = q / (w - 1), v = r / (h - 1), z = g * u + i * v + 1;
    const X = Math.max(0, Math.min(W - 1.001, (a * u + b * v + A[0]) / z)), Y = Math.max(0, Math.min(H - 1.001, (e * u + f * v + A[1]) / z));
    const X0 = X | 0, Y0 = Y | 0, fx = X - X0, fy = Y - Y0, n = (Y0 * W + X0) * 4;
    for (let m = 0; m < 3; m++) p[o + m] = (da[n + m] * (1 - fx) + da[n + 4 + m] * fx) * (1 - fy) + (da[n + W * 4 + m] * (1 - fx) + da[n + W * 4 + 4 + m] * fx) * fy;
    p[o + 3] = 255;
  }
  y.putImageData(im, 0, 0);
  return new Promise((ok, ko) => out.toBlob(z => z ? ok(z) : ko(new Error('foto')), 'image/jpeg', .92));
}
// Per PDF e screenshot, che hanno uno sfondo di un solo colore: cerca i riquadri con la forma di un documento e dà il primo dall'alto.
// Restituisce gli angoli come trovaContorni, oppure null (per esempio se è una foto vera).
function trovaRiquadro(img) {
  const k = 500 / Math.max(img.width, img.height), W = Math.round(img.width * k), H = Math.round(img.height * k), N = W * H;
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const x = c.getContext('2d', { willReadFrequently: true }); x.imageSmoothingQuality = 'high'; x.drawImage(img, 0, 0, W, H);
  const d = x.getImageData(0, 0, W, H).data, conta = {}; let margine = 0, sfondo = null;
  for (let i = 0; i < N; i++) {
    const X = i % W, Y = (i - X) / W; if (X > 2 && X < W - 3 && Y > 2 && Y < H - 3) continue;
    const t = [d[i * 4] >> 3, d[i * 4 + 1] >> 3, d[i * 4 + 2] >> 3].join(); margine++;
    const v = conta[t] = conta[t] || { n: 0, i }; v.n++; if (!sfondo || v.n > sfondo.n) sfondo = v;
  }
  if (sfondo.n < margine * .7) return null;
  const pieno = new Uint8Array(N), b = sfondo.i * 4;
  for (let i = 0; i < N; i++) pieno[i] = Math.max(...[0, 1, 2].map(j => Math.abs(d[i * 4 + j] - d[b + j]))) > 12 ? 1 : 0;
  const riquadri = [];
  for (let s = 0; s < N; s++) {
    if (pieno[s] !== 1) continue;
    let x0 = W, x1 = 0, y0 = H, y1 = 0; const pila = [s]; pieno[s] = 2;
    while (pila.length) {
      const i = pila.pop(), X = i % W, Y = (i - X) / W;
      x0 = Math.min(x0, X); x1 = Math.max(x1, X); y0 = Math.min(y0, Y); y1 = Math.max(y1, Y);
      for (let v = Math.max(0, Y - 1); v <= Math.min(H - 1, Y + 1); v++) for (let u = Math.max(0, X - 1); u <= Math.min(W - 1, X + 1); u++) {
        const q = v * W + u; if (pieno[q] === 1) { pieno[q] = 2; pila.push(q); }
      }
    }
    const w = x1 - x0 + 1, h = y1 - y0 + 1, forma = Math.max(w / h, h / w);
    if (Math.max(w, h) < Math.min(W, H) * .25 || forma < 1.3 || forma > 1.75) continue;
    // I quattro lati devono essere pieni (gli angoli possono essere arrotondati): così non si scambia un testo per un documento.
    const lato = (n, dove) => { let si = 0; for (let j = 0; j < n; j++) if ([0, 1, 2].some(o => pieno[dove(j, o)])) si++; return si / n; };
    if (Math.min(lato(w, (j, o) => (y0 + o) * W + x0 + j), lato(w, (j, o) => (y1 - o) * W + x0 + j),
      lato(h, (j, o) => (y0 + j) * W + x0 + o), lato(h, (j, o) => (y0 + j) * W + x1 - o)) < .8) continue;
    riquadri.push([x0, y0, x1 + 1, y1 + 1]);
  }
  if (!riquadri.length) return null;
  const [x0, y0, x1, y1] = riquadri.sort((p, q) => Math.abs(p[1] - q[1]) > H * .04 ? p[1] - q[1] : p[0] - q[0])[0];
  return [[x0 / W, y0 / H], [x1 / W, y0 / H], [x1 / W, y1 / H], [x0 / W, y1 / H]];
}
// Copia piccola della foto con un pezzo coperto: serve a cercare il retro senza ritrovare il fronte.
function copriPezzo(img, angoli) {
  const k = Math.min(1, 1000 / Math.max(img.width, img.height)), c = document.createElement('canvas');
  c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
  const x = c.getContext('2d'); x.drawImage(img, 0, 0, c.width, c.height);
  const [r, g, b] = x.getImageData(2, 2, 1, 1).data, X = angoli.map(p => p[0] * c.width), Y = angoli.map(p => p[1] * c.height), m = 8;
  x.fillStyle = `rgb(${r},${g},${b})`;
  x.fillRect(Math.min(...X) - m, Math.min(...Y) - m, Math.max(...X) - Math.min(...X) + 2 * m, Math.max(...Y) - Math.min(...Y) + 2 * m);
  return c;
}
// Schermata per ritagliare: angoli già sul documento se li trova, e si spostano col dito. Il tasto Gira la ruota di un quarto.
// Restituisce { foto, ritagliata, girata }, o null se si annulla.
// `titolo`: scritta in alto. `importata`: viene da Importa, quindi può essere un PDF o uno screenshot. `evita`: angoli del pezzo già usato. `ritagliata(angoli)`: chiamata quando si usa il ritaglio.
// `orizzontale`: se il documento trovato è in verticale, la foto si apre già girata.
async function ritagliaFoto(file, { titolo = 'Ritaglia la foto', evita = null, importata = false, orizzontale = false, ritagliata } = {}) {
  let img = await apriImmagine(file);
  let trovati = null; try { const dove = evita ? copriPezzo(img, evita) : img; trovati = (importata && trovaRiquadro(dove)) || trovaContorni(dove); } catch {}
  let angoli = trovati || [[.08, .08], [.92, .08], [.92, .92], [.08, .92]], giri = 0, girata = false;
  const originale = img;
  const ruota = quarti => { giri = (giri + quarti) % 4; img = giri ? giraImmagine(originale, giri) : originale; angoli = giraAngoli(angoli, quarti); };
  const lati = ([A, B, , D]) => [Math.hypot((B[0] - A[0]) * img.width, (B[1] - A[1]) * img.height), Math.hypot((D[0] - A[0]) * img.width, (D[1] - A[1]) * img.height)];
  if (trovati && orizzontale) { const [w, h] = lati(angoli); if (h > w) ruota(1); }
  return new Promise(fine => {
    const box = document.createElement('div'); box.className = 'ritaglio';
    box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', titolo);
    box.innerHTML = `<div class="ruota-testa"><button type="button" class="ruota-annulla">Annulla</button><b>${esc(titolo)}</b><span class="ruota-vuoto"></span></div>
      <p class="nota">${trovati ? 'Ho trovato i contorni. Se serve, gira la foto o sposta gli angoli.' : 'Gira la foto se serve e sposta gli angoli sui bordi del documento.'}</p>
      <div class="ritaglio-spazio"><div class="ritaglio-foto"><canvas></canvas>
        <svg aria-hidden="true"><path class="fuori" fill-rule="evenodd"/><path class="bordo"/></svg>
        ${['in alto a sinistra', 'in alto a destra', 'in basso a destra', 'in basso a sinistra'].map((n, i) => `<button type="button" class="angolo" data-i="${i}" aria-label="Angolo ${n}"></button>`).join('')}
        <canvas class="lente" width="220" height="220" hidden></canvas></div></div>
      <div class="ritaglio-gira"><button type="button" class="mini" data-gira>🔄 Gira la foto</button></div>
      <div class="ritaglio-tasti"><button type="button" class="btn" data-uso="ritaglio">Usa la foto ritagliata</button>
        <button type="button" class="btn secondario" data-uso="intera">Usa la foto intera</button></div>`;
    document.body.appendChild(box);
    const spazio = box.querySelector('.ritaglio-spazio'), foto = box.querySelector('.ritaglio-foto'), tela = foto.querySelector('canvas'), lente = box.querySelector('.lente');
    // Copia della foto a misura di schermo: le foto del telefono sono troppo grandi per ridisegnarle a ogni movimento.
    const copia = () => {
      const k = Math.min(1, 1400 / Math.max(img.width, img.height)); tela.width = Math.round(img.width * k); tela.height = Math.round(img.height * k);
      tela.getContext('2d').drawImage(img, 0, 0, tela.width, tela.height);
    };
    copia();
    let w = 0, h = 0;
    const disegna = () => {
      const p = angoli.map(([a, b]) => [a * w, b * h]), giro = 'M' + p.map(q => q.map(n => n.toFixed(1)).join(' ')).join('L') + 'Z';
      box.querySelector('.fuori').setAttribute('d', `M0 0H${w}V${h}H0Z${giro}`); box.querySelector('.bordo').setAttribute('d', giro);
      box.querySelectorAll('.angolo').forEach((t, i) => { t.style.left = p[i][0] + 'px'; t.style.top = p[i][1] + 'px'; });
    };
    const misura = () => {
      const s = Math.min(spazio.clientWidth / img.width, spazio.clientHeight / img.height);
      w = img.width * s; h = img.height * s; foto.style.width = w + 'px'; foto.style.height = h + 'px'; disegna();
    };
    // Il dito copre l'angolo: una lente lo mostra ingrandito dalla parte opposta.
    const ingrandisci = ([a, b]) => {
      const x = lente.getContext('2d'), lato = 80 * tela.width / w, X = a * tela.width, Y = b * tela.height;
      x.fillStyle = '#000'; x.fillRect(0, 0, 220, 220); x.drawImage(tela, X - lato / 2, Y - lato / 2, lato, lato, 0, 0, 220, 220);
      x.strokeStyle = '#cfe84a'; x.lineWidth = 3; x.beginPath(); x.moveTo(110, 90); x.lineTo(110, 130); x.moveTo(90, 110); x.lineTo(130, 110); x.stroke();
      lente.hidden = false; lente.style.left = a < .5 ? 'auto' : '8px'; lente.style.right = a < .5 ? '8px' : 'auto'; lente.style.top = '8px';
    };
    const regolare = q => q.every((p, i) => { // gli angoli restano al loro posto, senza incrociarsi
      const n = q[(i + 1) % 4], m = q[(i + 2) % 4];
      return (n[0] - p[0]) * w * (m[1] - n[1]) * h - (n[1] - p[1]) * h * (m[0] - n[0]) * w > 400;
    });
    box.querySelectorAll('.angolo').forEach((t, i) => {
      let da = null;
      t.onpointerdown = e => { e.preventDefault(); t.setPointerCapture(e.pointerId); da = { x: e.clientX, y: e.clientY, a: angoli[i] }; ingrandisci(angoli[i]); };
      t.onpointermove = e => {
        if (!da) return;
        const nuovo = [Math.max(0, Math.min(1, da.a[0] + (e.clientX - da.x) / w)), Math.max(0, Math.min(1, da.a[1] + (e.clientY - da.y) / h))];
        if (regolare(angoli.map((p, j) => j === i ? nuovo : p))) { angoli[i] = nuovo; disegna(); }
        ingrandisci(angoli[i]);
      };
      t.onpointerup = t.onpointercancel = () => { da = null; lente.hidden = true; };
    });
    const chiudi = f => { window.removeEventListener('hashchange', annulla); window.removeEventListener('resize', misura); box.remove(); fine(f); };
    const annulla = () => chiudi(null);
    window.addEventListener('hashchange', annulla); window.addEventListener('resize', misura);
    box.querySelector('.ruota-annulla').onclick = annulla;
    box.querySelector('[data-gira]').onclick = () => { ruota(1); girata = true; copia(); misura(); };
    const intera = async () => ({ foto: giri ? await inFile(img) : file, ritagliata: false, girata });
    box.querySelector('[data-uso="intera"]').onclick = async e => { e.target.disabled = true; const f = await intera().catch(() => ({ foto: file, ritagliata: false, girata: false })); if (box.isConnected) chiudi(f); };
    box.querySelector('[data-uso="ritaglio"]').onclick = async e => {
      e.target.disabled = true; let f;
      try { f = { foto: await raddrizza(img, angoli), ritagliata: true, girata }; if (ritagliata) ritagliata(giraAngoli(angoli, (4 - giri) % 4)); }
      catch { toast('Non riesco a ritagliare: uso la foto intera'); f = { foto: file, ritagliata: false, girata: false }; }
      if (box.isConnected) chiudi(f);
    };
    misura();
  });
}
// Primo passo di un documento nuovo: di che tipo è.
function schermataTipoDocumento(a) {
  intestazione('Nuovo Documento', '#/area/' + a.id);
  $('#contenuto').innerHTML = `<h2 class="domanda-tipo">Che documento è?</h2>
    <div class="scelta-tipo">${a.tipi.map(t => `<button type="button" data-tipo="${esc(t)}"><span class="ico-doc">${iconaDocumento({ areaId: a.id, tipo: t })}</span><span>${esc(t)}</span></button>`).join('')}</div>`;
  document.querySelectorAll('[data-tipo]').forEach(b => b.onclick = () => { window.scrollTo(0, 0); schermataModulo(a.id, null, undefined, b.dataset.tipo); });
}
// A ogni documento nuovo, scelto il tipo: spiega che la foto compila i campi. Compare sempre.
function spiegaFoto() {
  if (document.querySelector('.novita')) return;
  const box = document.createElement('div'); box.className = 'novita';
  box.innerHTML = `<div class="novita-box" role="dialog" aria-modal="true" aria-labelledby="spiega-titolo">
    <h2 id="spiega-titolo">📷 Compila con una foto</h2>
    <p>Tocca <b>Carica foto</b> e fotografa il fronte del documento: numero, data di emissione e data di scadenza si compilano da soli.</p>
    <p>Hai già una foto o un PDF sul telefono? Tocca <b>Importa</b>.</p>
    <p>Inquadra bene il documento, con una buona luce. Prima di salvare, <b>dai sempre un'occhiata ai dati</b>.</p>
    <p class="nota">La foto resta sul tuo telefono.</p>
    <button type="button" class="btn" id="spiega-ok">Ho capito</button></div>`;
  document.body.appendChild(box);
  const chiudi = () => { window.removeEventListener('hashchange', chiudi); box.remove(); };
  window.addEventListener('hashchange', chiudi);
  box.querySelector('#spiega-ok').onclick = chiudi;
}
// Condivide le foto scelte (fronte/retro): nel menu del telefono si sceglie Mail, WhatsApp, Stampa…
async function condividiFoto(foto, nome) {
  try {
    if (NATIVO) {
      const files = [];
      for (const f of foto) {
        const { uri } = await PLUGIN.Filesystem.writeFile({ path: `${nome}-${f.lato}.jpg`, data: f.src.split(',')[1], directory: 'CACHE' });
        files.push(uri);
      }
      await PLUGIN.Share.share({ title: nome.replace(/-/g, ' '), dialogTitle: 'Condividi con…', files });
      return;
    }
    const files = await Promise.all(foto.map(async f => {
      const blob = await (await fetch(f.src)).blob();
      return new File([blob], `${nome}-${f.lato}.jpg`, { type: 'image/jpeg' });
    }));
    if (!navigator.canShare || !navigator.canShare({ files })) return toast('Questo telefono non permette di inviare le foto da qui');
    await navigator.share({ files, title: nome.replace(/-/g, ' ') });
  } catch (e) {
    if (e.name === 'AbortError' || /cancel/i.test(e.message || '')) return;
    toast('Non riesco a inviare le foto');
  }
}
function mostraFotoGrande(src) {
  const v = document.getElementById('visore');
  v.querySelector('img').src = src; v.hidden = false;
  v.onclick = () => { v.hidden = true; v.querySelector('img').src = ''; };
}

// ---------- Notifiche vere (solo app Android) ----------
const CANALE = 'scadenze';
let canalePronto = false;
async function preparaCanale() {
  if (canalePronto || !NATIVO) return;
  try {
    await PLUGIN.LocalNotifications.createChannel({ id: CANALE, name: 'Scadenze', description: 'Avvisi delle scadenze',
      importance: 5, visibility: 1, vibration: true, lights: true });
    canalePronto = true;
  } catch (e) { console.error('canale', e); }
}
async function permessoNotifiche() {
  const N = PLUGIN.LocalNotifications;
  let p = await N.checkPermissions();
  if (p.display !== 'granted') p = await N.requestPermissions();
  return p.display === 'granted';
}
async function programmaNotifiche() {
  if (!NATIVO) return;
  try {
    const N = PLUGIN.LocalNotifications;
    if (!(await permessoNotifiche())) return;
    await preparaCanale();
    const attese = await N.getPending();
    if (attese.notifications.length) await N.cancel({ notifications: attese.notifications.map(n => ({ id: n.id })) });
    const [hh, mm] = (dati.impostazioni.ora || '09:00').split(':').map(Number);
    const adesso = Date.now(); const limite = adesso + 3 * 365 * 86400000;
    const lista = [];
    for (const s of dati.scadenze) {
      for (let k = 0; k < 400; k++) {
        if (k > 0 && !s.ripeti) break;
        const data = k ? dataDopo(s, k * s.ripeti) : s.data;
        if (daTesto(data).getTime() > limite) break;
        for (const g of (s.avvisi || [])) {
          const quando = daTesto(data); quando.setDate(quando.getDate() - g); quando.setHours(hh, mm, 0, 0);
          if (quando.getTime() <= adesso) continue;
          lista.push({ quando, titolo: g === 0 ? '📅 Scade oggi' : `⏰ Scade tra ${g} ${g === 1 ? 'giorno' : 'giorni'}`,
            testo: titoloScadenza(s) + ' – ' + dataBella(data) });
        }
      }
    }
    lista.sort((a, b) => a.quando - b.quando);
    const notifiche = lista.slice(0, 400).map((n, i) => ({ id: i + 1, title: n.titolo, body: n.testo, channelId: CANALE,
      schedule: { at: n.quando, allowWhileIdle: true } }));
    if (notifiche.length) await N.schedule({ notifications: notifiche });
  } catch (e) { console.error('notifiche', e); }
}

// Mostra in ⚙️ cosa serve ad Android per far arrivare le notifiche, con i pulsanti per sistemarlo.
async function mostraStatoNotifiche() {
  const box = $('#stato-notifiche'); if (!box) return;
  const I = PLUGIN.Impostazioni;
  if (!I) { box.innerHTML = '<p class="nota">Controllo non disponibile su questa versione.</p>'; return; }
  try {
    const st = await I.stato();
    const riga = (ok, testo, id, pulsante) => `<div class="riga-stato"><span>${ok ? '✅' : '⚠️'} ${testo}</span>
      ${ok ? '' : `<button type="button" class="mini" id="${id}">${pulsante}</button>`}</div>`;
    box.innerHTML = riga(st.notifiche, 'Notifiche permesse', 'apri-notifiche', 'Attiva') +
      riga(st.svegliePrecise, 'Avvisi all\'ora giusta', 'apri-sveglie', 'Attiva') +
      riga(st.batteriaLibera, 'Nessun blocco del risparmio batteria', 'apri-batteria', 'Sistema') +
      (/samsung|xiaomi|redmi|huawei|honor|oppo|vivo|realme|oneplus/i.test(st.marca || '') ?
        `<p class="nota">Sul tuo telefono (${esc(st.marca)}) controlla anche: Impostazioni → App → Le mie Scadenze → Batteria → "Senza restrizioni".</p>` : '');
    const azione = (id, fn) => { if ($('#' + id)) $('#' + id).onclick = async () => { try { await fn(); } catch (e) { toast('Apri le impostazioni del telefono a mano'); } }; };
    azione('apri-notifiche', async () => { const ok = await permessoNotifiche(); if (!ok) await I.apriNotifiche(); });
    azione('apri-sveglie', () => I.apriSveglie());
    azione('apri-batteria', () => I.apriBatteria());
  } catch (e) { box.innerHTML = '<p class="nota">Non riesco a controllare le impostazioni.</p>'; }
}
// Riepilogo tecnico delle notifiche, utile per capire cosa non va.
async function diagnosi(extra = '') {
  const box = $('#diagnosi'); if (!box || !NATIVO) return;
  const righe = [];
  try {
    const N = PLUGIN.LocalNotifications;
    righe.push('Permesso: ' + JSON.stringify(await N.checkPermissions()));
    if (PLUGIN.Impostazioni) righe.push('Telefono: ' + JSON.stringify(await PLUGIN.Impostazioni.stato()));
    try { const c = await N.listChannels(); righe.push('Canali: ' + c.channels.map(x => x.id + '(' + x.importance + ')').join(', ')); } catch {}
    try { const pr = await N.checkExactNotificationSetting(); righe.push('Sveglie precise: ' + JSON.stringify(pr)); } catch {}
    const att = await N.getPending(); righe.push('Notifiche in attesa: ' + att.notifications.length);
    if (att.notifications[0]) righe.push('Prossima: ' + JSON.stringify(att.notifications[0].schedule));
  } catch (e) { righe.push('Errore: ' + (e.message || e)); }
  if (extra) righe.push(extra);
  righe.push('Versione app: ' + VERSIONE);
  box.textContent = righe.join('\n');
}
// Quando torni nell'app dalle impostazioni del telefono, aggiorna il controllo.
document.addEventListener('visibilitychange', () => { if (!document.hidden && NATIVO) { mostraStatoNotifiche(); programmaNotifiche(); } });

// ---------- Schermate ----------
function intestazione(titolo, indietro) {
  $('#titolo').textContent = titolo;
  $('#btn-indietro').hidden = !indietro;
  document.body.classList.toggle('in-home', !indietro);
  $('#btn-indietro').onclick = () => vai(indietro);
  $('#btn-impostazioni').hidden = location.hash === '#/impostazioni';
  document.title = titolo;
}

// Orbite in cima alla home: "Oggi" al centro e le prossime scadenze (al massimo 4) che gli girano intorno.
// La più vicina sta sul cerchio interno; il testo accanto si alterna, una scadenza alla volta.
// Senza scadenze in arrivo girano solo palline vuote; ad app ancora vuota, toccandolo si apre la guida; sotto c'è il tasto della demo.
const COLORI_ORBITE = ['#ff6b6b', '#ffb93d', '#cfe84a', '#4fcf80'];
const MISURE_ORBITE = [22, 24, 26, 28]; // la più vicina a oggi è la pallina più piccola, la più lontana la più grande (voluto da Ale)
const GIRO_ORBITE = 10, TURNO_ORBITE = 2.5; // secondi: un giro del cerchio esterno, e quanto resta ogni testo
function orbiteProssime(future) {
  const voci = future.slice(0, 4), n = voci.length, vuota = !dati.scadenze.length;
  const giorni = voci.map(s => giorniMancanti(s.data));
  const palla = (i, tot, testo, attr = '') => {
    const posto = n ? giorni.indexOf(giorni[i]) : i; // stesso giorno = stessa grandezza
    const pulsa = n && posto === 0 && giorni[0] <= 10; // mancano al massimo 10 giorni: il numero si attenua e si illumina
    const durata = i ? GIRO_ORBITE : GIRO_ORBITE / 2;
    const ritardo = i ? GIRO_ORBITE * (i - 1) / Math.max(1, tot - 1) : 0;
    return `<i class="orb-palla${testo.length > 2 ? ' lunga' : ''}${pulsa ? ' pulsa' : ''}" ${attr} style="--r:${i ? 62 : 31}px;--m:${MISURE_ORBITE[posto]}px;--c:${n ? COLORI_ORBITE[i] : '#5d6f67'};animation-duration:${durata}s;animation-delay:-${ritardo.toFixed(2)}s"><span>${testo}</span></i>`;
  };
  const palle = n
    ? voci.map((s, i) => { const g = giorni[i]; return palla(i, n, g > 99 ? '99+' : String(g), `data-orbita="${esc(s.id)}"`); }).join('')
    : [0, 1, 2].map(i => palla(i, 3, '')).join('');
  const testi = n
    ? voci.map((s, i) => {
      const g = giorniMancanti(s.data);
      const quando = g === 0 ? 'Oggi' : g === 1 ? 'Domani' : `Tra ${g} giorni`;
      return `<div class="orb-voce" data-orbita="${esc(s.id)}" ${n > 1 ? `style="animation:orb-turno${n} ${n * TURNO_ORBITE}s ease ${(i - n) * TURNO_ORBITE}s infinite both"` : ''}>
        <div class="orb-sopra"><b style="background:${COLORI_ORBITE[i]}"></b>${quando}</div><div class="orb-nome">${esc(titoloScadenza(s))}</div><div class="orb-data">${dataBella(s.data)}</div></div>`;
    }).join('')
    : `<div class="orb-voce"><div class="orb-sopra">Prossima scadenza</div><div class="orb-nome">${vuota ? 'Aggiungi la prima!' : 'Nessuna in arrivo'}</div>${vuota ? `<div class="orb-data">Tocca per la guida ›</div><div class="orb-demo" role="button" tabindex="0">${dati.impostazioni.demoVista ? '<span aria-hidden="true">↻</span> Rivedi demo' : '<span aria-hidden="true">▶</span> Guarda demo'}</div>` : '<div class="orb-data">Qui vedrai i giorni che mancano</div>'}</div>`;
  return `<div class="orbite${n || vuota ? '' : ' fermo'}" id="orbite" ${n || vuota ? 'role="button" tabindex="0"' : ''}>
    <div class="orb-cielo" aria-hidden="true"><i class="orb-giro" style="--r:31px"></i><i class="orb-giro" style="--r:62px"></i><i class="orb-oggi">Oggi</i>${palle}</div>
    <div class="orb-info">${testi}</div></div>`;
}
// Toccando una pallina si apre quella scadenza; altrove, quella scritta in quel momento.
function apriOrbita(e) {
  const palla = e.target.closest('.orb-palla');
  const visibile = [...document.querySelectorAll('.orb-voce')].sort((a, b) => getComputedStyle(b).opacity - getComputedStyle(a).opacity)[0];
  vai('#/modifica/' + (palla || visibile).dataset.orbita);
}

const MAX_SCADUTE_HOME = 5;
function schermataHome() {
  intestazione('Le mie Scadenze', null);
  const att = attive();
  const future = att.filter(s => giorniMancanti(s.data) >= 0).sort(perData);
  const inArrivo = future.filter(imminente);
  let riep;
  if (!dati.scadenze.length) riep = 'Benvenuto! Tocca una scheda per aggiungere la tua prima scadenza.';
  else if (inArrivo.length) riep = `${SVG_CAMPANELLA} <b>${inArrivo.length}</b> ${inArrivo.length === 1 ? 'scadenza' : 'scadenze'} entro 30 giorni`;
  else riep = '✅ Tutto tranquillo: nessuna scadenza nei prossimi 30 giorni.';

  // Finché l'utente non le sposta: prima le schede con la scadenza più vicina, in fondo quelle senza scadenze in arrivo.
  const piuVicina = a => { const s = future.find(x => x.areaId === a.id); return s ? s.data : '9999'; };
  const riquadri = dati.aree.filter(schedaVisibile).sort((a, b) => dati.impostazioni.ordineMio ? 0 : piuVicina(a).localeCompare(piuVicina(b))).map(a =>
    `<div class="area ${tintaArea(a)}" data-area="${esc(a.id)}" role="button" tabindex="0">${campanella(att.filter(s => s.areaId === a.id))}<span class="ico">${iconaArea(a)}</span>
      <span class="nome">${esc(nomeArea(a))}</span><span class="conta">${a.qr ? esc(a.targa || 'QR code') : contaScadenze(att.filter(s => s.areaId === a.id), 'vuota', dati.scadenze.filter(s => s.areaId === a.id && archiviata(s)).length)}</span></div>`).join('');

  // Scadute: quelle che si ripetono (da rinnovare) ci sono sempre tutte, delle archiviate solo le più recenti.
  const archivio = dati.scadenze.filter(archiviata).sort(perData).reverse();
  const scadute = [...att.filter(s => giorniMancanti(s.data) < 0), ...archivio.slice(0, MAX_SCADUTE_HOME)].sort(perData).reverse();
  $('#contenuto').innerHTML = `<div id="fascia-aggiorna"></div>${orbiteProssime(future)}
    <div class="riepilogo ${inArrivo.length ? 'attenzione' : ''}" id="riepilogo" ${inArrivo.length ? 'role="button" tabindex="0"' : ''}>${inArrivo.length ? `<span class="testo">${riep}</span><span class="vedi">Vedi ›</span>` : riep}</div>
    <div class="griglia" id="griglia">${riquadri}
      <button class="area nuova" id="nuova-area"><span class="ico">+</span><span class="nome">Nuova scheda</span></button>
    </div>
    <p class="nota" style="text-align:center;margin:10px 0 0">Tieni premuta una scheda per spostarla o eliminarla</p>
    ${future.length ? `<h2 class="titolo-sezione">Prossime scadenze</h2>
      <ul class="lista calendario">${future.slice(0, 5).map(voceCalendario).join('')}</ul>` : ''}
    ${scadute.length ? `<h2 class="titolo-sezione">Scadute</h2>
      <ul class="lista calendario">${scadute.map(voceCalendario).join('')}</ul>` : ''}
    ${archivio.length > MAX_SCADUTE_HOME ? `<button class="btn secondario" id="tutte-scadute">Vedi tutte le scadute (${dati.scadenze.filter(passata).length})</button>` : ''}
    <p class="versione-home">ver ${VERSIONE} by Ale</p>`;
  $('#nuova-area').onclick = () => vai('#/nuova-area');
  if (future.length) $('#orbite').onclick = apriOrbita;
  else if (!dati.scadenze.length) $('#orbite').onclick = e => e.target.closest('.orb-demo') ? mostraDemo() : vai('#/faq/home'); // finché non c'è la prima scadenza
  if (inArrivo.length) $('#riepilogo').onclick = () => vai('#/in-arrivo');
  if ($('#tutte-scadute')) $('#tutte-scadute').onclick = () => vai('#/scadute/home');
  fasciaAggiorna();
  collegaSchede();
  collegaVoci();
}

// In home e dentro le schede. Tocco = apre. Tocco lungo = la solleva e la si trascina dove si vuole.
let ignoraClic = false; // dopo un tocco lungo, alzare il dito non deve premere niente nella pagina nuova
document.addEventListener('click', e => { if (ignoraClic) { e.preventDefault(); e.stopPropagation(); } }, true);
['pointerup', 'pointercancel'].forEach(n => document.addEventListener(n, () => { if (ignoraClic) setTimeout(() => { ignoraClic = false; }, 350); }, true));
// `modo.elimina(el)` chiede conferma ed elimina, poi `modo.ridisegna()`. Con `modo.ordina(elementi)` si può anche cambiare posto.
function trascinaScheda(el, dito, puntatore, modo) {
  const griglia = el.parentElement, tutte = () => [...griglia.querySelectorAll(modo.quali)];
  const grande = el.classList.contains('voce') ? 1.02 : 1.05;
  let dx = 0, dy = 0, ultima = null, cambiato = false, giro;
  const pagina = () => ({ x: dito.x + window.scrollX, y: dito.y + window.scrollY });
  let presa = pagina();
  const posa = () => { const o = pagina(); dx = o.x - presa.x; dy = o.y - presa.y; el.style.transform = `translate(${dx}px, ${dy}px) scale(${grande})`; };
  // Cestino in basso: compare mentre si trascina. Lasciandoci sopra la scheda la si elimina.
  const cestino = document.createElement('div');
  cestino.className = 'cestino';
  document.getElementById('avviso-rapido').hidden = true; // un avviso ancora aperto coprirebbe il cestino
  cestino.innerHTML = '<svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5"/></svg>';
  document.body.appendChild(cestino);
  // Vale solo dopo un vero trascinamento: una scheda in fondo allo schermo può essere già lì sopra.
  const partenza = { ...dito };
  let sulCestino = false, mossa = false;
  // Il posto d'arrivo si misura una volta sola: rifarlo a ogni movimento rallenterebbe il trascinamento.
  const casa = () => ({ x: cestino.offsetLeft + cestino.offsetWidth / 2, y: cestino.offsetTop + cestino.offsetHeight / 2, r: cestino.offsetWidth / 2, giu: innerHeight - cestino.offsetTop - cestino.offsetHeight - 14 });
  let c = casa();
  const misura = () => { c = casa(); };
  const distanza = () => Math.hypot(dito.x - c.x, dito.y - c.y);
  const strada = Math.min(420, Math.max(220, distanza()));
  // Parte poco sopra il fondo e sale insieme al dito, per tutta la strada: `vicino` va da 0 (partenza) a 1 (arrivato).
  const arrivo = () => {
    const vicino = Math.min(1, Math.max(0, 1 - (distanza() - 30) / (strada - 30)));
    return { x: Math.max(-12, Math.min(12, (dito.x - c.x) * .12)) * vicino, y: c.giu * (1 - vicino), s: sulCestino ? 1.25 : 1 + .1 * vicino };
  };
  const qui = { x: 0, y: c.giu + 70, s: .8 };
  let tempo = 0;
  const muoviCestino = t => {
    // Insegue il posto giusto a ogni fotogramma, alla stessa velocità su tutti gli schermi.
    const k = 1 - Math.exp(-(tempo ? Math.min(50, t - tempo) : 16) / 55), a = arrivo();
    tempo = t;
    for (const q in qui) qui[q] += (a[q] - qui[q]) * k;
    cestino.style.transform = `translate3d(${qui.x.toFixed(2)}px, ${qui.y.toFixed(2)}px, 0) scale(${qui.s.toFixed(3)})`;
  };
  const guardaCestino = () => {
    const m = c.r + 26; // il cestino è piccolo: basta arrivarci vicino
    mossa = mossa || Math.hypot(dito.x - partenza.x, dito.y - partenza.y) > 30;
    sulCestino = mossa && Math.abs(dito.x - c.x) < m && dito.y > c.y - m;
    cestino.classList.toggle('sopra', sulCestino);
    el.classList.toggle('da-eliminare', sulCestino);
  };
  const sposta = () => {
    posa(); guardaCestino();
    if (sulCestino || !modo.ordina) return;
    const sotto = document.elementFromPoint(dito.x, dito.y);
    const altra = sotto && sotto.closest(modo.quali);
    if (altra === ultima) return;
    ultima = altra;
    if (!altra) return;
    const schede = tutte();
    const prima = schede.map(x => [x, x.offsetLeft, x.offsetTop]);
    griglia.insertBefore(el, schede.indexOf(el) < schede.indexOf(altra) ? altra.nextSibling : altra);
    cambiato = true;
    prima.forEach(([x, l, t]) => {
      const a = l - x.offsetLeft, b = t - x.offsetTop;
      if (x === el) { presa.x -= a; presa.y -= b; }
      else if ((a || b) && x.animate) x.animate([{ transform: `translate(${a}px, ${b}px)` }, { transform: 'none' }], { duration: 180, easing: 'ease' });
    });
    posa();
  };
  // Vicino al bordo dello schermo la pagina scorre da sola.
  const scorri = t => {
    muoviCestino(t);
    const versoCestino = Math.abs(dito.x - c.x) < 90; // lì sotto la pagina resta ferma
    const v = dito.y < 110 ? -7 : dito.y > innerHeight - 70 && !versoCestino ? 7 : 0, y = window.scrollY;
    if (v) { window.scrollBy(0, v); if (window.scrollY !== y) sposta(); }
    giro = requestAnimationFrame(scorri);
  };
  const muovi = e => { if (e.pointerId === puntatore) { dito = { x: e.clientX, y: e.clientY }; sposta(); } };
  // Su iPhone il telefono può interrompere il "puntatore" con il dito ancora giù, o non dire che si è alzato:
  // per questo si ascolta anche il tocco vero, che resta legato alla scheda.
  const tocco = e => {
    if (e.cancelable) e.preventDefault();
    const d = e.targetTouches[0]; if (d) { dito = { x: d.clientX, y: d.clientY }; sposta(); }
  };
  const interrotto = e => { if (e.pointerId === puntatore && e.pointerType !== 'touch') fine(); };
  const alzato = e => { if (!e.targetTouches.length) fine(e.type === 'touchend'); };
  const suDito = e => { if (e.pointerId === puntatore) fine(true); };
  let finita = false;
  const fine = lasciata => {
    if (finita) return;
    finita = true;
    cancelAnimationFrame(giro);
    document.removeEventListener('pointermove', muovi);
    document.removeEventListener('pointerup', suDito);
    document.removeEventListener('pointercancel', interrotto);
    el.removeEventListener('touchmove', tocco);
    ['touchend', 'touchcancel'].forEach(n => el.removeEventListener(n, alzato));
    window.removeEventListener('hashchange', fineSecca);
    window.removeEventListener('resize', misura);
    schedaSollevata = null;
    document.documentElement.classList.remove('trascina');
    setTimeout(() => { ignoraClic = false; }, 350);
    cestino.remove();
    el.classList.remove('sollevata', 'da-eliminare');
    el.style.transform = '';
    if (sulCestino && lasciata === true) {
      // Eliminata o no, la pagina si ridisegna: passando sulle altre schede l'ordine non deve cambiare.
      setTimeout(() => { modo.elimina(el); modo.ridisegna(); }, 60);
      return;
    }
    if (cambiato) { modo.ordina(tutte()); salva(); }
  };
  const fineSecca = () => fine();
  schedaSollevata = fineSecca;
  document.documentElement.classList.add('trascina');
  getSelection().removeAllRanges();
  guardaCestino();
  el.classList.add('sollevata');
  posa();
  document.addEventListener('pointermove', muovi);
  document.addEventListener('pointerup', suDito);
  document.addEventListener('pointercancel', interrotto);
  el.addEventListener('touchmove', tocco, { passive: false });
  ['touchend', 'touchcancel'].forEach(n => el.addEventListener(n, alzato));
  window.addEventListener('hashchange', fineSecca);
  window.addEventListener('resize', misura);
  giro = requestAnimationFrame(scorri);
}
// Tenendo premuto, Android seleziona da solo il testo più vicino e fa scorrere la pagina fin lì: il trascinamento si interromperebbe.
['selectstart', 'contextmenu', 'dragstart'].forEach(n => document.addEventListener(n, e => { if (schedaSollevata || ignoraClic) e.preventDefault(); }, true));
let schedaSollevata = null; // mentre si trascina: la funzione che rimette giù la scheda
// Primo dito sullo schermo con una scheda ancora sollevata: il trascinamento di prima era rimasto a metà, si chiude.
document.addEventListener('pointerdown', e => { if (schedaSollevata && e.isPrimary) schedaSollevata(); }, true);
// Ordine dei dati uguale a quello degli elementi sullo schermo; quelli che non si vedono restano in fondo.
function ordinaCome(lista, ids) {
  const posto = x => { const i = ids.indexOf(x.id); return i < 0 ? ids.length : i; };
  lista.sort((a, b) => posto(a) - posto(b));
}
function collegaSchede() {
  document.querySelectorAll('#griglia [data-area]').forEach(el => { el.onclick = () => vai('#/area/' + el.dataset.area); });
  collegaTrascina({
    quali: '#griglia [data-area]',
    elimina: el => eliminaScheda(trovaArea(el.dataset.area)),
    ridisegna: () => { if (/^(#\/)?$/.test(location.hash)) schermataHome(); },
    ordina: elementi => {
      // Il colore delle schede create dipende dal posto: si fissa, così spostandole non cambia.
      dati.aree.forEach(a => { if (!a.base) a.tinta = tintaArea(a).slice(6); });
      ordinaCome(dati.aree, elementi.map(x => x.dataset.area));
      dati.impostazioni.ordineMio = true;
    },
  });
}
// Dentro le schede: veicoli (si possono anche spostare), documenti e scadenze (in ordine di data).
function collegaTrascinaInterno() {
  const pagina = location.hash;
  const ridisegna = () => { if (location.hash === pagina) { const y = window.scrollY; mostra(); window.scrollTo(0, y); } };
  collegaTrascina({ quali: '#contenuto [data-auto]', ridisegna, elimina: el => eliminaVeicolo(trovaAuto(el.dataset.auto)),
    ordina: elementi => ordinaCome(dati.auto, elementi.map(x => x.dataset.auto)) });
  collegaTrascina({ quali: '#contenuto [data-doc]', ridisegna, elimina: el => eliminaScadenza(trovaScadenza(el.dataset.doc)) });
}
function eliminaScadenza(s) {
  if (!s || !confirm(`Sei sicuro di eliminare "${titoloScadenza(s)}"?`)) return false;
  cancellaFotoDi(s.id);
  dati.scadenze = dati.scadenze.filter(x => x.id !== s.id);
  salva(); toast(NATIVO ? 'Scadenza eliminata' : 'Scadenza eliminata. Ricordati di toglierla anche dal calendario.');
  return true;
}
function collegaTrascina(modo) {
  const elementi = [...document.querySelectorAll(modo.quali)];
  if (!elementi.length) return;
  elementi.forEach(el => {
    let timer = null, inizio = null;
    const annulla = () => { clearTimeout(timer); timer = null; };
    el.addEventListener('contextmenu', e => e.preventDefault());
    // Con una scheda sollevata il dito trascina lei, non la pagina.
    el.addEventListener('touchmove', e => { if (schedaSollevata && e.cancelable) e.preventDefault(); }, { passive: false });
    el.addEventListener('pointerdown', e => {
      if (e.button || schedaSollevata) return;
      annulla(); inizio = { x: e.clientX, y: e.clientY };
      timer = setTimeout(() => {
        timer = null;
        if (!el.isConnected || schedaSollevata) return; // nel frattempo la pagina è cambiata
        ignoraClic = true;
        if (navigator.vibrate) navigator.vibrate(30);
        trascinaScheda(el, inizio, e.pointerId, modo);
      }, 400);
    });
    el.addEventListener('pointermove', e => {
      if (timer && Math.hypot(e.clientX - inizio.x, e.clientY - inizio.y) > 10) annulla();
    });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(n => el.addEventListener(n, annulla));
  });
}

const riga = (attributi, dentro, classe = '', prima = '') => `<li class="voce ${classe}" ${attributi}>${prima}<div class="voce-contenuto">${dentro}</div><button type="button" class="swipe-elimina">Elimina</button></li>`;
// Icona e colore di una scadenza: per tipo nei veicoli, nei documenti e in Altri pagamenti, altrimenti quelli della scheda.
function aspettoScadenza(a, tipo) {
  if (a.aRiquadri) { const d = { areaId: a.id, tipo }; return [iconaDocumento(d), tintaDocumento(d)]; }
  const t = a.colori ? TIPI_VEICOLO[tipo] || TIPI_VEICOLO.Altro : a.id === 'pagamenti' && tipo !== 'Altro' && TIPI_PAGAMENTO[tipo];
  return t ? [t[0], 'tinta-' + t[1]] : [iconaHtml(a.icona), tintaArea(a)];
}
// Dentro le schede ogni scadenza è un riquadro colorato, come i veicoli (voluto da Ale).
function riquadroScadenza(x) {
  const a = trovaArea(x.areaId), g = giorniMancanti(x.data), tipo = x.tipo === 'Altro' ? '' : x.tipo || '', [ico, tinta] = aspettoScadenza(a, x.tipo);
  // Due righe sole sotto il nome, così i riquadri restano tutti alti uguali (voluto da Ale).
  const riga = [x.importo && '€ ' + x.importo, testoPezzi(x) || x.rif || (x.nome && !x.nome.toLowerCase().includes(tipo.toLowerCase()) && tipo)].filter(Boolean).join(' · ');
  return `<div class="area riquadro-doc riquadro-scadenza ${tinta}" data-doc="${esc(x.id)}" role="button" tabindex="0">
        ${campanella([x])}<span class="matita">${SVG_MATITA}</span><span class="ico">${ico}</span>
        <span class="nome">${esc(x.meseBollo ? 'Bollo ' + meseBello(x.meseBollo) : x.nome || tipo || 'Scadenza')}</span>
        ${riga ? `<span class="conta">${esc(riga)}</span>` : ''}
        <span class="conta">${x.meseBollo ? 'Paga entro ' + daTesto(x.data).toLocaleDateString('it-IT', { day: 'numeric', month: 'short', year: 'numeric' }) : dataBella(x.data)}${x.ripeti ? ' 🔁' : ''}</span>
        <span class="conta"><span class="etichetta et-${colore(g)}">${testoGiorni(g)}</span></span></div>`;
}
const grigliaScadenze = (lista, nuova) => `<div class="griglia griglia-larga">${lista.map(riquadroScadenza).join('')}
      <button class="area nuova" id="aggiungi"><span class="ico">+</span><span class="nome">${nuova}</span></button></div>`;
// Dentro la scheda, sotto quelle attive: le scadenze già passate che non si ripetono, dalla più recente.
function sezioneScadute(quali) {
  const lista = dati.scadenze.filter(s => archiviata(s) && quali(s)).sort(perData).reverse();
  return lista.length ? `<h2 class="titolo-sezione">Scadute</h2>
    <ul class="lista calendario">${lista.map(voceCalendario).join('')}</ul>` : '';
}
function voceLista(s) {
  const g = giorniMancanti(s.data); const a = trovaArea(s.areaId);
  return riga(`data-id="${esc(s.id)}"`, `<span class="pallino ${colore(g)}"></span>
    <span class="info"><div class="nome">${esc(titoloScadenza(s))}</div>
    <div class="sotto">${a ? (a.colori ? svgAuto(coloreAutoDi(s), 'piccola', formaAutoDi(s)) : a.aRiquadri ? iconaDocumento(s) : iconaHtml(a.icona)) + ' ' : ''}${dataBella(s.data)}${s.ripeti ? ' · 🔁' : ''}${s.importo ? ' · € ' + esc(s.importo) : ''}</div>
    ${s.numDoc ? `<div class="sotto">N. ${esc(s.numDoc)}</div>` : ''}
    ${testoPezzi(s) ? `<div class="sotto">🔧 ${esc(testoPezzi(s))}</div>` : ''}</span>
    <span class="giorni"><span class="etichetta et-${colore(g)}">${testoGiorni(g)}</span>
    ${s.numDoc ? `<br><button type="button" class="btn-copia" data-copia="${esc(s.numDoc)}" aria-label="Copia numero documento">${SVG_COPIA}</button>` : ''}</span>`);
}
// In home ogni scadenza ha il suo foglietto di calendario del colore della scheda (scelto da Ale).
function dentroCalendario({ data, nome, sotto, icona, tinta, numero = '' }) {
  const [anno, mese, giorno] = data.split('-'), g = giorniMancanti(data), altroAnno = +anno !== oggi().getFullYear();
  return `<span class="foglietto ${tinta}" aria-hidden="true"><i>${MESI[mese - 1].slice(0, 3)}${altroAnno ? ' ’' + anno.slice(2) : ''}</i><b>${+giorno}</b></span>
    <span class="info"><div class="nome">${esc(nome)}</div><div class="sotto"><span class="${colore(g) === 'rosso' ? 'urgente' : ''}">${testoGiorni(g)}</span>${sotto ? ' · ' + esc(sotto) : ''}</div>${numero}</span>
    <span class="ico" aria-hidden="true">${icona}</span>`;
}
function voceCalendario(s) {
  const a = trovaArea(s.areaId), au = s.autoId && trovaAuto(s.autoId), nome = s.nome || s.tipo || 'Scadenza';
  return riga(`data-id="${esc(s.id)}"`, dentroCalendario({ data: s.data, nome: s.meseBollo ? 'Bollo ' + meseBello(s.meseBollo) : au && au.marca && au.marca !== 'Altro' ? nome + ' ' + au.marca : nome,
    sotto: [s.importo && '€ ' + s.importo, au ? au.targa : s.rif].filter(Boolean).join(' · '), tinta: a ? tintaArea(a) : 'tinta-petrolio',
    icona: !a ? '📌' : a.colori ? svgAuto(coloreAutoDi(s), '', formaAutoDi(s)) : a.aRiquadri ? iconaDocumento(s) : iconaHtml(a.icona),
    numero: s.numDoc ? `<div class="sotto">N. ${esc(s.numDoc)} <button type="button" class="btn-copia" data-copia="${esc(s.numDoc)}" aria-label="Copia numero documento">${SVG_COPIA}</button></div>` : '' }));
}
function collegaVoci() {
  document.querySelectorAll('[data-doc]').forEach(el => el.onclick = () => vai('#/modifica/' + el.dataset.doc));
  document.querySelectorAll('.voce[data-id]').forEach(v => v.onclick = () => { if (!v.dataset.scorsa) vai('#/modifica/' + v.dataset.id); });
  document.querySelectorAll('[data-copia]').forEach(b => b.onclick = e => { e.stopPropagation(); copia(b.dataset.copia); });
  document.querySelectorAll('.voce').forEach(attivaScorrimento);
}
// Segna come fatta: se si ripete passa alla volta dopo, altrimenti si toglie dall'elenco. Vero se è cambiata; `poi` dice dove andare.
function segnaFatta(s, poi) {
  const ripete = !!s.ripeti;
  if (ripete) {
    // Una data vecchia di anni salta subito alla prima volta non ancora passata.
    let volte = 1;
    while (giorniMancanti(dataDopo(s, volte * s.ripeti)) < 0) volte++;
    const dopo = dataDopo(s, volte * s.ripeti);
    if (s.meseBollo) s.meseBollo = aggiungiMesi(s.meseBollo + '-01', volte * s.ripeti).slice(0, 7);
    s.data = dopo;
    salva(); toast('Rinnovata: prossima scadenza ' + dataBella(s.data));
  } else {
    if (!confirm('Fatto! Vuoi togliere questa scadenza dall\'elenco?')) return;
    cancellaFotoDi(s.id);
    dati.scadenze = dati.scadenze.filter(x => x.id !== s.id);
    salva(); toast('Scadenza completata ✓');
  }
  if (s.autoId && s.tipo === 'Tagliando' && confirm('Vuoi registrare ora cosa è stato cambiato in questo tagliando?')) return vai('#/tagliando/' + s.autoId);
  poi(ripete);
}
// Scorri a sinistra una riga: compare "Elimina" in rosso. A destra, solo in "Scadenze in arrivo", compare "Evasa" in verde.
function attivaScorrimento(v) {
  const c = v.querySelector('.voce-contenuto'); if (!c || v.dataset.swipe) return;
  v.dataset.swipe = '1';
  const LARG = 96, pagata = v.querySelector('.swipe-pagata'); let x0 = null, y0 = 0, base = 0, dx = 0, oriz = null;
  const chiudiAltre = () => document.querySelectorAll('.voce.aperta').forEach(o => { if (o !== v) { o.classList.remove('aperta'); o.querySelector('.voce-contenuto').style.transform = ''; } });
  c.addEventListener('pointerdown', e => { x0 = e.clientX; y0 = e.clientY; base = v.classList.contains('aperta') ? (v.classList.contains('a-destra') ? LARG : -LARG) : 0; dx = base; oriz = null; c.style.transition = 'none'; });
  c.addEventListener('pointermove', e => {
    if (x0 === null || schedaSollevata) return;
    const mx = e.clientX - x0, my = e.clientY - y0;
    if (oriz === null && (Math.abs(mx) > 8 || Math.abs(my) > 8)) { oriz = Math.abs(mx) > Math.abs(my); if (oriz) { chiudiAltre(); try { c.setPointerCapture(e.pointerId); } catch {} } }
    if (!oriz) return;
    dx = Math.min(pagata ? LARG * 1.3 : 0, Math.max(-LARG * 1.3, base + mx));
    v.classList.toggle('a-destra', dx > 0);
    c.style.transform = `translateX(${dx}px)`;
  });
  const fine = () => {
    if (x0 === null) return;
    c.style.transition = '';
    if (oriz) {
      const apri = Math.abs(dx) > LARG / 2;
      v.classList.toggle('aperta', apri);
      c.style.transform = apri ? `translateX(${dx > 0 ? LARG : -LARG}px)` : '';
      v.dataset.scorsa = '1'; setTimeout(() => { delete v.dataset.scorsa; }, 300);
    }
    x0 = null;
  };
  c.addEventListener('pointerup', fine); c.addEventListener('pointercancel', fine);
  // tocco su una riga aperta: la richiude invece di aprirla
  c.addEventListener('click', e => { if (v.dataset.scorsa) { e.stopPropagation(); return; } if (v.classList.contains('aperta')) { e.stopPropagation(); v.classList.remove('aperta'); c.style.transform = ''; } }, true);
  if (pagata) pagata.onclick = e => { e.stopPropagation(); segnaFatta(trovaScadenza(v.dataset.id), mostra); };
  v.querySelector('.swipe-elimina').onclick = e => {
    e.stopPropagation();
    if (v.dataset.id) {
      if (!eliminaScadenza(trovaScadenza(v.dataset.id))) return;
    } else if (v.dataset.tagliando) {
      if (!confirm('Eliminare questo tagliando dallo storico?')) return;
      dati.tagliandi = (dati.tagliandi || []).filter(y => y.id !== v.dataset.tagliando);
      salva(); toast('Tagliando eliminato');
    }
    mostra();
  };
}

function schermataArea(id) {
  const a = trovaArea(id); if (!a) return vai('#/');
  if (a.qr) return schermataQr(a);
  intestazione(a.colori ? nomeArea(a) : a.icona + ' ' + a.nome, '#/');
  if (!a.colori) $('#titolo').innerHTML = iconaHtml(a.icona) + ' ' + esc(a.nome);
  const sue = attive().filter(s => s.areaId === id).sort((x, y) => x.data.localeCompare(y.data));
  let elenco;
  if (a.colori) {
    // AUTO: un riquadro per ogni auto + "Nuova auto"
    elenco = `<div class="griglia griglia-larga">${veicoliDi(id).map(au => {
      const sueAu = sue.filter(x => x.autoId === au.id);
      return `<div class="area riquadro-auto tinta-verde" data-auto="${esc(au.id)}" role="button" tabindex="0">
        ${campanella(sueAu)}<button type="button" class="matita" data-matita="${esc(au.id)}" aria-label="Modifica ${esc(nomeAuto(au))}">${SVG_MATITA}</button><span class="ico">${svgAuto(au.colore || ROSSO_AUTO, '', au.forma)}</span>
        <span class="nome con-marca">${simboloMarca(au.marca)}<span>${esc(au.marca && au.marca !== 'Altro' ? au.marca : 'Veicolo')}</span></span>
        <span class="nome targa">${esc(au.targa || '')}</span>
        ${au.titolare ? `<span class="conta">${esc(au.titolare)}</span>` : ''}
        <span class="conta">${contaScadenze(sueAu, 'nessuna scadenza', dati.scadenze.filter(s => s.autoId === au.id && archiviata(s)).length)}</span></div>`;
    }).join('')}
      <button class="area nuova" id="aggiungi"><span class="ico">+</span><span class="nome">Nuovo veicolo</span></button></div>`;
  } else if (a.aRiquadri) {
    // DOCUMENTI: un riquadro per ogni documento + "Nuovo Documento"
    elenco = `<div class="griglia griglia-larga">${sue.map(x => { const g = giorniMancanti(x.data); return `
      <div class="area riquadro-doc ${tintaDocumento(x)}" data-doc="${esc(x.id)}" role="button" tabindex="0">
        <span class="matita">${SVG_MATITA}</span><span class="ico">${iconaDocumento(x)}</span>
        <span class="nome">${esc(x.tipo && x.tipo !== 'Altro' ? x.tipo : (x.nome || 'Documento'))}</span>
        <span class="conta">${esc(x.rif || '')}</span>
        <span class="conta"><span class="etichetta et-${colore(g)}">${testoGiorni(g)}</span></span></div>`; }).join('')}
      <button class="area nuova" id="aggiungi"><span class="ico">+</span><span class="nome">${esc(a.aggiungi)}</span></button></div>`;
  } else {
    elenco = grigliaScadenze(sue, id === 'pagamenti' ? 'Nuovo pagamento' : 'Nuova scadenza');
  }
  const aiuto = a.colori ? veicoliDi(id).length && (veicoliDi(id).length > 1 ? 'Tieni premuto un veicolo per spostarlo o eliminarlo' : 'Tieni premuto il veicolo per eliminarlo')
    : sue.length && (a.aRiquadri ? 'Tieni premuto un documento per eliminarlo' : 'Tieni premuta una scadenza per eliminarla');
  $('#contenuto').innerHTML = `
    ${elenco}
    ${aiuto ? `<p class="nota" style="text-align:center;margin:12px 0 0">${aiuto}</p>` : ''}
    ${a.colori ? '' : sezioneScadute(s => s.areaId === id)}`;
  $('#titolo').insertAdjacentHTML('beforeend', `<button type="button" class="matita matita-titolo" id="modifica-area" aria-label="Modifica scheda">${SVG_MATITA}</button>`);
  $('#modifica-area').onclick = () => vai('#/modifica-scheda/' + id);
  collegaVoci();
  collegaTrascinaInterno();
  document.querySelectorAll('[data-auto]').forEach(el => el.onclick = () => vai('#/auto/' + el.dataset.auto));
  document.querySelectorAll('[data-matita]').forEach(el => el.onclick = e => { e.stopPropagation(); vai('#/modifica-auto/' + el.dataset.matita); });
  $('#aggiungi').onclick = () => vai(a.colori ? '#/nuova-auto/' + id : '#/nuova/' + id);
}

function eliminaVeicolo(au) {
  if (!confirm(`Sei sicuro di eliminare "${nomeAuto(au)}"?`)) return;
  const scheda = schedaDi(au);
  dati.auto = dati.auto.filter(x => x.id !== au.id);
  dati.scadenze = dati.scadenze.filter(s => s.autoId !== au.id);
  dati.tagliandi = (dati.tagliandi || []).filter(t => t.autoId !== au.id);
  togliSchedeVuote();
  salva(); toast('Veicolo eliminato'); vai(trovaArea(scheda) && schedaVisibile(trovaArea(scheda)) ? '#/area/' + scheda : '#/');
}

// Riquadro con il veicolo e la targa: in cima alla sua pagina, a ogni sua scadenza e ai tagliandi.
const bannerAuto = au => `<div class="banner-auto ${tintaArea(trovaArea(schedaDi(au)))}">${svgAuto(au.colore || ROSSO_AUTO, '', au.forma)}
      <div class="dati"><div class="nome con-marca">${simboloMarca(au.marca)}<span>${esc(au.marca && au.marca !== 'Altro' ? au.marca : 'Veicolo')}</span></div>
      ${au.targa ? `<div class="targa-vera"><span>${esc(au.targa)}</span></div>` : ''}${au.titolare ? `<div class="titolare">Titolare: <b>${esc(au.titolare)}</b></div>` : ''}</div></div>`;
function schermataAuto(autoId) {
  const au = trovaAuto(autoId); if (!au) return vai('#/');
  intestazione(nomeAuto(au), '#/area/' + schedaDi(au));
  const sue = attive().filter(s => s.autoId === autoId).sort((x, y) => x.data.localeCompare(y.data));
  $('#contenuto').innerHTML = `
    ${bannerAuto(au)}
    ${grigliaScadenze(sue, 'Nuova scadenza')}
    ${sezioneScadute(s => s.autoId === autoId)}
    <div class="scheda" style="margin-top:18px"><h2>🔧 Tagliandi</h2>
      ${tagliandiDi(autoId).length ? `<ul class="lista">${tagliandiDi(autoId).map(t => riga(`data-tagliando="${esc(t.id)}"`, `
        <span class="info"><div class="nome">${dataBella(t.data)}${t.km ? ' · ' + esc(kmBelli(t.km)) + ' km' : ''}</div>
        <div class="sotto">${esc(testoPezzi(t) || 'nessuna voce segnata')}${t.costo ? ' · € ' + esc(t.costo) : ''}</div></span>`)).join('')}</ul>`
        : '<p class="nota">Nessun tagliando registrato.</p>'}
      <button class="btn secondario" id="registra-tagliando">➕ Registra tagliando</button>
    </div>
    ${schedaRicambi(au)}
    <button class="btn secondario" id="modifica-auto">✏️ Modifica veicolo</button>
    <button class="btn pericolo" id="elimina-auto">Elimina veicolo</button>`;
  collegaVoci();
  collegaTrascinaInterno();
  collegaRicambi(au);
  $('#aggiungi').onclick = () => vai('#/nuova/' + schedaDi(au) + '/' + autoId);
  $('#modifica-auto').onclick = () => vai('#/modifica-auto/' + autoId);
  $('#registra-tagliando').onclick = () => vai('#/tagliando/' + autoId);
  document.querySelectorAll('[data-tagliando]').forEach(el => el.onclick = () => { if (!el.dataset.scorsa) vai('#/tagliando/' + autoId + '/' + el.dataset.tagliando); });
  $('#elimina-auto').onclick = () => eliminaVeicolo(au);
}

// ---------- Ricambi (Autodoc) ----------
const AUTODOC = 'https://www.auto-doc.it/ricambi-auto';
const linkValido = t => /^https:\/\/(www\.)?auto-doc\.it\//i.test((t || '').trim());
function schedaRicambi(au) {
  if (FORME_MOTO.includes(au.forma) && !au.ricambi) return ''; // le istruzioni valgono solo per le auto
  if (au.ricambi) return `<button class="btn verde" id="apri-ricambi">🛒 Apri ricambi su Autodoc</button>`;
  return `<div class="scheda ricambi"><h2>🛒 Ricambi</h2>
      <p class="nota">Salva una volta il link di Autodoc della tua auto: poi si apre con un tocco.</p>
      <ol class="passi">
        <li>Tocca <b>Apri Autodoc</b> (la targa${au.targa ? ' <b>' + esc(au.targa) + '</b>' : ''} viene copiata).</li>
        <li><b>Incolla la targa su Autodoc</b>.</li>
        <li>Quando vedi i ricambi della tua auto, copia il link dalla barra in alto.</li>
        <li>Torna qui e tocca <b>Incolla link ricambi</b>.</li>
        <li>Dopodiché avrai sempre a disposizione i tuoi ricambi.</li>
      </ol>
      <button class="btn secondario" id="apri-autodoc">🌐 Apri Autodoc</button>
      <button class="btn" id="incolla-ricambi">📋 Incolla link ricambi</button></div>`;
}
function collegaRicambi(au) {
  // Sull'APK un indirizzo esterno viene aperto da Capacitor nel browser del telefono.
  const apri = url => { if (NATIVO) location.href = url; else window.open(url, '_blank'); };
  if ($('#apri-ricambi')) $('#apri-ricambi').onclick = () => apri(au.ricambi);
  if ($('#apri-autodoc')) $('#apri-autodoc').onclick = () => { if (au.targa) copia(au.targa); apri(AUTODOC); };
  if ($('#incolla-ricambi')) $('#incolla-ricambi').onclick = async () => {
    let t = '';
    try { t = await navigator.clipboard.readText(); } catch {}
    if (!linkValido(t)) t = prompt('Incolla qui il link di Autodoc') || '';
    if (!linkValido(t)) return toast('Non è un link di Autodoc');
    au.ricambi = t.trim(); salva(); toast('Link ricambi salvato'); mostra();
  };
}

const tagliandiDi = autoId => (dati.tagliandi || []).filter(t => t.autoId === autoId).sort((a, b) => b.data.localeCompare(a.data));
function schermataTagliando(autoId, tagliandoId) {
  const au = trovaAuto(autoId); if (!au) return vai('#/');
  const esistente = tagliandoId ? (dati.tagliandi || []).find(t => t.id === tagliandoId) : null;
  if (tagliandoId && !esistente) return vai('#/auto/' + autoId);
  const t = esistente || { data: aTesto(new Date()), km: '', pezzi: [], pezziAltro: '', costo: '', note: '' };
  intestazione(esistente ? 'Tagliando' : 'Registra tagliando', '#/auto/' + autoId);
  $('#contenuto').innerHTML = `
    <form id="modulo" autocomplete="off">
      ${bannerAuto(au)}
      <label for="t-data">Data del tagliando</label>
      ${campoData('t-data', t.data)}
      <label for="t-km">Km <span class="nota">(facoltativi)</span></label>
      <input id="t-km" inputmode="numeric" pattern="[0-9.]*" value="${esc(kmBelli(t.km))}" placeholder="es. 85.000">
      <label>Cosa è stato cambiato</label>
      <div class="spunte">${[...PEZZI_TAGLIANDO, ...(t.pezzi || []).filter(z => !PEZZI_TAGLIANDO.includes(z))].map(z => `<label><input type="checkbox" name="pezzo" value="${esc(z)}" ${(t.pezzi || []).includes(z) ? 'checked' : ''}> ${esc(z)}</label>`).join('')}</div>
      <label for="t-altro">Altro <span class="nota">(facoltativo)</span></label>
      <input id="t-altro" value="${esc(t.pezziAltro || '')}" placeholder="es. ammortizzatori">
      <label for="t-costo">Costo € <span class="nota">(facoltativo)</span></label>
      <input id="t-costo" inputmode="decimal" value="${esc(t.costo)}" placeholder="es. 250">
      <label for="t-note">Note <span class="nota">(facoltative)</span></label>
      <textarea id="t-note">${esc(t.note)}</textarea>
      <button class="btn" type="submit">💾 Salva tagliando</button>
    </form>
    ${esistente ? '<button class="btn pericolo" id="elimina-tagliando">Elimina tagliando</button>' : ''}`;
  $('#t-km').oninput = e => {
    const el = e.target, cifreDopo = el.value.slice(el.selectionStart).replace(/\D/g, '').length;
    el.value = kmBelli(el.value);
    let p = el.value.length, c = 0;
    while (p > 0 && c < cifreDopo) { p--; if (/\d/.test(el.value[p])) c++; }
    el.setSelectionRange(p, p);
  };
  $('#modulo').onsubmit = e => {
    e.preventDefault();
    const n = { autoId, data: $('#t-data').value, km: $('#t-km').value.replace(/\D/g, ''),
      pezzi: [...document.querySelectorAll('[name=pezzo]:checked')].map(c => c.value),
      pezziAltro: $('#t-altro').value.trim(), costo: $('#t-costo').value.trim(), note: $('#t-note').value.trim() };
    if (!n.data) return toast('Inserisci la data');
    if (esistente) Object.assign(esistente, n);
    else { n.id = nuovoId(); dati.tagliandi = dati.tagliandi || []; dati.tagliandi.push(n); }
    salva(); toast('Tagliando salvato'); vai('#/auto/' + autoId);
  };
  if ($('#elimina-tagliando')) $('#elimina-tagliando').onclick = () => {
    if (!confirm('Eliminare questo tagliando dallo storico?')) return;
    dati.tagliandi = dati.tagliandi.filter(x => x.id !== esistente.id);
    salva(); toast('Tagliando eliminato'); vai('#/auto/' + autoId);
  };
}

// `scheda` dice dove mettere un veicolo nuovo: l'id di una scheda.
function schermataModuloAuto(autoId, scheda = 'auto') {
  const esistente = autoId ? trovaAuto(autoId) : null;
  if (autoId && !esistente) return vai('#/');
  const au = esistente || { titolare: '', marca: '', targa: '', colore: '#f7f9fb', forma: 'berlina' };
  let forma = au.forma || 'berlina';
  intestazione(esistente ? 'Modifica veicolo' : 'Nuovo veicolo', esistente ? '#/auto/' + autoId : '#/area/' + scheda);
  const titolari = [...new Set([...(dati.auto || []).map(x => x.titolare), ...dati.scadenze.map(x => x.rif)].filter(Boolean))].sort();
  let colore = au.colore || ROSSO_AUTO;
  // Scheda in cui sta il veicolo: si sceglie solo se c'è davvero una scelta da fare.
  const attuale = esistente ? schedaDi(au) : '';
  const schede = esistente ? [...schedeVeicoli().map(a => [a.id, nomeArea(a)]),
    ...(veicoliDi(attuale).length > 1 ? [['nuova', '+ Una scheda tutta sua']] : [])] : [];
  $('#contenuto').innerHTML = `
    <form id="modulo" autocomplete="off">
      <div id="banner"></div>
      <label for="titolare">Titolare</label>
      <input id="titolare" list="lista-titolari" value="${esc(esistente ? au.titolare : mioNome())}" placeholder="${esc(esempioNome())}" required>
      <datalist id="lista-titolari">${titolari.map(t => `<option value="${esc(t)}">`).join('')}</datalist>
      <label>Tipo di veicolo</label>
      <div class="forme" id="forme"></div>
      <label for="scegli-marca">Marca</label>
      <input type="hidden" id="marca" value="${esc(au.marca)}">
      <button type="button" class="campo-marca" id="scegli-marca"></button>
      <label for="targa">Targa</label>
      <input id="targa" value="${esc(au.targa)}" placeholder="es. AB123CD" autocapitalize="characters" autocomplete="off" style="text-transform:uppercase" required>
      <label>Colore</label>
      <div class="colori" id="colori"></div>
      ${schede.length > 1 ? `<label for="scheda">Scheda</label>
      <select id="scheda">${schede.map(([k, n]) => `<option value="${esc(k)}" ${k === attuale ? 'selected' : ''}>${esc(n)}</option>`).join('')}</select>` : ''}
      ${esistente ? `<label for="ricambi">Link ricambi (Autodoc) <span class="nota">(facoltativo)</span></label>
      <input id="ricambi" type="url" inputmode="url" value="${esc(au.ricambi || '')}" placeholder="https://www.auto-doc.it/ricambi-auto/...">` : ''}
      <button class="btn" type="submit">💾 Salva veicolo</button>
    </form>
    ${esistente ? '<button class="btn pericolo" id="elimina-auto">Elimina veicolo</button>' : ''}`;
  if (esistente) $('#elimina-auto').onclick = () => eliminaVeicolo(esistente);
  $('#targa').oninput = e => { const p = e.target.selectionStart; e.target.value = e.target.value.toUpperCase(); e.target.setSelectionRange(p, p); };
  const aggiornaBanner = () => { $('#banner').innerHTML = bannerAuto({ ...au, titolare: $('#titolare').value.trim(), marca: $('#marca').value, targa: $('#targa').value.trim().toUpperCase(), colore, forma }); };
  $('#modulo').addEventListener('input', aggiornaBanner);
  const mostraMarca = () => { const m = $('#marca').value; $('#scegli-marca').innerHTML = `${simboloMarca(m)}<span>${esc(m || '— scegli la marca —')}</span>`; };
  mostraMarca();
  $('#scegli-marca').onclick = async () => {
    const m = await apriMarche($('#marca').value, marchePer(forma));
    if (m && $('#marca')) { $('#marca').value = m; mostraMarca(); aggiornaBanner(); }
  };
  // Le anteprime si aggiornano: forme nel colore scelto, colori nella forma scelta.
  const disegna = () => {
    aggiornaBanner();
    $('#forme').innerHTML = Object.entries(FORME_AUTO).map(([k, f]) => `<button type="button" data-forma="${k}" class="${k === forma ? 'scelto' : ''}">${svgAuto(colore, '', k)}<span>${f.nome}</span></button>`).join('');
    $('#colori').innerHTML = COLORI_AUTO.map(([c, n]) => `<button type="button" data-colore="${c}" title="${n}" class="${c === colore ? 'scelto' : ''}">${svgAuto(c, '', forma)}</button>`).join('');
    document.querySelectorAll('[data-forma]').forEach(b => b.onclick = () => { forma = b.dataset.forma; if (!marchePer(forma).includes($('#marca').value)) { $('#marca').value = ''; mostraMarca(); } disegna(); });
    document.querySelectorAll('[data-colore]').forEach(b => b.onclick = () => { colore = b.dataset.colore; disegna(); });
  };
  disegna();
  $('#modulo').onsubmit = e => {
    e.preventDefault();
    const n = { titolare: $('#titolare').value.trim(), marca: $('#marca').value,
      targa: $('#targa').value.trim().toUpperCase().replace(/\s+/g, ''), colore, forma };
    if (!n.titolare) return toast('Inserisci il titolare');
    if (!n.marca) return toast('Scegli la marca');
    if (!n.targa) return toast('Inserisci la targa');
    // Il link si aggiunge dopo, dalla pagina dell'auto, dove ci sono le spiegazioni.
    if (esistente) n.ricambi = $('#ricambi').value.trim();
    if (n.ricambi && !linkValido(n.ricambi)) return toast('Il link ricambi deve essere di auto-doc.it');
    if (esistente) Object.assign(esistente, n);
    else { n.id = nuovoId(); dati.auto = dati.auto || []; dati.auto.push(n); }
    const dove = esistente ? ($('#scheda') ? $('#scheda').value : attuale) : scheda;
    if (dove !== schedaDi(esistente || n)) spostaVeicolo(esistente || n, dove);
    salva(); toast(esistente ? 'Veicolo aggiornato' : 'Veicolo aggiunto');
    vai('#/auto/' + (esistente ? esistente.id : n.id));
  };
}

// Stesso riquadro dove non c'è un veicolo: il titolo è il nome che uno scrive, e cambia mentre si compila.
const bannerNome = (tinta, icona, titolo, sotto = '', fine = '') => `<div class="banner-auto banner-scadenza ${tinta}"><span class="ico" aria-hidden="true">${icona}</span>
    <div class="dati"><div class="nome">${esc(titolo)}</div>${sotto ? `<div class="titolare">${esc(sotto)}</div>` : ''}${fine}</div></div>`;
function bannerScadenza(a, { tipo, nome, rif, data }) {
  const g = data ? giorniMancanti(data) : null, t = tipo === 'Altro' ? '' : tipo, [ico, tinta] = aspettoScadenza(a, tipo);
  return bannerNome(tinta, ico,
    nome || t || a.nome, [nome && t, rif].filter(Boolean).join(' · '), g === null ? '' : `<span class="etichetta et-${colore(g)}">${testoGiorni(g)}</span>`);
}
function schermataModulo(areaId, scadenzaId, autoId, tipoScelto) {
  const esistente = scadenzaId ? trovaScadenza(scadenzaId) : null;
  if (scadenzaId && !esistente) return vai('#/');
  const s = esistente || { areaId, autoId, tipo: '', nome: '', rif: '', data: '', ripeti: 0, importo: '', note: '',
    avvisi: [...dati.impostazioni.avvisi] };
  const a = trovaArea(s.areaId); if (!a) return vai('#/');
  const auto = a.colori ? trovaAuto(s.autoId) : null;
  if (a.colori && !auto) return vai('#/');
  if (!esistente && a.foto && !tipoScelto && a.tipi && a.tipi.length > 1) return schermataTipoDocumento(a);
  const indietro = esistente && provenienza ? provenienza : auto ? '#/auto/' + auto.id : '#/area/' + a.id;
  const titoloNuovo = auto ? 'Nuova scadenza' : a.aRiquadri ? 'Nuovo Documento' : a.aggiungi === 'Aggiungi Pagamento' ? 'Nuovo pagamento' : 'Nuova scadenza';
  intestazione(esistente ? 'Modifica' : titoloNuovo, indietro);
  // I tipi della scheda si possono cambiare: una scadenza già salvata tiene comunque il suo.
  const tipoAttuale = esistente ? s.tipo || 'Altro' : tipoScelto || '';
  let tipi = a.tipi && a.tipi.length > 1 ? a.tipi : null;
  const riquadri = tipi && (a.colori ? TIPI_VEICOLO : a.id === 'pagamenti' && TIPI_PAGAMENTO);
  if (esistente && s.tipo && !(tipi || []).includes(s.tipo)) tipi = [s.tipo, ...(tipi || ['Altro'])];
  // Elenco di auto / persone / ecc. già usate in quest'area, per sceglierle con un tocco.
  const giaUsati = [...new Set([...dati.scadenze.filter(x => x.areaId === a.id && x.rif).map(x => x.rif),
    ...(a.rifObbligatorio && mioNome() ? [mioNome()] : [])])].sort();
  if (!esistente && a.rifObbligatorio && mioNome()) s.rif = mioNome();
  // Un documento già salvato si può spostare in un'altra scheda di documenti.
  const schedeDoc = esistente && a.aRiquadri ? dati.aree.filter(x => x.aRiquadri && schedaVisibile(x)) : [];
  // Il calcolo del bollo vale per le auto: moto, scooter, camper e furgoni hanno altre tariffe.
  const calcolaBollo = !!auto && genereVeicolo(auto) === 'auto';
  const regioneBollo = calcolaBollo ? auto.regione || (dati.auto.find(x => x.regione) || {}).regione || '' : '';
  const fotoNuove = {}; // lato -> nuova foto (testo) oppure null = da eliminare

  $('#contenuto').innerHTML = `
    <form id="modulo" autocomplete="off">
      ${auto ? bannerAuto(auto) : tipi ? '<div id="banner"></div>' : ''}
      ${riquadri ? `<label id="titolo-tipo">Tipo</label><input type="hidden" id="tipo" value="${esc(tipoAttuale || tipi[0])}">
      <div class="tipi-riquadri" role="radiogroup" aria-labelledby="titolo-tipo">${tipi.map(t => riquadroTipo(riquadri, t, t === (tipoAttuale || tipi[0]), `data-scegli="${esc(t)}"`)).join('')}</div>`
      : tipi ? `<label for="tipo">Tipo</label><select id="tipo">
        ${tipi.map(t => `<option ${t === tipoAttuale ? 'selected' : ''}>${esc(t)}</option>`).join('')}</select>` : ''}
      ${a.foto ? `<div class="tasti-foto"><button type="button" class="btn" id="carica-foto">📷 Carica foto</button>
        <button type="button" class="btn secondario" id="importa">📥 Importa</button></div>
      <p class="esito-foto" id="esito-foto" role="status">Fotografa il fronte o importa un file: numero e date si compilano da soli.</p>` : ''}
      <div ${auto ? 'hidden' : ''}>
      ${tipi || auto ? `<label for="nome">Descrizione <span class="nota">(facoltativa)</span></label>
      <input id="nome" value="${esc(s.nome)}" placeholder="es. note brevi">` : `<div class="banner-nome ${tintaArea(a)}"><span class="ico" aria-hidden="true">${iconaHtml(a.icona)}</span>
        <div><label for="nome">Descrizione</label>
        <textarea id="nome" rows="1" placeholder="Scrivi qui" enterkeyhint="done" required>${esc(s.nome)}</textarea></div></div>`}
      <label for="rif-scelta">${esc(a.rif)}${a.rifObbligatorio ? '' : ' <span class="nota">(facoltativo)</span>'}</label>
      ${giaUsati.length ? `<select id="rif-scelta">
          <option value="">${a.rifObbligatorio ? '— scegli —' : '— nessuno —'}</option>
          ${giaUsati.map(v => `<option ${v === s.rif ? 'selected' : ''}>${esc(v)}</option>`).join('')}
          <option value="__nuovo">➕ ${esc(a.rifNuovo)}…</option>
        </select>` : ''}
      <input id="rif" value="${giaUsati.length ? '' : esc(s.rif)}" placeholder="${esc(a.rifObbligatorio ? esempioNome() : a.rifEs)}" ${giaUsati.length ? 'hidden style="margin-top:8px"' : ''}>
      </div>
      ${a.numDoc ? `<label for="numdoc">Num. Documento</label>
      <div class="campo-copia"><input id="numdoc" value="${esc(s.numDoc || '')}" placeholder="es. CA12345AB" autocapitalize="characters">
        <button type="button" class="btn-copia" id="copia-numdoc" aria-label="Copia numero documento">${SVG_COPIA}</button></div>` : ''}
      ${a.foto ? `<label for="emissione">Data di emissione <span class="nota">(facoltativa)</span></label>
      ${campoData('emissione', s.emissione)}
      <button type="button" class="link-piccolo" id="togli-emissione" ${s.emissione ? '' : 'hidden'}>Togli la data di emissione</button>` : ''}
      <div id="blocco-data"><label for="data">Data di scadenza</label>
      ${campoData('data', s.data)}</div>
      ${auto ? `<div id="blocco-bollo" hidden><label for="mese-bollo">Mese di scadenza del bollo</label>
      ${campoMese('mese-bollo', s.meseBollo)}
      <p class="paga-entro" id="paga-entro" role="status"></p>
      ${calcolaBollo ? `<label for="bollo-regione">Regione di residenza</label>
      <select id="bollo-regione"><option value="">— scegli —</option>${Object.keys(TARIFFE_BOLLO).map(x => `<option ${x === regioneBollo ? 'selected' : ''}>${esc(x)}</option>`).join('')}</select>
      <div class="due-campi"><div><label for="bollo-euro">Classe Euro</label>
      <select id="bollo-euro"><option value="">— scegli —</option>${[0, 1, 2, 3, 4, 5, 6].map(x => `<option value="${x}" ${String(x) === String(auto.euro ?? '') ? 'selected' : ''}>Euro ${x}</option>`).join('')}</select></div>
      <div><label for="bollo-kw">Potenza in kW</label>
      <input id="bollo-kw" inputmode="decimal" value="${esc(auto.kw || '')}" placeholder="es. 51"></div></div>
      <p class="nota">Li trovi sul libretto: i kW alla voce P.2, la classe Euro alla voce V.9.</p>
      <div id="quanto-paghi" role="status"></div>` : ''}</div>` : ''}
      <label for="ripeti">Si ripete</label>
      <select id="ripeti">${[...RIPETIZIONI, ...(Number(s.ripeti) === 120 ? [[120, 'Ogni 10 anni']] : [])].map(([m, t]) => `<option value="${m}" ${m === Number(s.ripeti) ? 'selected' : ''}>${t}</option>`).join('')}</select>
      ${a.importo ? `<label for="importo">Importo € <span class="nota">(facoltativo)</span></label>
      <input id="importo" inputmode="decimal" value="${esc(s.importo)}" placeholder="es. 120,50">` : ''}
      ${a.foto ? `<label>Foto del documento</label>
      <div class="foto-doc">${LATI.map(([l, t]) => `<div class="foto-lato" data-lato="${l}">
        <div class="foto-anteprima" id="anteprima-${l}"><span>📷<br>${t}</span></div>
        <div class="foto-pulsanti">
          <label class="mini">Scatta<input type="file" accept="image/*" capture="environment" hidden data-carica="${l}"></label>
          <label class="mini">Galleria<input type="file" accept="image/*" hidden data-carica="${l}"></label>
          <button type="button" class="mini rosso-t" data-togli="${l}" hidden>Elimina</button>
        </div>
        <label class="spunta-foto" id="spunta-${l}" hidden><input type="checkbox" data-scegli="${l}"> Seleziona</label></div>`).join('')}</div>
      <div class="foto-azioni" id="foto-azioni" hidden>
        <button type="button" class="btn secondario" id="foto-condividi">📤 Condividi</button>
      </div>` : ''}
      <label>Avvisami</label>
      ${campoAvvisi(s.avvisi)}
      <label for="note">Note <span class="nota">(facoltative)</span></label>
      <textarea id="note">${esc(s.note)}</textarea>
      ${schedeDoc.length > 1 ? `<label for="scheda">Scheda</label>
      <select id="scheda">${schedeDoc.map(x => `<option value="${esc(x.id)}" ${x.id === a.id ? 'selected' : ''}>${esc(x.nome)}</option>`).join('')}</select>` : ''}
      <button class="btn" type="submit">💾 Salva</button>
    </form>
    ${esistente ? `
      ${NATIVO ? '<p class="nota" style="text-align:center">🔔 Riceverai le notifiche sul telefono nei giorni scelti.</p>' : `
      <button class="btn secondario" id="cal">📅 Aggiungi al calendario del telefono</button>
      <a class="btn secondario" style="text-align:center;text-decoration:none" target="_blank" rel="noopener" href="${esc(linkGoogle(esistente))}">Google Calendar (Android)</a>`}
      <button class="btn verde" id="fatto">✓ Fatto / pagato</button>
      <button class="btn pericolo" id="elimina">Elimina</button>` : ''}`;

  attivaAvvisi();
  // La descrizione grande va a capo da sola: il riquadro cresce con il testo.
  if ($('.banner-nome')) {
    const nome = $('#nome');
    const adatta = () => { nome.style.height = 'auto'; nome.style.height = nome.scrollHeight + 'px'; };
    nome.oninput = () => { if (/\n/.test(nome.value)) nome.value = nome.value.replace(/\s*\n\s*/g, ' '); adatta(); };
    nome.onkeydown = e => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); nome.blur(); } };
    adatta();
  }
  if ($('#copia-numdoc')) $('#copia-numdoc').onclick = () => {
    const v = $('#numdoc').value.trim(); if (v) copia(v); else toast('Il numero è vuoto');
  };
  if ($('#rif-scelta')) $('#rif-scelta').onchange = e => {
    const nuovo = e.target.value === '__nuovo';
    $('#rif').hidden = !nuovo; if (nuovo) $('#rif').focus();
  };
  const leggiRif = () => {
    const sel = $('#rif-scelta');
    if (sel && sel.value !== '__nuovo') return sel.value;
    return $('#rif').value.trim();
  };
  const aggiornaBanner = () => { $('#banner').innerHTML = bannerScadenza(a, { tipo: $('#tipo').value, nome: $('#nome').value.trim(), rif: leggiRif(), data: $('#data').value }); };
  const eBollo = () => !!auto && $('#tipo').value === 'Bollo';
  const aggiornaBollo = () => {
    if (!auto) return;
    const m = $('#mese-bollo').value;
    $('#blocco-data').hidden = eBollo(); $('#blocco-bollo').hidden = !eBollo();
    $('#paga-entro').innerHTML = m ? `<span aria-hidden="true">💶</span><span>Hai tempo per pagare fino al<b>${dataBella(pagaBolloEntro(m))}</b></span>`
      : '<span aria-hidden="true">💶</span><span>Scegli il mese: calcolo io entro quando pagare.</span>';
  };
  const datiBollo = () => ({ regione: $('#bollo-regione').value, euro: $('#bollo-euro').value, kw: numeroKw($('#bollo-kw').value) });
  // L'importo calcolato va in "Importo €", ma quello scritto a mano non si tocca.
  let calcolato = '';
  const aggiornaImporto = (toccato) => {
    const { regione, euro, kw } = datiBollo(), v = regione && euro !== '' && kw ? stimaBollo(regione, +euro, kw) : 0;
    const testo = v ? v.toFixed(2).replace('.', ',') : '', campo = $('#importo'), m = $('#mese-bollo').value, anno = m ? +pagaBolloEntro(m).slice(0, 4) : 0;
    if (toccato && (!campo.value.trim() || campo.value.trim() === calcolato)) campo.value = testo;
    if (toccato || campo.value.trim() === testo) calcolato = testo;
    const soglia = anno === 2027 ? 200 : 185;
    $('#quanto-paghi').innerHTML = !v ? '' : `<p class="paga-entro"><span aria-hidden="true">🧮</span><span>Pagherai circa<b>€ ${testo}</b></span></p>
      ${anno === 2027 && kw <= 80 ? '<p class="nota">🎁 Nel 2027 potresti non pagare: un\'auto a benzina o diesel fino a 80 kW è esente, una sola a persona e se assicurata. Controlla sul sito della tua regione.</p>' : ''}
      ${kw > soglia ? `<p class="nota">Oltre ${soglia} kW c'è anche il superbollo, che si paga a parte e qui non è contato.</p>` : ''}
      <p class="nota">È una stima con le tariffe ${ANNO_TARIFFE}. Auto elettriche, ibride, a GPL o metano possono pagare meno.</p>`;
  };
  if (calcolaBollo) {
    ['#bollo-regione', '#bollo-euro', '#bollo-kw'].forEach(x => $(x).addEventListener('input', () => aggiornaImporto(true)));
    $('#mese-bollo').addEventListener('change', () => aggiornaImporto(false));
    aggiornaImporto(false);
  }
  if (auto) { aggiornaBollo(); $('#mese-bollo').addEventListener('change', aggiornaBollo); }
  document.querySelectorAll('[data-scegli]').forEach(b => b.onclick = () => {
    $('#tipo').value = b.dataset.scegli; aggiornaBollo(); if ($('#banner')) aggiornaBanner();
    document.querySelectorAll('[data-scegli]').forEach(x => x.setAttribute('aria-checked', x === b));
  });
  if ($('#banner')) { aggiornaBanner(); ['input', 'change'].forEach(ev => $('#modulo').addEventListener(ev, aggiornaBanner, true)); }
  const fotoAttuali = {}; // lato -> foto che si vede adesso
  const mostraAnteprima = (lato, src) => {
    const box = $('#anteprima-' + lato); if (!box) return;
    if (src) fotoAttuali[lato] = src; else delete fotoAttuali[lato];
    $('#spunta-' + lato).hidden = !src;
    $('#foto-azioni').hidden = !Object.keys(fotoAttuali).length;
    box.innerHTML = src ? `<img src="${src}" alt="">` : `<span>📷<br>${lato === 'fronte' ? 'Fronte' : 'Retro'}</span>`;
    box.onclick = src ? () => mostraFotoGrande(src) : null;
    $(`[data-togli="${lato}"]`).hidden = !src;
  };
  if (a.foto) {
    if (esistente) LATI.forEach(async ([l]) => { const f = await fotoLeggi(esistente.id + '-' + l); if (f) { mostraAnteprima(l, f); raddrizzaSalvata(l, f); } });
    document.querySelectorAll('[data-carica]').forEach(inp => inp.onchange = async () => {
      const f = inp.files[0]; inp.value = ''; if (!f) return;
      caricaFoto(inp.dataset.carica, f);
    });
    // Una tessera sta sempre in orizzontale; un documento di tipo "Altro" può essere un foglio in verticale.
    const sempreOrizzontale = () => !tipi || $('#tipo').value !== 'Altro';
    const cambiaFoto = (lato, src) => { fotoNuove[lato] = src; mostraAnteprima(lato, src); };
    // Foto salvate in verticale con le versioni precedenti: si girano e restano girate.
    const raddrizzaSalvata = async (lato, src) => {
      try {
        const img = await apriImmagine(src); if (img.width >= img.height || !formaDocumento(img) || !sempreOrizzontale()) return;
        const g = await usaLettore(() => trovaVerso(src, [1, 3])).catch(() => 0), nuova = await giraTesto(src, g || 1);
        if (!modulo.isConnected || fotoAttuali[lato] !== src) return;
        await fotoScrivi(esistente.id + '-' + lato, nuova); mostraAnteprima(lato, nuova);
      } catch {}
    };
    // Mette la foto dritta, se nel frattempo non è stata cambiata.
    const mettiDritta = async (lato, src, giri) => {
      if (!giri) return; const nuova = await giraTesto(src, giri);
      if (modulo.isConnected && fotoAttuali[lato] === src) cambiaFoto(lato, nuova);
    };
    const caricaFoto = async (lato, scattata, opzioni) => {
      let scelta; try { scelta = await ritagliaFoto(scattata, { orizzontale: sempreOrizzontale(), ...opzioni }); } catch { return toast('Non riesco a leggere questa foto'); }
      if (!scelta || !modulo.isConnected) return;
      const { ritagliata } = scelta; let f = scelta.foto, { girata } = scelta, src, versi = ritagliata ? [0, 2] : [0, 1, 3, 2];
      try {
        if (ritagliata) {
          const img = await apriImmagine(f);
          if (img.height > img.width && sempreOrizzontale()) { f = await inFile(await giraFoto(f, 1)); girata = false; }
          else if (img.height > img.width) versi = [0, 1, 3, 2];
        }
        src = await comprimiFoto(f); cambiaFoto(lato, src);
      } catch { return toast('Non riesco a leggere questa foto'); }
      // Il verso giusto lo dicono le scritte: quelle dei dati sul fronte, altrimenti si prova a leggere nei versi possibili.
      usaLettore(async () => {
        const giri = lato === 'fronte' ? await compilaDaFoto(f, ritagliata) : null;
        if (girata) return; // l'ha girata l'utente: resta come l'ha messa
        await mettiDritta(lato, src, giri === null || giri === undefined ? await trovaVerso(src, versi) : giri);
      }).catch(() => {});
      return true;
    };
    // Importa: il fronte, che si legge subito, e poi il retro se c'è.
    let importando = null;
    const importa = async file => {
      let aperto = null;
      try {
        aperto = await apriImportato(file);
        const fronte = await aperto.immagine('Qual è il fronte?'); if (!fronte || !modulo.isConnected) return;
        let usato = null;
        if (!await caricaFoto('fronte', fronte.foto, { titolo: 'Ritaglia il fronte', importata: true, ritagliata: q => { usato = q; } })) return;
        if (tipi && $('#tipo').value === 'Passaporto') return;
        const altro = await chiediRetro(); if (!altro || !modulo.isConnected) return;
        if (altro !== 'stesso') { aperto.chiudi(); aperto = null; aperto = await apriImportato(altro); }
        const retro = await aperto.immagine('Qual è il retro?'); if (!retro || !modulo.isConnected) return;
        await caricaFoto('retro', retro.foto, { titolo: 'Ritaglia il retro', importata: true, evita: altro === 'stesso' && retro.pagina === fronte.pagina ? usato : null });
      } catch (e) { erroreImporta(e); } finally { if (aperto) aperto.chiudi(); }
    };
    $('#importa').onclick = async () => {
      const f = await scegliImporta(); if (f && modulo.isConnected) { importando = importa(f); await importando; importando = null; }
    };
    const modulo = $('#modulo'), esito = $('#esito-foto');
    const CAMPI = [['numdoc', 'numDoc', 'numero'], ['emissione', 'emissione', 'data di emissione'], ['data', 'scadenza', 'data di scadenza']];
    const elenco = l => l.length > 1 ? l.slice(0, -1).join(', ') + ' e ' + l[l.length - 1] : l[0];
    const visibile = id => id === 'numdoc' ? $('#numdoc') : $(`[data-per="${id}"]`);
    const imposta = (id, v) => {
      $('#' + id).value = v;
      if (id !== 'numdoc') visibile(id).textContent = v ? dataBella(v) : 'Scegli la data';
      if (id === 'emissione') $('#togli-emissione').hidden = !v;
      if (id === 'data' && $('#banner')) aggiornaBanner();
      visibile(id).classList.remove('da-controllare');
    };
    CAMPI.forEach(([id]) => ['input', 'change'].forEach(ev => $('#' + id).addEventListener(ev, () => {
      visibile(id).classList.remove('da-controllare');
      if (id === 'emissione') $('#togli-emissione').hidden = !$('#emissione').value;
    })));
    $('#togli-emissione').onclick = () => imposta('emissione', '');
    let lettura = 0;
    const compilaDaFoto = async (f, riempie) => {
      const mia = ++lettura, prima = Object.fromEntries(CAMPI.map(([id]) => [id, $('#' + id).value]));
      const dici = (t, classe) => { esito.textContent = t; esito.className = 'esito-foto ' + (classe || ''); };
      const tipo = tipi ? $('#tipo').value : '';
      dici('Leggo la foto… ci vuole qualche secondo', 'legge');
      let d;
      try { d = await leggiDocumento(f, tipo, () => { if (mia === lettura) dici('Ricontrollo i dati…', 'legge'); }, riempie); }
      catch { if (mia === lettura) dici('La foto è caricata, ma non riesco a leggerla. Scrivi i dati a mano.', 'attento'); return null; }
      riempi(d, mia, prima, tipo, dici); // senza aspettare: la foto intanto si gira
      return d.giri;
    };
    const riempi = async (d, mia, prima, tipo, dici) => {
      if (mia !== lettura || !modulo.isConnected) return;
      await importando; // se si sta ancora scegliendo il retro, prima si finisce
      if (mia !== lettura || !modulo.isConnected) return;
      // Quello che è stato scritto a mano durante la lettura non si tocca.
      const letti = CAMPI.filter(([id, k]) => d[k] && $('#' + id).value === prima[id]);
      const diversi = letti.filter(([id, k]) => prima[id] && prima[id] !== d[k]);
      const sostituisci = !diversi.length || confirm(`Nella foto leggo dati diversi:\n${diversi.map(([id, k, n]) => `${n}: ${id === 'numdoc' ? d[k] : dataBella(d[k])}`).join('\n')}\n\nVuoi sostituire quelli che ci sono?`);
      const messi = letti.filter(x => sostituisci || !diversi.includes(x));
      messi.forEach(([id, k]) => { imposta(id, d[k]); visibile(id).classList.add('da-controllare'); });
      if (!$('#data').value) visibile('data').classList.add('da-controllare');
      const mancano = CAMPI.filter(([id]) => !$('#' + id).value && !(id === 'emissione' && tipo === 'Tessera sanitaria')).map(x => x[2]);
      if (!CAMPI.some(([, k]) => d[k])) return dici('Non sono riuscito a leggere i dati. Prova con un\'altra foto, più da vicino e con una buona luce, oppure scrivili a mano.', 'attento');
      dici((messi.length ? `Ho compilato ${elenco(messi.map(x => x[2]))}. Controlla prima di salvare.` : 'I dati scritti restano quelli di prima.')
        + (mancano.length ? ` Non ho letto: ${elenco(mancano)}.${$('#data').value ? '' : ' Inserisci tu la data di scadenza.'}` : ''), mancano.length ? 'attento' : 'fatto');
    };
    $('#carica-foto').onclick = async () => { const f = await scegliFoto(); if (f && modulo.isConnected) caricaFoto('fronte', f); };
    if (!esistente) spiegaFoto();
    document.querySelectorAll('[data-togli]').forEach(b => b.onclick = () => {
      if (!confirm('Eliminare questa foto?')) return;
      fotoNuove[b.dataset.togli] = null; mostraAnteprima(b.dataset.togli, null);
    });
    const scelte = () => LATI.filter(([l]) => fotoAttuali[l] && $(`[data-scegli="${l}"]`).checked)
      .map(([l, t]) => ({ lato: t, src: fotoAttuali[l] }));
    const nomeDoc = () => pulisciNome([(tipi ? $('#tipo').value : ''), $('#nome').value, leggiRif()].filter(x => x && x !== 'Altro').join(' ') || 'Documento');
    $('#foto-condividi').onclick = () => {
      const f = scelte(); if (!f.length) return toast('Seleziona almeno una foto');
      condividiFoto(f, nomeDoc());
    };
  }

  $('#modulo').onsubmit = async e => {
    e.preventDefault();
    const n = {
      id: esistente ? esistente.id : nuovoId(), areaId: $('#scheda') ? $('#scheda').value : a.id, autoId: auto ? auto.id : undefined,
      tipo: tipi ? $('#tipo').value : '', nome: $('#nome').value.trim(),
      rif: auto ? '' : leggiRif(), data: eBollo() && $('#mese-bollo').value ? pagaBolloEntro($('#mese-bollo').value) : $('#data').value, meseBollo: eBollo() ? $('#mese-bollo').value : undefined, numDoc: a.numDoc ? $('#numdoc').value.trim() : '',
      emissione: a.foto ? $('#emissione').value : undefined,
      ripeti: Number($('#ripeti').value), importo: a.importo ? $('#importo').value.trim() : '', note: $('#note').value.trim(),
      avvisi: leggiAvvisi(),
    };
    if (eBollo() && !n.meseBollo) return toast('Scegli il mese del bollo');
    if (!n.data) return toast('Inserisci la data di scadenza');
    if (n.emissione && n.emissione > n.data) return toast('La data di emissione è dopo quella di scadenza: controllale');
    if (a.rifObbligatorio && !n.rif) return toast('Inserisci il ' + a.rif.toLowerCase());
    // Data passata non ancora confermata (per esempio letta dalla foto): si chiede adesso.
    const campo = eBollo() ? 'mese-bollo' : 'data';
    if (!(esistente && esistente.data === n.data) && !await dataAccettata($(eBollo() ? '[data-mese-per="mese-bollo"]' : '[data-per="data"]'), $('#' + campo), n.data)) return;
    try {
      for (const [lato, src] of Object.entries(fotoNuove)) {
        if (src) await fotoScrivi(n.id + '-' + lato, src); else await fotoCancella(n.id + '-' + lato);
      }
    } catch { toast('Spazio pieno: non riesco a salvare la foto'); }
    if (calcolaBollo && eBollo()) { const b = datiBollo(); Object.assign(auto, { regione: b.regione, euro: b.euro, kw: b.kw || '' }); }
    if (esistente) Object.assign(esistente, n); else dati.scadenze.push(n);
    salva();
    if (!esistente && archiviata(n)) { // già passata: niente avvisi da mettere, si torna nella scheda dove la si vede tra le Scadute
      vai(indietro);
      toast('Salvata tra le Scadute: la data è già passata');
    } else if (!esistente) {
      vai('#/modifica/' + n.id);
      if (NATIVO || !n.avvisi.length) toast(NATIVO ? 'Salvata! Riceverai le notifiche nei giorni scelti.' : 'Scadenza salvata');
      else chiediCalendario(n);
    } else {
      toast(NATIVO ? 'Modifiche salvate' : 'Modifiche salvate. Se avevi già messo gli avvisi nel calendario, aggiungili di nuovo.');
      vai(indietro);
    }
  };
  if (!esistente) return;
  if ($('#cal')) $('#cal').onclick = () => aggiungiACalendario([esistente], titoloScadenza(esistente) + '-' + esistente.data);
  $('#fatto').onclick = () => segnaFatta(esistente, ripete => ripete ? schermataModulo(null, esistente.id) : vai(indietro));
  $('#elimina').onclick = () => {
    if (eliminaScadenza(esistente)) vai(indietro);
  };
}

// Senza calendario su iPhone non arriva nessun avviso: dopo ogni scadenza nuova lo si chiede, e resta finché non si risponde.
function chiediCalendario(s) {
  const box = document.createElement('div');
  box.className = 'novita';
  box.innerHTML = `<div class="novita-box" role="dialog" aria-modal="true" aria-labelledby="cal-titolo">
    <h2 id="cal-titolo">✅ Scadenza salvata</h2>
    <p>Manca un passo: aggiungila al calendario del telefono. <b>Senza, non ti arriva nessun avviso.</b></p>
    <button type="button" class="btn" id="cal-si">📅 Aggiungi al calendario</button>
    <button type="button" class="btn secondario" id="cal-no">Non ora</button></div>`;
  document.body.appendChild(box);
  box.querySelector('#cal-si').onclick = () => { box.remove(); aggiungiACalendario([s], titoloScadenza(s) + '-' + s.data); };
  box.querySelector('#cal-no').onclick = () => { box.remove(); toast('Puoi aggiungerla dopo, aprendo la scadenza'); };
}

// Schede pronte da scegliere in "Nuova scheda": nome, icona, colore e tipi, tutti modificabili.
const SCHEDE_PRONTE = [
  ['AFFITTO', '🔑', 'giallo', ['Affitto', 'Condominio', 'Assicurazione casa']],
  ['BOLLETTE', '💡', 'arancio', ['Luce', 'Gas', 'Acqua', 'Internet']],
  ['TASSE', '🧾', 'rosso', ['Tari', 'Imu', 'F24']],
  ['ABBONAMENTI', '📺', 'viola', ['TV', 'Musica', 'Telefono', 'App']],
  ['CASA', '🏠', 'verde', ['Caldaia', 'Climatizzatore', 'Manutenzione']],
  ['SALUTE', '🩺', 'rosa', ['Visita medica', 'Dentista', 'Esami', 'Farmaci']],
  ['ANIMALI', '🐶', 'petrolio', ['Vaccino', 'Antiparassitario', 'Veterinario']],
  ['PALESTRA', '🏋️', 'blu', ['Abbonamento', 'Certificato medico']],
  ['SCUOLA', '🎓', 'bordeaux', ['Iscrizione', 'Mensa', 'Gita']],
];
function schermataNuovaScheda() {
  intestazione('Nuova scheda', '#/');
  const riquadro = (attr, tinta, ico, nome, sotto) => `<button type="button" class="area tinta-${tinta}" ${attr}><span class="ico">${ico}</span><span class="nome">${esc(nome)}</span>${sotto ? `<span class="conta">${esc(sotto)}</span>` : ''}</button>`;
  // Le schede di base eliminate si possono rimettere da qui.
  const eliminate = dati.aree.filter(x => x.base && nascosta(x) && (!x.colori || !dati.aree.some(y => y.colori && !y.base)));
  $('#contenuto').innerHTML = `
    <h2 class="domanda-tipo">Che scheda vuoi creare?</h2>
    <div class="griglia schede-pronte">${eliminate.map(x => riquadro(`data-rimetti="${esc(x.id)}"`, TINTE_BASE[x.id], iconaHtml(x.icona), x.nome, 'Rimetti la scheda')).join('')}
      ${SCHEDE_PRONTE.map(([nome, ico, tinta], i) => dati.aree.some(x => x.nome === nome) ? '' : riquadro(`data-pronta="${i}"`, tinta, ico, nome)).join('')}
      ${riquadro('data-pronta="qr"', 'blu', SVG_QR, 'QR CODE')}
      <button type="button" class="area nuova" data-pronta="mia"><span class="ico">+</span><span class="nome">La decido io</span></button></div>`;
  document.querySelectorAll('[data-rimetti]').forEach(b => b.onclick = () => {
    delete trovaArea(b.dataset.rimetti).nascosta; salva(); toast('Scheda rimessa'); vai('#/');
  });
  document.querySelectorAll('[data-pronta]').forEach(b => b.onclick = () => vai('#/nuova-area/' + b.dataset.pronta));
}

// Nuova scheda oppure (con id) modifica di una scheda già creata.
function schermataModuloScheda(id, pronta) {
  const a = id ? trovaArea(id) : null;
  if (id && !a) return vai('#/');
  if (a ? a.qr : pronta === 'qr') return schermataModuloQr(a);
  intestazione(a ? 'Modifica scheda' : 'Nuova scheda', a ? '#/area/' + id : '#/nuova-area');
  const [nomePronto, iconaPronta, tintaPronta, tipiPronti] = (!a && SCHEDE_PRONTE[pronta]) || ['', ICONE[0], '', []];
  let icona = a ? a.icona : iconaPronta;
  const baseDi = a && a.base ? AREE_BASE.find(b => b.id === a.id) : null;
  // In cima l'icona di base e quella attuale, se non sono già nei gruppi qui sotto.
  const altre = [...new Set([...(baseDi ? [baseDi.icona] : []), ...(a ? [a.icona] : [])])].filter(i => !ICONE.includes(i));
  const gruppi = [...(altre.length ? [['Attuale', altre]] : []), ...GRUPPI_ICONE];
  const tastoIcona = i => `<button type="button" data-i="${esc(i)}" class="${i === icona ? 'scelta' : ''}">${iconaHtml(i)}</button>`;
  $('#contenuto').innerHTML = `
    <form id="modulo" autocomplete="off">
      <div id="banner"></div>
      <label for="nome">Nome della scheda</label>
      <input id="nome" required value="${esc(a ? nomeArea(a) : nomePronto)}" placeholder="es. CASA, SALUTE, ANIMALI">
      ${a && a.colori ? '<p class="nota">Il disegno cambia da solo in base ai veicoli che inserisci.</p>'
        : '<label>Icona</label>' + gruppi.map(([n, l]) => `<div class="nota gruppo-icone">${n}</div><div class="icone">${l.map(tastoIcona).join('')}</div>`).join('')}
      ${a && (a.base || a.colori || a.aRiquadri) ? '' : `<label for="tipi">Tipi di scadenza <span class="nota">(facoltativo, separati da virgola)</span></label>
      <input id="tipi" value="${esc((a ? a.tipi || [] : tipiPronti).filter(t => t !== 'Altro').join(', '))}" placeholder="es. Affitto, Condominio, Caldaia">`}
      <button class="btn" type="submit">${a ? '💾 Salva scheda' : 'Crea scheda'}</button>
    </form>
    ${a && a.colori && !a.base && veicoliDi('auto').length ? `<button class="btn secondario" id="riunisci">Unisci alla scheda ${esc(nomeArea(trovaArea('auto')))}</button>`
      : a && !a.base && !a.colori ? '<button class="btn pericolo" id="elimina-area">Elimina questa scheda</button>' : ''}`;
  // Il colore di una scheda nuova è quello che avrà davvero in home.
  const tinta = a ? tintaArea(a) : 'tinta-' + (tintaPronta || TINTE[dati.aree.filter(x => !x.base && !x.colori && !x.aRiquadri).length % TINTE.length]);
  const aggiornaBanner = () => { $('#banner').innerHTML = bannerNome(tinta, a && a.colori ? iconaArea(a) : iconaHtml(icona), $('#nome').value.trim().toUpperCase() || (a ? nomeArea(a) : 'Nuova scheda')); };
  aggiornaBanner(); $('#nome').oninput = aggiornaBanner;
  if ($('#riunisci')) $('#riunisci').onclick = () => {
    veicoliDi(id).forEach(v => spostaVeicolo(v, 'auto'));
    salva(); toast('Schede unite'); vai('#/');
  };
  document.querySelectorAll('[data-i]').forEach(b => b.onclick = () => {
    document.querySelectorAll('[data-i]').forEach(x => x.classList.toggle('scelta', x === b)); icona = b.dataset.i; aggiornaBanner();
  });
  $('#modulo').onsubmit = e => {
    e.preventDefault();
    const nome = $('#nome').value.trim().toUpperCase();
    if (!nome) return toast('Scrivi un nome');
    const scritti = $('#tipi') ? [...new Set($('#tipi').value.split(',').map(t => t.trim()).filter(t => t && t !== 'Altro'))] : [];
    const tipi = scritti.length ? [...scritti, 'Altro'] : [];
    if (!a) {
      const area = { ...AREA_NUOVA, id: nuovoId(), nome, icona, tipi, ...(tintaPronta ? { tinta: tintaPronta } : {}) };
      dati.aree.push(area); salva(); toast('Scheda creata'); return vai('#/area/' + area.id);
    }
    const nomeCambiato = nome !== nomeArea(a);
    if (!a.colori || nomeCambiato) a.nome = nome;
    if (!a.colori) a.icona = icona;
    if (a.base || a.colori) { if (!a.colori || nomeCambiato) a.nomeMio = nome; if (!a.colori) a.iconaMia = icona; } else if (!a.aRiquadri) a.tipi = tipi;
    salva(); toast('Scheda aggiornata'); vai('#/area/' + id);
  };
  if ($('#elimina-area')) $('#elimina-area').onclick = () => {
    const sue = dati.scadenze.filter(s => s.areaId === id);
    if (!confirm(domandaElimina(a))) return;
    sue.forEach(x => cancellaFotoDi(x.id));
    dati.aree = dati.aree.filter(x => x.id !== id);
    dati.scadenze = dati.scadenze.filter(s => s.areaId !== id);
    salva(); toast('Scheda eliminata'); vai('#/');
  };
}

// ---------- Schede QR code ----------
// Una scheda = nome, numero della tessera e un QR code, senza scadenze. La foto sta con quelle dei documenti, con chiave "<id scheda>-qr".
const TIPI_QR = { Palestra: ['🏋️', 'blu'], Lavoro: ['💼', 'petrolio'], Carburanti: ['⛽', 'arancio'], Altro: ['📌', 'viola'] };
// Campi di ogni tipo (voluti da Ale). Con i carburanti la scheda si chiama CARBURANTI, con la targa sotto: il nome non serve.
const CAMPI_TESSERA = [['nome', 'Nome'], ['numTessera', 'Num. tessera']];
const CAMPI_CARBURANTI = [['targa', 'Targa'], ['numTessera', 'Num. tessera'], ['carburante', 'Carburante'], ['motore', 'Tipo motore'], ['classe', 'Classe ecologica'], ['attivazione', 'Data di attivazione']];
const campiQr = tipo => tipo === 'Carburanti' ? CAMPI_CARBURANTI : CAMPI_TESSERA;
const ESEMPI_QR = { Palestra: 'es. Palestra FitClub', Lavoro: 'es. Badge ufficio', Altro: 'es. Biblioteca', targa: 'es. AB123CD', numTessera: 'es. 1234567', carburante: 'es. Gasolio', motore: 'es. Tradizionale', classe: 'es. Euro 6' };
function preparaLettoreQr() {
  if (window.jsQR) return Promise.resolve();
  return new Promise((ok, ko) => {
    const t = document.createElement('script'); t.src = 'lettura/jsqr.min.js';
    t.onload = ok; t.onerror = () => { t.remove(); ko(new Error('programma')); }; document.head.appendChild(t);
  });
}
function cercaQr(img, lato) {
  const k = Math.min(1, lato / Math.max(img.width, img.height)), c = document.createElement('canvas');
  c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
  const x = c.getContext('2d', { willReadFrequently: true }); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(img, 0, 0, c.width, c.height);
  const q = jsQR(x.getImageData(0, 0, c.width, c.height).data, c.width, c.height);
  if (!q) return null;
  const l = q.location, angoli = [l.topLeftCorner, l.topRightCorner, l.bottomRightCorner, l.bottomLeftCorner].map(p => [p.x / c.width, p.y / c.height]);
  return { angoli, moduli: 17 + 4 * q.version, contenuto: q.binaryData.join(), testo: q.data,
    gradi: Math.atan2(l.topRightCorner.y - l.topLeftCorner.y, l.topRightCorner.x - l.topLeftCorner.x) };
}
// Trova il QR code nella foto e lo ridisegna pulito, in bianco e nero, controllando che contenga le stesse cose.
// Restituisce { src, q }: l'immagine da salvare e dove sta il QR code. Oppure null se nella foto non si trova nessun QR code.
async function leggiQr(file) {
  const img = await apriImmagine(file); let q = null;
  for (const lato of [900, 1500, 500, 2200]) if (q = cercaQr(img, lato)) break;
  if (!q) return null;
  const n = q.moduli, P = 8, dritto = await apriImmagine(await raddrizza(img, q.angoli));
  const c = document.createElement('canvas'), x = c.getContext('2d', { willReadFrequently: true }); c.width = c.height = n * P; x.drawImage(dritto, 0, 0, n * P, n * P);
  const d = x.getImageData(0, 0, n * P, n * P).data;
  const luce = Array.from({ length: n * n }, (_, i) => { // il centro di ogni quadratino
    let s = 0; for (let a = 3; a < 5; a++) for (let b = 3; b < 5; b++) { const o = (((i / n | 0) * P + a) * n * P + (i % n) * P + b) * 4; s += d[o] + d[o + 1] + d[o + 2]; }
    return s;
  });
  // Chiaro o scuro si decide rispetto ai vicini: così un'ombra sulla foto non conta.
  const scuro = luce.map((v, i) => {
    const r = i / n | 0, k = i % n; let min = Infinity, max = 0;
    for (let a = Math.max(0, r - 4); a <= Math.min(n - 1, r + 4); a++) for (let b = Math.max(0, k - 4); b <= Math.min(n - 1, k + 4); b++) { const w = luce[a * n + b]; if (w < min) min = w; if (w > max) max = w; }
    return v < (min + max) / 2;
  });
  const negativo = !scuro[0], Q = 12, L = (n + 8) * Q; // 4 quadratini di bordo bianco: servono ai lettori
  c.width = c.height = L; x.fillStyle = '#fff'; x.fillRect(0, 0, L, L); x.fillStyle = '#000';
  scuro.forEach((s, i) => { if (s !== negativo) x.fillRect((i % n + 4) * Q, ((i / n | 0) + 4) * Q, Q, Q); });
  const prova = cercaQr(c, 1000);
  if (prova && prova.contenuto === q.contenuto) return { q, src: c.toDataURL('image/png') };
  // Non viene uguale (foto storta o rovinata): si tiene il pezzo di foto, con il bordo bianco.
  c.width = c.height = 1000; x.fillStyle = '#fff'; x.fillRect(0, 0, 1000, 1000); x.drawImage(dritto, 100, 100, 800, 800);
  return { q, src: c.toDataURL('image/jpeg', .9) };
}
// Numero della tessera nel testo letto: vale di più vicino a parole come "tessera" o "badge". Date, telefoni e partite IVA non contano.
const PAROLE_TESSERA = /TESSERA|CARD|BADGE|MATRICOLA|CODICE|CLIENTE|SOCIO|ISCRI|NUMERO|\bNUM|\bNR?[.°º:]|\bID\b/;
function trovaNumTessera(testo) {
  let migliore = '', punti = 0, prima = '';
  testo.toUpperCase().split('\n').map(z => z.trim()).filter(Boolean).forEach(riga => {
    const pulita = riga.replace(/\d{1,2}[\/.-]\d{1,2}[\/.-]\d{2,4}/g, ' ');
    const vicina = PAROLE_TESSERA.test(pulita) || (PAROLE_TESSERA.test(prima) && !/\d{4}/.test(prima)); prima = pulita;
    if (/\bTEL|CELL|\bFAX|P\.? ?IVA|WWW|HTTP|@|€/.test(pulita)) return;
    (pulita.match(/\b[A-Z]{0,3}\d[\dA-Z]*(?:[ -]\d+)*\b/g) || []).forEach(z => {
      const v = z.replace(/[ -]/g, ''), cifre = v.replace(/\D/g, '').length;
      if (cifre < (vicina ? 4 : 6) || v.length > 20) return;
      const p = (vicina ? 100 : 0) + cifre; if (p > punti) { punti = p; migliore = v; }
    });
  });
  return migliore;
}
// Tutti i dati di una tessera (quelli dei carburanti seguono la Carta dei servizi del Friuli Venezia Giulia).
function datiTessera(testo) {
  const T = testo.toUpperCase(), uno = re => (T.match(re) || [''])[0].replace(/\s+/g, ' ').trim(), bello = v => v && v[0] + v.slice(1).toLowerCase();
  let targa = '', cambi = 2; // una lettera confusa con una cifra si corregge, di più no
  T.split(/\s+/).map(z => z.replace(/[^A-Z0-9]/g, '')).forEach(z => { const a = adattaForma(z, 'LLNNNLL'); if (a && a.cambi < cambi) { cambi = a.cambi; targa = a.valore; } });
  const g = T.match(/\b(\d{2})[\/.-](\d{2})[\/.-](\d{4})\b/), data = g && dataValida(+g[1], +g[2], +g[3]);
  return { numTessera: trovaNumTessera(testo), targa, carburante: bello(uno(/\b(GASOLIO|DIESEL|BENZINA|GPL|METANO)\b/)), motore: bello(uno(/\b(TRADIZIONALE|IBRID[OA]|ELETTRIC[OA])\b/)),
    classe: bello(uno(/\bEURO ?\d\b/).replace(/O(\d)/, 'O $1')), attivazione: data ? `${g[3]}-${g[2]}-${g[1]}` : '' };
}
// Il QR code della Carta dei servizi FVG è fatto come quello del Green Pass (HC1): dentro ci sono la targa e il giorno in cui è stato creato, che è
// quello di attivazione. Numero tessera, carburante, motore e classe NON ci sono: si leggono solo dalla foto.
function leggiCbor(b) {
  let i = 0;
  const uno = () => {
    const tipo = b[i] >> 5; let n = b[i++] & 31;
    if (tipo === 7 || n > 27) throw new Error('cbor');
    if (n > 23) { let k = 1 << (n - 24); n = 0; while (k--) n = n * 256 + b[i++]; }
    if (tipo < 2) return tipo ? -1 - n : n;
    if (i + (tipo < 6 ? n : 0) > b.length) throw new Error('cbor');
    if (tipo < 4) { const v = b.slice(i, i += n); return tipo === 2 ? v : new TextDecoder().decode(v); }
    if (tipo === 4) return Array.from({ length: n }, uno);
    if (tipo === 5) { const o = {}; while (n--) { const k = uno(); o[k] = uno(); } return o; }
    return uno(); // etichetta: conta quello che c'è dentro
  };
  return uno();
}
async function datiDentroQr(testo) {
  try {
    if (!testo.startsWith('HC1:')) return {};
    const cifre = [...testo.slice(4)].map(c => '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:'.indexOf(c)), b = [];
    for (let i = 0; i < cifre.length; i += 3) {
      const [x, y, z] = cifre.slice(i, i + 3), n = x + y * 45 + (z || 0) * 2025;
      if (z === undefined) b.push(n); else b.push(n >> 8, n & 255);
    }
    let dati = new Uint8Array(b);
    if (dati[0] === 0x78) dati = new Uint8Array(await new Response(new Blob([dati]).stream().pipeThrough(new DecompressionStream('deflate'))).arrayBuffer());
    const dentro = leggiCbor(leggiCbor(dati)[2]), carta = (dentro[-260] || {})[1] || {}, out = {};
    const targa = adattaForma(String(carta.p || '').toUpperCase(), 'LLNNNLL'); if (!targa || targa.cambi) return {};
    out.targa = targa.valore;
    if (dentro[6] > 1e12 && dentro[6] < 4e12) out.attivazione = aTesto(new Date(dentro[6]));
    return out;
  } catch { return {}; } // QR code di altro tipo, o telefono troppo vecchio: restano i dati della foto
}
// Legge i dati scritti sulla tessera. La foto si raddrizza secondo il QR code, che viene coperto perché confonde la lettura.
async function leggiTessera(file, q, campi) {
  const img = await apriImmagine(file), k = Math.min(1, 2000 / Math.max(img.width, img.height)), w = img.width * k, h = img.height * k, g = q ? -q.gradi : 0;
  const c = document.createElement('canvas'), x = c.getContext('2d');
  c.width = Math.round(Math.abs(w * Math.cos(g)) + Math.abs(h * Math.sin(g))); c.height = Math.round(Math.abs(w * Math.sin(g)) + Math.abs(h * Math.cos(g)));
  x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.translate(c.width / 2, c.height / 2); x.rotate(g); x.translate(-w / 2, -h / 2); x.drawImage(img, 0, 0, w, h);
  if (q) { x.beginPath(); q.angoli.forEach(([a, b]) => x.lineTo(a * w, b * h)); x.fill(); }
  const lettura = await preparaLettore(), inizio = Date.now(), visti = {}, out = {}, nelQr = q ? await datiDentroQr(q.testo) : {};
  if (nelQr.targa && campi.includes('targa')) out.targa = nelQr.targa; // sicura: non passa dalla lettura della foto
  // Senza QR code non si sa com'è girata la foto: si prova nei quattro versi finché si legge qualcosa.
  let giri = 0;
  if (!q) for (const g of [0, 1, 3, 2]) {
    const r = await Promise.race([lettura.recognize(preparaFoto(c, PREPARAZIONI[0][0], g, PREPARAZIONI[0][1])), new Promise(ok => setTimeout(ok, 30000))]);
    if (!r) return out;
    const d = datiTessera(r.data.text); if (campi.some(k => d[k])) { giri = g; campi.forEach(k => { if (d[k]) visti[k + ' ' + d[k]] = 1; }); break; }
  }
  for (const [lato, contrasto] of PREPARAZIONI.slice(q ? 0 : 1)) {
    if (campi.every(k => out[k]) || Date.now() - inizio > 20000) break;
    const r = await Promise.race([lettura.recognize(preparaFoto(c, lato, giri, contrasto)), new Promise(ok => setTimeout(ok, 30000))]);
    if (!r) break;
    const d = datiTessera(r.data.text);
    campi.forEach(k => {
      const v = d[k]; if (!v || out[k]) return;
      const quale = k + ' ' + v; visti[quale] = (visti[quale] || 0) + 1;
      // vale se è letto uguale due volte, oppure se è scritto anche dentro al QR code
      if (visti[quale] > 1 || (q && v.length > 3 && q.testo.includes(v))) out[k] = v;
    });
  }
  if (!out.attivazione && nelQr.attivazione && campi.includes('attivazione')) out.attivazione = nelQr.attivazione;
  // Molte tessere hanno nel QR code solo il loro numero.
  const dentro = q ? q.testo.trim() : '';
  if (!out.numTessera && /^[A-Z]{0,3}\d{4,20}$/i.test(dentro)) out.numTessera = dentro;
  return out;
}
// Scheda aperta: il QR code si vede subito, grande.
async function schermataQr(a) {
  intestazione('QR code', '#/'); // il nome, che può essere lungo, sta sotto al codice
  $('#titolo').insertAdjacentHTML('beforeend', `<button type="button" class="matita matita-titolo" id="modifica-area" aria-label="Modifica scheda">${SVG_MATITA}</button>`);
  $('#modifica-area').onclick = () => vai('#/modifica-scheda/' + a.id);
  $('#contenuto').innerHTML = `<div class="qr-grande"><img alt="QR code: ${esc(a.nome)}" hidden></div><p class="qr-nome">${esc(a.targa || a.nome)}</p>
    <dl class="qr-dati">${campiQr(a.tipoQr).filter(([k]) => k !== 'nome' && k !== 'targa' && a[k]).map(([k, n]) => `<div><dt>${n}</dt><dd>${esc(k === 'attivazione' ? dataBella(a[k]) : a[k])}${k === 'numTessera' ? ` <button type="button" class="btn-copia" id="copia-tessera" aria-label="Copia numero tessera">${SVG_COPIA}</button>` : ''}</dd></div>`).join('')}</dl>`;
  if (a.numTessera) $('#copia-tessera').onclick = () => copia(a.numTessera);
  const img = $('#contenuto img'), src = await fotoLeggi(a.id + '-qr').catch(() => null);
  if (!img.isConnected) return;
  if (src) { img.src = src; img.hidden = false; }
  else img.parentNode.outerHTML = '<p class="nota">Il QR code non c\'è più. Tocca la matita per inserirlo di nuovo.</p>';
}
// QR code nuovo, oppure modifica di uno già salvato.
function schermataModuloQr(a) {
  intestazione(a ? 'Modifica QR code' : 'Nuovo QR code', a ? '#/area/' + a.id : '#/nuova-area');
  let nuovo = null, tipo = a && TIPI_QR[a.tipoQr] ? a.tipoQr : 'Palestra'; // nuovo: la foto scelta adesso
  let lettura = 0, ultima = null, aiuto = null; // le foto da cui leggere i dati: quella del QR code e quella di aiuto
  const valori = { ...a, ...(tipo === 'Carburanti' ? { nome: '' } : {}) }, letti = {}; // letti: quello che ha scritto l'app; se l'utente lo cambia non si tocca più
  $('#contenuto').innerHTML = `
    <form id="modulo" autocomplete="off">
      <label id="titolo-tipo">Che QR code è?</label>
      <div class="tipi-riquadri" role="radiogroup" aria-labelledby="titolo-tipo">${Object.keys(TIPI_QR).map(t => riquadroTipo(TIPI_QR, t, t === tipo, `data-scegli="${t}"`)).join('')}</div>
      <label>1. Foto del QR code</label>
      <p class="nota">Gira la tessera dal lato del QR code e fotografalo. Va bene anche uno screenshot.</p>
      <div class="qr-grande qr-anteprima" id="qr-box"><p class="nota">Il QR code comparirà qui</p></div>
      <label class="btn secondario qr-tasto">📷 Scatta una foto<input type="file" accept="image/*" capture="environment" hidden></label>
      <label class="btn secondario qr-tasto">🖼️ Scegli una foto salvata<input type="file" accept="image/*" hidden></label>
      <label>2. Foto di aiuto <span class="nota">(facoltativa)</span></label>
      <p class="nota">Manca qualche dato? Carica un'altra foto dove si legge, per esempio l'altro lato della tessera. Serve solo per compilare i campi: non viene salvata.</p>
      <button type="button" class="btn secondario" id="qr-aiuto">➕ Aggiungi foto di aiuto</button>
      <p class="nota qr-stato" id="qr-stato" role="status">I dati si compilano da soli, oppure li scrivi tu.</p>
      <div id="qr-campi"></div>
      <button class="btn" type="submit">💾 Salva</button>
    </form>
    ${a ? '<button class="btn pericolo" id="elimina-area">Elimina questa scheda</button>' : ''}`;
  const modulo = $('#modulo'), box = $('#qr-box'), dici = m => { $('#qr-stato').textContent = m; }, campo = k => modulo.querySelector(`[data-campo="${k}"]`);
  const leggi = async () => {
    const foto = [ultima, aiuto].filter(Boolean), chi = tipo; if (!foto.length) return;
    const mia = ++lettura, campi = campiQr(tipo).map(([k]) => k).filter(k => k !== 'nome'); dici('Leggo i dati della tessera… ci vuole qualche secondo');
    const d = {};
    for (const x of foto) { // quello che manca nella prima si cerca nella seconda; le letture già fatte non si rifanno
      if (campi.every(k => d[k] || (campo(k).value && campo(k).value !== letti[k]))) break;
      try { x[chi] = x[chi] || await usaLettore(() => leggiTessera(x.f, x.q, campi)); } catch { /* si scrive a mano */ }
      if (mia !== lettura || !modulo.isConnected) return;
      campi.forEach(k => { d[k] = d[k] || (x[chi] || {})[k]; });
    }
    if (mia !== lettura || !modulo.isConnected) return;
    campi.forEach(k => { const c = campo(k); if (c.value && c.value !== letti[k]) return; c.value = valori[k] = letti[k] = d[k] || ''; });
    const mancano = campi.filter(k => !campo(k).value).length;
    dici(mancano === campi.length ? 'Non riesco a leggere i dati: ' + (aiuto ? 'scrivili tu qui sotto.' : 'aggiungi una foto di aiuto o scrivili tu.') : mancano ? `✅ Dati compilati, ma ${mancano === 1 ? 'ne manca uno' : 'ne mancano ' + mancano}: ${aiuto ? 'completa' : 'aggiungi una foto di aiuto o completa'} tu. Controlla gli altri.` : '✅ Dati compilati. Controlla che siano giusti.');
  };
  const scegli = t => {
    tipo = t; modulo.querySelectorAll('[data-scegli]').forEach(b => b.setAttribute('aria-checked', b.dataset.scegli === t));
    $('#qr-campi').innerHTML = campiQr(t).map(([k, n]) => `<label for="qr-${k}">${n}</label><input id="qr-${k}" data-campo="${k}" ${k === 'attivazione' ? 'type="date"' : 'maxlength="40"'} ${k === 'targa' ? 'autocapitalize="characters" class="maiuscolo"' : ''} placeholder="${ESEMPI_QR[k === 'nome' ? t : k] || ''}" value="${esc(valori[k] || '')}">`).join('');
    $('#qr-campi').querySelectorAll('input').forEach(c => c.oninput = () => { valori[c.dataset.campo] = c.value; });
  };
  scegli(tipo); modulo.querySelectorAll('[data-scegli]').forEach(b => b.onclick = () => { if (b.dataset.scegli !== tipo) { scegli(b.dataset.scegli); leggi(); } });
  const vedi = src => { box.innerHTML = '<img alt="QR code scelto">'; box.firstChild.src = src; };
  if (a) fotoLeggi(a.id + '-qr').then(src => { if (src && !nuovo && box.isConnected) vedi(src); }, () => {});
  modulo.querySelectorAll('input[type=file]').forEach(i => i.onchange = async () => {
    const f = i.files[0]; i.value = ''; if (!f) return;
    toast('Cerco il QR code…');
    let src = null, q = null, programma = true;
    try { await preparaLettoreQr(); } catch { programma = false; }
    try {
      if (programma) ({ src, q } = await leggiQr(f) || {});
      if (!modulo.isConnected) return;
      if (!src) {
        const usa = await foglio(programma ? 'Non trovo il QR code' : 'Controllo non riuscito', `<p class="nota">${programma ? 'Prova con una foto più vicina, dritta e con una buona luce.' : 'La prima volta serve internet per controllare il QR code.'}</p>
          <button type="button" class="btn" data-no>Scelgo un'altra foto</button><button type="button" class="btn secondario" data-usa>Usa la foto così com'è</button>`, (b, chiudi) => {
          b.querySelector('[data-no]').onclick = () => chiudi(null); b.querySelector('[data-usa]').onclick = () => chiudi('usa');
        });
        if (!usa || !modulo.isConnected) return;
        src = await comprimiFoto(f);
      } else toast('✅ QR code trovato');
      nuovo = src; vedi(src); ultima = { f, q }; leggi();
    } catch { toast('Non riesco ad aprire questa foto'); }
  });
  $('#qr-aiuto').onclick = async () => {
    const f = await foglio('Foto di aiuto', `<p class="nota">Inquadra bene le scritte, da vicino e con una buona luce.</p>
      <label class="btn">Scatta<input type="file" accept="image/*" capture="environment" hidden></label>
      <label class="btn secondario">Galleria<input type="file" accept="image/*" hidden></label>`);
    if (!f || !modulo.isConnected) return;
    let q = null;
    try {
      const img = await apriImmagine(f);
      try { await preparaLettoreQr(); q = cercaQr(img, 900) || cercaQr(img, 1500); } catch { /* senza QR code si legge lo stesso */ }
    } catch { return toast('Non riesco ad aprire questa foto'); }
    if (!modulo.isConnected) return;
    aiuto = { f, q }; $('#qr-aiuto').textContent = '🔄 Cambia foto di aiuto'; leggi();
  };
  modulo.onsubmit = async e => {
    e.preventDefault();
    const scritti = {}; campiQr(tipo).forEach(([k]) => { const v = campo(k).value.trim(); scritti[k] = /nome|targa|numTessera/.test(k) ? v.toUpperCase() : v; });
    if (tipo === 'Carburanti') { scritti.nome = 'CARBURANTI'; scritti.targa = scritti.targa.replace(/\s/g, ''); }
    if (!scritti.nome) return toast('Scrivi il nome');
    if (tipo === 'Carburanti' && !scritti.targa) return toast('Scrivi la targa');
    if (!nuovo && !box.querySelector('img')) return toast('Inserisci la foto del QR code');
    const tasto = modulo.querySelector('[type=submit]'), id = a ? a.id : nuovoId(); tasto.disabled = true;
    try { if (nuovo) await fotoScrivi(id + '-qr', nuovo); } catch { tasto.disabled = false; return toast('Non riesco a salvare la foto'); }
    if (a) CAMPI_CARBURANTI.forEach(([k]) => delete a[k]); // se il tipo è cambiato, i vecchi dati non restano
    const campi = { ...scritti, tipoQr: tipo, tinta: TIPI_QR[tipo][1] };
    if (a) Object.assign(a, campi); else dati.aree.push({ id, icona: 'QR', qr: true, importo: false, tipi: [], ...campi });
    salva(); toast(a ? 'Scheda aggiornata' : 'QR code salvato'); vai('#/area/' + id);
  };
  if (a) $('#elimina-area').onclick = () => { if (eliminaScheda(a)) vai('#/'); };
}

// Riquadro del colore che la scheda ha in home, con i giorni in grande. Sono tutti alti uguali, anche con nomi lunghi (voluto da Ale).
function voceInArrivo(s) {
  const g = giorniMancanti(s.data), a = trovaArea(s.areaId);
  const icona = !a ? '📌' : a.colori ? svgAuto(coloreAutoDi(s), '', formaAutoDi(s)) : a.aRiquadri ? iconaDocumento(s) : iconaHtml(a.icona);
  return riga(`data-id="${esc(s.id)}"`, `<span class="ico" aria-hidden="true">${icona}</span>
    <span class="info"><div class="nome">${esc(titoloScadenza(s))}</div><div class="sotto">${dataBella(s.data)}${s.importo ? ' · € ' + esc(s.importo) : ''}</div></span>
    <span class="quanti${g === 0 ? ' oggi' : ''}">${g === 0 ? 'Oggi' : `${g}<small>${g === 1 ? 'giorno' : 'giorni'}</small>`}</span>`, a ? tintaArea(a) : 'tinta-petrolio', '<button type="button" class="swipe-pagata">✓<br>Evasa</button>');
}
// In cima a "Scadenze in arrivo": le prime 4 come contenitori che si riempiono, più la scadenza è vicina e più sono pieni.
const ALTEZZA_LIVELLO = 108, LARGO_LIVELLO = 64; // 64 = anche lo spostamento di liv-onda in style.css
const ONDA_LIVELLO = (() => {
  let p = ''; for (let k = 0; k <= LARGO_LIVELLO * 2; k += 4) p += `${k ? 'L' : 'M'}${k} ${(6 + 4 * Math.sin(2 * Math.PI * k / LARGO_LIVELLO)).toFixed(1)}`;
  return `${p}L${LARGO_LIVELLO * 2} 130L0 130Z`;
})();
function livelliInArrivo(lista) {
  const onda = classe => `<svg class="${classe}" width="${LARGO_LIVELLO * 2}" height="130"><path d="${ONDA_LIVELLO}"/></svg>`;
  return `<div class="livelli" aria-hidden="true">${lista.slice(0, 4).map((s, i) => {
    const g = giorniMancanti(s.data), alto = Math.round(ALTEZZA_LIVELLO * Math.max(.18, (32 - g) / 32));
    const nome = s.autoId ? s.tipo || 'Scadenza' : s.nome || s.tipo || 'Scadenza';
    return `<div class="livello" style="--c:${COLORI_ORBITE[i]}"><div class="vaso"><div class="liquido" style="top:${ALTEZZA_LIVELLO - alto}px;animation-delay:-${(i * .6).toFixed(1)}s">${onda('dietro')}${onda('davanti')}</div>
      ${[14, 32, 46].map((l, k) => `<i style="left:${l}px;width:${4 + k}px;height:${4 + k}px;animation-delay:-${(k * .83 + i * .3).toFixed(2)}s"></i>`).join('')}
      <b>${g === 0 ? '<span>Oggi</span>' : `${g}<small>${g === 1 ? 'giorno' : 'giorni'}</small>`}</b></div><div class="sotto-vaso">${esc(nome)}</div></div>`;
  }).join('')}</div>`;
}
// Si apre dal riquadro rosso della home: le scadenze entro 30 giorni, dalla più vicina alla più lontana, in grande.
function schermataInArrivo() {
  intestazione('Scadenze in arrivo', '#/');
  const lista = attive().filter(s => giorniMancanti(s.data) >= 0 && imminente(s)).sort(perData);
  $('#contenuto').innerHTML = lista.length ? `${livelliInArrivo(lista)}<ul class="lista in-arrivo">${lista.map(voceInArrivo).join('')}</ul>
    <p class="nota scorri-nota"><span><b class="verso-pagata">→</b> Scorri a destra se è già evasa</span><span><b class="verso-elimina">←</b> Scorri a sinistra per eliminarla</span></p>`
    : '<div class="vuoto">Nessuna scadenza nei prossimi 30 giorni.</div>';
  collegaVoci();
}
function schermataScadute(da) {
  intestazione('🗂️ Scadute', da === 'home' ? '#/' : '#/impostazioni');
  const tutte = dati.scadenze.filter(passata).sort((x, y) => y.data.localeCompare(x.data));
  const lista = tutte.filter(archiviata), daRinnovare = tutte.filter(s => s.ripeti);
  $('#contenuto').innerHTML = tutte.length ? `
    ${daRinnovare.length ? `<h2 class="titolo-sezione">Da rinnovare</h2>
    <p class="nota">Si ripetono. Tocca per aprirla: con <b>Fatto / pagato</b> passa alla prossima data.</p>
    <ul class="lista">${daRinnovare.map(voceLista).join('')}</ul>` : ''}
    ${lista.length ? `<h2 class="titolo-sezione">Archiviate</h2>
    <p class="nota">Non si ripetono. Tocca per aprirla (se cambi la data torna tra le scadenze), scorri a sinistra per eliminarla.</p>
    <ul class="lista">${lista.map(voceLista).join('')}</ul>
    <button class="btn pericolo" id="svuota-scadute">Elimina tutte le archiviate</button>` : ''}`
    : '<div class="vuoto">Nessuna scadenza scaduta.</div>';
  collegaVoci();
  if ($('#svuota-scadute')) $('#svuota-scadute').onclick = () => {
    if (!confirm(`Eliminare per sempre ${lista.length} ${lista.length === 1 ? 'scadenza archiviata' : 'scadenze archiviate'} (foto comprese)?`)) return;
    lista.forEach(x => cancellaFotoDi(x.id));
    dati.scadenze = dati.scadenze.filter(x => !archiviata(x));
    salva(); toast('Archiviate eliminate'); schermataScadute(da);
  };
}

// ---------- Domande frequenti ----------
// Si aprono da sole dopo il nome, solo ad app appena installata; poi si ritrovano in Impostazioni.
// Vanno tenute allineate a quello che l'app fa davvero.
const FAQ = [
  ['📲', "Come installo l'app su iPhone?", `
    <p>Fallo <b>prima di inserire le scadenze</b>:</p>
    <ol><li>Apri con <b>Safari</b> il sito <b>scadenze.ale71app.workers.dev</b></li>
      <li>Tocca <b>Condividi</b> (il quadrato con la freccia in su). Se non lo vedi, tocca prima le <b>lineette</b> a sinistra dell'indirizzo, oppure i <b>tre puntini</b>: Condividi è lì dentro.</li>
      <li>Scorri e scegli <b>Aggiungi alla schermata Home</b>. Se compare <b>Apri come app web</b>, lascialo acceso.</li>
      <li>Tocca <b>Aggiungi</b>.</li></ol>
    <p>Da quel momento apri l'app <b>sempre dalla nuova icona</b>. La prima volta può chiederti di nuovo il nome: è normale.</p>
    <p>Se la stai già usando dall'icona, sei a posto.</p>`],
  ['🤖', "Come installo l'app su Android?", `
    <p>Apri il sito <b>scadenze.ale71app.workers.dev/scarica.html</b>, tocca <b>Scarica per Android</b> e apri il file scaricato. Se il telefono lo chiede, <b>consenti</b> l'installazione, poi tocca <b>Installa</b>. Basta così.</p>`],
  ['📝', 'Come aggiungo una scadenza?', `
    <p>Nella schermata iniziale tocca una scheda, per esempio <b>Documenti</b>, poi il pulsante con il <b>+</b>. Scegli la data e tocca <b>Salva</b>.</p>
    <p>Per la scheda <b>Veicoli</b> crea prima il tuo veicolo (auto, moto, camper…): bollo, revisione e assicurazione si aggiungono lì dentro. La scheda prende da sola il nome di quello che hai, per esempio Auto o Camper.</p>
    <p>Ti serve un'altra categoria? Tocca <b>Nuova scheda</b> e scegli un riquadro, per esempio Affitto o Bollette, oppure <b>La decido io</b>. Con <b>QR code</b> tieni a portata di mano un codice, per esempio della palestra. Nome, icona e tipi si possono sempre cambiare. Se hai più veicoli, apri <b>Modifica veicolo</b> per dare a uno una scheda tutta sua. Per cambiare nome o icona, apri la scheda e tocca la matita accanto al titolo. Per spostarla, nella schermata iniziale tienila premuta e trascinala; per eliminarla trascinala sul cestino in basso.</p>`],
  ['🪐', 'Cosa sono i pianeti in alto?', `
    <p>Sono le tue prossime scadenze, al massimo 4, che girano intorno a <b>Oggi</b>. Il numero dice quanti giorni mancano: la più vicina sta sul cerchio interno e, se mancano 10 giorni o meno, si illumina.</p>
    <p>Tocca un pianeta per aprire quella scadenza. Se non hai scadenze in arrivo i pianeti sono grigi.</p>
    <p>Nel riquadro rosso sotto i pianeti tocca <b>Vedi</b> per avere l'elenco delle scadenze entro 30 giorni, dalla più vicina alla più lontana.</p>`],
  ['🔔', 'Come ricevo gli avvisi?', NATIVO ? `
    <p>Arrivano da soli come notifiche, nei giorni scelti, anche ad app chiusa. <b>Non devi aggiungere niente al calendario</b>: basta salvare la scadenza.</p>
    <p>Al primo avvio, quando il telefono te lo chiede, tocca <b>Consenti</b>.</p>
    <p>Se non arrivano, apri <b>Impostazioni</b> e guarda il riquadro <b>Notifiche</b>: devono esserci tre ✅. Lì puoi anche fare una prova.</p>` : `
    <p>Gli avvisi passano dal <b>calendario del telefono</b>. Dopo aver salvato una scadenza tocca <b>Aggiungi al calendario del telefono</b>: senza questo passaggio non arriva nessun avviso.</p>
    <p>Se poi la cambi o la elimini, il calendario non si aggiorna da solo: togli da lì i vecchi avvisi e, se serve, aggiungili di nuovo.</p>`],
  ['✅', 'Ho pagato o rinnovato: cosa faccio?', `
    <p>Apri la scadenza e tocca <b>Fatto / pagato</b>, oppure in <b>Scadenze in arrivo</b> scorrila verso destra e tocca <b>Evasa</b>. Se si ripete, la data passa da sola alla volta successiva. Se non si ripete, puoi toglierla dall'elenco.</p>
    <p>Quelle passate che non si ripetono restano nella loro scheda, in basso, sotto <b>Scadute</b>. Tutte quelle passate, anche da rinnovare, sono in <b>Impostazioni</b>, alla voce <b>Scadute</b>.</p>`],
  ['📱', 'Dove sono salvati i miei dati?', `
    <p><b>Solo su questo telefono</b>, foto dei documenti comprese. Non c'è un account da creare e chi ha fatto l'app non può vederli.</p>
    <p>Per questo, se elimini l'app o cambi telefono senza un backup, i dati si perdono.</p>`],
  ['💾', 'Come faccio il backup?', `
    <p>Vai in <b>Impostazioni</b> e tocca <b>Salva backup</b>. Conserva il file fuori dall'app, per esempio su iCloud o Google Drive, e rifallo ogni tanto: contiene solo quello che c'era in quel momento.</p>
    <p>Per rimettere tutto a posto, o su un telefono nuovo, tocca <b>Ripristina da backup</b> e scegli il file. Quello che c'è nell'app in quel momento viene sostituito.</p>
    <p>Il file contiene anche le foto dei documenti e non è protetto da password: tienilo in un posto sicuro.</p>`],
  ['🔒', 'Come funziona il PIN?', `
    <p>Lo imposti in <b>Impostazioni</b>, da 4 a 8 cifre. <b>Non fa parte del backup</b>: su un telefono nuovo devi impostarlo di nuovo.</p>
    <p>Se lo dimentichi non si può recuperare: l'unico modo è cancellare le scadenze da questo telefono e rimetterle da un backup.</p>`],
  ...(NATIVO ? [] : [['🏠', "Su iPhone l'app mi appare vuota. Perché?", `
    <p>L'icona sulla schermata Home e Safari possono avere <b>due memorie separate</b>: quello che scrivi in una non si vede nell'altra.</p>
    <p>Apri l'app <b>sempre dalla stessa icona</b>. Se devi ripristinare un backup, fallo dopo averla aperta da lì.</p>`]]),
  ['🔄', "Come si aggiorna l'app?", NATIVO ? `
    <p>Quando esce una nuova versione compare un avviso con il pulsante <b>Aggiorna</b>, che resta in cima alla schermata iniziale finché non aggiorni. Apri il file scaricato e conferma. Puoi controllare tu da <b>Impostazioni</b>, <b>Cerca aggiornamenti</b>.</p>
    <p><b>Non disinstallare l'app</b>: la nuova versione si installa sopra e le tue scadenze restano.</p>` : `
    <p>Da sola, quando la apri con internet. Poi un riquadro ti racconta le novità: chiudilo con la X. Le tue scadenze restano.</p>`],
  ['📶', 'Funziona senza internet?', `
    <p>Sì, puoi vedere e modificare le scadenze anche senza connessione. Internet serve solo per gli aggiornamenti, per mandare un suggerimento e per aprire siti esterni, come i ricambi dell'auto.</p>`],
];
// da: 'inizio' = prima apertura, 'home' = dal cerchio, altrimenti da Impostazioni
function schermataFaq(da) {
  const inizio = da === 'inizio';
  const aperta = NATIVO ? 2 : 0; // prima apertura: sull'app Android, già installata, si parte da come aggiungere una scadenza
  intestazione(inizio ? 'Come funziona' : 'Domande frequenti', inizio || da === 'home' ? '#/' : '#/impostazioni');
  $('#contenuto').innerHTML = `
    ${inizio ? `<div class="riepilogo"><b>Ciao${mioNome() ? ' ' + esc(mioNome()) : ''}!</b><br>Qui trovi le risposte alle domande più comuni. Tocca una domanda per leggerla.
      <span class="nota">Le ritrovi quando vuoi in Impostazioni.</span></div>` : ''}
    <button type="button" class="guarda-demo in-guida" id="faq-demo"><span class="play" aria-hidden="true">${dati.impostazioni.demoVista ? '↻' : '▶'}</span><span><b>${dati.impostazioni.demoVista ? 'Rivedi demo' : 'Guarda demo'}</b><small>Un'auto e un documento</small></span></button>
    ${FAQ.map(([icona, domanda, risposta], i) => `<details class="scheda faq" ${inizio && i === aperta ? 'open' : ''}><summary><span class="faq-ico">${icona}</span><span>${domanda}</span></summary>${risposta}</details>`).join('')}
    ${inizio ? '<button class="btn" id="faq-inizia">Ho capito, inizia</button>' : ''}`;
  $('#faq-demo').onclick = () => mostraDemo();
  if (inizio) $('#faq-inizia').onclick = () => vai('#/');
}

const MAX_SUGGERIMENTO = 1000; // come in conta/conta.js
function schermataContatti() {
  intestazione('Contatti', '#/impostazioni');
  $('#contenuto').innerHTML = `
    <form id="modulo" class="scheda contatti" autocomplete="off">
      <h2>💡 Vuoi suggerire qualcosa?</h2>
      <p class="nota">Un'idea, una modifica o qualcosa che non funziona: scrivilo qui, arriva a chi ha fatto l'app.</p>
      <label for="messaggio">Il tuo suggerimento</label>
      <textarea id="messaggio" rows="6" maxlength="${MAX_SUGGERIMENTO}" placeholder="es. Mi piacerebbe che…"></textarea>
      <label for="chi">Il tuo nome <span class="nota">(facoltativo)</span></label>
      <input id="chi" maxlength="60" placeholder="es. Mario">
      <button class="btn" type="submit" id="invia">Invia suggerimento</button>
      <p class="nota">Vengono inviati solo questo testo, il nome se lo scrivi e la versione dell'app. Le tue scadenze e le foto restano sul telefono.</p>
    </form>`;
  $('#modulo').onsubmit = async e => {
    e.preventDefault();
    const testo = $('#messaggio').value.trim();
    if (!testo) return toast('Scrivi il tuo suggerimento');
    const invia = $('#invia'); invia.disabled = true; invia.textContent = 'Invio in corso…';
    try {
      const r = await fetch(SITO + 'suggerisci', { method: 'POST', body: JSON.stringify({ testo, nome: $('#chi').value.trim(), app: `${NATIVO ? 'Android' : 'Web'} ${VERSIONE}` }) });
      if (!r.ok) throw new Error(r.status);
      if (!$('#invia')) return; // nel frattempo si è cambiata pagina
      $('#contenuto').innerHTML = `<div class="scheda" style="text-align:center"><h2>✅ Grazie!</h2>
        <p>Il tuo suggerimento è stato inviato.</p><button class="btn" id="torna">Torna alla schermata iniziale</button></div>`;
      $('#torna').onclick = () => vai('#/');
    } catch {
      toast('Non inviato. Controlla internet e riprova tra poco');
      invia.disabled = false; invia.textContent = 'Invia suggerimento'; // il testo scritto resta
    }
  };
}

function schermataImpostazioni() {
  intestazione('Impostazioni', '#/');
  const imp = dati.impostazioni;
  $('#contenuto').innerHTML = `
    <div class="scheda"><h2>❓ Domande frequenti</h2>
      <p class="nota">Come funziona l'app, dove sono i tuoi dati, come fare il backup.</p>
      <button class="btn secondario" id="apri-faq">Apri le domande frequenti</button>
    </div>
    <div class="scheda"><h2>💡 Contatti</h2>
      <p class="nota">Hai un'idea per migliorare l'app o qualcosa non funziona?</p>
      <button class="btn secondario" id="apri-contatti">Vuoi suggerire qualcosa?</button>
    </div>
    <div class="scheda"><h2>Avvisi predefiniti</h2>
      <p class="nota">Valgono per le nuove scadenze. Puoi cambiarli per ognuna.</p>
      ${campoAvvisi(imp.avvisi)}
      <label for="ora">Ora dell'avviso</label>
      <input id="ora" type="time" value="${esc(imp.ora)}">
    </div>
    <div class="scheda"><h2>👤 Il tuo nome</h2>
      <p class="nota">Viene scritto in automatico come titolare di documenti e veicoli nuovi.</p>
      <input id="mio-nome" value="${esc(imp.nome || '')}" placeholder="es. Mario">
    </div>
    <div class="scheda"><h2>🔒 Blocco con PIN</h2>
      <p class="nota">Chiede un PIN ogni volta che apri l'app.</p>
      ${imp.pin ? `<p>✅ PIN attivo</p><button class="btn secondario" id="pin-cambia">Cambia PIN</button>
        <button class="btn pericolo" id="pin-togli">Togli il PIN</button>`
        : `<button class="btn secondario" id="pin-cambia">Imposta un PIN</button>`}
    </div>
    ${NATIVO ? `<div class="scheda"><h2>🔔 Notifiche</h2>
      <p class="nota">L'app ti avvisa da sola nei giorni scelti, anche se è chiusa. Perché funzioni, qui sotto devono esserci tre ✅.</p>
      <div id="stato-notifiche"><p class="nota">Controllo in corso…</p></div>
      <button class="btn secondario" id="prova-subito">🔔 Prova: notifica subito</button>
      <button class="btn secondario" id="prova-notifica">⏱️ Prova: notifica tra 5 secondi</button>
      <p class="nota">Per la seconda prova, dopo averla toccata chiudi l'app.</p>
      <details style="margin-top:10px"><summary class="nota">Dettagli tecnici (da mandare in caso di problemi)</summary><pre id="diagnosi" class="nota" style="white-space:pre-wrap"></pre></details>
    </div>` : `<div class="scheda"><h2>Calendario</h2>
      <p class="nota">Mette tutte le scadenze nel calendario del telefono, con i loro avvisi.</p>
      <button class="btn secondario" id="cal-tutte">📅 Aggiungi al Calendario</button>
    </div>`}
    <div class="scheda"><h2>🗂️ Scadute</h2>
      <p class="nota">Qui trovi tutte le scadenze già passate: quelle da rinnovare e quelle archiviate.</p>
      <button class="btn secondario" id="apri-scadute">Vedi le scadute (${dati.scadenze.filter(passata).length})</button>
    </div>
    <div class="scheda"><h2>Backup</h2>
      <p class="nota">Salva un file con tutte le scadenze e le foto (es. su iCloud o Google Drive). Ti serve se cambi telefono.</p>
      <button class="btn secondario" id="esporta">⬇️ Salva backup</button>
      <button class="btn secondario" id="importa">⬆️ Ripristina da backup</button>
      <input type="file" id="file-backup" accept=".json,application/json" hidden>
    </div>
    ${NATIVO ? `<div class="scheda"><h2>🔄 Aggiornamenti</h2>
      <p class="nota">Hai la versione ${VERSIONE}. Quando ne esce una nuova trovi l'avviso in cima alla schermata iniziale.</p>
      <button class="btn secondario" id="cerca-aggiornamenti">Cerca aggiornamenti</button>
    </div>` : ''}
    <p class="nota" style="text-align:center">Le mie Scadenze · versione ${VERSIONE} · by Ale<br>I dati restano solo su questo telefono.</p>`;
  attivaAvvisi(v => { imp.avvisi = v; salva(); toast('Avvisi salvati'); });
  if ($('#cerca-aggiornamenti')) $('#cerca-aggiornamenti').onclick = async () => {
    if (!await chiediVersione()) return toast('Non riesco a controllare: serve internet');
    if (aggiornamentoPronto()) mostraAggiornamento(); else toast('✅ Hai già l\'ultima versione');
  };
  $('#apri-faq').onclick = () => vai('#/faq');
  $('#apri-contatti').onclick = () => vai('#/contatti');
  $('#apri-scadute').onclick = () => vai('#/scadute');
  $('#mio-nome').onchange = e => { imp.nome = e.target.value.trim(); salva(); toast('Nome salvato'); };
  $('#ora').onchange = e => { imp.ora = e.target.value || '09:00'; salva(); toast('Ora salvata'); };
  $('#pin-cambia').onclick = async () => {
    const p1 = prompt('Scegli un PIN di 4-8 cifre'); if (p1 === null) return;
    if (!/^\d{4,8}$/.test(p1)) return toast('Il PIN deve avere da 4 a 8 cifre');
    const p2 = prompt('Scrivi di nuovo il PIN per conferma'); if (p2 !== p1) return toast('I due PIN non coincidono');
    imp.pin = await impronta(p1); salva(); toast('PIN impostato'); schermataImpostazioni();
  };
  if ($('#pin-togli')) $('#pin-togli').onclick = async () => {
    const p = prompt('Scrivi il PIN attuale'); if (p === null) return;
    if (await impronta(p) !== imp.pin) return toast('PIN sbagliato');
    delete imp.pin; salva(); toast('PIN tolto'); schermataImpostazioni();
  };
  if ($('#stato-notifiche')) mostraStatoNotifiche();
  const prova = async (traSecondi) => {
    try {
      if (!PLUGIN.LocalNotifications) return toast('Errore: modulo notifiche non trovato');
      if (!(await permessoNotifiche())) { mostraStatoNotifiche(); return toast('Permetti le notifiche: tocca il pulsante qui sopra'); }
      await preparaCanale();
      const n = { id: traSecondi ? 99999 : 99998, title: '🔔 Prova riuscita', body: 'Le notifiche di Le mie Scadenze funzionano!', channelId: CANALE };
      if (traSecondi) n.schedule = { at: new Date(Date.now() + traSecondi * 1000), allowWhileIdle: true };
      await PLUGIN.LocalNotifications.schedule({ notifications: [n] });
      toast(traSecondi ? 'Ora chiudi l\'app: tra 5 secondi arriva la notifica' : 'Notifica inviata: guarda in alto');
      diagnosi();
    } catch (e) { toast('Errore notifiche: ' + (e.message || e)); diagnosi('Errore: ' + (e.message || e)); }
  };
  if ($('#prova-subito')) $('#prova-subito').onclick = () => prova(0);
  if ($('#prova-notifica')) $('#prova-notifica').onclick = () => prova(5);
  if ($('#diagnosi')) diagnosi();
  if ($('#cal-tutte')) $('#cal-tutte').onclick = () => aggiungiACalendario(attive(), 'Tutte-le-scadenze');
  $('#esporta').onclick = async () => {
    const copia = JSON.parse(JSON.stringify(dati)); delete copia.impostazioni.pin;
    try { copia.foto = await fotoTutte(); } catch { copia.foto = {}; }
    scaricaFile('backup-scadenze-' + aTesto(new Date()) + '.json', JSON.stringify(copia), 'application/json');
  };
  $('#importa').onclick = () => $('#file-backup').click();
  $('#file-backup').onchange = async e => {
    const f = e.target.files[0]; if (!f) return;
    try {
      const d = JSON.parse(await f.text());
      if (!d.aree || !d.scadenze) throw new Error();
      if (!confirm(`Ripristinare ${d.scadenze.length} scadenze? Quelle attuali verranno sostituite.`)) return;
      const pin = dati.impostazioni.pin;
      const foto = d.foto; delete d.foto;
      if (foto) { await fotoSvuota(); for (const [k, v] of Object.entries(foto)) await fotoScrivi(k, v); }
      dati = aggiorna({ ...d, impostazioni: { ...(d.impostazioni || dati.impostazioni) } });
      if (pin) dati.impostazioni.pin = pin; else delete dati.impostazioni.pin;
      salva();
      toast('Backup ripristinato'); vai('#/');
    } catch { toast('Questo file non è un backup valido'); }
  };
}

// ---------- Blocco con PIN ----------
// Il PIN non viene mai salvato in chiaro: si salva solo la sua "impronta" (hash).
async function impronta(pin) {
  const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('scadenze:' + pin));
  return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
}
let sbloccata = false;
function mostraBlocco() {
  if (!dati.impostazioni.pin) { sbloccata = true; return; }
  sbloccata = false;
  $('#blocco').hidden = false; $('#blocco-pin').value = ''; $('#blocco-msg').textContent = 'Inserisci il PIN';
  setTimeout(() => $('#blocco-pin').focus(), 100);
}
function chiediNome() {
  const imp = dati.impostazioni;
  if (imp.nome || imp.nomeChiesto) return;
  const box = document.createElement('div');
  box.className = 'chiedi-nome';
  box.innerHTML = `<form class="chiedi-nome-box"><label for="nome-nuovo">Inserisci il tuo Nome</label>
    <input id="nome-nuovo" autocomplete="given-name" autocapitalize="words" enterkeyhint="done"><button class="btn" type="submit">OK</button></form>`;
  document.body.appendChild(box);
  box.querySelector('form').onsubmit = e => {
    e.preventDefault();
    const n = box.querySelector('input').value.trim();
    if (!n) return box.querySelector('input').focus();
    imp.nome = n; imp.nomeChiesto = true; salva(); box.remove();
    if (primaVolta) invitaDemo(() => vai('#/faq/inizio')); else mostra();
  };
  setTimeout(() => box.querySelector('input').focus(), 50);
}
// ---------- Demo del primo avvio ----------
// Subito dopo il nome: si guarda la demo o si salta, poi si va avanti.
function invitaDemo(dopo) {
  const box = document.createElement('div');
  box.className = 'chiedi-nome';
  box.innerHTML = `<div class="chiedi-nome-box" role="dialog" aria-modal="true" aria-label="Guarda demo"><h2>Ciao ${esc(mioNome())}!</h2>
    <p>Vuoi vedere come si usa l'app?</p>
    <button type="button" class="guarda-demo" id="guarda-demo"><span class="play" aria-hidden="true">▶</span><span><b>Guarda demo</b><small>Un'auto e un documento</small></span></button>
    <button type="button" class="salta-demo" id="salta-demo">Salta</button></div>`;
  document.body.appendChild(box);
  box.querySelector('#guarda-demo').onclick = () => { box.remove(); mostraDemo(dopo); };
  box.querySelector('#salta-demo').onclick = () => { box.remove(); dopo(); };
}
// Un dito aggiunge un'auto con la sua assicurazione, poi un documento. È tutto finto: non tocca i dati di chi usa l'app.
function mostraDemo(dopo) {
  const fra = g => { const x = new Date(); x.setDate(x.getDate() + g); return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}-${String(x.getDate()).padStart(2, '0')}`; };
  const assicurazione = { id: 'demo1', tipo: 'Assicurazione', data: fra(14) }, carta = { id: 'demo2', tipo: "Carta d'identità", data: fra(75) };
  const affitto = { id: 'demo3', tipo: 'Affitto', data: fra(4) }, bollo = { id: 'demo4', tipo: 'Bollo', data: fra(20) }, tari = { id: 'demo5', tipo: 'Tari', data: fra(26) };
  const emessa = fra(75 - 3652);
  const auto = (classe = '') => svgAuto('#1e6fd9', classe, 'citycar');
  const orbite = future => orbiteProssime(future).replace('id="orbite"', '').replace(/ data-orbita="[^"]*"/g, '');
  const scheda = (tinta, ico, nome, conta, extra = '', sopra = '') => `<div class="area tinta-${tinta}" ${extra}>${sopra}<span class="ico">${ico}</span><span class="nome">${nome}</span><span class="conta">${conta}</span></div>`;
  const altre = (doc = 'vuota', tocca = '') => scheda('blu', '📄', 'DOCUMENTI', doc, tocca) + scheda('petrolio', '💶', 'ALTRI PAGAMENTI', 'vuota') + '<div class="area nuova"><span class="ico">+</span><span class="nome">Nuova scheda</span></div>';
  const testa = (t, home) => `<div class="demo-testa${home ? ' casa' : ''}">${home ? '' : '<i>‹</i>'}<b>${t}</b></div>`;
  const lettere = (t, tempi) => [...t].map((c, i) => `<span data-appare="${tempi[i]}">${esc(c)}</span>`).join('');
  const rosso = (n = 1) => `<div class="riepilogo attenzione"><span class="testo">${SVG_CAMPANELLA} <b>${n}</b> ${n === 1 ? 'scadenza' : 'scadenze'} entro 30 giorni</span><span class="vedi">Vedi ›</span></div>`;
  const nuovo = nome => `<div class="griglia griglia-larga"><div class="area nuova"><span class="ico" data-tocca>+</span><span class="nome">${nome}</span></div></div>`;
  const tipoDoc = (t, tocca = '') => `<div class="demo-tipo" ${tocca}><span class="ico-doc">${iconaDocumento({ tipo: t })}</span><span>${esc(t)}</span></div>`;
  // Documento inventato per la foto: appoggiato storto sul tavolo, poi ritagliato e dritto.
  const tessera = `<rect width="250" height="158" rx="10" fill="#e9f1f4"/><rect width="250" height="30" rx="10" fill="#7fb3c8"/><rect y="20" width="250" height="10" fill="#7fb3c8"/><text x="12" y="20" font-size="13" font-weight="700" fill="#12303c">CARTA D'IDENTITÀ</text><text x="238" y="20" font-size="10" text-anchor="end" fill="#12303c">ESEMPIO</text>
    <rect x="12" y="42" width="66" height="84" rx="5" fill="#c3d5dc"/><circle cx="45" cy="74" r="15" fill="#6d8a96"/><path d="M19 126c2-22 13-31 26-31s24 9 26 31z" fill="#6d8a96"/>
    <g font-size="8" fill="#5b7480"><text x="92" y="50">NUMERO</text><text x="92" y="82">EMISSIONE</text><text x="92" y="114">SCADENZA</text></g><g font-size="14" font-weight="700" fill="#12303c"><text x="92" y="65">CA12345AB</text><text x="92" y="97">${dataBella(emessa)}</text><text x="92" y="129">${dataBella(carta.data)}</text></g><path d="M12 144h226" stroke="#a9c3cd" stroke-width="5" stroke-dasharray="7 3"/>`;
  const FOTO = [320, 400], storta = -9 * Math.PI / 180; // misure della foto e quanto è storto il documento
  const spigoli = [[-125, -79], [125, -79], [125, 79], [-125, 79]].map(([x, y]) => [160 + x * Math.cos(storta) - y * Math.sin(storta), 200 + x * Math.sin(storta) + y * Math.cos(storta)]);
  const giro = 'M' + spigoli.map(p => p.map(n => n.toFixed(1)).join(' ')).join('L') + 'Z';
  const ritaglio = `<div class="ritaglio-foto demo-foto"><svg viewBox="0 0 ${FOTO.join(' ')}" aria-hidden="true"><rect width="320" height="400" fill="#7a553a"/><path d="M0 62h320M0 148h320M0 236h320M0 322h320" stroke="#64432c" stroke-width="3"/><circle cx="286" cy="52" r="42" fill="#efe9df"/><circle cx="286" cy="52" r="31" fill="#4a2c1a"/>
      <g transform="translate(160 200) rotate(-9) translate(-125 -79)"><rect x="5" y="7" width="250" height="158" rx="10" fill="rgba(0,0,0,.35)"/>${tessera}</g></svg>
    <svg viewBox="0 0 ${FOTO.join(' ')}" data-appare="880" aria-hidden="true"><path class="fuori" fill-rule="evenodd" d="M0 0H320V400H0Z${giro}"/><path class="bordo" d="${giro}"/></svg>
    ${spigoli.map(([x, y], i) => `<i class="angolo" data-da="${(i % 3 ? 290 : 30) - x},${(i < 2 ? 30 : 370) - y}" style="left:${x}px;top:${y}px"></i>`).join('')}</div>`;
  // Un avviso: grigio, e acceso dal momento in cui il dito lo tocca.
  const avviso = (g, acceso) => { const r = (classe, attr = '') => `<div class="avviso-scelta ${classe}" ${attr}><span class="pallino-scelta"></span>${testoAvviso(g)}</div>`; return `<div class="demo-avviso" ${acceso ? 'data-tocca' : ''}>${r('')}${acceso ? r('si', `data-appare="${acceso}"`) : ''}</div>`; };
  const voce = (s, nome, icona, tinta, sotto = '', numero = '') => `<li class="voce"><div class="voce-contenuto">${dentroCalendario({ data: s.data, nome, icona, tinta, sotto, numero })}</div></li>`;
  // Ogni scena: quanto dura, quando il dito tocca (gli elementi con data-tocca, in ordine), frase, pagina. Tempi in millisecondi dall'inizio della scena.
  const SCENE = [
    [1500, [1150], 'Tocca <b>Veicoli</b>', `${testa('Le mie Scadenze', true)}${orbite([])}<div class="griglia">${scheda('verde', auto(), 'VEICOLI', 'vuota', 'data-tocca')}${altre()}</div>`],
    [1050, [760], 'Tocca il <b>+</b>', `${testa('VEICOLI')}${nuovo('Nuovo veicolo')}`],
    [2650, [2330], 'Scrivi <b>marca</b> e <b>targa</b>, poi salva', `${testa('Nuovo veicolo')}<div class="demo-auto">${auto()}</div>
      <label>Marca</label><div class="demo-campo"><span data-appare="450" class="nome con-marca">${simboloMarca('Fiat')}<span>Fiat</span></span></div>
      <label>Targa</label><div class="demo-campo">${lettere('AB123CD', [820, 930, 1190, 1280, 1400, 1690, 1780])}</div><div class="btn" data-tocca>💾 Salva veicolo</div>`],
    [1250, [950], 'Tocca <b>Nuova scadenza</b>', `${testa('Fiat · AB123CD')}<div class="banner-auto tinta-verde">${auto()}<div class="dati"><div class="nome con-marca">${simboloMarca('Fiat')}<span>Fiat</span></div><div class="targa-vera"><span>AB123CD</span></div></div></div>
      ${nuovo('Nuova scadenza')}`],
    [3900, [800, 1750, 2420, 3580], 'Scegli <b>tipo</b>, <b>data</b> e <b>avvisi</b>', `${testa('Nuova scadenza')}<label>Tipo</label><div class="tipi-riquadri">${['Revisione', 'Bollo', 'Assicurazione', 'Tagliando'].map(t => `<div class="demo-avviso" ${t === 'Assicurazione' ? 'data-tocca' : ''}>${riquadroTipo(TIPI_VEICOLO, t, false)}${t === 'Assicurazione' ? `<i class="demo-scelto" data-appare="800"></i>` : ''}</div>`).join('')}</div>
      <label>Data di scadenza</label><div class="demo-campo"><span data-appare="1200">📅 ${dataBella(assicurazione.data)}</span></div>
      <label>Avvisami</label><div class="avvisi-scelti">${AVVISI_POSSIBILI.map(g => avviso(g, { 7: 1750, 0: 2420 }[g])).join('')}</div><div class="btn" data-tocca>💾 Salva</div>`],
    [1700, [1320], 'Auto fatta! Ora un <b>documento</b>', `${testa('Le mie Scadenze', true)}${orbite([assicurazione])}${rosso()}<div class="griglia">${scheda('verde', auto(), 'AUTO', '1 scadenza')}${altre('vuota', 'data-tocca')}</div>`],
    [950, [690], 'Tocca il <b>+</b>', `${testa('📄 DOCUMENTI')}${nuovo('Nuovo Documento')}`],
    [1300, [960], 'Scegli <b>che documento è</b>', `${testa('Nuovo Documento')}<h2>Che documento è?</h2>${tipoDoc("Carta d'identità", 'data-tocca')}${tipoDoc('Patente')}${tipoDoc('Passaporto')}${tipoDoc('Tessera sanitaria')}`],
    [1150, [820], 'Tocca <b>Carica foto</b>', `${testa("Carta d'identità")}<div class="demo-modulo"><div class="tasti-foto"><div class="btn" data-tocca>📷 Carica foto</div><div class="btn secondario">📥 Importa</div></div><p class="esito-foto">Fotografa il fronte del documento.</p>
      ${['Num. Documento', 'Data di emissione', 'Data di scadenza'].map(n => `<label>${n}</label><div class="demo-campo"></div>`).join('')}<div class="btn">💾 Salva</div></div>`],
    [2650, [2300], 'L\'app trova i bordi e <b>ritaglia</b>', `<div class="ruota-testa demo-ritaglia"><span class="ruota-annulla">Annulla</span><b>Ritaglia la foto</b><span class="ruota-vuoto"></span></div>${ritaglio}<div class="btn" data-tocca>Usa la foto ritagliata</div><div class="btn secondario">Usa la foto intera</div>`],
    [3700, [3350], 'I dati <b>si compilano da soli</b>', `${testa("Carta d'identità")}<div class="demo-modulo"><div class="tasti-foto"><div class="btn">📷 Carica foto</div><div class="btn secondario">📥 Importa</div></div><div class="demo-esito"><p class="esito-foto legge" data-sparisce="1150">Leggo la foto…</p><p class="esito-foto fatto" data-appare="2050">✓ Dati letti dalla foto: controllali.</p></div>
      <label>Num. Documento</label><div class="demo-campo"><span data-appare="1200">CA12345AB</span></div><label>Data di emissione</label><div class="demo-campo"><span data-appare="1560">📅 ${dataBella(emessa)}</span></div><label>Data di scadenza</label><div class="demo-campo"><span data-appare="1900">📅 ${dataBella(carta.data)}</span></div>
      <div class="demo-mini"><svg viewBox="0 0 250 158" aria-hidden="true">${tessera}</svg><span>Foto del documento</span></div><div class="btn" data-tocca>💾 Salva</div></div>`],
    [6500, [], 'Ecco <b>tutte le tue scadenze</b>', `${testa('Le mie Scadenze', true)}<div class="demo-scorre">${orbite([affitto, assicurazione, bollo, tari])}${rosso(4)}<div class="griglia">${[
      ['giallo', '🏠', 'AFFITTO', affitto], ['verde', auto(), 'AUTO', assicurazione], ['rosso', '🧾', 'BOLLO', bollo], ['arancio', '♻️', 'TARI', tari], ['blu', '📄', 'DOCUMENTI', carta], ['viola', '💪', 'PALESTRA', { data: fra(80) }], ['petrolio', '💶', 'ALTRI PAGAMENTI', { data: fra(95) }],
    ].map(([tinta, ico, nome, x]) => scheda(tinta, ico, nome, '1 scadenza', '', campanella([x]))).join('')}<div class="area nuova"><span class="ico">+</span><span class="nome">Nuova scheda</span></div></div>
      <h2 class="titolo-sezione">Prossime scadenze</h2><ul class="lista calendario">${voce(affitto, 'Affitto', '🏠', 'tinta-giallo', '€ 460')}${voce(assicurazione, 'Assicurazione Fiat', auto(), 'tinta-verde')}${voce(bollo, 'Bollo', '🧾', 'tinta-rosso')}${voce(tari, 'Tari', '♻️', 'tinta-arancio')}${voce(carta, "Carta d'identità", iconaDocumento({ tipo: "Carta d'identità" }), 'tinta-blu', '', '<div class="sotto">N. CA12345AB</div>')}</ul></div>`],
  ];
  const LENTEZZA = 1.14; // più è alto, più la demo è lenta (i tempi qui sopra restano uguali)
  const inizi = []; const DURATA = SCENE.reduce((somma, s) => { inizi.push(somma); return somma + s[0]; }, 0);
  if (!dati.impostazioni.demoVista) { dati.impostazioni.demoVista = true; salva(); } // in home "Guarda demo" diventa "Rivedi demo"
  const box = document.createElement('div');
  box.className = 'demo'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', 'Demo');
  box.innerHTML = `<button type="button" class="demo-chiudi" aria-label="Chiudi la demo">✕</button>
    <div class="demo-frasi">${SCENE.map(s => `<p>${s[2]}</p>`).join('')}</div>
    <div class="demo-posto"><div class="demo-telefono">${SCENE.map(s => `<div class="demo-scena">${s[3]}</div>`).join('')}<i class="demo-dito"><b></b><svg viewBox="0 0 34 38" width="36" height="40" aria-hidden="true"><path d="M10 5.5a3.6 3.6 0 0 1 7.2 0V16l9.6 1.9c2.700.55 4.500 2.9 4.200 5.600l-1 8.300c-.3 2.500-2.400 4.200-4.900 4.200H15.500c-1.700 0-3.300-.8-4.300-2.200L3.900 23.700c-.9-1.300-.7-3 .5-4s2.900-.9 4 .2L10 21.500z" fill="#fff" stroke="#10201a" stroke-width="2" stroke-linejoin="round"/><path d="M17.2 16v5M21.5 17v4.5M25.8 18v4" stroke="#10201a" stroke-width="1.6" stroke-linecap="round"/></svg></i></div></div>
    <div class="demo-comandi"><button type="button" class="demo-pausa" aria-label="Metti in pausa"><svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path class="ferma" d="M6 4.5h4v15H6zM14 4.5h4v15h-4z"/><path class="parti" d="M7 4.2v15.6a.8.8 0 0 0 1.2.7l12.2-7.8a.8.8 0 0 0 0-1.4L8.2 3.5A.8.8 0 0 0 7 4.2z"/></svg></button>
      <div class="demo-linea" role="slider" tabindex="0" aria-label="Avanti e indietro nella demo" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><div class="demo-barra"><i></i></div><b class="demo-pomello"><i></i></b></div></div>
    <div class="demo-fine"><button type="button" class="btn secondario" id="demo-rivedi">↻ Rivedi</button><button type="button" class="btn" id="demo-casa">Vai alla home</button></div>`;
  document.body.appendChild(box);
  const tel = box.querySelector('.demo-telefono'), posto = box.querySelector('.demo-posto');
  const scala = Math.min(1, posto.clientHeight / tel.offsetHeight, posto.clientWidth / tel.offsetWidth);
  tel.style.transform = `translate(-50%, -50%) scale(${scala})`;
  const animazioni = [];
  // passi: [millisecondi, stile]. Prima del primo e dopo l'ultimo lo stile resta quello.
  const anima = (el, passi, easing = 'linear') => {
    if (passi[0][0] > 0) passi.unshift([0, passi[0][1]]);
    if (passi[passi.length - 1][0] < DURATA) passi.push([DURATA, passi[passi.length - 1][1]]);
    const a = el.animate(passi.map(([t, stile]) => ({ ...stile, offset: t / DURATA, easing })), { duration: DURATA * LENTEZZA, fill: 'both' });
    animazioni.push(a); return a;
  };
  const scene = [...box.querySelectorAll('.demo-scena')], frasi = [...box.querySelectorAll('.demo-frasi p')];
  const base = tel.getBoundingClientRect(), dito = [], onda = [[0, { opacity: 0, transform: 'scale(.3)' }]]; // onda: il cerchio verde a ogni tocco
  // Il dito si muove come uno vero: resta fermo, parte piano, accelera, rallenta vicino al tasto, con un percorso un po' curvo e mai preciso al centro.
  let qui = [265, 590], numero = 0;
  const punto = ([x, y], premuto = 1, opacity = 1) => ({ transform: `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) scale(${premuto})`, opacity });
  dito.push([0, punto(qui, 1, 0)], [180, punto(qui, 1, 0)]);
  const muoviDito = (verso, tocco, daQuando) => {
    const dx = verso[0] - qui[0], dy = verso[1] - qui[1], lontano = Math.hypot(dx, dy), arrivo = tocco - 110;
    const parte = Math.max(daQuando, dito[dito.length - 1][0] + 20, arrivo - Math.min(640, 230 + lontano * .95)), curva = (numero++ % 2 ? -1 : 1) * .09;
    for (let k = 0; k <= 12; k++) {
      const u = k / 12, s = u * u * u * (10 - 15 * u + 6 * u * u), arco = Math.sin(Math.PI * s) * curva;
      dito.push([parte + (arrivo - parte) * u, punto([qui[0] + dx * s - dy * arco, qui[1] + dy * s + dx * arco])]);
    }
    dito.push([tocco, punto(verso, .82)], [tocco + 70, punto(verso, .82)], [tocco + 190, punto(verso)]);
    qui = verso;
  };
  const posti = scene.map(s => [...s.querySelectorAll('[data-tocca]')].map(b => b.getBoundingClientRect())); // prima che le scene comincino a spostarsi
  SCENE.forEach(([, tocchi], i) => {
    const da = inizi[i], a = i + 1 < SCENE.length ? inizi[i + 1] : DURATA + 1;
    [[scene[i], 'translateX(40px)'], [frasi[i], 'translateY(8px)']].forEach(([el, parte]) => {
      const passi = i ? [[da, { opacity: 0, transform: parte }], [da + 220, { opacity: 1, transform: 'none' }]] : [[0, { opacity: 1, transform: 'none' }]];
      if (a <= DURATA) passi.push([a, { opacity: 1, transform: 'none' }], [a + 120, { opacity: 0, transform: 'none' }]);
      anima(el, passi, 'ease-out');
    });
    const toccati = scene[i].querySelectorAll('[data-tocca]');
    tocchi.forEach((quando, k) => {
      const tocco = da + quando, b = toccati[k], r = posti[i][k];
      // un po' a destra e in basso rispetto al centro, ogni volta in modo diverso
      const storto = [[14, 9], [3, 4], [38, 5], [-26, 6], [24, 5], [30, 4], [22, 3], [-12, 12], [4, 2], [46, 4], [30, 5], [-18, 3]][numero % 12];
      muoviDito([(r.left + r.width / 2 - base.left) / scala - tel.clientLeft + storto[0], (r.top + r.height / 2 - base.top) / scala - tel.clientTop + storto[1]], tocco, da + 130);
      onda.push([tocco, { opacity: 0, transform: 'scale(.3)' }], [tocco + 20, { opacity: 1, transform: 'scale(.5)' }], [tocco + 430, { opacity: 0, transform: 'scale(1.7)' }], [tocco + 431, { opacity: 0, transform: 'scale(.3)' }]);
      anima(b, [[tocco - 60, { filter: 'brightness(1)', scale: '1' }], [tocco, { filter: 'brightness(1.12)', scale: '.96' }], [tocco + 200, { filter: 'brightness(1)', scale: '1' }]]);
    });
    scene[i].querySelectorAll('[data-sparisce]').forEach(el => { const t = da + +el.dataset.sparisce; anima(el, [[t, { opacity: 1 }], [t + 60, { opacity: 0 }]]); });
    scene[i].querySelectorAll('[data-da]').forEach(el => { const [x, y] = el.dataset.da.split(','); anima(el, [[da + 480, { translate: `${x}px ${y}px` }], [da + 880, { translate: '0px 0px' }]], 'ease-in-out'); });
    scene[i].querySelectorAll('[data-appare]').forEach(el => { const t = da + +el.dataset.appare; anima(el, [[t, { opacity: 0 }], [t + 60, { opacity: 1 }]]); });
  });
  // Alla fine il dito scorre la home da cima a fondo, in tre volte: prima i pianeti, poi le schede, poi l'elenco.
  const scorre = box.querySelector('.demo-scorre'), finale = inizi[inizi.length - 1], scorsa = [[finale, { transform: 'none' }]];
  const tutto = Math.max(0, (scorre.getBoundingClientRect().bottom - base.bottom) / scala + 30);
  let fatto = 0;
  [[2100, tutto * .36], [3200, tutto * .34], [4250, tutto * .3]].forEach(([quando, quanto], giroN) => {
    const via = finale + quando, x = 250 - giroN * 14, y = 570 - giroN * 22;
    muoviDito([x, y], via, via - 620); dito.splice(-2);
    scorsa.push([via + 40, { transform: `translateY(${(-fatto).toFixed(1)}px)` }]);
    for (let k = 1; k <= 14; k++) {
      const u = k / 14, s = 1 - (1 - u) ** 3; // parte veloce e rallenta da sola, come su un telefono vero
      scorsa.push([via + 40 + 900 * u, { transform: `translateY(${(-fatto - quanto * s).toFixed(1)}px)` }]);
      if (900 * u <= 330) dito.push([via + 40 + 900 * u, punto([x + 10 * u, y - quanto * s], .9)]);
    }
    qui = [x + 4, y - quanto * .74]; dito.push([via + 480, punto(qui)]); fatto += quanto;
  });
  anima(scorre, scorsa);
  const ultimo = dito[dito.length - 1]; dito.push([ultimo[0] + 300, { ...ultimo[1], opacity: 0 }]);
  anima(box.querySelector('.demo-dito'), dito); anima(box.querySelector('.demo-dito b'), onda);
  const barra = anima(box.querySelector('.demo-barra i'), [[0, { transform: 'scaleX(0)' }], [DURATA, { transform: 'scaleX(1)' }]]);
  anima(box.querySelector('.demo-pomello'), [[0, { transform: 'translateX(0)' }], [DURATA, { transform: 'translateX(100%)' }]]);
  barra.onfinish = () => box.classList.add('finita');
  // Pausa (dal tasto o toccando il telefono) e linea da trascinare per andare avanti o indietro.
  const FINE = DURATA * LENTEZZA, linea = box.querySelector('.demo-linea'), tasto = box.querySelector('.demo-pausa');
  const ferma = si => {
    box.classList.toggle('in-pausa', si); tasto.setAttribute('aria-label', si ? 'Riprendi' : 'Metti in pausa');
    animazioni.forEach(a => si ? a.pause() : a.play());
  };
  const vaiA = ms => { // mai proprio alla fine: da lì "play" ripartirebbe da capo
    const t = Math.max(0, Math.min(FINE - 1, ms)); box.classList.remove('finita');
    animazioni.forEach(a => { a.currentTime = t; }); linea.setAttribute('aria-valuenow', Math.round(t / FINE * 100));
  };
  const ricomincia = () => { vaiA(0); ferma(false); };
  const premiPausa = () => box.classList.contains('finita') ? ricomincia() : ferma(!box.classList.contains('in-pausa'));
  tasto.onclick = premiPausa; posto.onclick = premiPausa;
  let trascina = null; // mentre il dito è sulla linea: se la demo era già in pausa
  const segui = e => { const r = linea.getBoundingClientRect(); vaiA((e.clientX - r.left) / r.width * FINE); };
  linea.onpointerdown = e => { e.preventDefault(); linea.setPointerCapture(e.pointerId); trascina = { pausa: box.classList.contains('in-pausa') }; animazioni.forEach(a => a.pause()); segui(e); };
  linea.onpointermove = e => { if (trascina) segui(e); };
  linea.onpointerup = linea.onpointercancel = () => { if (!trascina) return; const { pausa } = trascina; trascina = null; ferma(pausa); };
  linea.onkeydown = e => { const passo = { ArrowRight: 3000, ArrowLeft: -3000 }[e.key]; if (passo) { e.preventDefault(); vaiA(barra.currentTime + passo); ferma(box.classList.contains('in-pausa')); } };
  const togli = () => { animazioni.forEach(a => a.cancel()); box.remove(); };
  const chiudi = () => { togli(); if (dopo) dopo(); else mostra(); };
  box.querySelector('.demo-chiudi').onclick = chiudi;
  box.querySelector('#demo-casa').onclick = () => { togli(); if (/^#?\/?$/.test(location.hash)) mostra(); else vai('#/'); }; // dall'inizio o dalla guida: sempre in home
  box.querySelector('#demo-rivedi').onclick = ricomincia;
}
// ---------- Novità e nuove versioni ----------
const CHIAVE_VISTA = 'scadenze-versione-vista'; // ultima versione di cui si sono lette le novità
const CHIAVE_RIMANDA = 'scadenze-aggiorna-dopo'; // Android: chiuso l'avviso, quando riproporre l'avviso
function piuNuova(a, b) {
  const x = String(a).split('.').map(Number), y = String(b).split('.').map(Number);
  for (let i = 0; i < Math.max(x.length, y.length); i++) if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) > (y[i] || 0);
  return false;
}
// Non si apre sopra al PIN, a un modulo che si sta compilando o a un altro riquadro.
const schermoLibero = () => sbloccata && !document.hidden && !document.querySelector('form, .ruota-sfondo, .novita') && $('#visore').hidden;
// Si chiude con la X in alto a destra; il pulsante c'è solo se serve (Android).
function mostraNovita({ titolo, sotto, novita, nota = '', pulsante = '', premuto, chiuso }) {
  const box = document.createElement('div');
  box.className = 'novita';
  box.innerHTML = `<div class="novita-box" role="dialog" aria-modal="true" aria-labelledby="novita-titolo">
    <button type="button" class="btn-icona" id="novita-chiudi" aria-label="Chiudi"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
    <h2 id="novita-titolo">${esc(titolo)}</h2><p class="nota">${esc(sotto)}</p>
    <ul>${novita.flatMap(n => n.cose).map(c => `<li>${esc(c)}</li>`).join('')}</ul>
    ${pulsante ? `<p class="nota">${esc(nota)}</p><button type="button" class="btn" id="novita-pulsante">${esc(pulsante)}</button>` : ''}</div>`;
  document.body.appendChild(box);
  box.querySelector('#novita-chiudi').onclick = () => { box.remove(); chiuso(); };
  if (pulsante) box.querySelector('#novita-pulsante').onclick = () => { box.remove(); premuto(); };
}
// Dopo un aggiornamento: racconta cosa è cambiato, una volta sola.
function novitaDopoAggiornamento() {
  const segna = () => localStorage.setItem(CHIAVE_VISTA, VERSIONE);
  const vista = localStorage.getItem(CHIAVE_VISTA);
  if (!vista && primaVolta) return segna();
  if (vista && !piuNuova(VERSIONE, vista)) return;
  const novita = NOVITA.filter(n => vista ? piuNuova(n.versione, vista) : n.versione === VERSIONE);
  if (!novita.length) return segna();
  if (!schermoLibero()) return;
  mostraNovita({ titolo: '🎉 App aggiornata', sotto: 'Novità della versione ' + VERSIONE, novita, chiuso: segna });
}
// App Android: chiede al sito se c'è un APK più nuovo e se lo ricorda. In home resta una fascia finché non si aggiorna davvero;
// il riquadro si apre da solo, e se lo si chiude torna dopo un giorno o subito quando esce un'altra versione.
const CHIAVE_DISPONIBILE = 'scadenze-disponibile';
function aggiornamentoPronto() {
  if (!NATIVO) return null;
  try { const d = JSON.parse(localStorage.getItem(CHIAVE_DISPONIBILE)); return d && piuNuova(d.versione, VERSIONE) ? d : null; } catch { return null; }
}
function mostraAggiornamento() {
  const d = aggiornamentoPronto();
  if (!d || document.querySelector('.novita')) return;
  const rimanda = () => localStorage.setItem(CHIAVE_RIMANDA, d.versione + '|' + (Date.now() + 86400000));
  mostraNovita({ titolo: '🎉 Nuova versione disponibile', sotto: `Versione ${d.versione} (tu hai la ${VERSIONE})`,
    novita: (d.novita || []).filter(n => piuNuova(n.versione, VERSIONE)),
    nota: 'Apri il file scaricato e conferma. Non disinstallare l\'app: così le tue scadenze restano.',
    pulsante: 'Aggiorna',
    // Le novità si sono già lette qui: dopo l'installazione non si ripetono.
    premuto: () => { rimanda(); localStorage.setItem(CHIAVE_VISTA, d.versione); location.href = SITO + 'LeMieScadenze.apk'; },
    chiuso: rimanda });
}
function fasciaAggiorna() {
  const posto = $('#fascia-aggiorna'), d = aggiornamentoPronto();
  if (!posto) return;
  posto.innerHTML = d ? `<button type="button" class="fascia-aggiorna"><span><b>Nuova versione ${esc(d.versione)}</b><small>Tu hai la ${VERSIONE}</small></span><span class="fa-tasto">Aggiorna</span></button>` : '';
  if (d) posto.firstElementChild.onclick = mostraAggiornamento;
}
// Torna false se non è riuscita a chiedere al sito (di solito manca internet).
async function chiediVersione() {
  try {
    const r = await fetch(SITO + 'versione.json', { cache: 'no-store' }); if (!r.ok) return false;
    const { versione, novita } = await r.json(); if (!versione) return false;
    localStorage.setItem(CHIAVE_DISPONIBILE, JSON.stringify({ versione, novita }));
    fasciaAggiorna();
    return true;
  } catch { return false; }
}
async function cercaNuovoApk() {
  if (!NATIVO || document.hidden) return;
  await chiediVersione();
  const d = aggiornamentoPronto(); if (!d || !schermoLibero()) return;
  const [quale, quando] = (localStorage.getItem(CHIAVE_RIMANDA) || '').split('|');
  if (quale === d.versione && Date.now() < Number(quando)) return;
  mostraAggiornamento();
}
function controllaNovita() { novitaDopoAggiornamento(); cercaNuovoApk(); }

async function provaSblocco() {
  if (await impronta($('#blocco-pin').value) === dati.impostazioni.pin) {
    sbloccata = true; $('#blocco').hidden = true; mostra(); setTimeout(chiediNome, 400); setTimeout(controllaNovita, 700);
  } else { $('#blocco-msg').textContent = 'PIN sbagliato, riprova'; $('#blocco-pin').value = ''; }
}
$('#blocco-ok').onclick = provaSblocco;
$('#blocco-pin').onkeydown = e => { if (e.key === 'Enter') provaSblocco(); };
$('#blocco-dimenticato').onclick = () => {
  if (!confirm('Senza PIN l\'unico modo è cancellare tutte le scadenze da questo telefono (potrai ripristinarle da un backup). Cancellare tutto?')) return;
  localStorage.removeItem(CHIAVE); dati = caricaDati(); salva();
  sbloccata = true; $('#blocco').hidden = true; vai('#/'); mostra();
};
// Si richiude se l'app resta in sottofondo più di 1 minuto.
let nascostaDa = 0;
document.addEventListener('visibilitychange', () => {
  if (document.hidden) nascostaDa = Date.now();
  else if (dati.impostazioni.pin && Date.now() - nascostaDa > 60000) mostraBlocco();
});

// ---------- Navigazione ----------
let provenienza, altezzaHome = 0; // da quale elenco è stata aperta la scadenza, e a che punto era la home
function mostra() {
  if (!sbloccata) return;
  const [, pagina, id, terzo] = (location.hash || '#/').split('/');
  const inHome = document.body.classList.contains('in-home');
  if (pagina === 'modifica' && inHome) altezzaHome = window.scrollY;
  const torna = !pagina && provenienza === '#/' && !inHome ? altezzaHome : 0;
  // Chi apre una scadenza dalla home o da "Scadenze in arrivo" torna lì con la freccia, non nella sua scheda (voluto da Ale).
  if (pagina !== 'modifica') { provenienza = { 'in-arrivo': '#/in-arrivo', '': '#/' }[pagina || '']; if (pagina) altezzaHome = 0; }
  if (pagina === 'area') schermataArea(id);
  else if (pagina === 'nuova') schermataModulo(id, null, terzo);
  else if (pagina === 'auto') schermataAuto(id);
  else if (pagina === 'nuova-auto') schermataModuloAuto(null, id);
  else if (pagina === 'modifica-auto') schermataModuloAuto(id);
  else if (pagina === 'tagliando') schermataTagliando(id, terzo);
  else if (pagina === 'modifica') schermataModulo(null, id);
  else if (pagina === 'nuova-area') id ? schermataModuloScheda(null, id) : schermataNuovaScheda();
  else if (pagina === 'modifica-scheda') schermataModuloScheda(id);
  else if (pagina === 'impostazioni') schermataImpostazioni();
  else if (pagina === 'faq') schermataFaq(id);
  else if (pagina === 'contatti') schermataContatti();
  else if (pagina === 'in-arrivo') schermataInArrivo();
  else if (pagina === 'scadute') schermataScadute(id);
  else schermataHome();
  window.scrollTo(0, torna);
}
$('#btn-impostazioni').onclick = () => vai('#/impostazioni');
window.addEventListener('hashchange', mostra);
mostraBlocco();
mostra();
if (sbloccata) setTimeout(chiediNome, 600);
setTimeout(controllaNovita, 900);
document.addEventListener('visibilitychange', () => setTimeout(controllaNovita, 900));
if (NATIVO) preparaCanale();

if (!NATIVO && 'serviceWorker' in navigator) navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).catch(() => {});
// Versione web: all'apertura, e quando si torna nell'app, guarda se ne è uscita una nuova e in quel caso si ricarica.
async function cercaAggiornamento() {
  if (NATIVO || document.hidden) return;
  try {
    const r = await fetch('app.js', { cache: 'no-cache' }); if (!r.ok) return;
    const nuova = ((await r.text()).match(/^const VERSIONE = '([^']+)'/m) || [])[1];
    // Mai due volte per la stessa versione, e mai mentre si sta scrivendo qualcosa.
    if (!nuova || nuova === VERSIONE || sessionStorage.getItem('aggiornata-a') === nuova) return;
    if (document.querySelector('form, .ruota-sfondo') || location.hash === '#/impostazioni') return;
    sessionStorage.setItem('aggiornata-a', nuova);
    location.reload();
  } catch { /* senza internet si usa la copia salvata */ }
}
document.addEventListener('visibilitychange', cercaAggiornamento);
cercaAggiornamento();
if (NATIVO) {
  programmaNotifiche();
  // Tasto "indietro" di Android: torna alla schermata precedente invece di chiudere l'app.
  if (PLUGIN.App) PLUGIN.App.addListener('backButton', () => {
    if (!$('#blocco').hidden) return PLUGIN.App.exitApp();
    if ($('#novita-chiudi')) return $('#novita-chiudi').click();
    if ((location.hash || '#/') === '#/') PLUGIN.App.exitApp(); else history.back();
  });
}
if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
