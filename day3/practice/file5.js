import fs from 'fs/promises';

fs.appendFile("demo.txt",'hello async code', (err) => {
    if(err){
        console.log(`some error occured`);
    }
})
.then(() => {
    console.log
})