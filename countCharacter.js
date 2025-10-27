function countCharacter(str, char) {
    if (typeof str !== 'string' || typeof char !== 'string' || char.length !== 1) {
        return 0; // invalid input
    }
    const count = str.split("").filter(c=> c.toLowerCase()=== char.toLowerCase()).length;
    return count;

}

const str = "hello worldo";
const Character = "o";
console.log(countCharacter(str, Character)); // should return 2