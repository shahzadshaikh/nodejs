import fs from 'fs';

let data = fs.readFileSync("text.txt","utf-8");
console.log(data);