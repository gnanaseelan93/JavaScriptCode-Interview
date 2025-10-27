function sortArray(arr) {
// Method 1: Using built-in sort function Ascending order
  // return arr.sort((a,b)=> a-b)
   //return arr.sort((a,b)=> b-a) // Descending order

// Method 2: Using Bubble Sort Algorithm
/*
    for (let i = 0; i < arr.length; i++) {
        for (let j = i + 1; j < arr.length; j++) {
            if (arr[i] > arr[j]) {
                // swap the elements
                let temp = arr[i];
                arr[i] = arr[j];
                arr[j] = temp;
            }
        }
    }  
    return arr;
*/

// Method 3: spread operator and Math.min
/*
    const sortedArr = [];
    const tempArr = [...arr]; // create a copy of the original array
    while(tempArr.length >0){
        const min = Math.min(...tempArr);
        sortedArr.push(min);
        const minIndex = tempArr.indexOf(min);
        tempArr.splice(minIndex,1); // remove the min element from tempArr
    }
    return sortedArr;
*/
}



const arr = [5, 3, 8, 1, 2];
console.log(sortArray(arr)); // should return [1, 2, 3, 5, 8]