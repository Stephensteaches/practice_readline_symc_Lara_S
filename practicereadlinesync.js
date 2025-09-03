const readline = require('readline-sync');
let userName = readline.question("Welcome! What's your name?");
console.log("Welcome " + userName + " to the Values, DataTypes and Operations Quiz!");
let questionOne = readline.question("What will be returned in the problem 6 + '3'?");
if (questionOne === "63") {
  console.log("Great Job " + questionOne + " is correct!");
} else {
    console.log("Sorry " + questionOne + " is incorrect. The correct answer is 63");
    }
let questionTwo = readline.question("What is the conversion called that JavaScript does automatically?");
if (questionTwo === "implicit") {
    console.log("Great Job " + questionTwo + " is correct!");
    } else {
        console.log("Sorry " + questionTwo + " is incorrect. The correct answer is implicit");
        }
let questionThree = readline.question("What is the command that creates a variable that cannot be changed?");
if (questionThree === "const") {
    console.log("Great Job " + questionThree + " is correct!");
    } else {
        console.log("Sorry " + questionThree + " is incorrect. The correct answer is const");
        }
let questionFour = readline.question("What is the font convention used for naming variables?");
if (questionFour === "camelCase") {
    console.log("Great Job " + questionFour + " is correct!");
    } else {
        console.log("Sorry " + questionFour + " is incorrect. The correct answer is camelCase");
        }
let questionFive = readline.question("What is the function used to change a string to a number?");
if (questionFive === "Number()") {
    console.log("Great Job " + questionFive + " is correct!");
    } else {
        console.log("Sorry " + questionFive + " is incorrect. The correct answer is Number()"); 
}
console.log("Thanks for playing " + userName + "!");

