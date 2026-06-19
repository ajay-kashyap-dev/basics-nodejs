import { createServer } from 'http';
const PORT = process.env.PORT;

const users = [
    {id: 1, name : "Jim Woyal"},
    {id: 2, name : "Jack Doe"},
    {id: 3, name : "Wiliam Jonson"},
]

// combined code for API's

// const server = createServer((req, res) => {
//     res.setHeader("Content-Type", "application/json");
//     console.log(req.method);
//     console.log(req.url);
//     if(req.url === "/api/users" && req.method === "GET"){
//         res.write(JSON.stringify(users));
//     } else if(req.url.match(/\/api\/users\/([0-9]+)/) && req.method === "GET"){
//         const id =  req.url.split("/")[3];
//         console.log("id: ", id);
//         const user  = users.find((user) => user.id === parseInt(id));
//         if(user){
//             res.write(JSON.stringify(user));
//         } else {
//             res.statusCode = 404;
//             res.write(JSON.stringify( { message : "No User found." } ));
//         }
//     } else {
//         res.statusCode = 404;
//         res.write(JSON.stringify({ message : "Route Not found" }));
//     }
//     res.end();
// });

// Break down code into multiple functions

const logger = (req, res, next) => {
    console.log(`${req.method}, ${req.url}`);
    next();
};

const jsonMiddleware = (req, res, next) => {
    res.setHeader("Content-Type", "application/json");
    next();
};

const getUsersHandler = (req, res) => {
    res.write(JSON.stringify(users));
    res.end();
};

const getUserByIdHandler = (req, res) => {
    const id =  req.url.split("/")[3];
    const user  = users.find((user) => user.id === parseInt(id));
    if(user){
        res.write(JSON.stringify(user));
    } else {
        res.statusCode = 404;
        res.write(JSON.stringify( { message : "No User found." } ));
    }
    res.end();
};

const createUserHandler = (req, res) => {
    let body = "";

    req.on('data', (chunk) => {
        body += chunk.toString();
    });

    req.on('end', () => {
      const newUser = JSON.parse(body);
      users.push(newUser);
      res.statusCode = 201;
      res.write(JSON.stringify(newUser));
      res.end();
    });
};

const notFoundHandler = (req, res) => {
    res.statusCode = 404;
    res.write(JSON.stringify({ message : "Route Not found" }));
    res.end();
};

const server = createServer((req, res) => {
    logger(req, res, () => {
        jsonMiddleware(req, res, () => {
            if(req.url === "/api/users" && req.method === "GET"){
                getUsersHandler(req, res);
            } else if(req.url.match(/\/api\/users\/([0-9]+)/) && req.method === "GET"){
                getUserByIdHandler(req, res);
            } else if(req.url === "/api/users" && req.method === "POST"){
                createUserHandler(req, res);
            } else {
                notFoundHandler(req, res);
            }
        });
    });
});


server.listen(PORT, () =>{
    console.log(`Server is running on port ${PORT}`)
});