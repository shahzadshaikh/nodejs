let fs = require(`fs`)

if(fs.existsSync("hello.txt")){
    console.log("File exists");
}else{
    console.log("File does not exist");
}