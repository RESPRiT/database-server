/* Some Notes

# Prompt
Write a program that runs a server that is accessible on http://localhost:4000/.
- When your server receives a request on http://localhost:4000/set?somekey=somevalue
  it should store the passed key and value in memory.
- When it receives a request on http://localhost:4000/get?key=somekey
  it should return the value stored at somekey.

# Questions
- Can we take multiple querystring params at a time?
- Are there limitations on the strings stored in memory?
- How should we handle accessing unknown keys?

# References
- Getting started: https://nodejs.org/en/learn/getting-started/introduction-to-nodejs#an-example-nodejs-application
- HTTP overview: https://nodejs.org/en/learn/modules/anatomy-of-an-http-transaction
- HTTP docs: https://nodejs.org/api/http.html
- URL docs: https://nodejs.org/api/url.html
*/

import http from "node:http";

const hostname = "localhost";
const port = 4000;
let memory = {};

const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://${hostname}:${port}`);

  switch (url.pathname) {
    case "/":
      res.writeHead(200, { "Content-Type": "text/plain" });
      res.end("Howdy!");
      break;
    case "/set":
      url.searchParams.forEach((v, key) => {
        memory[key] = v;
      });
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify(memory));
      break;
    case "/get":
      let ret = {};

      url.searchParams.forEach((v, key) => {
        if (Object.hasOwn(memory, key)) ret[key] = memory[key];
      });
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify(ret));
      break;
    default:
      res.statusCode = 404;
      res.setHeader("Content-Type", "text/plain");
      res.end("Doesn't exist, sorry!");
  }
});

server.listen(port, hostname, () => {
  console.log(`Server running at https://${hostname}:${port}`);
});
