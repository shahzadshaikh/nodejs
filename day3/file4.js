import fs from 'fs';

console.log('one')
fs.writeFile('test.txt','Heloooo goood', (err) => {
    if(err){
        console.log('some error occured')
    }else{
        console.log('async file created succesfully')
    }
})
console.log('two')