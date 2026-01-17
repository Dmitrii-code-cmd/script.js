function sum(a, b) {
  return a + b;
}

let a1 = 5;
let b1 = 3;

console.log(
  "Task 1 | a =",
  a1,
  "| b =",
  b1,
  "| sum =",
  sum(a1, b1)
);

// ================================
// Task 2: Function Expression
// ================================
// Функция, записанная в переменную

const square = function (number) {
  return number * number;
};

let num2 = 4;

console.log(
  "Task 2 | number =",
  num2,
  "| square =",
  square(num2)
);

// ================================
// Task 3: Arrow Function
// ================================
// Стрелочная функция

const isEvenOrOdd = (number) =>
  number % 2 === 0 ? "even" : "odd";

let num3 = 7;

console.log(
  "Task 3 | number =",
  num3,
  "| result =",
  isEvenOrOdd(num3)
);

// ================================
// Task 4: Anonymous Function
// ================================
// Анонимная функция без имени

const celsiusToFahrenheit = function (celsius) {
  return (celsius * 9) / 5 + 32;
};

let tempC = 25;

console.log(
  "Task 4 | Celsius =",
  tempC,
  "| Fahrenheit =",
  celsiusToFahrenheit(tempC)
);

// ================================
// Task 5: Function Hoisting
// ================================
// Function Declaration — работает до объявления

console.log(
  "Task 5 | Declaration result =",
  declaredFunction(2, 3)
);

function declaredFunction(a, b) {
  return a + b;
}

// Function Expression — НЕ работает до объявления
const expressedFunction = function (a, b) {
  return a * b;
};

console.log(
  "Task 5 | Expression result =",
  expressedFunction(2, 3)
);

// ================================
// Task 6: Default Parameters
// ================================
// Параметры по умолчанию

function greet(name = "User", message = "Hello") {
  return message + ", " + name + "!";
}

console.log(
  "Task 6 | result =",
  greet("Alex")
);

console.log(
  "Task 6 | result =",
  greet("Maria", "Welcome")
);

// ================================
// Task 7: Rest Parameters
// ================================
// Использование ...args

function calculateAverage(...numbers) {
  let sum = 0;

  for (let num of numbers) {
    sum += num;
  }

  return sum / numbers.length;
}

console.log(
  "Task 7 | numbers = 2, 4, 6, 8 | average =",
  calculateAverage(2, 4, 6, 8)
);

// ================================
// Task 8: Callback Function
// ================================
// Функция принимает callback

function processArray(array, callback) {
  let result = [];

  for (let item of array) {
    result.push(callback(item));
  }

  return result;
}

let numbers8 = [1, 2, 3, 4];

let doubled = processArray(numbers8, function (num) {
  return num * 2;
});

console.log(
  "Task 8 | array =",
  numbers8,
  "| result =",
  doubled
);

// ================================
// Task 9: Higher-Order Function
// ================================
// Функция возвращает другую функцию (замыкание)

function multiplyBy(factor) {
  return function (number) {
    return number * factor;
  };
}

let multiplyBy3 = multiplyBy(3);

console.log(
  "Task 9 | factor = 3 | number = 5 | result =",
  multiplyBy3(5)
);

// ================================
// Task 10: IIFE
// ================================
// Немедленно вызываемая функция

(function () {
  console.log(
    "Task 10 | IIFE executed immediately"
  );
})();