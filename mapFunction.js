function mapFunction(arr) {
    if (!Array.isArray(arr) || arr.length === 0) return null;
    const mappedArray = arr.map(item => item * 2);
    return mappedArray;
}

const input = [1, 2, 3, 4, 5];
console.log(mapFunction(input)); // should return [2, 4, 6, 8, 10]