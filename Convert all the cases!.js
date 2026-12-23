/*
In this kata, you will make a function that converts between camelCase, snake_case, and kebab-case.
You must write a function that changes to a given case. It must be able to handle all three case types:

js> changeCase("snakeCase", "snake")
"snake_case"
js> changeCase("some-lisp-name", "camel")
"someLispName"
js> changeCase("map_to_all", "kebab")
"map-to-all"
js> changeCase("doHTMLRequest", "kebab")
"do-h-t-m-l-request"
js> changeCase("invalid-inPut_bad", "kebab")
undefined
js> changeCase("valid-input", "huh???")
undefined
js> changeCase("", "camel")
""

Your function must deal with invalid input as shown, though it will only be passed strings. Furthermore, all valid identifiers will be lowercase except when necessary, in other words on word boundaries in camelCase.
*/

function changeCase(identifier, targetCase) {
  const validTargets = ['camel', 'snake', 'kebab'];
  if (!validTargets.includes(targetCase)) return undefined;
  if (identifier === '') return '';

  const hasUnderscore = identifier.includes('_');
  const hasDash = identifier.includes('-');

  if (hasUnderscore && hasDash) return undefined;

  let words;
  if (hasUnderscore) {
    if (/[A-Z]/.test(identifier) || /^_|_$|__/.test(identifier)) return undefined;
    words = identifier.split('_');
  } else if (hasDash) {
    if (/[A-Z]/.test(identifier) || /^-|-$|--/.test(identifier)) return undefined;
    words = identifier.split('-');
  } else {
    if (/^[A-Z]/.test(identifier)) return undefined;
    words = identifier.split(/(?=[A-Z])/);
  }

  const lower = words.map(w => w.toLowerCase());

  if (targetCase === 'snake') return lower.join('_');
  if (targetCase === 'kebab') return lower.join('-');
  return lower.map((w, i) => i === 0 ? w : w[0].toUpperCase() + w.slice(1)).join('');
}

console.log(changeCase("snakeCase", "snake")); // "snake_case"
console.log(changeCase("some-lisp-name", "camel")); // "someLispName"
console.log(changeCase("map_to_all", "kebab")); // "map-to-all"
console.log(changeCase("doHTMLRequest", "kebab")); // "do-h-t-m-l-request"
console.log(changeCase("invalid-inPut_bad", "kebab")); // undefined
console.log(changeCase("valid-input", "huh???")); // undefined
console.log(changeCase("", "camel")); // "" 
