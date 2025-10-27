function findLargestNum(arr) {
    if(arr.length ===0) return null;

    let largest = arr[0]
    arr.forEach(num=>{
        if(num>largest){
            largest = num
        }
    })
    
    return largest;
    // return Math.max(...arr);

}

const arr = [3, 5, 7, 2, 8];

console.log(findLargestNum(arr)); // should return 8
console.log(findLargestNum([])); // should return null