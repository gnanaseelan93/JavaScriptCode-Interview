function swithCaseExample(text) {
    if (typeof text !== 'string' || text.length === 0) return null;

    switch(text){
        case 'hello':
            return 'HELLO';
        case 'world':
            return 'WORLD';
        case 'javascript':
            return 'JAVASCRIPT';
        default:
            return text.toLocaleUpperCase();
    }
}

const input = "banana";
console.log(swithCaseExample(input)); // should return "BANANA"
