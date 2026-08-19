import fs from 'fs';

fs.appendFile('test.txt', 'data to append', (err) => {
    if(err){
        console.log('some error occured');
    }
    else{
        console.log('async file appended succesfuuly');
    }
})