import fs from 'fs/promises';

fs.writeFile('name.txt', 'hello')
.then(() => {
    console.log(`file created succesfully`);
})
.catch(() => {
    console.log(`err ${err}`);
})
