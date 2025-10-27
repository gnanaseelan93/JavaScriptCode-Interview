function minimumValArray(arr) {
    if(arr.length ===0) return null;

    // method 1: math.min with spread operator
    const minVal = Math.min(...arr)
    return minVal;

    // method 2: iterate through the array
    /*
    let minVal = arr[0];
    arr.forEach(num=>{
        if(num < minVal){
            minVal = num;
        }
    })
    return minVal;
    */


   // method 3: sort the array and return the first element
   /*
   const sortedArr = arr.sort((a,b)=> a-b);
   return sortedArr[0];
   */
  

}

const arr = [5, 3, 8, 1, 2];
const minVal = minimumValArray(arr);
console.log(minVal); // should return 1