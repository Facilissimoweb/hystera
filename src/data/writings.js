export const phases = {
  Nigredo: {
    prompt:
      "Scendi nella materia grezza: ciò che pesa, ciò che si scioglie, ciò che non ha ancora forma.",
  },
  Albedo: {
    prompt:
      "Lascia decantare: osserva con distanza ciò che si chiarifica nel silenzio.",
  },
  Rubedo: {
    prompt:
      "Incarna la sintesi: ciò che brucia, prende forma e diventa azione viva.",
  },
};

export const phaseNames = Object.keys(phases);

export const initialWritings = [
  {
    id: "nigredo-1",
    titolo: "La cucina alle sei",
    contenuto: [
      "La luce del frigorifero è l’unica ancora accesa. Sul tavolo c’è la tazza scheggiata di mio padre, quella che nessuno ha mai avuto il coraggio di buttare. La tengo tra le mani e il bordo freddo mi ricorda che anche le cose rotte sanno contenere qualcosa.",
      "Fuori, il primo autobus passa senza fretta. Non ho dormito, ma per la prima volta non sto cercando una ragione per restare sveglia. Aspetto soltanto che il giorno trovi la strada fino alla finestra.",
    ],
    autore: "Marta R.",
    fase: "Nigredo",
    data: "2025-11-18",
  },
  {
    id: "nigredo-2",
    titolo: "Quello che resta nella scatola",
    contenuto: [
      "Ho svuotato il cassetto dei documenti e ho trovato la ricevuta di un albergo sul mare. Sul retro, la sua grafia dice: «torniamo qui in primavera». La primavera è passata tre volte e la carta ha perso il colore del sole.",
      "Non so se conservarla sia fedeltà o soltanto una forma elegante di rimandare. Per ora la lascio sul tavolo, accanto alle chiavi. Ci sono pesi che si spostano prima di riuscire a lasciarli andare.",
    ],
    autore: "Nina",
    fase: "Nigredo",
    data: "2025-11-12",
  },
  {
    id: "albedo-1",
    titolo: "Le lenzuola al vento",
    contenuto: [
      "La mattina dopo la pioggia, il cortile odora di pietra pulita. Stendo le lenzuola e le mollette scattano una a una, un piccolo rumore preciso che mette ordine nel pensiero.",
      "La vicina annaffia il basilico in ciabatte. Ci salutiamo senza raccontarci niente. A volte la gentilezza è proprio questo: lasciare all’altro tutto lo spazio di cui ha bisogno.",
    ],
    autore: "Elia",
    fase: "Albedo",
    data: "2025-11-16",
  },
  {
    id: "albedo-2",
    titolo: "Una stanza più chiara",
    contenuto: [
      "Ho spostato la scrivania davanti alla finestra. Per anni ho lavorato guardando il muro, convinta che bastasse concentrarsi per non sentire il resto. Stamattina il sole è entrato piano, senza chiedere permesso.",
      "Sul davanzale c’è una pianta che credevo secca. Una foglia nuova, piccola come un’unghia, ha trovato il suo verde. Non è un segno, mi dico. È soltanto una cosa viva che continua.",
    ],
    autore: "Ada V.",
    fase: "Albedo",
    data: "2025-11-09",
  },
  {
    id: "rubedo-1",
    titolo: "Il primo passo",
    contenuto: [
      "Ho mandato la mail alle 8:42, prima che la paura potesse vestirsi da prudenza. Poi ho messo il telefono in tasca e sono uscita a comprare il pane, come se il mondo non avesse appena cambiato direzione.",
      "Il fornaio mi ha chiesto se volevo la pagnotta scura. Ho detto sì. La porto a casa ancora calda, con le mani che sanno di farina e una risposta che forse arriverà, forse no.",
    ],
    autore: "Luca M.",
    fase: "Rubedo",
    data: "2025-11-20",
  },
  {
    id: "rubedo-2",
    titolo: "La tavola apparecchiata",
    contenuto: [
      "Dopo mesi ho invitato tutti a cena. Ho tagliato le verdure troppo grandi e il pane si è bruciato da un lato. Nessuno se n’è accorto, o nessuno ha voluto farlo notare.",
      "A un certo punto abbiamo riso tutti insieme, senza ricordare la battuta che aveva cominciato. Ho guardato le mani sul tavolo, i bicchieri pieni a metà, e ho pensato che ricominciare somiglia più a questo che a una promessa.",
    ],
    autore: "Sara",
    fase: "Rubedo",
    data: "2025-11-14",
  },
];
