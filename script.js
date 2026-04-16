document.getElementById("translateBtn").addEventListener("click", translateText);

async function translateText() {
    const apiKey = document.getElementById("apiKey").value.trim();
    const region = document.getElementById("region").value.trim();
    const text = document.getElementById("inputText").value.trim();
    const targetLang = document.getElementById("targetLang").value;

    const output = document.getElementById("outputText");
    const loader = document.getElementById("loader");

    if (!apiKey || !region || !text) {
        alert("Please fill all fields");
        return;
    }

    const endpoint = `https://api.cognitive.microsofttranslator.com/translate?api-version=3.0&to=${targetLang}`;

    loader.style.display = "block";
    output.classList.remove("show");
    output.innerText = "";

    try {
        const response = await fetch(endpoint, {
            method: "POST",
            headers: {
                "Ocp-Apim-Subscription-Key": apiKey,
                "Ocp-Apim-Subscription-Region": region,
                "Content-Type": "application/json"
            },
            body: JSON.stringify([{ Text: text }])
        });

        const data = await response.json();

        loader.style.display = "none";

        if (!data[0] || !data[0].translations) {
            throw new Error("Invalid response. Check API key/region.");
        }

        output.innerText = data[0].translations[0].text;
        output.classList.add("show");

    } catch (error) {
        loader.style.display = "none";
        output.innerText = "Error: " + error.message;
        output.classList.add("show");
    }
}