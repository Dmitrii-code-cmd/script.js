// ================================
// Task 1: Variable Declaration and Types
// ================================

// var — имеет функциональную область видимости
var nameVar = "Dmitri";

// let — блочная область видимости
let ageLet = 20;

// const — значение нельзя переназначить
const isStudentConst = true;

console.log("Task 1 | var name =", nameVar);
console.log("Task 1 | let age =", ageLet);
console.log("Task 1 | const isStudent =", isStudentConst);

// Пример различий области видимости
if (true) {
  var varInside = "I am var";
  let letInside = "I am let";
  const constInside = "I am const";

  console.log("Inside block:", varInside, letInside, constInside);
}

// var доступна вне блока
console.log("Outside block | varInside =", varInside);

// let и const вне блока вызовут ошибку (поэтому не используем)
// console.log(letInside);
// console.log(constInside);

// ================================
// Task 2: Constant vs Variable
// ================================
const PI = 3.14159;
let radius = 5;

let area = PI * radius * radius;
let circumference = 2 * PI * radius;

console.log("Task 2 | radius =", radius);
console.log("Task 2 | area =", area);
console.log("Task 2 | circumference =", circumference);

// Попытка переназначить константу вызовет ошибку
// PI = 3.14; // ❌ TypeError

// ================================
// Task 3: Type Conversion
// ================================
let intString = "42";
let floatString = "3.14";

let numberFromParseInt = parseInt(intString);
let numberFromParseFloat = parseFloat(floatString);
let numberFromNumber1 = Number(intString);
let numberFromNumber2 = Number(floatString);

console.log("Task 3 | parseInt('42') =", numberFromParseInt);
console.log("Task 3 | parseFloat('3.14') =", numberFromParseFloat);
console.log("Task 3 | Number('42') =", numberFromNumber1);
console.log("Task 3 | Number('3.14') =", numberFromNumber2);

// ================================
// Task 4: Variable Naming and Scope
// ================================

// Глобальная переменная
var globalVar = "Global";

function scopeExample() {

  // Локальная переменная
  let localLet = "Local";

  if (true) {
    var functionScoped = "var inside if";
    let blockScopedLet = "let inside if";
    const blockScopedConst = "const inside if";

    console.log(
      "Inside if:",
      functionScoped,
      blockScopedLet,
      blockScopedConst
    );
  }

  // var доступна за пределами блока if
  console.log("Outside if | var =", functionScoped);

  // let и const недоступны вне блока
  // console.log(blockScopedLet);   // ❌ ошибка
  // console.log(blockScopedConst); // ❌ ошибка
}

scopeExample();

// ================================
// Task 5: Multiple Declarations (Destructuring)
// ================================

// Деструктуризация массива
let [a, b, c, d, e] = [10, 20, 30, 40, 50];

console.log("Task 5 | before swap:", a, b, c, d, e);

// Меняем значения местами
[a, b, c, d, e] = [e, d, c, b, a];

console.log("Task 5 | after swap:", a, b, c, d, e);
