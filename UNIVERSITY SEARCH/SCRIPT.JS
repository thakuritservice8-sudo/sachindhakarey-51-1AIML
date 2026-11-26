async function searchUniversities() {
  const countryInput = document.getElementById("countryInput");
  const country = countryInput.value.trim();
  const statusMsg = document.getElementById("statusMsg");
  const uniTable = document.getElementById("uniTable");
  const uniTableBody = document.getElementById("uniTableBody");
  const searchBtn = document.getElementById("searchBtn");

  if (country === "") {
    alert("Please enter a country name!");
    return;
  }

  searchBtn.disabled = true;
  statusMsg.innerText = "Fetching universities...";
  uniTable.classList.add("hidden");
  uniTableBody.innerHTML = "";

  const apiUrl = `http://universities.hipolabs.com/search?country=${encodeURIComponent(country)}`;

  try {
    const response = await fetch(apiUrl);
    const data = await response.json();

    if (data.length === 0) {
      statusMsg.innerText = `No universities found for "${country}". Check spelling and try again.`;
    } else {
      statusMsg.innerText = `Showing ${data.length} universities in ${country}`;
      uniTable.classList.remove("hidden");

      data.forEach(function (uni, index) {
        let row = document.createElement("tr");

        let numCell = document.createElement("td");
        numCell.innerText = index + 1;

        let nameCell = document.createElement("td");
        nameCell.innerText = uni.name;

        let stateCell = document.createElement("td");
        stateCell.innerText = uni["state-province"] ? uni["state-province"] : "N/A";

        let webCell = document.createElement("td");
        if (uni.web_pages && uni.web_pages.length > 0) {
          let link = document.createElement("a");
          link.href = uni.web_pages[0];
          link.innerText = "Visit Website";
          link.target = "_blank";
          webCell.appendChild(link);
        } else {
          webCell.innerText = "N/A";
        }

        row.appendChild(numCell);
        row.appendChild(nameCell);
        row.appendChild(stateCell);
        row.appendChild(webCell);

        uniTableBody.appendChild(row);
      });
    }
  } catch (error) {
    statusMsg.innerText = "Error fetching data. Note: Open this file locally (not over HTTPS) since the API uses HTTP.";
  }

  searchBtn.disabled = false;
}

document.getElementById("countryInput").addEventListener("keypress", function (event) {
  if (event.key === "Enter") {
    searchUniversities();
  }
});