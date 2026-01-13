let unread = 0;

const bell = document.getElementById("bell");
const badge = document.getElementById("badge");
const dropdown = document.getElementById("dropdown");
const list = document.getElementById("list");

const eventSource = new EventSource("http://localhost:8080/api/subscribe");

eventSource.addEventListener("notification", event => {
    const data = JSON.parse(event.data);

    unread++;
    badge.textContent = unread;
    badge.style.display = "inline";

    bell.classList.add("shake");
    setTimeout(() => bell.classList.remove("shake"), 400);

    if (list.querySelector(".empty")) {
        list.innerHTML = "";
    }

    const li = document.createElement("li");
    li.innerHTML = `
        <strong>${data.message}</strong>
        <span class="time">${new Date(data.time).toLocaleString()}</span>
    `;

    list.prepend(li);
});

bell.addEventListener("click", () => {
    dropdown.style.display =
        dropdown.style.display === "block" ? "none" : "block";

    unread = 0;
    badge.style.display = "none";
});