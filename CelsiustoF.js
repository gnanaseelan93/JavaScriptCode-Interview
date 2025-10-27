function celesiusToF(celsius) {
    if (typeof celsius !== 'number') return null;
    //Fahrenheit=(Celsius×9/5)+32
    return (celsius *9/5) +32;
}

console.log(celesiusToF(0)); // should return 32
console.log(celesiusToF(100)); // should return 212