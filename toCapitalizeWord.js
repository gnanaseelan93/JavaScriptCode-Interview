function toCapitalizeWord(word) {
    if (typeof word !== 'string' || word.length === 0) return null;
    if (word.length === 1) return word.toLocaleUpperCase();

    const wordArray = word.split(' '); // space as delimiter
    const toCapitalizeWordArray = wordArray.map(word=>word.charAt(0).toLocaleUpperCase()+ word.slice(1));
    return toCapitalizeWordArray.join(' ');
 // Alternatively, using for loop
 /*
    const wordArray = word.split(' ');
    let toCapitalizeWordArray = [];
    for (let i = 0; i < wordArray.length; i++) {
        const capitalizedWord = wordArray[i].charAt(0).toLocaleUpperCase() + wordArray[i].slice(1);
        toCapitalizeWordArray.push(capitalizedWord);
    }
    return toCapitalizeWordArray.join(' ');
 */

    // Alternatively, using for..of loop
    /*  
    const wordArray = word.split(' ');
    let toCapitalizeWordArray = [];
    for (let word of wordArray){
        const capitalizedWord = word.charAt(0).toLocaleUpperCase() + word.slice(1);
        toCapitalizeWordArray.push(capitalizedWord);
    }
    return toCapitalizeWordArray.join(' ');
    */

}

const word = 'hello geeks';
console.log(toCapitalizeWord(word)); // should return "Hello Geeks"