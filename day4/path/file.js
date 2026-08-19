import path from 'path';

//return the file name
let result = path.basename("/home/FirstCode.txt");
console.log(result);

//return the directory name
console.log(path.dirname("/home/FirstCode.txt"));

//returns the extension of file
console.log(path.extname("/home/FirstCode.txt"));

//joins paths
let filePath = path.join("Project", "images", "photo.jpg");
console.log(filePath);

//produce an absolute path
console.log(path.resolve("FirstCode.txt"));

//break the path into different components
let result1 = path.parse("/home/FirstCode.txt");
console.log(result1);

//does the reverse of parse() it creates paths from components
let result2 = path.format({
    dir: "/project/files",
    name: "app",
    ext: ".js"
});

console.log(result2);

//check whether path is absolute
console.log(path.isAbsolute("FirstCode.txt"));
console.log(path.isAbsolute("/home/FirstCode.txt"));

//cleanup unnecessary . and .. parts of path
let result3 = path.normalize("/project/files/../app/./test.js");
console.log(result3);

let result5 = path.relative(
    "/project/images",
    "/project/files"
);

console.log(result5);