import fs from 'fs';

let data = fs.readFileSync('test.txt','utf8');
console.log(data);