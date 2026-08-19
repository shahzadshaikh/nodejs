import fs from 'fs';

fs.writeFileSync('demo.txt', 'Heloo world', (err) => {
    if(err){
        console.log(err);
        return;
    }

    console.log("File created succesfully")
})