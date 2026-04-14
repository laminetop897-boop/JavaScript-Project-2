// ================= STRING FUNCTIONS =================

// Reverse a string
function reverseString(str) {
  return str.split("").reverse().join("");
}

// Count characters
function countCharacters(str) {
  return str.length;
}

// Capitalize words
function capitalizeWords(sentence) {
  return sentence
    .split(" ")
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}


// ================= ARRAY FUNCTIONS =================

// Find max and min
function findMaxMin(arr) {
  return {
    max: Math.max(...arr),
    min: Math.min(...arr)
  };
}

// Sum of array
function sumArray(arr) {
  return arr.reduce((sum, num) => sum + num, 0);
}

// Filter array (example: numbers > 5)
function filterArray(arr) {
  return arr.filter(num => num > 5);
}


// ================= MATHEMATICAL FUNCTIONS =================

// Factorial
function factorial(n) {
  if (n === 0 || n === 1) return 1;
  return n * factorial(n - 1);
}


// ================= TESTING =================

console.log("Reverse:", reverseString("hello"));
console.log("Count:", countCharacters("hello"));
console.log("Capitalize:", capitalizeWords("hello world"));

console.log("Max/Min:", findMaxMin([1, 5, 10, 2]));
console.log("Sum:", sumArray([1, 2, 3, 4]));
console.log("Filter:", filterArray([1, 6, 3, 8, 2]));

console.log("Factorial:", factorial(5));