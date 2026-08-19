import fs from 'fs';

console.log("one");

fs.readFile("text1.txt",(err, data)=>{
    if(err){
        console.log(err);
    }else{
        console.log(`Data in file is ${data}`);
    }
    
})

console.log(`Two`);