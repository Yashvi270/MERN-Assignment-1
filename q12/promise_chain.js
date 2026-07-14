// Task 1: Create User
function createUser() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            let user = {
                id: 101,
                name: "Ysv",
                email: "2023040182@vnsgu.ac.in"
            };

            console.log("1. User created");
            resolve(user);
        }, 1000);
    });
}


// Task 2: Fetch User Details
function getUserDetails(user) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("2. Fetching user details");

            user.status = "Active";
            resolve(user);

        }, 1000);
    });
}


// Task 3: Send Email
function sendEmail(user) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("3. Welcome email sent to " + user.email);

            resolve("Process completed successfully");
        }, 1000);
    });
}


// Chained Promises
createUser()
    .then((user) => {
        return getUserDetails(user);
    })
    .then((user) => {
        return sendEmail(user);
    })
    .then((message) => {
        console.log(message);
    })
    .catch((error) => {
        console.log("Error:", error);
    });