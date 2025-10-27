const obj={
    name:"seelan",
    age:25
}

obj.city="chennai";

console.log(obj); // should print { name: 'seelan', age: 25, city: 'chennai' }

delete obj.age;

console.log(obj); // should print { name: 'seelan', city: 'chennai' }