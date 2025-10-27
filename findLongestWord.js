function findLongestWord(words) {
    if (typeof words !== 'string' || words.length === 0) return null;

    //Method 1: Using built-in functions
    const wordArray = words.split(' '); // space as delimiter
    let longestWord = '';
    for (let word of wordArray){
        if(word.length>longestWord.length){
            longestWord = word;
        }
    }
    return longestWord;

    //Method 2: Using reduce function
    /*
    return words.split(' ').reduce((longest, currentWord) => {
        return currentWord.length > longest.length ? currentWord : longest;
    }, '');
    */

    //Method 3: Using for loop
    /*
    const wordArray = words.split(' ');
    let longestWord = '';
    for (let i = 0; i < wordArray.length; i++) {
        if (wordArray[i].length > longestWord.length) {
            longestWord = wordArray[i];
        }
    }
    return longestWord;
    */
    
}

const words = 'GeeksForGeeks is great';
console.log(findLongestWord(words)); // should return "GeeksForGeeks"