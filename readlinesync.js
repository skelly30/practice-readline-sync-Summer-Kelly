import readlineSync from "https://esm.sh/readline-sync";
const readline = require('readline-sync');

let name = readline.question("What is your name?");
console.log("Greetings " + name + "!");

let questionOne = input.question("What data type is true?");
console.log(questionOne);

let questionTwo = input.question(Number("what is the answer to 3 + 4?"));
console.log(questionTwo);

let questionThree = input.question(Boolean(("Does 2===3?")));
console.log(questionThree);

let questionFour = input.question("What happens when you add the string 7 plus the string 8?");
console.log(questionFour);

let questionFive = input.question("is 3.12 an integer or a float?");
console.log(questionFive);
