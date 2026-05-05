const API_URL = "https://official-joke-api.appspot.com/random_joke";

const jokeText = document.getElementById("jokeText");
const jokeBtn = document.getElementById("jokeBtn");

const fetchJoke = async () => {
    jokeBtn.disabled = true;
    jokeText.textContent = "Fetching joke... 🤔";

    try {
        const res = await fetch(API_URL);

        if (!res.ok) {
            throw new Error("Network response was not ok");
        }

        const data = await res.json();

        jokeText.textContent = `${data.setup} 😂 ${data.punchline}`;
    } catch (error) {
        jokeText.textContent = "Failed to fetch joke. Try again!";
        console.error("Error:", error);
    }

    jokeBtn.disabled = false;
};

jokeBtn.addEventListener("click", fetchJoke);