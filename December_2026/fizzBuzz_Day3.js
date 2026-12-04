// Given an integer (`n`), return an array of integers from `1` to `n` (inclusive), replacing numbers that are multiple of:

// - 3 with `"Fizz"`.
// - 5 with `"Buzz"`.
// - 3 and 5 with `"FizzBuzz"`.

// ## Tests:

// - Waiting:1. `fizzBuzz(2)` should return `[1, 2]`.
// - Waiting:2. `fizzBuzz(4)` should return `[1, 2, "Fizz", 4]`.
// - Waiting:3. `fizzBuzz(8)` should return `[1, 2, "Fizz", 4, "Buzz", "Fizz", 7, 8]`.
// - Waiting:4. `fizzBuzz(20)` should return `[1, 2, "Fizz", 4, "Buzz", "Fizz", 7, 8, "Fizz", "Buzz", 11, "Fizz", 13, 14, "FizzBuzz", 16, 17, "Fizz", 19, "Buzz"]`.
// - Waiting:5. `fizzBuzz(50)` should return `[1, 2, "Fizz", 4, "Buzz", "Fizz", 7, 8, "Fizz", "Buzz", 11, "Fizz", 13, 14, "FizzBuzz", 16, 17, "Fizz", 19, "Buzz", 
// "Fizz", 22, 23, "Fizz", "Buzz", 26, "Fizz", 28, 29, "FizzBuzz", 31, 32, "Fizz", 34, "Buzz", "Fizz", 37, 38, "Fizz", "Buzz", 41, "Fizz", 43, 44, "FizzBuzz", 46, 47, "Fizz", 49, "Buzz"]`.


function fizzBuzz(n) {
  let result = [];
  for (let i = 1; i <= n; i++){
    if(i % 3 === 0 && i % 5 === 0){
      result.push('FizzBuzz');
    }
    else if(i % 3 === 0){
      result.push('Fizz');
    }
    else if(i % 5 === 0){
      result.push('Buzz')
    }
    else{
      result.push(i)
    }
  }
  return result;
}

console.log(fizzBuzz(2));
console.log(fizzBuzz(8));
console.log(fizzBuzz(15));
console.log(fizzBuzz(20));
