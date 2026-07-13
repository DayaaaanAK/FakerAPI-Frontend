document.addEventListener("DOMContentLoaded", () => {
  const url = "https://fakerapi.it/api/v2/";
  const requestButton = document.querySelectorAll(".send-request-button");

  requestButton.forEach((button) => {
    button.addEventListener("click", async () => {
      try {
        const endpoint = button.getAttribute("data-endpoint");
        const response = await fetch(`${url}${endpoint}`);
        const data = await response.json();
        const responseElement = document.getElementById(
          `${endpoint}-response-container`,
        );

        console.log(data.data);
        responseElement.classList.remove("hidden");

        data.data.map((jsonData) => {
          const responseTable = document.createElement("table");
          responseTable.classList.add("response-table");
          responseTable.classList.add(`${endpoint}-response-table`);
          if (endpoint === "addresses") {
            responseTable.innerHTML = `
                <tr>
                    <td class="response-label">Building Number:</td>
                    <td>${jsonData.buildingNumber}</td>
                </tr>
                <tr>
                    <td class="response-label">Street:</td>
                    <td>${jsonData.street}</td>
                </tr>
                <tr>
                    <td class="response-label">Street Name:</td>
                    <td>${jsonData.streetName}</td>
                </tr>
                <tr>
                    <td class="response-label">City:</td>
                    <td>${jsonData.city}</td>
                </tr>
                <tr>
                    <td class="response-label">Country:</td>
                    <td>${jsonData.country}</td>
                </tr>
                </table>
            `;
        } else if (endpoint == "books") {
            responseTable.innerHTML = `
                <tr>
                    <td class="response-label">ISBN:</td>
                    <td>${jsonData.isbn}</td>
                </tr>
                <tr>
                    <td class="response-label">Title:</td>
                    <td>${jsonData.title}</td>
                </tr>
                <tr>
                    <td class="response-label">Author:</td>
                    <td>${jsonData.author}</td>
                </tr>
                <tr>
                    <td class="response-label">Genre:</td>
                    <td>${jsonData.genre}</td>
                </tr>
                </table>
            `;
        }
        responseElement.appendChild(responseTable)
        button.classList.add("hidden")
        });
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    });
  });
});
