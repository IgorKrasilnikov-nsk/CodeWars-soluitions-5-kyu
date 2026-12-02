/*
You have been speeding on a motorway and a police car had to stop you. The policeman is a funny guy that likes to play games. Before issuing penalty charge notice he gives you a choice to change your penalty.
Your penalty charge is a combination of numbers like: speed of your car, speed limit in the area, speed of the police car chasing you, the number of police cars involved, etc. 
So, your task is to combine the given numbers and make the penalty charge to be as small as possible.
For example, if you are given numbers [45, 30, 50, 1] your best choice is 1304550

Examples:
['45', '30', '50', '1'] => '1304550'
['100', '10', '1'] => '100101'
['32', '3'] => '323'
*/

function penalty(a_list){
  return a_list
    .map(String)
    .sort((a, b) => (a + b < b + a ? -1 : a + b > b + a ? 1 : 0))
    .join('');
}

console.log(penalty(['45', '30', '50', '1'])); // '1304550'
console.log(penalty(['100', '10', '1'])); // '100101'
console.log(penalty(['32', '3'])); // '323'
console.log(penalty(['70', '46', '4', '19'])); // '1944670'
console.log(penalty(['71', '82', '42', '34', '90'])); // '3442718290'
console.log(penalty(['31', '97', '6', '78'])); // '3167897'
