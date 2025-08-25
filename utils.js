const fs = require('fs');
/**
 * Load tasks from JSON file named "data/tasks.json"
 *
 * @param {string} dbFile
 *     This is the path to the json file
 */
function loadTasks(tasks,dbFile) {
     try {
        const tasksData = fs.readFileSync(dbFile, 'utf8')
        const tasksJson = JSON.parse(tasksData);
        tasks.push(...tasksJson);
    }
    catch (error) {
        console.error("Error loading tasks:", error);
    }
}

/**
 * Save tasks to JSON file named "data/tasks.json"
 *
 * @param {string} dbFile
 *     This is the path to the json file
 */
function saveTasks(tasks,dbFile) {
      try {
        const tasksJson = JSON.stringify(tasks);
        fs.writeFileSync(dbFile, tasksJson,'utf8')
        console.log('Task Saved')
    }
    catch (error) {
        console.log('Error' , error)
    }
}

/**
 * Load users from JSON file named "data/users.json"
 *
 * @param {string} dbFile
 *     This is the path to the json file
 */
function loadUsers(users, dbFile) {
     try {
        const usersData = fs.readFileSync(dbFile,'utf8')
        const usersJson = JSON.parse(usersData);
        users.push(...usersJson);
    }
    catch (error){
        console.error("Error loading users:", error);
    }
}

/**
 * Save users to JSON file named "data/users.json"
 *
 * @param {string} dbFile
 *     This is the path to the json file
 */
function saveUsers(users, dbFile) {
     try {
        const userData = JSON.stringify(users)
        fs.writeFileSync(dbFile, userData,'utf8')
        console.log('Save Users')
    }
    catch (error) {
        console.log('Error : ', error)
    }
}

/**
 * This function will save logged in user to a file named "data/loggedInUser.json"
 *
 * @param {{username: string, email: string, role: 'ADMIN' | 'USER'}} user
 *     This is the user object that will be saved to the file
 */
function saveLoggedInUser(user) {
        try {
            const userData = JSON.stringify(user)
            fs.writeFileSync('data/loggedInUser.json', userData,'utf8')
            console.log('User Logged In')
        }
        catch (error) {
            console.log('Error : ', error)
        }
}

/**
 * This function will load logged in user from a file named "data/loggedInUser.json"
 * if file does not exist or file is empty it will return null
 *
 * @returns {{username: string, email: string, role: 'ADMIN' | 'USER'} | null} user
 *     This is the user object that will be loaded from the file or null
 *     if file does not exist or file is empty
 */
function loadLoggedInUser() {
    try{
        const userData = fs.readFileSync('data/loggedInUser.json','utf8');
        if (!userData) {
            return null;
        }
        return JSON.parse(userData);
    }
    catch (error) {
        console.error("Error loading logged in user:");
    } 
}

function clearLoggedInUser() {
    try {
        fs.writeFileSync('data/loggedInUser.json', '', 'utf8');
        console.log('User Logged Out');
    }
    catch (error) {
        console.log('Error : ', error);
    }
}

module.exports = {
    loadTasks,
    saveTasks,
    loadUsers,
    saveUsers,
    loadLoggedInUser,
    saveLoggedInUser,
    clearLoggedInUser
};
