function isPalindrome(str) {
    if (typeof str !== 'string') return false;
    if (str.length <= 0) return false;

    const reverseStr = str.split("").reverse().join("");
    console.log(reverseStr); //racecar
    return str.toLowerCase() === reverseStr.toLowerCase()

}

console.log(isPalindrome("Racecar")); // should return true
console.log(isPalindrome("Seelan")); // should return false