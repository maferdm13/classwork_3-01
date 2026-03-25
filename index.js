const express = require("express");

const app = express();

app.use(express.json());

// arreglo para guardar usuarios
const users = [];

//End point GET
app.get("/hello", (request, response) => {
    response.send("Hello world");
});

app.post("/user", (request, response) => {
    users.push(request.body);
    console.log(users);
    response.send("User added successfully");
});

app.get("/user", (request, response) => {
    response.send(users);
});

app.get("/user/:id", (request, response) => {
    const id = request.params.id;
    const userFound = users.find((user) => user.id == id);
    response.send(userFound);
});

app.put("/user/:id", (request, response) => {
    const id = request.params.id;
    const requestPWD = request.body.password;
    const requestUserName = request.body.username;
    const userFound = users.find((user) => user.id == id);
    userFound.pwd= "requestPwd";
    userFound.username = requestUserName;
    response.send("Users update successfully");
    });

app.delete("/user/:id", (request, response) => {
    const id = request.params.id;
    const userFound = users.find((user) => user.id == id);
    users.splice(users.indexOf(userFound), 1);
    response.send(" User deleted");
})

//the app that listen on port 3000
app.listen(3000, () => {
    console.log("My app is running");
});