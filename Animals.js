
// Base Class
class Animals{
    constructor(name){
        this.name =name ;
    }
     speak(){
        console.log(`${this.name} makes a noise.`);
    }
}

let dog = new Animals('Dog');
dog.speak(); // should print "Dog makes a noise."


// Inheritance
class Cat extends Animals{
    constructor(name){
        super(name);
    }
    speak(){
        console.log(`${this.name} meows.`);
    }
}

let cat = new Cat('Cat');
cat.speak(); // should print "Cat meows."