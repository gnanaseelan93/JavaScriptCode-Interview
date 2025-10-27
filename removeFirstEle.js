function removeFirstEle(arr) {

    if(arr.length === 0) return [];
    return arr.slice(1); // returns a new array without the first element

}
const arr = [1, 2, 3, 4];
console.log(removeFirstEle(arr)); // should return [2, 3, 4]
