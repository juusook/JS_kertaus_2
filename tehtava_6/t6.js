'use strict';

const leffa1 = {
  title: 'The Matrix',
  rating: 5,
}

const leffa2 = {
  title: 'Star wars',
  rating: 4,
}

const leffa3 = {
  title: 'Jaws',
  rating: 3,
}

const leffat = [leffa1, leffa2, leffa3];

leffat.sort(function (a, b) {
  return b.rating - a.rating;
});

console.log(leffat);

document.querySelector('#suosikki').innerText = `suosikkileffa on ${leffat[0].title}`;

for (const leffa of leffat) {
  document.querySelector('#leffat').innerHTML += '<li>${leffa.title}, ${leffa.rating}</li>'
}
