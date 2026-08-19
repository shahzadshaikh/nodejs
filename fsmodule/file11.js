import fs from 'fs/promises';

fs.unlink("text2.txt")
.then(()=> {
    console.log(`deleted`)
})
.catch((err) => {
    console.log(err);
})