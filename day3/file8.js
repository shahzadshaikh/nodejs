import fs from 'fs/promises';

fs.readFile('name.txt','utf8')
.then((data) => {
    console.log(data);
})

.catch((err) => {
    console.log(err);
})