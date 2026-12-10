// # String Compression

// Given a string sentence, return a compressed version of the sentence where consecutive duplicate words are replaced by the word followed with the number of times it repeats in parentheses.

// - Only consecutive duplicates are compressed.
// - Words are separated by single spaces.

// For example, given `"yes yes yes please"`, return `"yes(3) please"`.

// ## Tests:

// - Waiting:1. `compressString("yes yes yes please")` should return `"yes(3) please"`.
// - Waiting:2. `compressString("I have have have apples")` should return `"I have(3) apples"`.
// - Waiting:3. `compressString("one one three and to the the the the")` should return `"one(2) three and to the(4)"`.
// - Waiting:4. `compressString("route route route route route route tee tee tee tee tee tee")` should return `"route(6) tee(6)"`

function compressString(sentence) {
  let words = sentence.split(" ");
  let result = [];
  let count = 1;

  for(let i = 0; i < words.length; i++){
    if(words[i] === words[i + 1]){
      count++;
    }
    else {
      if(count > 1){
        result.push(words[i] + "(" + count + ")")
      }
      else{
        result.push(words[i])
      }
      count = 1;
    }    
  }
  return result.join(" ");
}

console.log(compressString("yes yes yes please"));
// yes(3) please

console.log(compressString("I have have have apples"));
// I have(3) apples

console.log(compressString("one one three and to the the the the"));
// one(2) three and to the(4)

console.log(compressString("route route route route route route tee tee tee tee tee tee"));
// route(6) tee(6)
