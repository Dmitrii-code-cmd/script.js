let sum = 0;

for (let i = 1; i <= 10; i++) {
  sum += i;
}

console.log(
  "Task 1 | numbers: 1..10 | sum =",
  sum
);

// ================================
// Task 2: Multiplication Table (while)
// ================================
let number = 5;
let i2 = 1;

console.log("Task 2 | Multiplication table for", number);

while (i2 <= 10) {
  console.log(number + " x " + i2 + " = " + (number * i2));
  i2++;
}

// ================================
// Task 3: Reverse String (for)
// ================================
let text = "JavaScript";
let reversed = "";

for (let i = text.length - 1; i >= 0; i--) {
  reversed += text[i];
}

console.log(
  "Task 3 | text =",
  text,
  "| reversed =",
  reversed
);

// ================================
// Task 4: Count Vowels (for...of)
// ================================
let sentence = "JavaScript is awesome";
let vowels = "aeiouAEIOU";
let vowelCount = 0;

for (let char of sentence) {
  if (vowels.includes(char)) {
    vowelCount++;
  }
}

console.log(
  "Task 4 | sentence =",
  sentence,
  "| vowels count =",
  vowelCount
);

// ================================
// Task 5: Factorial (do...while)
// ================================
let factNumber = 5;
let factorial = 1;
let i5 = 1;

do {
  factorial *= i5;
  i5++;
} while (i5 <= factNumber);

console.log(
  "Task 5 | number =",
  factNumber,
  "| factorial =",
  factorial
);

// ================================
// Task 6: Find Maximum (for)
// ================================
let numbers6 = [3, 7, 2, 9, 5];
let max = numbers6[0];

for (let i = 1; i < numbers6.length; i++) {
  if (numbers6[i] > max) {
    max = numbers6[i];
  }
}

console.log(
  "Task 6 | array =",
  numbers6,
  "| max =",
  max
);

// ================================
// Task 7: Filter Even Numbers (for)
// ================================
let numbers7 = [1, 2, 3, 4, 5, 6];
let evenNumbers = [];

for (let i = 0; i < numbers7.length; i++) {
  if (numbers7[i] % 2 === 0) {
    evenNumbers.push(numbers7[i]);
  }
}

console.log(
  "Task 7 | array =",
  numbers7,
  "| even numbers =",
  evenNumbers
);

// ================================
// Task 8: Nested Loop Pattern
// ================================
let size = 5;
let pattern = "";

for (let row = 1; row <= size; row++) {
  let line = "";
  for (let col = 1; col <= size; col++) {
    line += "* ";
  }
  pattern += line + "\n";
}

console.log(
  "Task 8 | 5x5 pattern:\n" + pattern
);

// ================================
// Task 9: Break and Continue
// ================================
console.log("Task 9 | break and continue demo");

for (let i = 1; i <= 10; i++) {

  // Пропускаем чётные числа
  if (i % 2 === 0) {
    continue;
  }

  // Останавливаем цикл, если число больше 7
  if (i > 7) {
    break;
  }

  console.log("Number:", i);
}

// ================================
// Task 10: Array Transformation
// ================================
let originalArray = [1, 2, 3, 4];
let doubledArray = [];

for (let i = 0; i < originalArray.length; i++) {
  doubledArray.push(originalArray[i] * 2);
}

console.log(
  "Task 10 | original =",
  originalArray,
  "| doubled =",
  doubledArray
);