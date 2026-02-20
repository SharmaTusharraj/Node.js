import {createServer } from 'http';
import fs from 'fs/promises';
import url from 'url';
import path from 'path';

const port = process.env.PORT ;
const hostname = '127.0.0.1';

//get current path
const __filename=url.fileURLToPath(import.meta.url);
const __dirname=path.dirname(__filename);
console.log(__filename,__dirname);
const server = createServer((req, res) => {
    try{
        if(req.method==='GET'){
            if(req.url==='/'){
            res.writeHead(200,{'Content-Type':'text/plain'});
            res.end('<h1>HomePage</h1>');
        }
        else if(req.url==='/about'){
            res.writeHead(200,{'Content-Type':'text/plain'});
            res.end('<h1>AboutPage</h1>');
        }
        else {
            res.writeHead(404,{'Content-Type':'text/plain'});
            res.end('Page not found');
        }
    }
        else{
            throw new Error('Method not allowed');
        }

    }
    catch(error){
        res.writeHead(500,{'Content-Type':'text/plain'});
        res.end('Internal Server Error');

    }
    
    });
    // console.log(req.method);
    // res.writeHead(200,{'Content-Type':'text/plain'});
    // res.end('Hello Tushar Sharma!');
    
//   res.statusCode = 200;
//   res.setHeader('Content-Type', 'text/plain');
//   res.end('Hello Tushar Sharma!');
// });
server.listen(port, hostname, () => {
  console.log(`Server running at http://${hostname}:${port}/`);
});