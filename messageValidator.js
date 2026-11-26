// Given a message string and a validation string, determine if the message is valid.
// - A message is valid if each word in the message starts with the corresponding letter in the validation string, in order.
// - Letters are case-insensitive.
// - Words in the message are separated by single spaces.

function isValidMessage(message, validator){
  message = message.toLowerCase();
  validator = validator.toLowerCase();  

  let words = message.split(" ")
  // console.log(words)
  // if the length is not match then simply return false 
  if(words.length !== validator.length){
    return false;
  }
  for(let i = 0; i < words.length; i++){
    if(words[i][0] !== validator[i]){
      return false;
    }
  }
  return true;
}

console.log(isValidMessage("hello world", "hw"));
// true

console.log(isValidMessage("ALL CAPITAL LETTERS", "acl"));
// true

console.log(isValidMessage("Coding challenge are boring.", "cca"));
// false

console.log(isValidMessage("The quick brown fox jumps over the lazy dog.", "TQBFJOTLD"));
// true

console.log(isValidMessage("The quick brown fox jumps over the lazy dog.", "TQBFJOTLDT"));
// false