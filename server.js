 // Express Server Entry Point
const express = require('express');
const app = express();
const PORT = 6060;
const { loadTasks, saveTasks, loadUsers, saveUsers, loadLoggedInUser, saveLoggedInUser, clearLoggedInUser} = require('./utils');
const fs = require('fs');
// Local Database
const tasks = [];
const users = [];

loadTasks(tasks, "data/tasks.json");
loadUsers(users, "data/users.json");
const loggedInUSer = loadLoggedInUser();

// Middleware
app.use(express.json());

// Routes
app.get('/api/tasks', (req, res) => {
    // should get all tasks from tasks array
     return res.json({tasks : tasks})

});

app.get('/api/tasks/search', (req, res) => {
    // query string should contain keyword and we should search in tasks array using this keyword
    // If the keyword exists on title or description we should respond with this task
    const keyword = req.query.keyword;
    if (!keyword) {
        return res.json({message : 'Keyword are required'})
    }
    const search = tasks.find((task) => task.title.includes(keyword) || task.description.includes(keyword))
    if (!search) {
        return res.json({message : "No task found"});
    }
    return res.json({"task" : search});
});
// YOU MUST BE LOGGED IN TO DO IT
app.post('/api/tasks', (req, res) => {
    // body should contain these info title, description
    // priority(high, low, medium) + the username who created the task
    const task = req.body;

    if (!loggedInUSer) {
        return res.json({ message: "Unauthorized" });
    }
    if (!task.title || !task.description || !task.priority) {
        return res.json({ message: "All fields are required" });
    }

    const newTask = {
        title: task.title, // GET TITLE VALUE FROM request body,
        description: task.description, // GET DESCRIPTION VALUE FROM request body,
        priority: task.priority, // GET PRIORTY VALUE FROM request body,
        username: loggedInUSer.username, // GET USERNAME FROM THE USER CURRENTLY LOGGED IN
    }
    tasks.push(newTask);

    // KEEP THIS CODE AFTER ADDING TASK TO TASKS ARRAY
    saveTasks(tasks, "data/tasks.json");
    return res.json({ message: "Task Added"});
});

// YOU MUST BE LOGGED IN TO DO IT OR YOU ARE THE CREATOR OF THE TASK
app.delete('/api/tasks/', (req, res) => {
    // request should contain id of task to delete
    const id = req.query.id;
    if (!loggedInUSer) {
        return res.json({ message: "Unauthorized" });
    }
    if (!id) {
        return res.json({ message: "Task ID is required" });
    }
    const userTask = tasks.find((task) => task.title === id && (task.username === loggedInUSer.username || loggedInUSer.role.toLowerCase() === 'admin'));
    if (!userTask) {
        return res.json({ message: "You can only delete your own tasks" });
    }
    tasks.splice(tasks.indexOf(userTask), 1);

    // KEEP THIS CODE AFTER ADDING TASK TO TASKS ARRAY
    saveTasks(tasks, "data/tasks.json");
});

app.get("/profile", (req, res)  => {
    // we get query string from req and search user in users array
    const username = req.query.username;
    if (!username) {
        return res.json({message : 'Username are required'})
    }
    const getuser = users.find((user) => username === user.username)
    if (!getuser) {
        return res.json({message : "username not found"});  
    }
    return res.json({user : getuser.username, email : getuser.email, role : getuser.role})
});

// YOU MUST BE LOGGED IN AND HAVE ADMIN ROLE TO DO IT
app.delete("/profile", (req, res)  => {
    // we get query string from req and search user in users array then delete this user
    const username = req.query.username;
    if(!username ){
        return res.json({message : 'Username are required'})
    }
    if(loggedInUSer.role !== 'admin') {
        return res.json({message : "You are not authorized"})
    }
    const getuser = users.find((user) => username === user.username)
    if (!getuser) {
        return res.json({message : "username not found"});
    }
    users.splice(users.indexOf(getuser), 1);
    saveUsers(users, "data/users.json");
    return res.json({message : "User deleted successfully"});
});

app.post("/register", (req, res)  => {
     const {username ,email, password , role} = req.body;
    if (!username || !email || !password || !role) {
        return res.json({message: "All fields are required"});
    }
    const getUser = users.find((user) => user.username === username || user.email === email);
    if(!getUser) {
        return res.json({message : "Username or Email already exists"});
    }
    users.push({'username' :username, "email" : email, "password":password, "role":role})
     saveUsers(users, "data/users.json");
    return res.json({message : "register Done"})
   
});

app.post("/login", (req, res)  => {
    // body should contain these info username or email, password
    // After logging user data will be saved into a file named "data/loggedInUser.json"
    // And we will use this file to check authentication for users in specifiec routes
    const user = users.find(user => user.username === req.body.username || user.email === req.body.username);
    if (!user) {
        return res.json({ message: "User Not Found" });
    }
    if (user.password !== req.body.password) {
        return res.json({ message: "Invalid credentials" });
    }

    saveLoggedInUser(user);
    return res.json({ message: "Login Successful", user: { username: user.username, email: user.email, role: user.role } });
});

app.get("/logout", (req, res) => {
    if(!loggedInUSer) {
        return res.json({ message: "No user is logged in" });
    }
    clearLoggedInUser();
    return res.json({ message: "Logged out successfully" });
});


app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
