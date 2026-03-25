console.log("Hello Distributed World");

// function creation
function greetUser(name) {
    console.log("Hello " + name);
}

let name = "Joe";

greetUser(name);

// using arrow functions
const add = (a, b) => {
    return a + b;
}

let result = add(2, 3);
console.log(result);

// making use of objects
const student = {
    name: "Joe",
    module: "Distributed Programming"
};

console.log(student.name);
console.log(student.module);

console.log(student);

const greetStudent = (student) => {
    console.log("Hello " + student.name + ", welcome to " + student.module);
}

greetStudent(student);

// making use of the require to use module message created locally
const message = require("./message");

console.log(message.greet("Alice"));

// making use of the require to use a supported module
const http = require("http");

const server = http.createServer((req, res) => {
    res.write("Hello from the HTTP server!");
    res.end();
});

server.listen(3000);
 