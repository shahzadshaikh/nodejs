let fs = require(`fs`)

fs.writeFile("message.txt", "Good Morning\nHave a nice day!", (data, err) => {
if(err){
    console.log(err);
    return;
}});

fs.readFile("message.txt", "utf8", (err, data) => {
    if(err){
        console.log(err);
        return;
    }

    console.log("File Content:")
    console.log(data);  
});