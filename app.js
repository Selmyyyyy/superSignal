
// import { signal, effect, computed } from "./signal.js";

// const pippo = signal("pippo");

// const pippoLenght = computed(() => pippo().length, [pippo])

// effect(() => console.log("effect", pippo()), [pippo]);

// console.log("value dentro il signal", pippo());

// pippo.set("leonardo sente la mancanza di cpilot", pippo());

// console.log("valore dentro il signal", pippo());

// pippo.update((value) => value + " e ha fame");

// console.log("value dentro il signal", pippo());

import { MeteoService } from "./meteo-service.js";
import {  } from "./signal.js";

const mServ = new MeteoService();

Effect(() => console.log("sono l'effect, le temperature sono cambiate" mServ.tempSignal()), [mServ.tempSignal]);


