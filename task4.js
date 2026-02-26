//Вариант 4
const data = [
  { category: 'food', value: 10 },
  { category: 'drinks', value: 15 },
  { category: 'food', value: 20 },
  { category: 'snacks', value: 5 },
  { category: 'drinks', value: 25 }
];

const result = {};

data.forEach(item => {
  if (result[item.category]) {
    result[item.category] += item.value;
  } else {
    result[item.category] = item.value;
  }
});

console.log(result);