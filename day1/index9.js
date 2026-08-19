// function greet(){
//     console.log("Hello World")
// }

// greet();

// function greet(name){
//     console.log("Hello "+name);
// }

// greet("Shahzad");
// greet("Rahul");

// function add(a,b){
//     return a + b;
// }

// let result = add(10, 20);

// console.log(result);

// const greet = function(){
//     console.log("Hello World");
// }

// greet();

// const add = function(a, b){
//     return a+b;
// }

// console.log(add(10, 20));

// const greet = () => {
//     console.log("Hello World")
// };

// greet();

// const add = (a, b) => {
//     return a+b;
// };

// console.log(add(10, 20));

// const add = (a, b) => a + b;
// console.log(add(10, 20));

// let fruits = ["Apple", "Banana", "Mango"];
// fruits.push("Pinaple");
// fruits.pop();
// fruits.shift();
// fruits.unshift("Orange");
// console.log(fruits);

// let numbers = [1,2,3,4,5];

// let double = numbers.map((num)=> {
//     return num*2;
// })

// console.log(double);

// let numbers = [10,15,20,25,30];

// let result = numbers.filter((num) => {
//     return num>20;
// })

// console.log(result);

// let numbers = [10,20,30,40];

// let result = numbers.find((num) => num>20);

// console.log(result);

// let fruits = ["Apple", "Banana","Mango"];

// let first = fruits[0];
// let second = fruits[1];

// let fruits = ["Apple", "Bannan", "Mango"];

// let [first, second, third] = fruits;

// console.log(first);
// console.log(second);
// console.log(third);

// let fruits1 = ["Apple", "Bannan"];
// let fruits2 = ["Mango", "Orange"];

// let allFruits = [...fruits1,...fruits2];
// console.log(allFruits);

// let numbers = [1,2,3];
// let newNumbers = [...numbers,4];

// console.log(newNumbers);

// let person = {
//     name: "Shahzad",
//     age:25,
//     city: "Mumbai"
// }

// console.log(person);

// let person = {
//     name:"Shahzad",
//     age:25,

//     greet:function(){
//         console.log("Hello");
//     }
// }

// person.greet();

// let person = {
//     name: "Shahzad",
//     age:25
// }

// console.log(person.name);
// console.log(person.age);

// let person = {
//     name: "Shahzad",
//     age: 25
// };

// let {name,age} = person;

// console.log(name);
// console.log(age);

// let person = {
//     name: "Shahzad",
//     age: 25
// };

// let newPerson = {
//     ...person,
//     city: "Mumbai"
// }

// console.log(newPerson);

let person = {
    name: "Shazad",
    age:25
}

let updatedPerson = {
    ...person,
    age:26
}

console.log(updatedPerson);