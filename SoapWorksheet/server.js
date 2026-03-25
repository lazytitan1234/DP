const http = require("http");
const fs = require("fs");
const path = require("path");
const soap = require("soap");

const PORT = 8001;
const SERVICE_PATH = "/wsdl";

const wsdlPath = path.join(__dirname, "author.wsdl");
const wsdlXml = fs.readFileSync(wsdlPath, "utf8");

// In-memory author list (minimum 3)
const authors = [
  { id: 1, name: "George Orwell" },
  { id: 2, name: "Jane Austen" },
  { id: 3, name: "Fyodor Dostoevsky" },
];

function nextId() {
  if (authors.length === 0) return 1;
  return Math.max(...authors.map((a) => a.id)) + 1;
}

// IMPORTANT: service object keys must match WSDL service/port/operation names
const service = {
  AuthorService: {
    AuthorPort: {
      // WSDL operation: getAuthorById    
      getAuthorById(args) {
        const id = Number(args?.id);
        const foundAuthor = authors.find((a) => a.id === id);

        if (!foundAuthor) {
          return { id: id || 0, name: "Not found", found: false };
        }

        return { id: foundAuthor.id, name: foundAuthor.name, found: true };
      },

      // WSDL operation: getAllAuthors
      getAllAuthors() {
        // WSDL response expects: getAllAuthorsResponse -> authors -> author (unbounded)
        return {
          authors: {
            author: authors.map((a) => ({ id: a.id, name: a.name })),
          },
        };
      },

      // WSDL operation: createAuthor
      createAuthor(args) {
        const name = String(args?.name ?? "").trim();
        const newAuthor = {
          id: nextId(),
          name: name.length ? name : "Unnamed Author",
        };

        authors.push(newAuthor);

        // WSDL response expects: createAuthorResponse -> id, name
        return { id: newAuthor.id, name: newAuthor.name };
      },
    },
  },
};

const server = http.createServer((req, res) => {
  // Optional: tiny help text if someone opens / in browser
  res.writeHead(200, { "Content-Type": "text/plain" });
  res.end(`SOAP server is running.\nWSDL: http://localhost:${PORT}${SERVICE_PATH}?wsdl\n`);
});

server.listen(PORT, () => {
  soap.listen(server, SERVICE_PATH, service, wsdlXml);
  console.log(`SOAP service running at http://localhost:${PORT}${SERVICE_PATH}`);
  console.log(`WSDL available at http://localhost:${PORT}${SERVICE_PATH}?wsdl`);
});