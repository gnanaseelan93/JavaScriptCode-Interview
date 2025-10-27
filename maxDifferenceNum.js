function maxDifferenceNum(arr) {
    if (!Array.isArray(arr) || arr.length === 0) return null;
    if (arr.length === 1) return 0; // If only one element, max difference is 0

    // method 1: using Math functions
    // const maxNum = Math.max(...arr);
    // const minNum = Math.min(...arr);
    // return maxNum - minNum;

    // Alternatively, using for loop
    let maxNum = arr[0];
    let minNum = arr[0];
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > maxNum) {
            maxNum = arr[i];
        }
        if (arr[i] < minNum) {
            minNum = arr[i];
        }
    }
    return maxNum - minNum;
}

const input = [1, 2, 3, 10, 4];
console.log(maxDifferenceNum(input)); // should return 9 (10 - 1)