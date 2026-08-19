import fs from 'fs/promises';

console.log("One");

fs.appendFile("text1.txt","\ndata in file.")
.then(() => {
    console.log("Data appended succesfully");
})
.catch((err) => {
    console.log(err);
})

console.log("Two");