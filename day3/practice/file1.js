import fs from 'fs';

console.log('one');
fs.writeFile('demo1.txt', 'Hello asyn', (err) => {
    if(err){
        console.log(err);
    }else{
        console.log(`async file created succesfully`);
    }
})
console.log('two')