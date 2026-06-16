console.log("script caricato");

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