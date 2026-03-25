const express = require('express');
const app = express();

//home endpoint
app.get('/', (req, res) => {
    res.send('Book Store API running');
});

//about endpoint
app.get('/about', (req, res) => {
    res.send('About the Book Store API');
});

//contact endpoint
app.get('/contact', (req, res) => {
    res.send('Contact: email@example.com');
});

//GET/STUDENT -> JSON object with name, course, and week
app.get('/student', (req, res) => {
    res.json({
        name: "Alice",
        course: "Distributed Programming",
        week: 2
    });
});

// GET/STUDENTS -> list of students in JSON format with studentId, name, course, and favouriteTech
app.get('/students', (req, res) => {
    res.json({
        students: [
            { 
                studentId: 'S001',
                name: 'Alice Murphy',
                course: 'Distributed Programming',
                favouriteTech: 'Node.js'
            },
            { 
                studentId: 'S002',
                name: 'Brian Kelly',
                course: 'Web Development',
                favouriteTech: 'React'
            },
            { 
                studentId: 'S003',
                name: 'Claire Dunne',
                course: 'Data Science',
                favouriteTech: 'Python'
            },
            { 
                studentId: 'S004',
                name: 'David Walsh',
                course: 'Cybersecurity',
                favouriteTech: 'Kali Linux'
            },
            { 
                studentId: 'S005',
                name: 'Emma Brennan',
                course: 'Cloud Computing',
                favouriteTech: 'AWS'
            },
        ]
    });
});

// Alternative GET/STUDENTS2 -> JSON object with studentId as key and name, course, and favouriteTech as values
app.get('/students2', (req, res) => {
    res.json({
        1: {
            studentId: 'S001',
            name: 'Alice Murphy',
            course: 'Distributed Programming',
            favouriteTech: 'Node.js'
        },
        2: {
            studentId: 'S002',
            name: 'Brian Kelly',
            course: 'Web Development',
            favouriteTech: 'React'
        },
        3: {
            studentId: 'S003',
            name: 'Claire Dunne',
            course: 'Data Science',
            favouriteTech: 'Python'
        },
        4: {
            studentId: 'S004',
            name: 'David Walsh',
            course: 'Cybersecurity',
            favouriteTech: 'Kali Linux'
        },
        5: {
            studentId: 'S005',
            name: 'Emma Brennan',
            course: 'Cloud Computing',
            favouriteTech: 'AWS'
        },
    });
});

// GET/HELLO/:NAME -> returns a personalized greeting message
app.get('/hello/:name', (req, res) => {
    let name = req.params.name;
    res.send('Hello ' + name);
});

// GET/SQUARE/:NUMBER -> returns the square of the number or an error if not a number
app.get('/square/:number', (req, res) => {
    let number = req.params.number;
    if (isNaN(number)) {
        res.status(400).send('Error: Not a number');
    } else {
        let square = number * number;
        res.send('the square of ' + number + ' is ' + square);
    }
});


app.listen(3000, () => {
    console.log(`Server is running at http://localhost:3000`);
});