'use strict';

const user_input = Number(prompt('Kuinka monta elokuvaa haluat arvioida?: '))
const leffat = [];


for (let i = 0; i < user_input; i++) {
  const title = prompt(`Anna elokuvan ${i + 1} nimi:`);
  const rating = Number(prompt(`Anna elokuvalle "${title}" arvosana (1-5):`));
  leffat.push({ title: title, rating: rating });
}

leffat.sort(function (a, b) {
  return b.rating - a.rating;
});

document.querySelector('#suosikki').innerText = `suosikkileffa on ${leffat[0].title}`;

for (const leffa of leffat) {
  document.querySelector('#leffat').innerHTML += `<li>${leffa.title}, ${leffa.rating}</li>`;
}
