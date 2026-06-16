# Esercizio
Descrivi le caratteristiche di un immobile in vendita.

## Descrizione
- anno costruzione
- superficie
- classe energetica
- locali
- condizione
- prezzo
- calcolo prezzo al metro
## Codifica
``` js
const immobile = {
    annoCostruzione: 2012,
    superficie: "100",
    classeEnergetica: "A",
    locali: 4,
    condizione: "ristrutturato",
    prezzo: 750000,

    getPrezzo() {
        let prezzoAlMetro = this.prezzo / this.superficie;
        return prezzoAlMetro
    }
};
```