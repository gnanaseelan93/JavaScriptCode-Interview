function uniqueCharacters(str) {
  if (!typeof str === "string" || str.length === 0) return null;
  //Method -1
  //return [...new Set(str)].join('')

  //Method - 2
  const uniqueArray = [];
  for (let i = 0; i <= str.length; i++) {
    if (!uniqueArray.includes(str[i])) {
      uniqueArray.push(str[i]);
    }
  }
  return uniqueArray.join("");
}
console.log(uniqueCharacters("geeksforgeeks"));
