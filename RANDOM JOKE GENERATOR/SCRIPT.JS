async function getJoke() {
  const category = document.getElementById("categorySelect").value;
  const setupText = document.getElementById("setupText");
  const deliveryText = document.getElementById("deliveryText");
  const jokeBtn = document.getElementById("jokeBtn");

  jokeBtn.disabled = true;
  setupText.innerText = "Loading joke...";
  deliveryText.innerText = "";

  const apiUrl = `https://v2.jokeapi.dev/joke/${category}?safe-mode`;

  try {
    const response = await fetch(apiUrl);
    const data = await response.json();

    if (data.error) {
      setupText.innerText = "Could not fetch a joke. Try again!";
    } else if (data.type === "single") {
      setupText.innerText = data.joke;
    } else {
      setupText.innerText = data.setup;
      deliveryText.innerText = data.delivery;
    }
  } catch (error) {
    setupText.innerText = "Network error! Please check your internet connection.";
  }

  jokeBtn.disabled = false;
}

function copyJoke() {
  const setup = document.getElementById("setupText").innerText;
  const delivery = document.getElementById("deliveryText").innerText;
  const fullJoke = delivery ? `${setup}\n${delivery}` : setup;

  navigator.clipboard.writeText(fullJoke);

  const copyBtn = document.getElementById("copyBtn");
  copyBtn.innerText = "Copied!";
  setTimeout(function () {
    copyBtn.innerText = "Copy Joke";
  }, 1500);
}

getJoke();