let fs = require(`fs`)

fs.writeFile("deleteMe.txt", "Delete file", (err) => {
    if(err){
        console.log(err);
        return;
    }

    fs.unlink("deleteMe.txt", (err) => {
        if(err){
            console.log(err);
        }

        console.log("File deleted succesfully");
    })
})
