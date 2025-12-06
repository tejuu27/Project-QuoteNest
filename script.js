let quoteList = document.getElementById("quote-list");
let quoteInput = document.getElementById("quote-input");
let addBtn = document.getElementById("add-btn");
let clearBtn = document.getElementById("clear-btn");
let successMsg = document.getElementById("success-msg");

let themeToggle = document.getElementById("theme-toggle");


let quotes = JSON.parse(localStorage.getItem("quotes")) || [];
renderQuotes();


let savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
    document.body.classList.add("dark");
    themeToggle.textContent = "☀ Light Mode";
} else {
    themeToggle.textContent = "🌙 Dark Mode";
}


themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        localStorage.setItem("theme", "dark");
        themeToggle.textContent = "☀ Light Mode";
    } else {
        localStorage.setItem("theme", "light");
        themeToggle.textContent = "🌙 Dark Mode";
    }
});


addBtn.addEventListener("click", function () {
    let text = quoteInput.value.trim();

    if (text === "") {
        alert("Please write something!");
        return;
    }

    quotes.push(text);
    saveQuotes();
    renderQuotes();
    quoteInput.value = "";
    showSuccess("Quote Saved!");
});


clearBtn.addEventListener("click", function () {
    if (quotes.length === 0) return;

    if (confirm("Are you sure you want to delete all quotes?")) {
        quotes = [];
        saveQuotes();
        renderQuotes();
        showSuccess("All quotes cleared!");
    }
});


function saveQuotes() {
    localStorage.setItem("quotes", JSON.stringify(quotes));
}


function renderQuotes() {
    quoteList.innerHTML = "";

    quotes.forEach((q, index) => {
        let li = document.createElement("li");

        li.innerHTML = `
        <span>${q}</span>
        <button class="delete-btn" onclick="deleteQuote(${index})">
            <svg xmlns="http://www.w3.org/2000/svg" height="18" width="18" viewBox="0 0 448 512">
                <path fill="white" d="M135.2 17.7L121 32H32C14.3 32 0 46.3 0 64S14.3 96 32 96H416c17.7 0 
                32-14.3 32-32s-14.3-32-32-32H327L312.8 17.7C307.1 6.8 296.3 0 284.1 
                0H163.9c-12.2 0-23 6.8-28.7 17.7zM416 128H32L53.2 467c1.6 25.3 
                22.7 45 48 45H346.8c25.3 0 46.4-19.7 48-45L416 128z"/>
            </svg>
        </button>
        `;

        quoteList.appendChild(li);
    });
}


function deleteQuote(i) {
    quotes.splice(i, 1);
    saveQuotes();
    renderQuotes();
    showSuccess("Quote Deleted!");
}


function showSuccess(msg) {
    successMsg.textContent = msg;
    setTimeout(() => {
        successMsg.textContent = "";
    }, 1500);
}