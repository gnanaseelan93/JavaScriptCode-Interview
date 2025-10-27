function unionOfTwoArrays(arr1, arr2) {
    if(!Array.isArray(arr1) || !Array.isArray(arr2)) return null;
    if (arr1.length ===0) return arr2;
    if (arr2.length ===0) return arr1;

    // method 1: using filter and includes to remove duplicates from arr1
    const filteredArray  = arr1.filter((num)=>!arr2.includes(num));
    //return [...filteredArray, ...arr2];

    // method 2: using Set. Set automatically removes duplicates
    const set = new Set([...arr1,...arr2])
    return Array.from(set);
}


const arr1 = [1, 2, 3, 4];
const arr2 = [3, 4, 5, 6];
console.log(unionOfTwoArrays(arr1, arr2)); // should return [1, 2, 3, 4, 5, 6]