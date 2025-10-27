function reverseString(str){
    console.log(str.split(""));//[ 'h', 'e', 'l', 'l', 'o' ]

    console.log(str.split("").reverse()) //[ 'o', 'l', 'l', 'e', 'h' ]

    console.log(str.split("").reverse().join("")); //olleh

    return str.split("").reverse().join("");

}

reverseString("hello"); // should return "olleh"