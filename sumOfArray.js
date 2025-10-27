function sumOfArray(arr) {

    //Method 1: Using reduce
    //const sum = arr.reduce((a,b)=>a+b,0); // initial value is 0
   
   // Method 2: Using forEach
    let sum =0;
    arr.forEach(num=>{
        sum += num;
    });

     return sum;
}


const arr = [1, 2, 3, 4, 5];
const total = sumOfArray(arr);
console.log(total); // should return 15