const axios = require('axios');
const express = require('express');

const app = express();

app.get('/posts', async (req, res) => {
    const response = await axios.get('https://jsonplaceholder.typicode.com/posts');
    res.json(response.data);
});

app.get("getTitles",async (req, res) => {
    const response = await axios.get('https://jsonplaceholder.typicode.com/posts');
    const titles = response.data.map(post => post.title);
    res.json(titles);
});

// create the following endpoints https://github.com/Hipo/university-domains-list
// lets structure the json response in this following structure:
// id:{
// Name: “name goes here”,
// Country:”Malta”,
// Website: “url goes here”
// 	}, etc..


app.get("/malta", async (req, res) => {
    const response = await axios.get('https://raw.githubusercontent.com/Hipo/university-domains-list/master/world_universities_and_domains.json');
    const universities = response.data.filter(university => university.country === "Malta");
    const formattedUniversities = universities.map((university, index) => ({
        id: index + 1,
        Name: university.name,
        Country: university.country,
        Website: university.web_pages[0]
    }));
    res.json(formattedUniversities);
});

// create an endpoint /mcast returning the json response of the following structure:
//  {
//     "web_pages": ["http://www.mcast.edu.mt/"],
//     "name": "Malta College of Arts, Science and Technology",
//     "alpha_two_code": "MT",
//     "state-province": null,
//     "domains": ["mcast.edu.mt"],
//     "country": "Malta"
//   }

app.get("/mcast", async (req, res) => {
    const response = await axios.get('https://raw.githubusercontent.com/Hipo/university-domains-list/master/world_universities_and_domains.json');
    const university = response.data.find(university => university.name.toLowerCase() === "malta college of arts, science and technology");
    if (university) {
        const formattedUniversity = {
            id: 1,
            Name: university.name,
            Country: university.country,
            Website: university.web_pages[0]
        };
        res.json(formattedUniversity);
    } else {
        res.status(404).json({ error: "MCAST not found" });
    }
});


app.listen(3000, () => {
    console.log('Server is running on http://localhost:3000');
});
 