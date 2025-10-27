function checkStringContains(mainStr, subStr) {
    if (typeof mainStr !== 'string' || typeof subStr !== 'string') return false;
    return mainStr.includes(subStr);
}

const mainStr = "hello world";
const subStr = "O";
console.log(checkStringContains(mainStr.toLowerCase(), subStr.toLowerCase())); // should return true
console.log(checkStringContains(mainStr, "planet")); // should return false
