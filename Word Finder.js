/*
In this kata you have to extend the dictionary with a method, that returns a list of words matching a pattern.
This pattern may contain letters (lowercase) and placeholders ("?"). A placeholder stands for exactly one arbitrary letter.

Example:

var fruits = new Dictionary(['banana', 'apple', 'papaya', 'cherry']);
fruits.getMatchingWords('lemon');     // must return []
fruits.getMatchingWords('cherr??');   // must return []
fruits.getMatchingWords('?a?a?a');    // must return ['banana', 'papaya']
fruits.getMatchingWords('??????');    // must return ['banana', 'papaya', 'cherry']

Additional Notes:

-the words and patterns are all lowercase
-the order of the returned words doesn't matter
*/

class Dictionary {
  constructor(words) {
    this.words = words;
  }
  
  getMatchingWords(pattern) {
    return this.words.filter(word => {
      if (word.length !== pattern.length) return false;
      return [...pattern].every((ch, i) => ch === '?' || ch === word[i]);
    });
  }
}

var fruits = new Dictionary(['banana', 'apple', 'papaya', 'cherry']);

console.log(fruits.getMatchingWords('lemon')); // []
console.log(fruits.getMatchingWords('cherr??')); // []
console.log(fruits.getMatchingWords('?a?a?a')); // ['banana', 'papaya']
console.log(fruits.getMatchingWords('??????')); // ['banana', 'papaya', 'cherry']
