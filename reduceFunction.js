
const arr = [1, 2, 3, 4, 5];

const reducedValue =arr.reduce((a,b)=> a+b,0) // initial value is 0
console.log(reducedValue); // should return 15


//repeate string
const str="hello";
const repeatedStr = str.repeat(3);
console.log(repeatedStr); // should return "hellohellohello"


//check the out put 1 +'2'

const output = 1 + '2'; // 1 is number and '2' is string . In addition , JS converts number to string and concatenates them. So, '1' + '2' = '12'
console.log(output); // should return "12"

//check === 
const isEqual = 1 === '1'; // 1 is number and '1' is string . So, they are not strictly equal.defferent data types
console.log(isEqual); // should return false

//check ==
// but if we use == it will return true as it does type conversion before comparison
const isLooselyEqual2 = 1 == '1'; // will return true
console.log(isLooselyEqual2); // should return true


//check '6' - 3
const subtractionOutput = '6' - 3; // '6' is string but in subtraction JS converts it to number 6. So, 6 -3 =3
console.log(subtractionOutput); // should return 3

//check '6' + 3
const additionOutput = '6' + 3; //'6' is string and in addition JS treats it as string concatenation. So, '6' + '3' = '63'
console.log(additionOutput); // should return "63"

//check  6 - '3'
const subtractionOutput2 = 6 - '3'; // '3' is string but in subtraction JS converts it to number 3. So, 6 -3 =3
console.log(subtractionOutput2); // should return 3


//check null == undefined
const isLooselyEqual = null == undefined; // null and undefined are loosely equal
console.log(isLooselyEqual); // should return true

//check null === undefined
const isStrictlyEqual = null === undefined; // null and undefined are not strictly equal
console.log(isStrictlyEqual); // should return false