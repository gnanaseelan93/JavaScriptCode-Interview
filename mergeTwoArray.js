function mergeTwoArrays(arr1, arr2) {
 // method 1: using concat
 //return arr1.concat(arr2);
 
// method 2: using spread operator
 return [...arr1, ...arr2];

// method 3: using for loop
// const mergedArray = [];
// for (let i = 0; i < arr1.length; i++) {
//     mergedArray.push(arr1[i]);
// }
// for (let j = 0; j < arr2.length; j++) {
//     mergedArray.push(arr2[j]);
// }
// return mergedArray;
}


const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];
console.log(mergeTwoArrays(arr1, arr2)); // should return [1, 2, 3, 4, 5, 6]