class DomainChatbot {
    constructor() {
        this.responses = {
            "admission":
                "Admissions are open from June to August.",

            "fees":
                "The annual tuition fee is $5,000.",

            "courses":
                "We offer BCA, BBA, B.Tech, MCA, and MBA programs.",

            "hostel":
                "Separate hostel facilities are available for boys and girls.",

            "placement":
                "Our placement rate is over 90% with top IT companies.",

            "contact":
                "You can contact us at admissions@college.edu or call +1-234-567-890.",

            "hello":
                "Hello! How can I help you?",

            "hi":
                "Hi! Ask me anything about our college.",

            "bye":
                "Goodbye! Have a great day!"
        };
    }

    getResponse(message) {
        message = message.toLowerCase();

        for (let keyword in this.responses) {
            if (message.includes(keyword)) {
                return this.responses[keyword];
            }
        }

        return "Sorry, I don't have information about that.";
    }
}

module.exports = DomainChatbot;