(() => {
  'use strict';

  const categories = [
    { id:'standard', label:'Standard — collegamento diretto', description:'Collegamento diretto alla pagina recensioni Google. Nessun logo e nessuna pagina personalizzata richiesta.', customPage:false },
    { id:'abbigliamento', label:'Abbigliamento', background:'Sfondoabbigliamento.png', description:'Sfondo fotografico boutique premium + layout moda dedicato + pulsante recensioni + 5 stelle + Powered by Tapreputa.' },
    { id:'autolavaggio', label:'Autolavaggio', background:'Sfondoautolavaggio.png', description:'Sfondo autolavaggio moderno + logo integrato nell’insegna superiore + pulsante recensioni + 5 stelle + Powered by Tapreputa.' },
    { id:'beb', label:'B&B Isola', background:'Sfondohotel.png', title:'Ti è piaciuto il tuo soggiorno da noi?', accent:'#c8a47e', accent2:'#8f6e50', theme:'#3a3028', approvedAt:'2026-09-18', description:'Sfondo B&B premium con camera accogliente, colazione e atmosfera mediterranea + layout dedicato con spazio per logo, titolo, didascalia, pulsante recensioni e 5 stelle + Powered by Tapreputa.' },
    { id:'bar', label:'Bar / Caffetterie', background:'Sfondobar.png', description:'Sfondo bar fisso + layout dedicato + pulsante recensioni + 5 stelle + Powered by Tapreputa.' },
    { id:'barextra', label:'Bar extra', background:'Sfondobarextra.webp', title:'Le nostre specialità ti hanno conquistato?', accent:'#ead9bd', accent2:'#c9ae84', theme:'#18221f', description:'Bar multiservizio: caffè, pasticceria, gelato, rosticceria siciliana, aperitivi e cocktail + layout dedicato + 5 stelle + Powered by Tapreputa.' },
    { id:'barbershop', label:'Barber Shop', background:'Sfondobarbershop.jpg', description:'Sfondo barber moderno + stile deciso + pulsante premium + 5 stelle + Powered by Tapreputa.' },
    { id:'cartolibreria', label:'Cartolibreria', background:'Sfondocartolibreria.png', description:'Sfondo cartolibreria caldo + layout dedicato + pulsante recensioni + 5 stelle + Powered by Tapreputa.' },
    { id:'centroestetico', label:'Centri estetici', background:'Sfondocentroestetico.jpg', description:'Sfondo wellness luminoso + stile raffinato + pulsante premium + 5 stelle + Powered by Tapreputa.' },
    { id:'detersivi', label:'Detersivi e casalinghi', background:'Sfondodetersivi.jpg', description:'Sfondo pulito e luminoso + layout dedicato + pulsante recensioni + 5 stelle + Powered by Tapreputa.' },
    { id:'enoteca', label:'Enoteca', background:'Sfondoenoteca.png', title:'La nostra selezione di vini ti ha conquistato?', accent:'#9b4a3c', accent2:'#623126', theme:'#2a1b17', approvedAt:'2026-09-18', description:'Sfondo enoteca rustico-premium con archi in pietra, bottiglie, botti e luce calda + layout dedicato che preserva la profondità centrale della scena + pulsante recensioni + 5 stelle + Powered by Tapreputa.' },
    { id:'farmacia', label:'Farmacie', background:'Sfondofarmacia.jpg', description:'Sfondo farmacia luminoso + stile professionale + pulsante recensioni + 5 stelle + Powered by Tapreputa.' },
    { id:'fioraio', label:'Fioraio', background:'Sfondofioraio.png', title:'I nostri fiori hanno reso speciale il tuo momento?', accent:'#cf7f8f', accent2:'#8e5f67', theme:'#314035', approvedAt:'2026-09-19', description:'Sfondo fioraio premium con composizioni floreali, legno rustico e luce naturale + layout dedicato con palette verde salvia/rosa cipria e massima visibilità dei fiori + pulsante recensioni + 5 stelle + Powered by Tapreputa.' },
    { id:'fitness', label:'Palestre / Fitness', background:'Sfondofitness.jpg', description:'Sfondo palestra moderno + stile energico + pulsante recensioni + 5 stelle + Powered by Tapreputa.' },
    { id:'fotografo', label:'Fotografo', background:'Sfondofotografo.png', title:'Ti è piaciuto il nostro lavoro?', accent:'#c59a6d', accent2:'#8c6848', theme:'#2d2926', approvedAt:'2026-09-17', description:'Sfondo studio fotografico premium + layout dedicato con spazio per logo, titolo, didascalia, pulsante recensioni e 5 stelle + Powered by Tapreputa.' },
    { id:'carrellielevatori', label:'Carrelli elevatori', background:'Sfondocarrellielevatori.webp', title:'La tua opinione ci fa crescere', accent:'#f7b65c', accent2:'#e97825', theme:'#313941', approvedAt:'2026-11-09', description:'Showroom fotografico di carrelli elevatori con spazio per logo, didascalia, stelle e pulsante recensioni.' },
    { id:'autodemolizioni', label:'Autodemolizioni', background:'https://upload.wikimedia.org/wikipedia/commons/1/17/Car_breaking_plant_in_Limassol_Cyprus.jpg', title:'La tua esperienza dà nuova vita', accent:'#f4b65b', accent2:'#d97232', theme:'#24313b', description:'Centro di autodemolizione e recupero ricambi, con area centrale libera per logo, didascalia, stelle e recensioni.' },
    { id:'dentista', label:'Dentista', background:'Sfondodentista.svg', title:'Il tuo sorriso conta per noi', accent:'#aaf3f3', accent2:'#48c8df', theme:'#073f52', description:'Studio dentistico moderno e luminoso con poltrona azzurra e area centrale libera per personalizzazione.' },
    { id:'laboratorioanalisi', label:'Laboratorio analisi cliniche', background:'Sfondolaboratorioanalisi.svg', title:'La tua esperienza conta per noi', accent:'#b8fcf0', accent2:'#5fd7d5', theme:'#083d4c', approvedAt:'2026-10-14', description:'Laboratorio diagnostico moderno, grafica clinica teal con area centrale libera; logo, didascalia, stelle e pulsante personalizzabili.' },
    { id:'fumetti', label:'Fumetti/Giochi', background:'Sfondofumetti.webp', title:'La tua prossima avventura inizia qui!', approvedAt:'2026-10-09', description:'Galassia dei giochi: sfondo fotografico con fumetti, miniature e giochi da tavolo + logo, didascalia, pulsante recensioni e 5 stelle modificabili.' },
    { id:'gelateria', label:'Gelaterie', background:'Sfondogelateria.jpg', description:'Sfondo gelateria luminoso + stile fresco + pulsante premium + 5 stelle + Powered by Tapreputa.' },
    { id:'hotel', label:'Hotel Isola', background:'Sfondohotel.png', title:'Il tuo soggiorno è stato all’altezza delle aspettative?', accent:'#d5a36a', accent2:'#a46c37', theme:'#3b2a1f', approvedAt:'2026-09-18', description:'Sfondo Hotel premium ispirato a Isola delle Femmine con tramonto e isolotto protagonista + layout dedicato con priorità alla visibilità dell’isolotto, logo, titolo, didascalia, pulsante recensioni e 5 stelle + Powered by Tapreputa.' },
    { id:'gioielleria', label:'Gioielleria', background:'Sfondogioielleria.png', title:'La qualità e la cura dei nostri gioielli ti hanno conquistato?', accent:'#b9975b', accent2:'#7d6238', theme:'#8a744a', description:'Sfondo gioielleria premium + layout elegante dedicato + pulsante recensioni + 5 stelle + Powered by Tapreputa.' },
    { id:'lavanderia', label:'Lavanderia', background:'Sfondolavanderia.png', title:'Il nostro servizio di lavanderia ti ha soddisfatto?', accent:'#8cb8d8', accent2:'#5e87a5', theme:'#dfeaf2', approvedAt:'2026-09-19', description:'Sfondo lavanderia moderna, luminosa e minimalista + layout dedicato con palette azzurro ghiaccio/bianco e massima visibilità dell’ambiente + pulsante recensioni + 5 stelle + Powered by Tapreputa.' },
    { id:'macelleria', label:'Macelleria', background:'Sfondomacelleria.png', title:'Freschezza e qualità della nostra carne ti hanno soddisfatto?', accent:'#8f2f2f', accent2:'#5f1717', theme:'#4a241f', description:'Sfondo macelleria premium + layout dedicato + pulsante recensioni + 5 stelle + Powered by Tapreputa.' },
    { id:'petfood', label:'Negozio di animali / Pet Food', background:'Sfondopetfood.png', title:'Hai trovato tutto per il tuo amico animale?', accent:'#c9a47c', accent2:'#8f6a47', theme:'#2e2a25', approvedAt:'2026-09-18', description:'Sfondo pet shop premium con mangimi, acquari, tartarughine e uccellini + layout dedicato con spazio per logo, titolo, didascalia, pulsante recensioni e 5 stelle + Powered by Tapreputa.' },
    { id:'ottica', label:'Ottica / vendita occhiali', background:'Sfondoottica.png', description:'Sfondo ottica moderno + layout elegante + pulsante recensioni + 5 stelle + Powered by Tapreputa.' },
    { id:'panificio', label:'Panificio / Biscottificio', background:'Sfondopanificio.webp', description:'Sfondo artigianale caldo + layout dedicato + pulsante recensioni + 5 stelle + Powered by Tapreputa.' },
    { id:'panineria_hamburgeria', label:'Panineria/Hamburgeria', background:'Sfondopanineria.png', title:'Panini e hamburger preparati con gusto: ti abbiamo conquistato?', accent:'#d9852f', accent2:'#9f4d18', theme:'#5b321d', description:'Sfondo panineria/hamburgeria premium + layout dedicato + pulsante recensioni + 5 stelle + Powered by Tapreputa.' },
    { id:'parrucchiere', label:'Parrucchieri', background:'Sfondoparrucchiere.jpg', description:'Sfondo salone moderno + stile elegante + pulsante premium + 5 stelle + Powered by Tapreputa.' },
    { id:'pasticceria', label:'Pasticcerie', background:'Sfondopasticceria.jpg', description:'Sfondo elegante e goloso + stile caldo + pulsante recensioni + 5 stelle + Powered by Tapreputa.' },
    { id:'pizzeria', label:'Pizzerie', background:'Sfondopizzeria.jpg', description:'Sfondo pizzeria con forno a legna + stile caldo + pulsante premium + 5 stelle + Powered by Tapreputa.' },
    { id:'polli_spiedo', label:'Polli allo spiedo', background:'SfondopollialloSpiedo.png', title:'Il nostro pollo allo spiedo ti ha conquistato?', accent:'#d8862f', accent2:'#9a4d19', theme:'#5a321f', description:'Sfondo polli allo spiedo + layout caldo dedicato + pulsante recensioni + 5 stelle + Powered by Tapreputa.' },
    { id:'pub', label:'Pub / Cocktail bar', background:'Sfondopub.jpg', description:'Sfondo serale premium + stile blu/ambra + pulsante recensioni + 5 stelle + Powered by Tapreputa.' },
    { id:'ristorante', label:'Ristoranti', background:'Sfondoristorante.png', description:'Sfondo ristorante fisso + layout elegante premium + 5 stelle + Powered by Tapreputa.' },
    { id:'ristorantemare', label:'Ristoranti Mare', background:'Sfondoristorantemare.png', description:'Sfondo ristorante mare fisso + stile mediterraneo + pulsante premium + 5 stelle + Powered by Tapreputa.' },
    { id:'stabilimento', label:'Stabilimenti balneari', background:'Sfondostabilimento.jpg', description:'Sfondo mare al tramonto + stile tropicale + pulsante premium + 5 stelle + Powered by Tapreputa.' },
    { id:'studiotatuaggi', label:'Studio tatuaggi', background:'Sfondostudiotatuaggi.png', title:'Sei soddisfatto del tuo nuovo tatuaggio?', accent:'#c98b52', accent2:'#7b4a2b', theme:'#241b16', approvedAt:'2026-09-18', description:'Sfondo studio tatuaggi premium con parete antracite, postazione professionale e luci ambrate + layout dedicato che preserva gli elementi caratteristici dello studio + pulsante recensioni + 5 stelle + Powered by Tapreputa.' },
    { id:'strumentimusicali', label:'Strumenti musicali', background:'Sfondostrumentimusicali.png', description:'Sfondo negozio di strumenti musicali + stile caldo e deciso + pulsante recensioni + 5 stelle + Powered by Tapreputa.' },
    { id:'svapostore', label:'Svapo Store', background:'Sfondosvapostore.png', description:'Sfondo fotografico premium teal/viola + layout moderno dedicato + pulsante recensioni + 5 stelle + Powered by Tapreputa.' },
    { id:'toelettaturacani', label:'Toelettatura cani', background:'Sfondotoelettaturacani.png', title:'Il tuo cane si è trovato bene da noi?', accent:'#c9a47c', accent2:'#8f6a47', theme:'#3a3028', approvedAt:'2026-09-18', description:'Sfondo toelettatura cani premium + layout dedicato con spazio per logo, titolo, didascalia, pulsante recensioni e 5 stelle + Powered by Tapreputa.' },
    { id:'veterinario', label:'Veterinario', background:'Sfondoveterinario.png', title:'Il tuo amico a 4 zampe è stato bene con noi?', accent:'#3f8f73', accent2:'#23644f', theme:'#315e52', description:'Sfondo studio veterinario premium + layout dedicato + pulsante recensioni + 5 stelle + Powered by Tapreputa.' },
    { id:'yogurteria', label:'Yogurterie', background:'Sfondoyogurteria.jpg', description:'Sfondo luminoso turchese + layout fresco dedicato + pulsante recensioni + 5 stelle + Powered by Tapreputa.' }
  ];

  const aliases = Object.freeze({
    hamburgeria: 'panineria_hamburgeria'
  });

  const CLOSED_IDS = Object.freeze(categories.filter(item => item.id !== 'standard').map(item => item.id));
  const closedSet = new Set(CLOSED_IDS);
  const byId = Object.freeze(Object.fromEntries(categories.map(item => [item.id, Object.freeze({version:'1.0', closed:closedSet.has(item.id), approvedAt:'2026-09-06', ...item})])));
  const sorted = Object.freeze(categories.slice().sort((a,b) => {
    if (a.id === 'standard') return -1;
    if (b.id === 'standard') return 1;
    return a.label.localeCompare(b.label, 'it', { sensitivity:'base' });
  }).map(item => byId[item.id]));

  function normalizeId(id) {
    const value = String(id || '').trim();
    return aliases[value] || value;
  }

  function get(id) {
    return byId[normalizeId(id)] || null;
  }

  function templateVersion(id) {
    return get(id)?.version || '1.0';
  }

  function isClosed(id) {
    return Boolean(get(id)?.closed);
  }

  window.TapCategories = Object.freeze({
    list: sorted,
    byId,
    aliases,
    normalizeId,
    get,
    templateVersion,
    isClosed,
    closedIds: CLOSED_IDS,
    ids: Object.freeze(sorted.map(item => item.id))
  });
})();

