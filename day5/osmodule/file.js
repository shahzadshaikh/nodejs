import os from "os";

//name of operating system
console.log(os.platform());

//name of arch
console.log(os.arch());

//information about cpu
console.log(os.cpus());

//number of cpu cores
console.log(os.cpus().length);

//total memory and free memory
console.log("Total Memory:", os.totalmem());
console.log("Free Memory", os.freemem());

const totalMemory = os.totalmem() / (1024 ** 3);
const freeMemory = os.freemem() / (1024 ** 3);

console.log("Total memory:", totalMemory.toFixed(2), "GB");
console.log("Free memory:", freeMemory.toFixed(2), "GB");

//hostname
console.log("Computer name: ",os.hostname());

//home directory
console.log("Home directory:" ,os.homedir());
