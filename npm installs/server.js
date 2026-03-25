const http = require("http");
const fs = require("fs");
const soap = require("soap");

const wsdlXml = fs.readFileSync("./service.wsdl", "utf8");

const books = [
  { id: 1, title: "Node Basics", author: "A. Student" },
  { id: 2, title: "SOAP Essentials", author: "B. Student" }
];

const service = {
  BookService: {
    BookPort: {
      // Operation name MUST match WSDL operation name
      getBook: function (args) {
        const id = Number(args.id);
        const book = books.find(b => b.id === id);

        return {
          id: book ? book.id : id,
          title: book ? book.title : "Not found",
          author: book ? book.author : "Not found"
        };
      }
    }
  }
};

const server = http.createServer((req, res) => {
  res.end("SOAP server running");
});

server.listen(8080, () => {
  console.log("SOAP service WSDL: http://localhost:8080/wsdl?wsdl");
});

soap.listen(server, "/wsdl", service, wsdlXml);
