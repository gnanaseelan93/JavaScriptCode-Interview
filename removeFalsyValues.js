function removeFalsyValues(arr) {
    if (!Array.isArray(arr) || arr.length === 0) return null;

    // Method 1: Using filter function
    const truthyArray = arr.filter(item => item);
    return truthyArray;

    // Alternatively, using built-in functions
    // return arr.filter(Boolean);

    
    // Alternatively, using for loop

    // const truthyArray = [];
    // for (let i = 0; i < arr.length; i++) {
    //     if (arr[i]) {
    //         truthyArray.push(arr[i]);
    //     }
    // }
    // return truthyArray;
    
}

const input = [0, 1, false,true , 2, '', 3, null, 'hello', undefined, NaN, 'world'];
console.log(removeFalsyValues(input)); // should return [1, 2, 3, 'hello', 'world']