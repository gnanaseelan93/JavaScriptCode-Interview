function reverseArray(arr) {

    if(Array.isArray(arr)===false || arr.length===0) return null;
    const reversedArray = [];
    for (let i=arr.length-1; i>=0; i--) {
        reversedArray.push(arr[i]);
    }
    return reversedArray;

// Alternatively, using built-in functions
    //return arr.slice().reverse();

}

const input = [5, 6, 7, 8];
console.log(reverseArray(input)); // should return [8, 7, 6, 5]
