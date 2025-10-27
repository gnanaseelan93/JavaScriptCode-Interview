function jsonExample() {
    //🧩 1️⃣ JSON.stringify() → Convert JS object ➡ JSON string
    //To send data to a server (e.g., via API).
    //Example:
    const user = { name: "Alice", age: 25, city: "Wonderland" };

    const jsonString = JSON.stringify(user);
    console.log("JSON String:", jsonString);

    //🧩 2️⃣ JSON.parse() → Convert JSON string ➡ JS object
    //To receive data from a server (e.g., via API).
    //Example:
    const jsonString2 = '{"name":"Seelan","age":30,"skills":["JavaScript","AWS","React"]}';
    const userObject = JSON.parse(jsonString2);
    console.log("JS Object:", userObject);

}

jsonExample();

