function toUpperCaseArray(arr) {
    if (!Array.isArray(arr) || arr.length === 0) return null;

    const upperCaseArray = arr.map(item => {
        if (typeof item === 'string') {
            return item.toLocaleUpperCase();
        }else   {
            return item;
        }
    });
    return upperCaseArray;
}

const input = ['hello', 'world', 'test' , 123 ,"!@#"];
console.log(toUpperCaseArray(input)); // should return ['HELLO', 'WORLD', 'TEST', 123, '!@#']