// // Given two arrays, return a new array containing the symmetric difference of them.
// - The symmetric difference between two sets is the set of values that appear in either set, but not both.
// - Return the values in the order they first appear in the input arrays.
// Tests:
// - Waiting:1. difference([1, 2, 3], [3, 4, 5]) should return [1, 2, 4, 5].
// - Waiting:2. difference(["a", "b"], ["c", "b"]) should return ["a", "c"].
// - Waiting:3. difference([1, "a", 2], [2, "b", "a"]) should return [1, "b"].
// - Waiting:4. difference([1, 3, 5, 7, 9], [1, 2, 3, 4, 5, 6, 7, 8, 9]) should return [2, 4, 6, 8].

function difference(arr1, arr2) {
  let result = [];

  for(let i = 0; i < arr1.length; i++){
    if(!arr2.includes(arr1[i])){
      result.push(arr1[i])
    }
  }
  for(let i = 0; i < arr2.length; i++){
    if(!arr1.includes(arr2[i])){
      result.push(arr2[i])
    }
  }
  return result;
}

console.log(difference([1, 2, 3], [3, 4, 5]));
// [1, 2, 4, 5]

console.log(difference(["a", "b"], ["c", "b"]));
// ["a", "c"]

console.log(difference([1, "a", 2], [2, "b", "a"]));
// [1, "b"]

console.log(difference([1, 3, 5, 7, 9], [1, 2, 3, 4, 5, 6, 7, 8, 9]));
// [2, 4, 6, 8]
