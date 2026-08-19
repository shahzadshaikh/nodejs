const fs = require("fs");

fs.writeFile("data.txt","Hello Node.js", (err) => {
    if(err){
        console.log(err);
        return;
    }

    console.log("File written successfully");
})