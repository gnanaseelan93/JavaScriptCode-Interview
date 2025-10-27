function removeDuplicate(arr) {
  if (!Array.isArray(arr) || arr.lengh === 0) return null;

  // Method -1 using set
  const set = new Set(arr);
  //return Array.from(set);
  //return [... new Set(arr)]

  //Method -2
  const uniqueArr = [];

  for (let num of arr) {
    if (!uniqueArr.includes(num)) {
      uniqueArr.push(num);
    }
  }

  return uniqueArr;
}
const arr = [5, 2, 5, 6, 6, 7];

console.log(removeDuplicate(arr));
