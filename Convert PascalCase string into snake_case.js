/*
Complete the function/method so that it takes a PascalCase string and returns the string in snake_case notation. 
Lowercase characters can be numbers. If the method gets a number as input, it should return a string.

Examples:
"TestController"  -->  "test_controller"
"MoviesAndBooks"  -->  "movies_and_books"
"App7Test"        -->  "app7_test"
1                 -->  "1"
*/
function toUnderscore(string) {
  if (typeof string === 'number') return String(string);

  return string
    .replace(/([A-Z])/g, '_$1')
    .replace(/^_/, '')
    .toLowerCase();
}

console.log(toUnderscore('A123aaa123AAA123')); //'a123aaa123_a_a_a123'
console.log(toUnderscore('AAA')); //'a_a_a'
console.log(toUnderscore('TestController')); //'test_controller'
console.log(toUnderscore('ThisIsBeautifulDay')); //'this_is_beautiful_day'
console.log(toUnderscore('Am7Days')); //'am7_days'
console.log(toUnderscore('My3CodeIs4TimesBetter')); //'my3_code_is4_times_better'
console.log(toUnderscore(5)); //'5'
