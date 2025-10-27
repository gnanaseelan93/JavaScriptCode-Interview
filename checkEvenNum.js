function checkEvenNum(num) {
    if (typeof num !== 'number'|| !Number.isInteger(num) || num < 0) return null;
    if (num === 0) return true;
    if (num === 1) return false;

    // if (num % 2 === 0) {
    //     return true;
    // } else {
    //     return false;
    // }

    return num % 2 === 0;
}

console.log(checkEvenNum(4)); // should return true
console.log(checkEvenNum(7)); // should return false