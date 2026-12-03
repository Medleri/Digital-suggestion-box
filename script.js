import { db, auth } from "./firebase.js";

import {
    collection,
    addDoc,
    getDocs,
    updateDoc,
    deleteDoc,
    doc,
    onSnapshot
} from "https://www.gstatic.com/firebasejs/11.0.0/firebase-firestore.js";

import {
    signInWithEmailAndPassword,
    signOut
} from "https://www.gstatic.com/firebasejs/11.0.0/firebase-auth.js";

let suggestions = [];

const suggestionsRef = collection(db, "suggestions");

function displaySuggestions() {
    let list = document.getElementById("list");
    let search = document.getElementById("searchInput").value.toLowerCase();

    list.innerHTML = "";

    let filtered = suggestions.filter(s =>
        (s.department || "").toLowerCase().includes(search)
    );

    document.getElementById("totalCount").textContent = suggestions.length;

    filtered.forEach(suggestion => {
        let li = document.createElement("li");

        li.textContent =
            suggestion.text + " (Department: " +
            suggestion.department + ") | Date & Time: " +
            (suggestion.dateTime || "Not available");

        let editBtn = document.createElement("button");
        editBtn.textContent = "Edit";

        editBtn.onclick = async function () {
            if (!auth.currentUser) {
                alert("Admin login required!");
                return;
            }

            let updated = prompt("Edit suggestion:", suggestion.text);

            if (updated && updated.trim() !== "") {
                await updateDoc(doc(db, "suggestions", suggestion.id), {
                    text: updated.trim()
                });
            }
        };

        let deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";

        deleteBtn.onclick = async function () {
            if (!auth.currentUser) {
                alert("Admin login required!");
                return;
            }

            if (confirm("Delete this suggestion?")) {
                await deleteDoc(doc(db, "suggestions", suggestion.id));
            }
        };

        li.appendChild(editBtn);
        li.appendChild(deleteBtn);
        list.appendChild(li);
    });
}

window.addSuggestion = async function () {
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

    await addDoc(suggestionsRef, {
        text: value,
        department: department,
        dateTime: new Date().toLocaleString()
    });

    input.value = "";
    alert("Suggestion submitted successfully!");
};

window.searchSuggestions = displaySuggestions;

window.downloadSuggestions = function () {
    let data = suggestions.map((s, i) =>
        `${i + 1}. Suggestion: ${s.text}\nDepartment: ${s.department}\nDate & Time: ${s.dateTime}`
    ).join("\n\n");

    let blob = new Blob([data], { type: "text/plain" });
    let link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "suggestions.txt";
    link.click();
    URL.revokeObjectURL(link.href);
};

window.adminLogin = async function () {
    let email = document.getElementById("adminUsername").value;
    let password = document.getElementById("adminPassword").value;

    try {
        await signInWithEmailAndPassword(auth, email, password);
        alert("Admin login successful!");
        document.getElementById("adminLogin").style.display = "none";
        document.getElementById("logoutBtn").style.display = "block";
    } catch (error) {
        document.getElementById("loginMessage").textContent =
            "Login failed. Check your email and password.";
    }
};

window.adminLogout = async function () {
    await signOut(auth);
    document.getElementById("adminLogin").style.display = "block";
    document.getElementById("logoutBtn").style.display = "none";
    alert("Logged out successfully!");
};

onSnapshot(suggestionsRef, snapshot => {
    suggestions = snapshot.docs.map(item => ({
        id: item.id,
        ...item.data()
    }));

    displaySuggestions();
});
