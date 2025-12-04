// FORM VALIDATION
document.getElementById("reservationForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById("name").value;
    let date = document.getElementById("date").value;
    let time = document.getElementById("time").value;
    let people = document.getElementById("people").value;

    if (!name || !date || !time || !people) {
        alert("All fields are required!");
        return;
    }

    alert("Your table has been successfully reserved!");
});


// REVIEW SLIDER
let reviews = [
    "“The food was outstanding and the ambiance was perfect!” — Ayesha",
    "“Fantastic service and great taste — 10/10!” — Bilal",
    "“Loved everything! Will come again for sure.” — Maria"
];

let index = 0;

document.getElementById("nextBtn").addEventListener("click", function () {
    index = (index + 1) % reviews.length;
    document.getElementById("reviewText").textContent = reviews[index];
});


// DOM Manipulation Explanation
/*
DOM Manipulation means controlling HTML elements using JavaScript.

Examples in this project:

✔ document.getElementById("name").value
   → Reads input text.

✔ document.getElementById("reviewText").textContent = ...
   → Updates the displayed review.

✔ addEventListener("click", function(){...})
   → Detects button clicks and performs tasks.

These methods let us:
    - Validate form inputs
    - Change reviews dynamically
    - Update the UI without reloading the page
*/
