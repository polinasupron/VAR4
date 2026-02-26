//Вариант 4
function getCities(obj) {
  return Object.values(obj).flat().join(', ');
}

// Пример:
const countries = {
  Россия: ['Москва', 'СПб'],
  США: ['Нью-Йорк', 'Чикаго']
};
console.log(getCities(countries));
