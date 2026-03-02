class Person {

    #name;
    #age;

    constructor(name,age){
        this.#name = name;
        this.#age = age;
    }
}

const person1 = new Person("Parth" , 23);
console.log(person1.age);