import os from "os";

const cpus = os.cpus();

console.log("Number of CPUs: ", cpus.length);
console.log("CPU information:", cpus);