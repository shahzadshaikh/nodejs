let fs = require(`fs`)

fs.writeFile("data.txt", "Hello World", (err) => {
    if(err){
        console.log(err);
        return;
    }

    console.log("File created succesfully");

    fs.appendFile("data.txt", "\nThis is an updated file.", (err) => {
    if(err){
        console.log(err);
        return;
    }

    console.log("File updated succesfully");

    fs.readFile("data.txt", "utf8", (err, data) => {
    if(err){
        console.log(err);
        return;
    }

    console.log(data);
});

});

});



