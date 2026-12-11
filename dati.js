/*
  DIDASCALIE E POST DI DICEMBRE

  Questo è l'unico file da toccare per cambiare le didascalie.
  Si apre con Blocco note. Dopo aver salvato, basta ricaricare la pagina.

  Per ogni post:
  - la didascalia va scritta tra i due accenti gravi ` ... `
    (si può andare a capo normalmente, i ritorni a capo restano)
  - la nota è un avviso per chi approva; se non serve, lasciare `` vuoto
  - non togliere le virgole alla fine delle righe e le parentesi graffe

  Regole delle didascalie: solo sull'esperienza, mai sul piatto in sé,
  nessun nome di piatto. Mai "vi aspettiamo" / "ti aspettiamo":
  per parlare del locale si dice "in Grotta".
*/

const POSTS = [

  {
    id: "2026-12-11",
    data: "Venerdì 11 dicembre, 18:30",
    titolo: "Il cin cin",
    formato: "Foto",
    media: [{ type: "image", src: "media/cin_cin.jpg" }],
    caption: `Le sere prima di Natale sanno sempre un po' di casa: luci calde, piatti buoni e zero fretta.
Se vi va di passare una serata in Grotta, trovate il link per prenotare in bio.`,
    note: ``
  },

  {
    id: "2026-12-14",
    data: "Lunedì 14 dicembre, 18:30",
    titolo: "La sala con il bar",
    formato: "Foto",
    media: [{ type: "image", src: "media/sala_bar.png" }],
    caption: `C'è chi comincia la settimana di corsa e chi sceglie di fermarsi a tavola, in Grotta. Luci basse, chiacchiere lunghe, zero fretta.

Link in bio per prenotare.`,
    note: ``
  },

  {
    id: "2026-12-17",
    data: "Giovedì 17 dicembre, 18:30",
    titolo: "Da condividere",
    formato: "Carosello · 2 slide",
    media: [{ type: "image", src: "media/tavolo_mano.jpg" }, { type: "image", src: "media/ciotola.jpg" }],
    caption: `Alcune sere sono fatte per stare vicini.

Mettere tutto al centro, allungare una mano, restare un po' di più: questo è il ritmo che ci piace!`,
    note: ``
  },

  {
    id: "2026-12-20",
    data: "Domenica 20 dicembre, 18:30",
    titolo: "Ultimi tavoli prima della chiusura",
    formato: "Foto",
    media: [{ type: "image", src: "media/tavolo_luci.jpg" }],
    caption: `La domenica ha un calore tutto suo. Le luci della sala, le voci che si intrecciano, la voglia di godersi una sera insieme in Grotta prima delle feste.

Se cerchi un tavolo per salutare questi giorni, trovi il link in bio.`,
    note: ``
  },

  {
    id: "2026-12-23",
    data: "Mercoledì 23 dicembre, 18:30",
    titolo: "24 e 25 chiusi",
    formato: "Grafica",
    media: [{ type: "image", src: "media/chiusure_natale.jpg" }],
    caption: `Il 24 e il 25 dicembre ci fermiamo per stare con i nostri cari.

Torniamo operativi in Grotta sabato 26 a cena. Buone feste a tutti dal nostro staff.`,
    note: `Annuncio di chiusura, senza invito a prenotare.`
  },

  {
    id: "2026-12-25",
    data: "Venerdì 25 dicembre, ore 10:00",
    titolo: "Buon Natale",
    formato: "Grafica",
    media: [{ type: "image", src: "media/auguri_natale.jpg" }],
    caption: `Buon Natale.

Oggi in Grotta le luci restano spente per lasciar spazio alle vostre tavolate e ai vostri affetti. Ci ritroviamo domani sera, dalle 17:00.`,
    note: `Solo auguri, niente prenotazioni.`
  },

  {
    id: "2026-12-27",
    data: "Domenica 27 dicembre, 18:30",
    titolo: "Il nostro 2026, in Grotta",
    formato: "Reel · 16 secondi",
    media: [{ type: "video", src: "media/reel-2026-recap.mp4", poster: "media/reel-cover.jpg" }],
    caption: `Un anno intero in sedici secondi: le sere che hanno segnato il nostro 2026, le persone, le risate e quel pezzo di storia che resta fermo, in Grotta.

Le vostre occasioni sono parte di questo racconto: tagga @grottamarcello nelle tue foto o scrivici nei commenti qual è stata la tua. Per i prossimi momenti insieme, prenota dal link in bio.`,
    note: `Montato dai video pubblicati nel 2026 (28 gen, 27 apr, 12 mag, 16-17 giu, 9 lug, 12 set, 28 ott): copertina con "IL NOSTRO 2026 / recap" animata sulla foto del bar, poi gennaio in bianco e nero, mesi che scorrono sopra i video (niente stacchi neri), tagli veloci da 0,8 secondi con dissolvenze, font Playfair Display delle grafiche dell'utente, audio del reel della Grotta di gennaio. La versione carosello in stile Gazzettino resta come riserva nella cartella del recap.`
  },

  {
    id: "2026-12-29",
    data: "Martedì 29 dicembre, 18:30",
    titolo: "La nostra scaletta di Capodanno",
    formato: "Carosello · 3 slide",
    media: [{ type: "image", src: "media/Carosello capodanno-05.jpg" }, { type: "image", src: "media/Carosello capodanno-06.jpg" }, { type: "image", src: "media/Carosello capodanno-07.jpg" }],
    caption: `Capodanno si avvicina e questa è la nostra mappa per chiudere l'anno e ricominciare bene, con i Negrita sul palco in piazza.

Il 31 dicembre siamo aperti in Grotta dalle 16:30 all'01:00, poi si prosegue in piazza con l'asporto. Il 1° gennaio riapriamo dalle 16:30 alle 02:00 per riprenderci con calma.`,
    note: `Grafiche provvisorie. Aperture del 31 dicembre e del 1° gennaio, alla carta: nessun cenone.`
  },

  {
    id: "2026-12-31",
    data: "Giovedì 31 dicembre, 11:00",
    titolo: "L'ultima sera dell'anno",
    formato: "Foto",
    media: [{ type: "image", src: "media/tavolo_scuro.jpg" }],
    caption: `Chiudiamo il 2026 così, tra l'ultimo giorno che va via e la voglia di un anno nuovo pieno di belle sere.

Grazie per aver scelto la Grotta in questi mesi: se passi a farci un saluto oggi, ci trovi qui.`,
    note: `Saluto di fine anno, senza invito a prenotare.`
  }

];
