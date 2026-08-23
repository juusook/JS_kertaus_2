'use strict'

function sortArray2(data, order='asc') {
  if(order === 'asc') {
    return data.toSorted((a, b) => a - b);
  }
  else if (order === 'desc') {
    return data.toSorted((a, b) => b - a);
  }
}

const more_numbers = [2, 3, 54, 6, 1, 18, 95, 775, 124, 678];

console.log('sorted asc: ', sortArray2(more_numbers, 'asc'));
console.log('sorted desc: ', sortArray2(more_numbers, 'desc'));
console.log('original: ', more_numbers);
