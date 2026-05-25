async function analyzePassword() {

    const password = document.getElementById("password").value;

    const resultDiv = document.getElementById("result");

    const response = await fetch(
        "http://localhost:5000/api/password/analyze",
        {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                password: password
            })
        }
    );

    const data = await response.json();

    resultDiv.innerHTML = `
        <h2>Strength: ${data.strength}</h2>

        <p>Score: ${data.score}/5</p>

        <h3>Suggestions:</h3>

        <ul>
            ${data.feedback.map(item => `<li>${item}</li>`).join("")}
        </ul>
    `;
}