let fs = require(`fs`)

fs.rename("data.txt", "newdata.txt", (err) => {
    if(err){
        console.log(err);
        return;
    }

    
})