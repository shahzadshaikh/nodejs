import fs from 'fs/promises';

fs.readFile("demo1.txt", 'utf8', (err, data) => {
    if(err){
        console.log(`Error ${err}`);
    }else{
        console.log(`File data is ${data}`);
    }
})
