function countVowels(str){
    if (typeof str !== "string" || str.length === 0) return null;
    const vowel ="aeiou"

    // method 1
    //const countWord = str.split("").filter(c=>vowel.includes(c))
    //return countWord.length;

    // Method- foreach

    let count = 0;
    const splitArry = str.split("");
    for(let c of splitArry){
        if(vowel.includes(c)){
            count ++;
        }
    }
    return count;

}

console.log(countVowels("hello geek"));