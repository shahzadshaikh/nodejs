import os from 'os';

console.log("Platform:", os.platform());
console.log("Architecture:", os.arch());
console.log("CPU:", os.cpus);
console.log("Hostname:", os.hostname());
console.log("Total Memory:", os.totalmem());
console.log("Free Memory:", os.freemem());
console.log("Home Directory:", os.homedir());
console.log("Temporary Directory:", os.tmpdir());
console.log("OS Type:", os.type());
console.log("System Uptime:", os.uptime());