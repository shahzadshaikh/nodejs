let fs = require(`fs`);

fs.writeFile("students.txt", "John \nRahul \nAmit \nSara", (err) => {
    if (err) {
        console.log(err);
        return;
    }

    console.log("File created successfully");
})