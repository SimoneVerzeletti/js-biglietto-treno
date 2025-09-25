//Chiedo all'utente quanti chilometri deve percorrere
const kmTrattastr = prompt("Inserisci in cifre quanti km devi percorrere");

//Chiedo all'utente quanti anni ha
const etaUtentestr = prompt("Inserisci la tua età in cifre");

//Dati per calcolare il prezzo
const costoKm = 0.21;
const over = 65;
const minori = 18;
const sconMin = 20;
const sconOver = 30;
//Converto le stringe in numeri
const kmTratta = parseInt(kmTrattastr);
const etaUtente = parseInt(etaUtentestr);
//Controllo che siano stati inseriti i numeri in cifra
if (isNaN(kmTrattastr) || isNaN(etaUtentestr)) {
  console.log("Devi inserire i numeri in cifre, ricarica la pagina");
}

//Calcolo prezzo
const prezzoBiglietto = kmTratta * 0.21;
let valoreSconto;
let costoBiglietto;

//Controllo se l'utente ha diritto a uno sconto
if (etaUtente >= over) {
  valoreSconto = (prezzoBiglietto * sconOver) / 100;
} else if (etaUtente < minori) {
  valoreSconto = (prezzoBiglietto * sconMin) / 100;
} else {
  valoreSconto = 0;
}

//Calcolo il costo del biglietto compreso sconto
costoBiglietto = prezzoBiglietto - valoreSconto;
costoBiglietto = costoBiglietto.toFixed(2);

//Comunico il prezzo
console.log("Il prezzo del biglietto è di " + costoBiglietto + "€");
