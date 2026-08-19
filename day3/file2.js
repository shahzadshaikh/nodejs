import fs from 'fs';

fs.readFile('test.txt', 'utf8', (err, data) => {
    if(err){
    console.log(err);
    }else{
        console.log(`the file data is ${data}`)
    }
})