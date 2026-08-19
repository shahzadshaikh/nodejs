import fs from 'fs';

console.log("One");

fs.unlink("text1.txt", (err) => {
    if(err){
        console.log(err);
    }

    console.log("File deleted succesfully")
});

console.log("Two");