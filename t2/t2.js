'use strict';

let numbers = [];
for(let i = 1; i<=5; i++) {
  numbers.push(Number(prompt('Enter a number: ')));
}
console.log(numbers);

const user_input = prompt('Check if your number is in the list: ');

let isIn = numbers.includes(user_input);

if (isIn) {
  console.log('Your number is in the the number array!');
}
else {
  console.log('Your number is not in the the number array!');
}

numbers.pop();
console.log(numbers);
console.log(numbers.sort((a,b) => a - b));

