import fs from 'fs';

console.log("One");

fs.appendFile("text1.txt", "data in file.", (err) => {
    if(err){
        console.log(err);
        return;
    }

    console.log("Multiple line added succesfully.")
})

console.log("Two");