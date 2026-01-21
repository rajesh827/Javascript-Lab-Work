console.log("Hello from external file");

// import div, { add, sub } from "./math.js";
import * as math from "./math.js";
console.log(math.add(5, 7));

console.log(math.sub(7, 5));

console.log(math.div(15, 5));
