let fruits = ['apple', 'banana', "orange", "grape", "kiwi"];
console.log(fruits);
console.log(fruits.length);
console.log(fruits[2]);
console.log(fruits.at(-1));  //at(-1) tai .length -1

let vegetables = [];

vegetables.push(prompt('enter a vegetable: '));
vegetables.push(prompt('enter another vegetable: '));
vegetables.push(prompt('enter one more vegetable: '));

console.log(vegetables, 'listan pituus: ', vegetables.length);
