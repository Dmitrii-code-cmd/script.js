// ================================
// Task 1: Simple If Statement
// ================================
let number = 5;
let result1;

if (number > 0) {
  result1 = "Positive";
} else {
  result1 = "Not positive";
}

console.log("Task 1 | number =", number, "| result =", result1);

// ================================
// Task 2: If-Else Statement
// ================================
function checkAdult(age) {
  return age >= 18 ? "Adult" : "Not adult";
}

let ageInput = 16;
console.log(
  "Task 2 | age =",
  ageInput,
  "| result =",
  checkAdult(ageInput)
);

// ================================
// Task 3: Nested If Statements
// ================================
let grade = "B";
let gradeResult;

if (grade === "A") {
  gradeResult = "Excellent";
} else if (grade === "B") {
  gradeResult = "Good";
} else if (grade === "C") {
  gradeResult = "Average";
} else {
  gradeResult = "Needs Improvement";
}

console.log(
  "Task 3 | grade =",
  grade,
  "| result =",
  gradeResult
);

// ================================
// Task 4: Switch Statement
// ================================
function getDayName(day) {
  switch (day) {
    case 1: return "Monday";
    case 2: return "Tuesday";
    case 3: return "Wednesday";
    case 4: return "Thursday";
    case 5: return "Friday";
    case 6: return "Saturday";
    case 7: return "Sunday";
    default: return "Invalid day";
  }
}

let dayNumber = 5;
console.log(
  "Task 4 | day number =",
  dayNumber,
  "| result =",
  getDayName(dayNumber)
);

// ================================
// Task 5: Ternary Operator
// ================================
let num = 10;
let evenOrOdd = (num % 2 === 0) ? "even" : "odd";

console.log(
  "Task 5 | number =",
  num,
  "| result =",
  evenOrOdd
);

// ================================
// Task 6: Logical AND (&&)
// ================================
let age = 20;
let hasLicense = true;

let driveResult =
  (age > 18 && hasLicense) ? "Can drive" : "Cannot drive";

console.log(
  "Task 6 | age =",
  age,
  "| hasLicense =",
  hasLicense,
  "| result =",
  driveResult
);

// ================================
// Task 7: Logical OR (||)
// ================================
function canAccess(isAdmin, isOwner) {
  return (isAdmin || isOwner) ? "Access granted" : "Access denied";
}

let isAdmin = false;
let isOwner = true;

console.log(
  "Task 7 | isAdmin =",
  isAdmin,
  "| isOwner =",
  isOwner,
  "| result =",
  canAccess(isAdmin, isOwner)
);

// ================================
// Task 8: Multiple Conditions
// ================================
function isValidPassword(password) {
  let hasUpper = /[A-Z]/.test(password);
  let hasNumber = /[0-9]/.test(password);
  let hasSpecial = /[!@#$%^&*]/.test(password);

  return (
    password.length >= 8 &&
    hasUpper &&
    hasNumber &&
    hasSpecial
  ) ? "Valid" : "Invalid";
}

let password = "Test@123";

console.log(
  "Task 8 | password =",
  password,
  "| result =",
  isValidPassword(password)
);

// ================================
// Task 9: Switch with Fall-through
// ================================
function getSeason(month) {
  switch (month) {
    case 12:
    case 1:
    case 2:
      return "Winter";
    case 3:
    case 4:
    case 5:
      return "Spring";
    case 6:
    case 7:
    case 8:
      return "Summer";
    case 9:
    case 10:
    case 11:
      return "Autumn";
    default:
      return "Invalid month";
  }
}

let month = 4;
console.log(
  "Task 9 | month =",
  month,
  "| result =",
  getSeason(month)
);

// ================================
// Task 10: Complex Conditional Logic
// ================================
function getDiscount(isMember, amount, hasCoupon) {
  return (isMember && (amount > 100 || hasCoupon))
    ? "Discount applied"
    : "No discount";
}

let isMember = true;
let amount = 80;
let hasCoupon = true;

console.log(
  "Task 10 | isMember =",
  isMember,
  "| amount =",
  amount,
  "| hasCoupon =",
  hasCoupon,
  "| result =",
  getDiscount(isMember, amount, hasCoupon)
);
