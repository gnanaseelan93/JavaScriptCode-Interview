function findFactorialNumber(n) {
    if (n < 0) return undefined; // Factorial is not defined for negative numbers
    if (n === 0 || n === 1) return 1; // Factorial of 0 and 1 is 1

    // Iterative approach *************************
    // let factorial = 1;
    // for (let i = 2; i <= n; i++) {
    //     factorial *= i;
    // }
    // return factorial;


    // Recursive approach *************************
  
    return n * findFactorialNumber(n - 1);

}
console.log(findFactorialNumber(7)); // should return 5040
console.log(findFactorialNumber(0)); // should return 1
console.log(findFactorialNumber(-5)); // should return undefined
console.log(findFactorialNumber(3)); // should return 6