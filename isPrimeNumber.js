function isPrimeNumber(num) {
    if(num <=1) return false; // numbers less than or equal to 1 are not prime
    if (num ===2) return true; // 2 is prime number

    // console.log(Math.sqrt(num)); // for num=25 , it will return 5
    for( let i=2 ;i<=num/2 ; i++){ // check divisibility from 2 to num/2 .we can also use i<= Math.sqrt(num)
        if(num %i ===0){
            return false; // num is divisible by i, so it's not prime
        }
    }
    return true; // num is prime


}

console.log(isPrimeNumber(7)); // should return true
console.log(isPrimeNumber(10)); // should return false