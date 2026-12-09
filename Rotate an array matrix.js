/*
Write a function that rotates a two-dimensional array (a matrix) either clockwise or anti-clockwise by 90 degrees, and returns the rotated array.
The function accepts two parameters: a matrix, and a string specifying the direction or rotation. The direction will be either "clockwise" or "counter-clockwise".

Examples
For matrix:
[
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9]
]
Clockwise rotation:
[
  [7, 4, 1],
  [8, 5, 2],
  [9, 6, 3]
]
Counter-clockwise rotation:
[
  [3, 6, 9],
  [2, 5, 8],
  [1, 4, 7]
]
*/

function rotate(matrix, direction) {
  if (matrix.length === 0) return [];
        
  const n = matrix.length;
  const m = matrix[0].length;
  const result = Array.from({ length: m }, () => Array(n));
        
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < m; c++) {
      if (direction === 'clockwise') {
        result[c][n - 1 - r] = matrix[r][c];
      } else {
        result[m - 1 - c][r] = matrix[r][c];
      }
    }
  }
  
  return result;
}

let matrix1 = [
  [1,2,3],
	[4,5,6],
	[7,8,9]
];
console.log(rotate(matrix1, 'counter-clockwise')); // [[3,6,9],[2,5,8],[1,4,7]]
console.log(rotate(matrix1, 'clockwise')); // [[7,4,1],[8,5,2],[9,6,3]]
    
let matrix2 = [
  [1,2,3],
	[4,5,6],
	[7,8,9],
	[10,11,12]
];
console.log(rotate(matrix2, 'counter-clockwise')); // [[3,6,9,12],[2,5,8,11],[1,4,7,10]]
console.log(rotate(matrix2, 'clockwise')); // [[10,7,4,1],[11,8,5,2],[12,9,6,3]]

let matrix3 = [
  [1,2,3] 
];
console.log(rotate(matrix3, 'counter-clockwise')); // [[3],[2],[1]]
console.log(rotate(matrix3, 'clockwise')); // [[1],[2],[3]]
