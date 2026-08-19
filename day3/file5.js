import fs from 'fs';

let name = "Shaikh  SHahzad, Adil   ";
fs.appendFileSync('test.txt', name);
console.log('file appended successfully');



