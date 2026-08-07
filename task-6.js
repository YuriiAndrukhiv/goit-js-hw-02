let input;
let numbers = [];
let total = 0;

while (true) {
  input = prompt('Введіть число');
  if (input === null) {
    for (let number of numbers) {
      total += number;
    }
    break;
  } else if (isNaN(input) || input === '') {
    alert('Було введено не число або пустий рядок, попробуйте ще раз');
    continue;
  } else {
    numbers.push(+input);
    console.log(numbers);
  }
    
  
}
console.log(`Загальна сума чисел дорівнює '${total}'`);
