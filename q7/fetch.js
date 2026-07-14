async function fetchGoogle() {
    try {
        const response = await fetch("https://www.google.com");
        const data = await response.text();

        console.log("✅ Data fetched successfully!\n");
        console.log(data.substring(0, 500));
    } catch (error) {
        console.error("❌ Error:", error);
    }
}

fetchGoogle();