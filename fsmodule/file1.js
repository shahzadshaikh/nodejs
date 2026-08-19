import fs from 'fs';

fs.writeFile("text1.txt", 'hello good', (err)=>{
    if(err){
        console.log(err);
    }
})