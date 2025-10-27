function findNonRepeatedCharacter(str) {
  if (typeof str !== "string" || str.length === 0) {
    return null; // invalid input
  }
  const charCount = {};

  str.split("").forEach((char) => {
    if (charCount[char]) {
      charCount[char] += 1;
    } else {
      charCount[char] = 1;
    }
  });

  for (let char of str) { // for...of to maintain order
    if (charCount[char] === 1) {// bug fixed here
      return char;// return the character itself
    }
  }

  for (let char in str) { // for...in does not maintain order
    if (charCount[str[char]] === 1) { // bug fixed here
      return str[char];// return the character itself
    }
  }

  return null; // no non-repeated character found
}

const inputStr = "GeeksForGeeks";
console.log(findNonRepeatedCharacter(inputStr)); // should return "F"
