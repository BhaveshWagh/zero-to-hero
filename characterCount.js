// Character Count
// Given a sentence string, return an array with a count of each character in alphabetical order.
// - Treat upper and lowercase letters as the same letter when counting.
// - Ignore numbers, spaces, punctuation, etc.
// - Return the count and letter in the format "letter count". For instance, "a 3".
// - All returned letters should be lowercase.
// - Do not return a count of letters that are not in the given string

function countCharacters(sentence) {
  let count = {};

  sentence = sentence.toLowerCase();

  for(let i = 0; i < sentence.length; i++){
    let char = sentence[i];
    // Check if character is an alphabet
    if(char >= 'a' && char <= 'z'){
      if(count[char]){
        count[char]++;
      }
      else{
        count[char] = 1;
      }
    }
  }
  let result = [];

  // let sort characters alphabetically
  let keys = Object.keys(count).sort();

  for(let i = 0; i < keys.length; i++){
    let char = keys[i]
    result.push(char + " " + count[char])
  }
 return result;
}


// Test cases
console.log(countCharacters("hello world"));

console.log(countCharacters("I love coding challenges!"));

console.log(countCharacters("// TODO: Complete this challenge ASAP!"));