// profile.js - prints my profile card and the types of three variables
const firstName = "Nino";
const city = "Tbilisi";
let age = 29;
let sessionsDone = 1;
let isStudent = true;

// one more session finished
sessionsDone = sessionsDone + 1;

console.log(`Hi, I am ${firstName}.`);
console.log(`I live in ${city}.`);
console.log(`I am ${age} years old.`);
console.log(`Sessions done: ${sessionsDone}`);
console.log(`Student: ${isStudent}`);

console.log(typeof firstName);
console.log(typeof age);
console.log(typeof isStudent);
