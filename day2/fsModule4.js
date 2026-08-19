const fs = require("fs")

fs.readFile("data.txt", "utf8", (err, data) => {
    if(err){
        console.log(err);
        return;
    }

    const newData = data + "\nThis is an updated file.";

    fs.writeFile("data.txt", newData, (err) =>{
        if(err){
            console.log(err);
            return;
        }

        console.log("File updated")
    })
})