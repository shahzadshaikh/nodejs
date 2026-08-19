import path from "path";

const filePath =  path.join("folder", "files", "data.txt");
console.log(filePath);

//return last part of the path
const filePath1 = "/users/shahzad/documents/data.txt";

console.log(path.basename(filePath1));

//directory portion of path
const filePath2 = "/users/shahzad/documents/data.txt";
console.log(path.dirname(filePath2));

//return extension of file
const filePath3 = "documets.dta.txt";
console.log(path.extname(filePath3));

console.log(path.extname("image.jpg"));
console.log(path.extname("index.html"));
console.log(path.extname("app.js"));

//breaks the parts into different parts
const filePath4 = "/user/shazad/documents/data.txt";
console.log(path.parse(filePath4));

const filePath5 = "/users/shahzad/documents/data.txt";

const result = path.parse(filePath5);

console.log("File Name:", result.name);
console.log("Extension:", result.ext);
console.log("Directory", result.dir);

//get absolute path
const filePath6 = path.resolve("data.txt");
console.log(filePath6);

console.log(path.isAbsolute("/users/shahzad/data.txt"));
console.log(path.isAbsolute("data.txt"));

const filePath7 = "users/shahzad/../documents/./data.txt";
console.log(path.normalize(filePath7));

const from = "/users/shahzad/projects";
const to = "/users/shahzad/documents";

console.log(path.relative(from, to));

console.log(path.sep);