// app.js

const readline = require("readline");
const DomainChatbot = require("./chatbot");

const bot = new DomainChatbot();

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

console.log("================================");
console.log("College Admission Chatbot");
console.log("Type 'exit' to quit.");
console.log("================================");

function chat() {
    rl.question("You: ", (input) => {

        if (input.toLowerCase() === "exit") {
            console.log("Bot: Thank you! Goodbye.");
            rl.close();
            return;
        }

        console.log("Bot:", bot.getResponse(input));
        chat();
    });
}

chat()