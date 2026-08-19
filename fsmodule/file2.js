import fs from 'fs/promises';

fs.writeFile("text2.txt", "Hello text2")
.then(()=>{
    console.log(`File created successfully.`)
})
.catch(()=>{
    console.log(`error`);
})