'use strict'

function sortArray(data) {
  let sorted_array = [];
  for(const item of data) {
    sorted_array.push(item);
  }
  return sorted_array.sort((a, b) => a - b);
}

const numbers = [7, 2, 55, 3, 1, 14, 45, 765, 12, 999];

console.log(sortArray(numbers));
console.log(numbers);

function sortArray2(data) {
  return data.toSorted((a, b) => a - b);   //Modernimpi tapa, tekee suoraan uuden arrayn alkuperäisestä.
}

const more_numbers = [2, 3, 54, 6, 1, 18, 95, 775, 124, 678];

console.log(sortArray2(more_numbers));
console.log(more_numbers);
