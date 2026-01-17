let width = 5;
let height = 10;
let area = width * height;

console.log(
  "Task 1 | width =",
  width,
  "| height =",
  height,
  "| area =",
  area
);

// ================================
// Task 2: Comparison Operators
// ================================
function compareNumbers(a, b) {
  if (a > b) {
    return a + " is greater";
  } else if (b > a) {
    return b + " is greater";
  } else {
    return "Numbers are equal";
  }
}

let num1 = 8;
let num2 = 12;

console.log(
  "Task 2 | a =",
  num1,
  "| b =",
  num2,
  "| result =",
  compareNumbers(num1, num2)
);

// ================================
// Task 3: Logical Operators (AND)
// ================================
let number3 = 50;
let inRange = number3 > 10 && number3 < 100;

console.log(
  "Task 3 | number =",
  number3,
  "| greater than 10 AND less than 100 =",
  inRange
);

// ================================
// Task 4: Modulo Operator
// ================================
function getRemainder(a, b) {
  return a % b;
}

let a4 = 10;
let b4 = 3;

console.log(
  "Task 4 | a =",
  a4,
  "| b =",
  b4,
  "| remainder =",
  getRemainder(a4, b4)
);

// ================================
// Task 5: String Concatenation
// ================================
let str1 = "JavaScript";
let str2 = " is ";
let str3 = "awesome";

let fullString = str1 + str2 + str3;

console.log(
  "Task 5 | result =",
  fullString
);

// ================================
// Task 6: Increment Operator
// ================================
function incrementCounter(counter) {
  counter++;
  return counter;
}

let counterValue = 0;

console.log(
  "Task 6 | initial =",
  counterValue,
  "| after increment =",
  incrementCounter(counterValue)
);

// ================================
// Task 7: NOT Operator (!=)
// ================================
let value = 7;
let checkNumber = 10;
let notEqual = value !== checkNumber;

console.log(
  "Task 7 | value =",
  value,
  "| not equal to",
  checkNumber,
  "=",
  notEqual
);

// ================================
// Task 8: Ternary Operator
// ================================
function checkAge(age) {
  return age >= 18 ? "Adult" : "Minor";
}

let age8 = 16;

console.log(
  "Task 8 | age =",
  age8,
  "| result =",
  checkAge(age8)
);

// ================================
// Task 9: Assignment Operator (Swap)
// ================================
let x = 5;
let y = 10;

console.log("Task 9 | before swap | x =", x, "| y =", y);

// Используем временную переменную
let temp = x;
x = y;
y = temp;

console.log("Task 9 | after swap | x =", x, "| y =", y);

// ================================
// Task 10: Nullish Coalescing Operator (??)
// ================================
function getUserName(name) {
  return name ?? "Default User";
}

let userName1 = null;
let userName2 = "Alex";

console.log(
  "Task 10 | name =",
  userName1,
  "| result =",
  getUserName(userName1)
);

console.log(
  "Task 10 | name =",
  userName2,
  "| result =",
  getUserName(userName2)
);