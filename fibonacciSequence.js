function fibonacciSequence(n) {
    let num1 =0, num2=1, nexnumber;
    const fiboSeq =[];
    
    for (let i=0;i<n;i++){
        fiboSeq.push(num1);
        nexnumber = num1 + num2;
        num1=num2;
        num2=nexnumber;
    }
    return fiboSeq;
}

console.log(fibonacciSequence(7)); // should return [0, 1, 1, 2, 3, 5, 8]