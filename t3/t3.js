'use strict';

let numbers = [];
let even = []

while(true) {
let input = prompt('Enter a number or type done to finish: ');
  if (input === 'done') {
    break
  }
  else{
    const user_input = Number(input);
        numbers.push(user_input);
  }
}
for (const numero of numbers) {
  if (numero % 2 === 0) {
    even.push(numero);
  }
}

const targetRow = document.querySelector('#target');

let cell = '';
for (const numero of even) {
  cell += `<td>${numero}</td>`;
}
targetRow.innerHTML = cell;
