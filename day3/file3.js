import fs from 'fs';

fs.unlink('test.txt', (err) => {
    if(err){
        console.log(`error ${err}`);
    }else{
        console.log('file deleted');
    }
})