let suggestions = JSON.parse(
    localStorage.getItem("suggestions") || "[]"
);

function displaySuggestions() {
    let list = document.getElementById("list");

    if (!list) return;

    list.innerHTML = "";

    let totalCount = document.getElementById("totalCount");

    if (totalCount) {
        totalCount.textContent = suggestions.length;
    }

    suggestions.forEach((suggestion, index) => {
        let li = document.createElement("li");

        let text = typeof suggestion === "string"
            ? suggestion
            : suggestion.text;

        let department = suggestion.department || "Not specified";
        let dateTime = suggestion.dateTime || "";

        li.textContent = text + " | Department: " +
            department + " | " + dateTime + " ";

        let editBtn = document.createElement("button");
        editBtn.textContent = "Edit";

        editBtn.onclick = function() {
            let updated = prompt("Edit suggestion:", text);

            if (updated !== null && updated.trim() !== "") {
                if (typeof suggestions[index] === "string") {
                    suggestions[index] = updated;
                } else {
                    suggestions[index].text = updated;
                }

                saveSuggestions();
            }
        };

        let deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";

        deleteBtn.onclick = function() {
            suggestions.splice(index, 1);
            saveSuggestions();
        };

        li.appendChild(editBtn);
        li.appendChild(deleteBtn);
        list.appendChild(li);
    });
}

function saveSuggestions() {
    localStorage.setItem(
        "suggestions",
        JSON.stringify(suggestions)
    );
    displaySuggestions();
}

function addSuggestion() {
    let input = document.getElementById("suggestion");
    let value = input.value.trim();
    let department = document.getElementById("department").value;

if (department === "") {
    alert("Please select a department!");
    return;
}

    if (value === "") {
        alert("Please enter a suggestion!");
        return;
    }
let dateTime = new Date().toLocaleString();
suggestions.push({
   text: value,
department: department,
dateTime: dateTime
});
    input.value = "";
    saveSuggestions();
}

displaySuggestions();
function adminLogin() {
    let username = document.getElementById("adminUsername").value;
    let password = document.getElementById("adminPassword").value;

    if (username === "admin" && password === "1234") {
        window.location.href = "dashboard.html";
    } else {
        document.getElementById("loginMessage").innerText =
            "Invalid username or password!";
    }
}

function adminLogout() {
    window.location.href = "admin.html";
}
