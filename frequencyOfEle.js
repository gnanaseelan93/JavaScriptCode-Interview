function frequencyOfEle(arr) {
    const frequency = {};

    arr.forEach(num=>{
        if(frequency[num]){
            frequency[num] +=1;
        }
        else{
            frequency[num] =1;
        }
    })
    return frequency;
}

const arr = [1, 2, 2, 3, 3, 3, 4,4];
const frequency = frequencyOfEle(arr);
console.log(frequency); // should return { '1': 1, '2': 2, '3': 3, '4': 2 }


// Using Map to store frequency of elements *************************
const freqMap = new Map();

 arr.forEach(num=>{
    if(freqMap.has(num)){
        freqMap.set(num, freqMap.get(num)+1);
    }
    else{
        freqMap.set(num,1);
    }
});

console.log(freqMap); // should return Map { 1 => 1, 2 => 2, 3 => 3, 4 => 2 }
