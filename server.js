const http = require("http");

const server = http.createServer((req, res) => {
    console.log(req);

    const path = req.url;

    if (path === "/") {
        res.write("Welcome to the home page!");
    } else if (path === "/about") {
        res.write("This is the about page.");
    } else if (path === "/course") {
        res.write("This is the course page.");
    } else {
        res.writeHead(404);
        res.write("Page not found");
    }

    res.end();
});

server.listen(3000);
 