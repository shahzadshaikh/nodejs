let fs = require(`fs`);

fs.writeFileSync('test.txt','hello good morning');

fs.readFile("test.txt", "utf8", (err, data) => {
    if(err){
        console.log(err);
        return;
    }

    console.log(data);
})

