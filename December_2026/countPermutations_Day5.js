// Given a string, return the number of distinct permutations that can be formed from its characters.

// - A permutation is any reordering of the characters in the string.
// - Do not count duplicate permutations.
// - If the string contains repeated characters, repeated arrangements should only be counted once.
// - The string will contain only letters (`A-Z`, `a-z`).

// For example, given `"abb"`, return `3` because there's three unique ways to arrange the letters: `"abb"`, `"bab"`, and `"bba"`.

// ## Tests:

// - Waiting:1. `countPermutations("abb")` should return `3`.
// - Waiting:2. `countPermutations("abc")` should return `6`.
// - Waiting:3. `countPermutations("racecar")` should return `630`.
// - Waiting:4. `countPermutations("freecodecamp")` should return `39916800`.
// Dry run: countPermutations("abb")
// Step 1: Count character frequency
// {
//   a: 1,
//   b: 2
// }


// Step 2: Calculate factorial of string length

// There are 3 characters, so total arrangements are 3! = 6.

// Step 3: Divide by factorial of repeated characters
// - a appears once → 1! = 1
// - b appears twice → 2! = 2
// Therefore:
// \[
// \frac{3!}{1!\times 2!} = \frac{6}{2} = 3
// \]

function countPermutations(str) {
  // function to calculate factorial
  function factorial(n){
    let result = 1;
    for(let i = 1; i <= n; i++){
      result = result * i;
    }
    return result;
  }

  // count each character 
  let count = {}
  for(let i = 0; i < str.length; i++){
    let char = str[i];
    if(count[char]){
      count[char]++;
    }
    else{
      count[char] = 1;
    }
  }

  // calculate total factorial
  let total = factorial(str.length);

  // divide by repeated char factorials
  for(let char in count){
    total = total / factorial(count[char]) 
  }

  return total;
}
