let fs = require(`fs`);

fs.appendFile("hello.txt", "\nI am learning the fs module.", (err) => {
if(err){
    console.log(err);
    return;
}
console.log("File updated succesfully");
})