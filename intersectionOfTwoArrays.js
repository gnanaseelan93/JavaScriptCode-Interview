function intersectionOfTwoArrays(arr1, arr2) {

    // method 1: using filter and includes
    const intersectionArray = arr1.filter((num)=> arr2.includes(num));
    return intersectionArray;

    // method 2: using Set
    // const set1 = new Set(arr1);
    // const intersectionArray2 = arr2.filter((num)=> set1.has(num));
    // return intersectionArray2;

    // method 3: using for loop
    // const intersectionArray3 = [];
    // for(let i=0; i< arr1.length; i++){
    //     if(arr2.includes(arr1[i])){
    //         intersectionArray3.push(arr1[i]);
    //     }
    // }
    // return intersectionArray3;
    
}

const arr1 = [1, 2, 3, 4];
const arr2 = [3, 4, 5, 6];
console.log(intersectionOfTwoArrays(arr1, arr2)); // should return [3, 4]