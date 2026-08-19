import fs from 'fs/promises';

console.log("one");

let data = fs.readFile("text2.txt", "utf-8")
.then((data) => {
    console.log(data);
})
.catch((err) => {
    console.log(err);
})

console.log("two");