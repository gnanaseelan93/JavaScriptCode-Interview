function lastElementOfArray(arr) {
    if (!Array.isArray(arr) || arr.length === 0) return null;
    return arr[arr.length - 1];
}

const input = [10, 20, 30, 40, 50];
console.log(lastElementOfArray(input)); // should return 50