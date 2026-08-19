const fs = require("fs");

fs.appendFile("data.txt", "\nWelcome to node.js", (err) => {
    if(err){
        console.log(err);
        return;
    }

    console.log("File updated successfully");
})
