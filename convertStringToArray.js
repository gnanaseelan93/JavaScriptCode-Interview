function convertStringToArray(str) {
    if(typeof str !=='string' || str.length ===0) return null;
    return str.split(" "); // shoud put space as delimiter other than "" it will split each character
}

const input = "apple banana cherry";
console.log(convertStringToArray(input)); // should return ['apple', 'banana', 'cherry']