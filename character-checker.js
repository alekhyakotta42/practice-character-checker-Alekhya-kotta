const input = require('readline-sync');

// 1. Use readlineSync.question() to prompt for a word/phrase
let userWord = input.question("Enter a word or phrase: ");

// 2. Prompt for an index number
// Remember to wrap this in Number() so it's a number, not a string!
let index = Number(input.question("Enter an index number to look up: "));

// 3. Use bracket notation to access the character
// 4. Print out the character
let character = userWord[index];

console.log("The character at index " + index + " is: " + character);