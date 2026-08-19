import fs from 'fs';

console.log(`one`);
fs.writeFile('test.txt', 'heloo goood', (err) => {
    console.log('async file created successfully')
})

console.log('two');