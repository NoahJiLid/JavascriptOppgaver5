// Oppgave1

// function summerTreTall() {
// let t1 = Number(prompt("Skriv in tall 1"))
// let t2 = Number(prompt("Skriv in tall 2"))
// let t3 = Number(prompt("Skriv in tall 3"))

// let sum = t1 + t2 + t3;
// console.log(sum);
// }

// summerTreTall();


// Oppgave 2

// function tilfeldigTall() {
// return Math.floor(Math.random() * 11);
// }

// function sammenlingTall(a, b) {
//     if (a < b) {
//         console.log(`${a} er mindre enn ${b}`)
//     } else if (a > b) {
//         console.log(`${a} er større enn ${b}`)
//     } else {
//         console.log(`${a} er like stor som ${b}`)
//     }
// }

// let t1 = tilfeldigTall();
// let t2 = tilfeldigTall();

// sammenlingTall(t1, t2);


// Oppgave 3

// let t1 = prompt("Skriv inn første tall:");
// let t2 = prompt("Skriv inn andre tall:");
// let operasjon = prompt("Skrivv inn operasjon (+, -, *, /):");

// let resultat;

// if (operasjon == "+") {
//     console.log(t1 + t2)
// } else if (operasjon == "-") {
//     console.log(t1 - t2)
// } else if (operasjon == "*") {
//     console.log (t1 * t2)
// } else if (operasjon == "/") {
//     if (t2 !== 0) {
//         console.log(t1 / t2)
//     } else {
//         console.log("Feil, kan ikke dele på 0")
//     }
// }
// console.log(resultat)


// Oppgave 4

// let min = Number(prompt("Skriv inn minste tall:"));
// let max = Number(prompt("Skriv inn største tall:"));

// while (min >= max) {
//     alert("Min verdi må være mindre enn max verdi. Vennligst prøv igjen.")
//     min = Number(prompt("Skriv inn min verdi: "))
//     max = Number(prompt("Skriv inn max verdi: "))
// }
// function tilfeldigTAll(min, max) {
//     return Math.floor(Math.random() * (max - min + 1)) + min
// }
// let resultat = tilfeldigTAll(min, max);
// console.log(`Tilfeldig tall mellom ${min} og ${max}: ${resultat}`);


// // Oppgave 5

// function sumAvTilfeldigeTall() {
//     let sum = 0;

//     for (let i = 0; i < 10; i++) {

//         let tilfeldigTall = Math.floor(Math.random() * 20) + 1;
//         sum += tilfeldigTall; 
//     }

//     return sum; 
// }
// console.log(sumAvTilfeldigeTall());


// Oppgave 6

// let rndm = Math.round(Math.random()*100)
// console.log(rndm);
 
// let mittTall = Number(prompt("Skriv ett tall"))
 
// while(true) {
//     if (rndm < mittTall) {
//         mittTall = Number(prompt("Skriv ett mindre tall"))
//     } else if (rndm > mittTall) {
//         mittTall = Number(prompt("Skriv ett større tall"))
//     } else {
//         alert(`Gratulerer. Du har vunnet, tallet ditt var ${mittTall}`)
//         break;
//     }
// }