let suggestions = JSON.parse(
    localStorage.getItem("suggestions") || "[]"
);

function displaySuggestions() {
    document.getElementById("totalCount").textContent = suggestions.length;
    let list = document.getElementById("list");
    list.innerHTML = "";

    suggestions.forEach((suggestion, index) => {
        let li = document.createElement("li");
        li.textContent = suggestion.text + " (Department: " + suggestion.department + ") ";
li.textContent += " | Date & Time: " + (suggestion.dateTime || "Not available");
        let btn = document.createElement("button");
        btn.textContent = "Delete";
let editBtn = document.createElement("button");
editBtn.textContent = "Edit";

editBtn.onclick = function() {
    let updated = prompt("Edit your suggestion:", suggestion.text);

    if (updated !== null && updated.trim() !== "") {
        suggestions[index] = updated;
        saveSuggestions();
    }
};
        btn.onclick = function() {
            suggestions.splice(index, 1);
            saveSuggestions();
        };
li.appendChild(editBtn);
        li.appendChild(btn);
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
        alert("Login Successful!");
        document.getElementById("logoutBtn").style.display = "block";

        document.getElementById("adminLogin").style.display = "none";
    } else {
        document.getElementById("loginMessage").textContent =
            "Invalid username or password!";
    }
}
function adminLogout() {
    document.getElementById("adminLogin").style.display = "block";
    document.getElementById("logoutBtn").style.display = "none";

    alert("Logged out successfully!");
}
