import fs from 'fs/promises';

fs.writeFile('test.txt', 'hello sync file')
.then(() => {
    console.log(`file created successfully`);
})
.catch(() => {
    console.log(`error ${err}`)
})